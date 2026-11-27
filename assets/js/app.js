const $ = (selector) => document.querySelector(selector);

const authScreen = $("#auth-screen");
const appScreen = $("#app-screen");
const authForm = $("#auth-form");
const employeeForm = $("#employee-form");
const employeeDialog = $("#employee-dialog");

let employees = [];
let toastTimer;

function showView(viewId) {
  document.querySelectorAll(".view-panel").forEach((view) => {
    view.hidden = view.id !== viewId;
  });

  document.querySelectorAll("[data-view-target]").forEach((element) => {
    element.classList.toggle(
      "active",
      element.dataset.viewTarget === viewId
    );
  });

  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.addEventListener("click", (event) => {
  const element = event.target.closest("[data-view-target]");
  if (!element) return;

  showView(element.dataset.viewTarget);
});

function showToast(message, isError = false) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.toggle("error", isError);
  toast.classList.add("show");

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 3500);
}

function showError(error) {
  console.error(error);
  showToast(error.message || "Terjadi kesalahan.", true);
}

function setSignedInView(user) {
  const signedIn = Boolean(user);

  authScreen.hidden = signedIn;
  appScreen.hidden = !signedIn;

  if (!user) return;

  showView("dashboard-view");

  const email = user.email || "Pengguna";
  const initial = email.charAt(0).toUpperCase();

  $("#user-email").textContent = email;
  $("#user-avatar").textContent = initial;
  $("#top-avatar").textContent = initial;

  const employeesAvatar = $("#employees-avatar");
  if (employeesAvatar) {
    employeesAvatar.textContent = initial;
  }

  loadEmployees();
}

authForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const email = $("#auth-email").value.trim();
  const password = $("#auth-password").value;

  const { error } =
    await supabaseClient.auth.signInWithPassword({
      email,
      password
    });

  if (error) {
    showError(error);
  }
});

$("#register-button").addEventListener("click", async () => {
  const email = $("#auth-email").value.trim();
  const password = $("#auth-password").value;

  if (!email || password.length < 6) {
    showToast(
      "Isi email dan password dengan panjang minimal 6 karakter.",
      true
    );
    return;
  }

  const { data, error } =
    await supabaseClient.auth.signUp({
      email,
      password
    });

  if (error) {
    showError(error);
    return;
  }

  if (data.session) {
    showToast("Akun berhasil dibuat dan Anda sudah masuk.");
  } else {
    showToast(
      "Akun berhasil dibuat. Periksa email untuk konfirmasi, lalu login."
    );
  }
});

$("#logout-button").addEventListener("click", async () => {
  const { error } = await supabaseClient.auth.signOut();

  if (error) {
    showError(error);
    return;
  }

  setSignedInView(null);
  showToast("Anda berhasil keluar.");
});

async function loadEmployees() {
  $("#employee-table").innerHTML =
    '<tr><td class="empty-cell" colspan="7">Memuat data...</td></tr>';

  const { data, error } = await supabaseClient
    .from("pegawai")
    .select("*")
    .order("nama", { ascending: true });

  if (error) {
    showError(error);

    $("#employee-table").innerHTML =
      '<tr><td class="empty-cell" colspan="7">Gagal memuat data.</td></tr>';

    return;
  }

  employees = data || [];
  populateDepartmentFilter();
  renderEmployees();
}

function populateDepartmentFilter() {
  const filter = $("#department-filter");
  const selected = filter.value;

  const departments = [
    ...new Set(
      employees
        .map((employee) => employee.departemen)
        .filter(Boolean)
    )
  ].sort((a, b) => a.localeCompare(b));

  filter.replaceChildren(
    new Option("Semua departemen", "")
  );

  departments.forEach((department) => {
    filter.add(
      new Option(department, department)
    );
  });

  if (departments.includes(selected)) {
    filter.value = selected;
  }
}

function renderEmployees() {
  const query = $("#search-input").value
    .trim()
    .toLocaleLowerCase("id");

  const department = $("#department-filter").value;
  const status = $("#status-filter").value;

  const filtered = employees.filter((employee) => {
    const haystack = [
      employee.nip,
      employee.nama,
      employee.departemen,
      employee.jabatan,
      employee.email || ""
    ]
      .join(" ")
      .toLocaleLowerCase("id");

    return (
      haystack.includes(query) &&
      (!department || employee.departemen === department) &&
      (!status || employee.status === status)
    );
  });

  const tbody = $("#employee-table");
  tbody.replaceChildren();

  if (filtered.length === 0) {
    const row = document.createElement("tr");
    const cell = document.createElement("td");

    cell.colSpan = 7;
    cell.className = "empty-cell";
    cell.textContent = employees.length
      ? "Tidak ada data yang cocok dengan pencarian."
      : "Belum ada data pegawai.";

    row.append(cell);
    tbody.append(row);
  } else {
    filtered.forEach((employee) => {
      tbody.append(createEmployeeRow(employee));
    });
  }

  $("#stat-total").textContent = employees.length;

  $("#stat-active").textContent =
    employees.filter(
      (employee) => employee.status === "Aktif"
    ).length;

  $("#stat-departments").textContent =
    new Set(
      employees
        .map((employee) => employee.departemen)
        .filter(Boolean)
    ).size;

  $("#stat-shown").textContent = filtered.length;

  $("#table-count").textContent =
    `Menampilkan ${filtered.length} dari ${employees.length} pegawai`;
}

function createCell(text) {
  const cell = document.createElement("td");
  cell.textContent = text || "—";
  return cell;
}

function createEmployeeRow(employee) {
  const row = document.createElement("tr");

  row.append(createCell(employee.nip));

  const nameCell = document.createElement("td");
  const nameWrap = document.createElement("div");
  nameWrap.className = "employee-name";

  const avatar = document.createElement("span");
  avatar.className = "employee-avatar";
  avatar.textContent =
    (employee.nama || "?")
      .charAt(0)
      .toUpperCase();

  const name = document.createElement("span");
  name.textContent = employee.nama;

  nameWrap.append(avatar, name);
  nameCell.append(nameWrap);

  row.append(nameCell);

  row.append(
    createCell(employee.departemen),
    createCell(employee.jabatan),
    createCell(employee.email)
  );

  const statusCell = document.createElement("td");
  const badge = document.createElement("span");

  badge.className =
    `badge badge-${employee.status}`;

  badge.textContent =
    employee.status || "—";

  statusCell.append(badge);
  row.append(statusCell);

  const actionCell = document.createElement("td");
  const actions = document.createElement("div");
  actions.className = "row-actions";

  const editButton =
    document.createElement("button");

  editButton.type = "button";
  editButton.className = "small-action";
  editButton.dataset.action = "edit";
  editButton.dataset.id = employee.id;
  editButton.textContent = "Edit";

  const deleteButton =
    document.createElement("button");

  deleteButton.type = "button";
  deleteButton.className =
    "small-action delete";

  deleteButton.dataset.action = "delete";
  deleteButton.dataset.id = employee.id;
  deleteButton.textContent = "Hapus";

  actions.append(editButton, deleteButton);
  actionCell.append(actions);
  row.append(actionCell);

  return row;
}

function openAddDialog() {
  employeeForm.reset();
  $("#employee-id").value = "";
  $("#dialog-title").textContent =
    "Tambah Pegawai";

  $("#save-button").textContent =
    "Simpan Pegawai";

  employeeDialog.showModal();
}

function openEditDialog(employee) {
  employeeForm.reset();

  $("#employee-id").value =
    employee.id;

  $("#nip").value =
    employee.nip;

  $("#nama").value =
    employee.nama;

  $("#departemen").value =
    employee.departemen;

  $("#jabatan").value =
    employee.jabatan;

  $("#email").value =
    employee.email || "";

  $("#status").value =
    employee.status;

  $("#dialog-title").textContent =
    "Edit Pegawai";

  $("#save-button").textContent =
    "Simpan Perubahan";

  employeeDialog.showModal();
}

$("#add-button").addEventListener(
  "click",
  openAddDialog
);

$("#close-dialog").addEventListener(
  "click",
  () => employeeDialog.close()
);

$("#cancel-dialog").addEventListener(
  "click",
  () => employeeDialog.close()
);

employeeForm.addEventListener(
  "submit",
  async (event) => {
    event.preventDefault();

    const id = $("#employee-id").value;

    const payload = {
      nip: $("#nip").value.trim(),
      nama: $("#nama").value.trim(),
      departemen:
        $("#departemen").value.trim(),
      jabatan:
        $("#jabatan").value.trim(),
      email:
        $("#email").value.trim() || null,
      status: $("#status").value
    };

    const saveButton =
      $("#save-button");

    saveButton.disabled = true;

    const result = id
      ? await supabaseClient
          .from("pegawai")
          .update(payload)
          .eq("id", id)
      : await supabaseClient
          .from("pegawai")
          .insert(payload);

    saveButton.disabled = false;

    if (result.error) {
      showError(result.error);
      return;
    }

    employeeDialog.close();

    showToast(
      id
        ? "Data pegawai berhasil diperbarui."
        : "Pegawai berhasil ditambahkan."
    );

    await loadEmployees();
  }
);

$("#employee-table").addEventListener(
  "click",
  async (event) => {
    const button =
      event.target.closest(
        "button[data-action]"
      );

    if (!button) return;

    const employee = employees.find(
      (item) =>
        item.id === button.dataset.id
    );

    if (!employee) return;

    if (button.dataset.action === "edit") {
      openEditDialog(employee);
      return;
    }

    if (button.dataset.action === "delete") {
      const confirmed =
        window.confirm(
          `Hapus data ${employee.nama}?`
        );

      if (!confirmed) return;

      const { error } =
        await supabaseClient
          .from("pegawai")
          .delete()
          .eq("id", employee.id);

      if (error) {
        showError(error);
        return;
      }

      showToast(
        "Data pegawai berhasil dihapus."
      );

      await loadEmployees();
    }
  }
);

$("#search-input").addEventListener(
  "input",
  renderEmployees
);

$("#department-filter").addEventListener(
  "change",
  renderEmployees
);

$("#status-filter").addEventListener(
  "change",
  renderEmployees
);

async function startApp() {
  const { data, error } =
    await supabaseClient.auth.getSession();

  if (error) {
    showError(error);
    return;
  }

  setSignedInView(
    data.session?.user || null
  );

  supabaseClient.auth.onAuthStateChange(
    (_event, session) => {
      setSignedInView(
        session?.user || null
      );
    }
  );
}

startApp();