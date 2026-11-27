<style>
html,
body {
  background: #fff !important;
  color: #111 !important;
}

@page {
  size: A4;
  margin: 3cm 3cm 2.5cm 4cm;
  background: #fff;

  @bottom-center {
    content: "— " counter(page) " —";
    color: #333;
    font-family: "Times New Roman", serif;
    font-size: 10pt;
  }
}

@page:first {
  counter-reset: page 0;

  @bottom-center {
    content: none;
  }
}

@media print {
  html,
  body {
    background: #fff !important;
    color: #111 !important;
    font-family: "Times New Roman", serif;
    font-size: 12pt;
    line-height: 1.5;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }

  h1,
  h2,
  h3 {
    color: #111;
    break-after: avoid-page;
    page-break-after: avoid;
  }

  body > h1 {
    break-before: page;
    page-break-before: always;
  }

  h1 {
    text-align: center;
    font-size: 14pt;
  }

  h2 {
    font-size: 12pt;
  }

  p {
    text-align: justify;
    orphans: 3;
    widows: 3;
  }

  table {
    width: 100%;
    border-collapse: collapse;
    break-inside: auto;
    page-break-inside: auto;
  }

  thead {
    display: table-header-group;
  }

  tr {
    break-inside: avoid;
    page-break-inside: avoid;
  }

  th,
  td {
    border: 1px solid #555;
    padding: 5px 7px;
    color: #111;
    background: #fff !important;
  }

  pre {
    white-space: pre-wrap;
    overflow-wrap: anywhere;
  }

  a {
    color: #111;
    text-decoration: none;
  }

  hr {
    display: none;
  }

  div[style*="page-break-after"] {
    break-after: page;
    page-break-after: always;
  }
}
</style>

<div align="center">
<br><br><br>
<h1>LAPORAN TUGAS INDIVIDU</h1>
<h2>SISTEM INFORMASI KEPEGAWAIAN STAFFLY</h2>
<p><strong>BERBASIS WEB DENGAN GITHUB, NETLIFY, DAN SUPABASE</strong></p>
<br>
<p>Disusun untuk memenuhi tugas mata kuliah<br><strong>CLOUD COMPUTING</strong></p>
<br><br>
<p><strong>Disusun oleh</strong></p>
<p>Hendrikus Karlo<br>248111003<br>Teknologi Informasi — Kelas A (Angkatan 6)</p>
<br>
<p><strong>Dosen Pengampu</strong><br>JAMES ADAM SEO, S.Kom., M.Kom.</p>
<br><br>
<p><strong>UNIVERSITAS CITRA BANGSA</strong><br>Tahun Akademik 2026/2027</p>
</div>

<div style="page-break-after: always;"></div>

---

# LEMBAR PENGESAHAN

Laporan tugas individu dengan judul **“Sistem Informasi Kepegawaian Staffly Berbasis Web dengan GitHub, Netlify, dan Supabase”** ini disusun oleh:

| Keterangan | Identitas |
|---|---|
| Nama | Hendrikus Karlo |
| NIM | 248111003 |
| Program Studi | Teknologi Informasi |
| Kelas | A (Angkatan 6) |
| Mata Kuliah | Cloud Computing |

Laporan ini disusun untuk memenuhi tugas individu mata kuliah Cloud Computing di Universitas Citra Bangsa pada Tahun Akademik 2026/2027.

| Mengetahui, | Disusun oleh, |
|---|---|
| Dosen Pengampu | Mahasiswa |
|  |  |
|  |  |
| **JAMES ADAM SEO, S.Kom., M.Kom.** | **Hendrikus Karlo** |
| Tanggal: __________________ | Tanggal: __________________ |

<div style="page-break-after: always;"></div>

---

# PERNYATAAN KEASLIAN

Saya menyatakan bahwa laporan dan proyek ini disusun sebagai tugas individu mata kuliah Cloud Computing. Materi dari dokumentasi atau sumber lain dicantumkan pada bagian daftar pustaka.

- Nama: Hendrikus Karlo
- NIM: 248111003
- Tanda tangan: __________________
- Tanggal: __________________

<div style="page-break-after: always;"></div>

---

# KATA PENGANTAR

Puji syukur ke hadirat Tuhan Yang Maha Esa karena atas rahmat-Nya laporan tugas individu berjudul **“Sistem Informasi Kepegawaian Staffly Berbasis Web dengan GitHub, Netlify, dan Supabase”** dapat disusun.

Laporan ini menjelaskan proses perancangan dan pengembangan aplikasi Sistem Informasi Kepegawaian. Aplikasi dibuat dengan HTML, CSS, dan JavaScript menggunakan Visual Studio Code. Source code disimpan serta dikelola riwayat perubahannya melalui GitHub. Netlify digunakan untuk deployment dan hosting website. Supabase digunakan sebagai layanan backend cloud yang menyediakan database PostgreSQL dan autentikasi pengguna.

Dengan demikian, proyek ini menggabungkan proses pengembangan, pengelolaan source code, publikasi website, dan pengelolaan data cloud dalam satu alur. Pengguna mengakses aplikasi Staffly melalui browser, sementara aplikasi mengambil atau mengubah data pada Supabase setelah pengguna masuk.

Penulis menyadari bahwa aplikasi ini masih memiliki ruang untuk dikembangkan. Kritik dan saran yang membangun sangat diharapkan. Semoga laporan ini dapat menjelaskan proses proyek secara runtut dan bermanfaat bagi pembaca.

Kupang, __________________ 2026

**Penulis,**

Hendrikus Karlo

<div style="page-break-after: always;"></div>

---

# ABSTRAK

Sistem Informasi Kepegawaian Staffly merupakan aplikasi web untuk mengelola data pegawai. Aplikasi menyediakan halaman login, dashboard, daftar pegawai, pencarian, filter, serta fungsi tambah, ubah, dan hapus data. Sistem dibuat menggunakan HTML, CSS, dan JavaScript dengan Visual Studio Code sebagai lingkungan pengembangan.

Source code dikelola menggunakan Git dan disimpan pada GitHub. GitHub juga menjadi sumber kode untuk proses deployment otomatis melalui Netlify. Netlify meng-host file website agar dapat diakses melalui browser menggunakan alamat publik. Supabase digunakan sebagai layanan cloud untuk autentikasi pengguna dan penyimpanan data pada database PostgreSQL.

Alur proyek dimulai dari penulisan dan pengujian kode di Visual Studio Code, dilanjutkan dengan commit dan push source code ke GitHub, kemudian deployment website melalui Netlify. Setelah website dibuka pengguna, JavaScript pada browser berkomunikasi dengan Supabase menggunakan Supabase client. Operasi terhadap data dibatasi oleh autentikasi dan Row Level Security (RLS).

Laporan ini membahas analisis kebutuhan, arsitektur sistem, alur kerja Git dan deployment, rancangan database, diagram, implementasi, keamanan, dan pengujian. Data yang digunakan untuk demonstrasi sebaiknya merupakan data fiktif. Jumlah pegawai harus diverifikasi dan disesuaikan agar memenuhi persyaratan minimal 50 data.

**Kata kunci:** Cloud Computing, Sistem Informasi Kepegawaian, Visual Studio Code, GitHub, Netlify, Supabase.

<div style="page-break-after: always;"></div>

---

# DAFTAR ISI

1. [Kata Pengantar](#kata-pengantar)
2. [Abstrak](#abstrak)
3. [BAB I — Pendahuluan](#bab-i-pendahuluan)
4. [BAB II — Landasan Teori](#bab-ii-landasan-teori)
5. [BAB III — Analisis dan Perancangan Sistem](#bab-iii-analisis-dan-perancangan-sistem)
6. [BAB IV — Implementasi dan Alur Kerja](#bab-iv-implementasi-dan-alur-kerja)
7. [BAB V — Pengujian](#bab-v-pengujian)
8. [BAB VI — Penutup](#bab-vi-penutup)
9. [Daftar Pustaka](#daftar-pustaka)
10. [Lampiran A — Perintah Git](#lampiran-a-perintah-git)
    - [Lampiran B — Query Verifikasi](#lampiran-b-query-verifikasi)
    - [Lampiran C — Keamanan dan Privasi](#lampiran-c-keamanan-dan-privasi)
    - [Lampiran D — Informasi Pengumpulan](#lampiran-d-informasi-pengumpulan)

> **Format cetak:** ukuran A4, latar halaman putih, dan nomor halaman otomatis di bagian bawah. Sampul tidak menampilkan nomor; halaman setelah sampul dimulai dari nomor 1. Fitur ini berlaku saat Markdown dirender lalu dicetak atau diekspor melalui perender yang mendukung CSS cetak.

<div style="page-break-after: always;"></div>

---

# BAB I PENDAHULUAN

## 1.1 Latar Belakang

Data pegawai merupakan informasi yang perlu disimpan dan dikelola secara teratur. Data seperti NIP, nama, departemen, jabatan, email, dan status kepegawaian dapat bertambah atau berubah. Apabila data hanya dikelola secara manual, pengguna dapat mengalami kesulitan saat mencari, memperbarui, atau memeriksa informasi.

Aplikasi berbasis web dapat menyediakan satu antarmuka untuk menampilkan dan mengelola data. Dalam proyek ini, aplikasi diberi nama **Staffly**. Pengguna membuka Staffly melalui browser. Data aplikasi disimpan pada layanan cloud sehingga tidak hanya bergantung pada file di komputer lokal.

Proyek ini menggunakan beberapa layanan yang memiliki peran berbeda. Visual Studio Code digunakan untuk menulis dan mengembangkan kode. Git digunakan untuk mengelola riwayat perubahan. GitHub digunakan untuk menyimpan repository source code. Netlify menggunakan repository tersebut sebagai sumber deployment website. Supabase menyediakan database PostgreSQL dan autentikasi pengguna.

Keterhubungan layanan tersebut menjadi contoh penerapan alur pengembangan aplikasi cloud. Source code yang diperbarui di VS Code dapat dikirim ke GitHub. Setelah perubahan dikirim, Netlify dapat membangun dan menerbitkan versi website terbaru. Website yang sudah terbit berkomunikasi dengan Supabase untuk melakukan autentikasi dan operasi data.

## 1.2 Identifikasi Masalah

1. Informasi pegawai perlu disimpan dalam struktur yang teratur.
2. Pengguna memerlukan fitur pencarian dan filter data.
3. Perubahan data perlu tersimpan di database, bukan hanya di tampilan browser.
4. Aplikasi perlu dapat dibuka melalui internet.
5. Source code dan riwayat perubahannya perlu dikelola.
6. Akses ke data perlu dibatasi menggunakan autentikasi dan kebijakan database.

## 1.3 Rumusan Masalah

1. Bagaimana membuat aplikasi web untuk mengelola data pegawai?
2. Bagaimana menggunakan Git dan GitHub untuk menyimpan source code serta riwayat perubahan?
3. Bagaimana menghubungkan GitHub dengan Netlify untuk deployment website?
4. Bagaimana menghubungkan aplikasi Staffly dengan database PostgreSQL dan layanan autentikasi Supabase?
5. Bagaimana menguji fungsi aplikasi dan memastikan jumlah data pegawai minimal 50?

## 1.4 Tujuan

1. Membuat aplikasi Sistem Informasi Kepegawaian berbasis web.
2. Menggunakan Visual Studio Code untuk menulis dan mengembangkan kode.
3. Menggunakan GitHub untuk menyimpan source code dan mengelola perubahan.
4. Menggunakan Netlify untuk deployment dan hosting website.
5. Menggunakan Supabase untuk autentikasi dan penyimpanan data cloud.
6. Menyediakan fungsi untuk membaca, mencari, memfilter, menambah, mengubah, dan menghapus data pegawai.
7. Membuat dokumentasi berupa diagram, laporan, dan presentasi.

## 1.5 Manfaat

### 1.5.1 Bagi mahasiswa

- Memahami alur pengembangan aplikasi web.
- Mempraktikkan penggunaan Git dan GitHub.
- Memahami hubungan antara repository dan deployment otomatis.
- Mempraktikkan koneksi aplikasi frontend ke database cloud.
- Memahami autentikasi dan Row Level Security.

### 1.5.2 Bagi pengguna aplikasi

- Melihat daftar data pegawai melalui browser.
- Mencari data pegawai berdasarkan informasi tertentu.
- Memfilter pegawai berdasarkan departemen dan status.
- Mengelola data setelah pengguna berhasil login.

## 1.6 Batasan Masalah

1. Aplikasi merupakan proyek pembelajaran dan demonstrasi.
2. Antarmuka dibuat dengan HTML, CSS, dan JavaScript.
3. Visual Studio Code digunakan sebagai editor dan lingkungan pengembangan.
4. Git dan GitHub digunakan untuk pengelolaan source code.
5. Netlify digunakan untuk deployment dan hosting file website.
6. Supabase digunakan sebagai layanan autentikasi dan database PostgreSQL.
7. Fitur yang tersedia meliputi login, logout, dashboard, pencarian, filter, tambah, ubah, dan hapus data.
8. Sistem belum mencakup penggajian, absensi, cuti, penilaian, atau manajemen berkas.
9. Sistem belum memiliki pembagian role organisasi yang lengkap.
10. Data demo sebaiknya fiktif dan tidak berisi informasi pegawai sungguhan.

## 1.7 Informasi Proyek

| Keterangan | Nilai |
|---|---|
| Nama aplikasi | Staffly — Sistem Informasi Kepegawaian |
| Bentuk aplikasi | Aplikasi web |
| Editor | Visual Studio Code |
| Bahasa antarmuka | HTML, CSS, JavaScript |
| Version control | Git |
| Repository source code | GitHub |
| Deployment dan hosting | Netlify |
| Database cloud | Supabase PostgreSQL |
| Autentikasi | Supabase Auth |
| URL aplikasi | [https://sistem-informasi-kepegawaian-k3w7.netlify.app/](https://sistem-informasi-kepegawaian-k3w7.netlify.app/) |
| Data login uji | Disimpan secara privat, tidak dicantumkan dalam laporan publik |

---

# BAB II LANDASAN TEORI

## 2.1 Cloud Computing

Cloud computing adalah pemanfaatan sumber daya komputasi melalui jaringan internet. Pada proyek ini, layanan cloud digunakan untuk menyimpan data, mengelola autentikasi, dan menyajikan website kepada pengguna.

Cloud tidak berarti semua komponen berada di satu layanan. Proyek ini menggunakan layanan berbeda sesuai fungsinya:

- GitHub menyimpan source code.
- Netlify menyajikan file website.
- Supabase menyimpan data dan mengelola autentikasi.
- Browser pengguna menjalankan tampilan aplikasi.

## 2.2 Visual Studio Code

Visual Studio Code adalah editor kode yang digunakan untuk membuat dan mengubah file proyek, seperti:

- `index.html`
- `assets/css/style.css`
- `assets/js/app.js`
- `assets/js/supabase-client.js`
- file SQL dan dokumentasi

Visual Studio Code juga dapat digunakan bersama terminal, ekstensi Git, dan ekstensi Live Server. Kode yang ditulis di VS Code tidak otomatis berada di GitHub; perubahan harus disimpan, di-commit, lalu di-push menggunakan Git atau fitur GitHub di editor.

## 2.3 Git

Git adalah sistem version control untuk merekam perubahan file. Perintah dasar yang digunakan dalam proyek meliputi:

- `git status` untuk melihat perubahan.
- `git add` untuk memilih file yang akan dicatat.
- `git commit` untuk menyimpan snapshot perubahan di komputer.
- `git push` untuk mengirim commit ke repository GitHub.
- `git pull` untuk mengambil perubahan dari repository.

Git bekerja secara lokal pada folder proyek, sedangkan GitHub menyediakan repository jarak jauh.

## 2.4 GitHub

GitHub adalah layanan untuk menyimpan repository Git secara daring. Pada proyek ini GitHub digunakan untuk:

1. Menyimpan source code di repository.
2. Menyimpan riwayat perubahan.
3. Menghubungkan source code dengan Netlify.
4. Membantu pemulihan versi kode jika terjadi kesalahan.
5. Menjadi tempat kolaborasi jika proyek dikembangkan bersama.

## 2.5 Netlify

Netlify adalah layanan hosting dan deployment website. Netlify dapat dihubungkan dengan repository GitHub. Setelah integrasi dibuat, Netlify dapat mengambil perubahan dari branch yang dipilih, menjalankan proses build jika diperlukan, lalu menerbitkan hasilnya sebagai website.

Untuk proyek statis HTML, CSS, dan JavaScript sederhana, proses build biasanya tidak memerlukan framework. Folder publikasi umumnya adalah root repository atau folder yang dipilih saat konfigurasi Netlify.

Netlify berperan menyajikan file frontend. Netlify bukan database pada proyek ini.

## 2.6 Website Staffly dan Browser

Staffly adalah aplikasi yang dibuka pengguna melalui browser. Browser memuat HTML, CSS, dan JavaScript dari Netlify. JavaScript berjalan pada browser dan berkomunikasi dengan layanan Supabase.

Browser adalah tempat antarmuka digunakan, bukan tempat database utama proyek disimpan. Perubahan data yang berhasil akan dikirim ke Supabase.

## 2.7 Supabase

Supabase merupakan layanan backend cloud yang pada proyek ini menyediakan:

- **PostgreSQL Database** untuk menyimpan data pegawai.
- **Supabase Auth** untuk pendaftaran, login, sesi, dan logout.
- **Data API** untuk akses database dari Supabase client.
- **Row Level Security** untuk mengatur akses terhadap tabel.

## 2.8 PostgreSQL

PostgreSQL adalah sistem manajemen basis data relasional. Data pegawai disimpan dalam tabel `pegawai`. Setiap baris menyimpan informasi satu pegawai, sedangkan setiap kolom mewakili atribut tertentu.

## 2.9 Row Level Security

Row Level Security atau RLS digunakan untuk menerapkan kebijakan akses pada tabel. RLS harus aktif dan policy harus sesuai dengan kebutuhan.

Policy yang hanya membatasi akses ke role `authenticated` dapat digunakan untuk demo pembelajaran, tetapi tidak otomatis membatasi setiap pengguna hanya pada data miliknya. Untuk penggunaan nyata, kebijakan perlu disesuaikan dengan role, organisasi, atau hak akses yang spesifik.

---

# BAB III ANALISIS DAN PERANCANGAN SISTEM

## 3.1 Gambaran Umum Sistem

Sistem memiliki dua alur utama:

### A. Alur pengembangan dan publikasi

```text
Pengembang menulis kode di VS Code
                  ↓
Perubahan diuji secara lokal
                  ↓
Perubahan dicatat dengan Git
                  ↓
Commit dikirim ke GitHub
                  ↓
Netlify mengambil perubahan dari GitHub
                  ↓
Netlify menerbitkan website Staffly
```

### B. Alur penggunaan website dan data

```text
Pengguna membuka URL Staffly melalui browser
                  ↓
Browser memuat frontend dari Netlify
                  ↓
Pengguna login melalui Supabase Auth
                  ↓
JavaScript aplikasi meminta data ke Supabase
                  ↓
Supabase memeriksa autentikasi dan RLS
                  ↓
Database mengirim hasil yang diizinkan
                  ↓
Browser menampilkan atau memperbarui data pegawai
```

## 3.2 Peran Setiap Komponen

| Komponen | Peran | Yang disimpan atau dilakukan |
|---|---|---|
| Visual Studio Code | Menulis dan mengembangkan aplikasi | File HTML, CSS, JavaScript, SQL, dan laporan |
| Git | Merekam perubahan secara lokal | Riwayat versi dan commit |
| GitHub | Menyimpan repository secara daring | Source code dan commit yang di-push |
| Netlify | Deployment dan hosting | Menyajikan file website kepada browser |
| Browser | Menampilkan serta menjalankan aplikasi | Menjalankan HTML, CSS, dan JavaScript |
| Supabase Auth | Autentikasi pengguna | Akun dan sesi pengguna |
| Supabase PostgreSQL | Database aplikasi | Tabel dan data pegawai |
| Supabase Data API/client | Jalur komunikasi aplikasi ke database | Permintaan baca dan perubahan data |

## 3.3 Aktor Sistem

| Aktor | Deskripsi |
|---|---|
| Pengembang | Menulis kode, menguji, mengelola Git, dan memperbarui repository |
| Pengguna terautentikasi | Login dan menggunakan fungsi aplikasi |
| GitHub | Menyimpan source code dan menerima commit |
| Netlify | Mengambil source code dan menerbitkan website |
| Supabase Auth | Memverifikasi akun dan menyediakan sesi |
| Supabase Database | Menyimpan dan melayani permintaan data pegawai |

## 3.4 Kebutuhan Fungsional

| Kode | Kebutuhan |
|---|---|
| F-01 | Pengguna dapat login dengan akun terdaftar |
| F-02 | Pengguna dapat mendaftar jika fungsi pendaftaran diaktifkan |
| F-03 | Pengguna dapat logout |
| F-04 | Sistem menampilkan dashboard setelah login |
| F-05 | Sistem mengambil dan menampilkan data pegawai dari Supabase |
| F-06 | Pengguna dapat mencari berdasarkan NIP, nama, departemen, jabatan, atau email |
| F-07 | Pengguna dapat memfilter berdasarkan departemen |
| F-08 | Pengguna dapat memfilter berdasarkan status |
| F-09 | Pengguna dapat menambahkan data pegawai |
| F-10 | Pengguna dapat mengubah data pegawai |
| F-11 | Pengguna dapat menghapus data setelah konfirmasi |
| F-12 | Sistem menampilkan jumlah pegawai, pegawai aktif, departemen, dan jumlah hasil |
| F-13 | Pengembang dapat mengirim perubahan source code ke GitHub |
| F-14 | Netlify dapat menerbitkan website dari repository yang terhubung |

## 3.5 Kebutuhan Nonfungsional

| Aspek | Kebutuhan |
|---|---|
| Akses | Aplikasi dapat dibuka melalui browser dan koneksi internet |
| Antarmuka | Tampilan dapat digunakan pada desktop dan layar kecil |
| Version control | Perubahan source code dapat dicatat dengan Git |
| Hosting | Website dapat diakses melalui URL Netlify |
| Database | Data disimpan pada Supabase PostgreSQL |
| Autentikasi | Operasi database mensyaratkan sesi pengguna yang valid |
| Keamanan | RLS aktif dan tidak ada secret key di frontend |
| Privasi | Data demonstrasi tidak menggunakan data pribadi nyata |
| Ketersediaan | Penggunaan aplikasi bergantung pada ketersediaan koneksi dan layanan cloud |

## 3.6 Rancangan Alur Pengembangan dan Deployment

1. Pengembang membuka folder proyek di Visual Studio Code.
2. Pengembang membuat atau mengubah file aplikasi.
3. Pengembang menjalankan aplikasi secara lokal untuk memeriksa tampilan dan fungsi.
4. Git digunakan untuk melihat perubahan dan membuat commit.
5. Commit dikirim ke GitHub melalui `git push`.
6. Repository GitHub menjadi sumber deployment Netlify.
7. Netlify mendeteksi commit baru pada branch yang dikonfigurasi.
8. Netlify menerbitkan versi website yang diperbarui.
9. Pengguna membuka URL Netlify melalui browser.

## 3.7 Flowchart Sistem

```mermaid
flowchart TD
    A([Mulai pengembangan]) --> B[Menulis atau mengubah kode di VS Code]
    B --> C[Menguji aplikasi secara lokal]
    C --> D{Kode sudah sesuai?}
    D -- Tidak --> B
    D -- Ya --> E[Periksa perubahan dengan Git]
    E --> F[Git add dan Git commit]
    F --> G[Git push ke GitHub]
    G --> H{Push berhasil?}
    H -- Tidak --> I[Periksa koneksi, branch, atau konflik]
    I --> E
    H -- Ya --> J[Netlify membaca repository GitHub]
    J --> K[Netlify melakukan deployment]
    K --> L[Website Staffly tersedia melalui URL]
    L --> M[Pengguna membuka website melalui browser]
    M --> N{Pengguna memiliki sesi login?}
    N -- Tidak --> O[Login melalui Supabase Auth]
    O --> P{Login berhasil?}
    P -- Tidak --> O
    P -- Ya --> Q[Browser meminta data ke Supabase]
    N -- Ya --> Q
    Q --> R[Supabase memeriksa policy RLS]
    R --> S[Tampilkan data yang diizinkan]
    S --> T{Operasi yang dipilih}
    T -- Cari/filter --> U[Tampilkan hasil yang sesuai]
    U --> S
    T -- Tambah/edit/hapus --> V[Kirim operasi ke Supabase]
    V --> R
    T -- Logout --> W[Akhiri sesi]
    W --> X([Selesai])
```

## 3.8 Use Case Diagram

```mermaid
flowchart LR
    Pengembang["Pengembang"]
    Pengguna["Pengguna terautentikasi"]

    subgraph Dev["Alur Pengembangan"]
        UC1(["Menulis kode di VS Code"])
        UC2(["Menguji aplikasi lokal"])
        UC3(["Mencatat perubahan dengan Git"])
        UC4(["Push source code ke GitHub"])
        UC5(["Memicu deployment Netlify"])
    end

    subgraph App["Sistem Staffly"]
        UC6(["Login"])
        UC7(["Melihat dashboard"])
        UC8(["Melihat daftar pegawai"])
        UC9(["Mencari dan memfilter pegawai"])
        UC10(["Menambah pegawai"])
        UC11(["Mengubah pegawai"])
        UC12(["Menghapus pegawai"])
        UC13(["Logout"])
    end

    Pengembang --> UC1
    Pengembang --> UC2
    Pengembang --> UC3
    Pengembang --> UC4
    Pengembang --> UC5

    Pengguna --> UC6
    Pengguna --> UC7
    Pengguna --> UC8
    Pengguna --> UC9
    Pengguna --> UC10
    Pengguna --> UC11
    Pengguna --> UC12
    Pengguna --> UC13
```

## 3.9 Activity Diagram Penggunaan Aplikasi

```mermaid
flowchart TD
    A([Mulai]) --> B[Pengguna membuka URL Staffly]
    B --> C[Browser memuat website dari Netlify]
    C --> D{Sesi login tersedia?}

    D -- Tidak --> E[Pengguna mengisi email dan password]
    E --> F[Supabase Auth memeriksa kredensial]
    F --> G{Kredensial valid?}
    G -- Tidak --> H[Tampilkan pesan kesalahan]
    H --> E
    G -- Ya --> I[Tampilkan dashboard]

    D -- Ya --> I
    I --> J[Browser meminta daftar pegawai]
    J --> K[Supabase memeriksa autentikasi dan RLS]
    K --> L[Tampilkan data pegawai yang diizinkan]
    L --> M{Pilih aktivitas}

    M -- Cari --> N[Masukkan kata kunci]
    N --> O[Tampilkan hasil pencarian]
    O --> L

    M -- Filter --> P[Pilih departemen atau status]
    P --> Q[Tampilkan hasil filter]
    Q --> L

    M -- Tambah --> R[Isi formulir pegawai]
    M -- Edit --> S[Pilih pegawai dan ubah formulir]
    R --> T[Validasi formulir]
    S --> T
    T --> U{Data valid?}
    U -- Tidak --> R
    U -- Ya --> V[Kirim perubahan ke Supabase]
    V --> K

    M -- Hapus --> W[Pilih pegawai dan konfirmasi]
    W --> X{Penghapusan dikonfirmasi?}
    X -- Tidak --> L
    X -- Ya --> Y[Kirim permintaan hapus ke Supabase]
    Y --> K

    M -- Logout --> Z[Akhiri sesi melalui Supabase Auth]
    Z --> AA[Tampilkan halaman login]
    AA --> AB([Selesai])
```

## 3.10 Sequence Diagram Pengembangan dan Deployment

```mermaid
sequenceDiagram
    actor Pengembang
    participant VS as Visual Studio Code
    participant Git as Git lokal
    participant GH as GitHub
    participant Netlify
    participant Browser as Browser pengguna

    Pengembang->>VS: Membuat atau mengubah file
    VS-->>Pengembang: Menampilkan file dan perubahan
    Pengembang->>VS: Menjalankan pengujian lokal
    Pengembang->>Git: git add dan git commit
    Git-->>Pengembang: Commit tersimpan di komputer
    Pengembang->>GH: git push
    GH-->>Netlify: Memberi tahu adanya perubahan repository
    Netlify->>GH: Mengambil branch yang dikonfigurasi
    Netlify->>Netlify: Menjalankan deployment
    Netlify-->>Browser: Menyajikan website Staffly
    Browser-->>Pengguna: Menampilkan aplikasi
```

## 3.11 Sequence Diagram Aplikasi dan Supabase

```mermaid
sequenceDiagram
    actor Pengguna
    participant Browser as Browser/Staffly
    participant Auth as Supabase Auth
    participant API as Supabase Data API
    participant DB as PostgreSQL

    Pengguna->>Browser: Membuka URL Staffly
    Browser-->>Pengguna: Menampilkan halaman login
    Pengguna->>Browser: Mengisi email dan password
    Browser->>Auth: Mengirim permintaan login
    Auth-->>Browser: Mengembalikan hasil dan sesi

    Browser->>API: Meminta daftar pegawai dengan sesi
    API->>DB: Membaca tabel pegawai
    DB-->>API: Mengembalikan baris yang diizinkan
    API-->>Browser: Mengirim data pegawai
    Browser-->>Pengguna: Menampilkan dashboard dan tabel

    Pengguna->>Browser: Menambah atau mengubah data
    Browser->>API: Mengirim INSERT atau UPDATE
    API->>DB: Memeriksa policy dan menjalankan operasi
    DB-->>API: Mengembalikan hasil
    API-->>Browser: Mengirim status operasi
    Browser-->>Pengguna: Menampilkan tabel terbaru

    Pengguna->>Browser: Memilih logout
    Browser->>Auth: Mengakhiri sesi
    Auth-->>Browser: Mengonfirmasi logout
    Browser-->>Pengguna: Menampilkan halaman login
```

## 3.12 ERD

```mermaid
erDiagram
    PEGAWAI {
        uuid id PK
        string nip UK
        string nama
        string departemen
        string jabatan
        string email
        string status
        timestamp created_at
    }
```

Autentikasi pengguna dikelola oleh Supabase Auth. Pada rancangan tabel ini, tabel `pegawai` menjadi tabel data utama. Tabel `pegawai` tidak memiliki foreign key ke tabel akun Auth, sehingga ERD aplikasi hanya memperlihatkan entitas pegawai.

## 3.13 Rancangan Tabel Pegawai

| Kolom | Tipe | Aturan | Keterangan |
|---|---|---|---|
| `id` | UUID | Primary key, nilai default UUID | Identitas unik baris pegawai |
| `nip` | Text | Wajib dan unik | Nomor induk pegawai |
| `nama` | Text | Wajib | Nama pegawai |
| `departemen` | Text | Wajib | Departemen pegawai |
| `jabatan` | Text | Wajib | Jabatan pegawai |
| `email` | Text | Opsional | Email pegawai |
| `status` | Text | Wajib | Aktif, Cuti, atau Nonaktif |
| `created_at` | Timestamptz | Default waktu saat ini | Waktu pembuatan data |

---

# BAB IV IMPLEMENTASI DAN ALUR KERJA

## 4.1 Struktur Folder Proyek

```text
Sistem_Kepegawaian/
├── index.html
├── README.md
├── assets/
│   ├── css/
│   │   └── style.css
│   └── js/
│       ├── app.js
│       └── supabase-client.js
├── supabase/
│   ├── schema.sql
│   └── seed.sql
├── laporan/
│   ├── laporan.md
│   └── diagram/
└── dokumentasi/
    ├── panduan-menjalankan.md
    ├── pengujian.md
    └── screenshot/
```

## 4.2 Implementasi di Visual Studio Code

Visual Studio Code digunakan untuk:

1. Membuka folder proyek.
2. Membuat file HTML, CSS, JavaScript, SQL, dan dokumentasi.
3. Mengembangkan tampilan halaman.
4. Menulis fungsi aplikasi.
5. Menguji aplikasi menggunakan Live Server.
6. Menjalankan perintah Git melalui terminal.
7. Memperbaiki kesalahan berdasarkan Console browser.

Folder proyek yang sudah dibuka di VS Code merupakan salinan kerja lokal. Perubahan pada file lokal belum otomatis terkirim ke GitHub sampai dilakukan commit dan push.

## 4.3 Perintah Git melalui Terminal VS Code

Perintah berikut adalah contoh alur pada Windows PowerShell. Jalankan dari terminal pada folder utama proyek.

### 4.3.1 Memeriksa status

```powershell
git status
```

Perintah ini menunjukkan file yang berubah, file baru, atau commit yang belum dikirim.

### 4.3.2 Menambahkan perubahan

```powershell
git add .
```

Perintah ini menyiapkan perubahan file untuk commit. Pastikan secret key, password, file lokal yang tidak diperlukan, dan data pribadi tidak ikut ditambahkan.

### 4.3.3 Membuat commit

```powershell
git commit -m "Membuat aplikasi sistem informasi kepegawaian"
```

Commit mencatat satu kelompok perubahan pada riwayat Git lokal.

### 4.3.4 Mengirim perubahan ke GitHub

```powershell
git push
```

Jika branch lokal belum dihubungkan ke branch GitHub, perintah awal dapat berupa:

```powershell
git push -u origin main
```

Gunakan nama branch yang benar untuk repository. Contoh di atas memakai `main`; jika branch repository berbeda, sesuaikan nama branch tersebut.

### 4.3.5 Alur singkat setelah melakukan perubahan

Setiap kali file diubah, alur umumnya:

```powershell
git status
git add .
git commit -m "Jelaskan perubahan yang dilakukan"
git push
```

Jika repository belum terhubung, alamat repository remote harus diatur terlebih dahulu. Contoh:

```powershell
git remote add origin https://github.com/USERNAME/NAMA-REPOSITORY.git
```

Ganti `USERNAME` dan `NAMA-REPOSITORY` dengan alamat repository Anda. Jangan menjalankan perintah tersebut jika remote `origin` sudah ada. Periksa remote dengan:

```powershell
git remote -v
```

## 4.4 Hubungan VS Code dan GitHub

GitHub dapat digunakan dari VS Code melalui dua cara:

1. **Terminal Git**: menjalankan `git status`, `git add`, `git commit`, dan `git push`.
2. **Panel Source Control**: menggunakan ikon Source Control di VS Code untuk melihat perubahan, membuat commit, dan melakukan sync/push setelah repository dikonfigurasi.

GitHub bukan tempat untuk mengedit aplikasi secara langsung pada alur utama proyek ini. Pengembang mengubah file di folder lokal menggunakan VS Code, lalu mengirim perubahan ke GitHub.

## 4.5 Hubungan GitHub dan Netlify

Netlify dihubungkan dengan repository GitHub. Pengaturan umumnya meliputi:

1. Memilih repository GitHub yang berisi source code.
2. Memilih branch produksi, misalnya `main`.
3. Mengatur perintah build jika proyek memerlukannya.
4. Mengatur folder publikasi.
5. Menjalankan deployment awal.

Untuk proyek statis HTML, CSS, dan JavaScript tanpa proses build framework, pengaturan build command biasanya dapat dikosongkan. Folder publikasi ditetapkan sesuai lokasi `index.html`; pada struktur proyek ini, `index.html` berada di root proyek sehingga folder publikasi perlu diarahkan ke root sesuai pilihan yang tersedia di Netlify.

Setelah integrasi berjalan, alur pembaruan umumnya:

```text
Simpan file di VS Code
→ git add
→ git commit
→ git push ke GitHub
→ Netlify mendeteksi commit
→ Netlify men-deploy versi baru
→ Website diperbarui
```

Nama branch produksi harus sama dengan branch yang dikonfigurasi pada Netlify.

## 4.6 Hubungan Website Staffly dengan Supabase

Saat pengguna mengakses URL Netlify:

1. Browser meminta file website dari Netlify.
2. Browser memuat HTML, CSS, dan JavaScript Staffly.
3. Library Supabase JavaScript client dimuat.
4. `supabase-client.js` membuat koneksi menggunakan Project URL dan publishable key.
5. Pengguna login melalui Supabase Auth.
6. JavaScript aplikasi meminta data dari Supabase Data API.
7. Supabase memeriksa autentikasi dan policy RLS.
8. Database mengembalikan data yang diizinkan.
9. Browser menampilkan data.

Netlify tidak mengirimkan data pegawai sebagai database. Database tetap berada di Supabase.

## 4.7 Konfigurasi Supabase

Database berisi tabel `public.pegawai`. Kolom data meliputi `id`, `nip`, `nama`, `departemen`, `jabatan`, `email`, `status`, dan `created_at`.

Supabase Auth digunakan untuk login. RLS perlu diaktifkan pada tabel. Publishable key digunakan pada browser dengan policy yang benar. **Secret key atau service role key tidak boleh dimasukkan ke file frontend.**

Untuk penggunaan nyata, policy demo yang memberikan hak CRUD kepada semua pengguna terautentikasi perlu diperketat. Akun login saja belum cukup untuk membatasi setiap pengguna pada data tertentu.

## 4.8 Fitur Aplikasi

### 4.8.1 Login

Pengguna masuk menggunakan akun yang tersedia di Supabase Auth.

### 4.8.2 Dashboard

Dashboard menampilkan ringkasan total pegawai, pegawai aktif, jumlah departemen, dan jumlah data hasil pencarian atau filter.

### 4.8.3 Data Pegawai

Tabel menampilkan data pegawai yang diperoleh dari Supabase.

### 4.8.4 Pencarian dan filter

Pengguna dapat mencari data pegawai dan membatasi daftar berdasarkan departemen atau status.

### 4.8.5 Tambah dan edit

Formulir digunakan untuk mengisi atau mengubah informasi pegawai. Data yang valid dikirim ke database.

### 4.8.6 Hapus

Pengguna memilih data, mengonfirmasi tindakan, lalu aplikasi mengirim permintaan penghapusan ke Supabase.

### 4.8.7 Logout

Logout mengakhiri sesi Supabase Auth dan mengembalikan aplikasi ke halaman login.

## 4.9 Data Pegawai

Persyaratan tugas meminta minimal 50 data pegawai. Jumlah data harus dibuktikan dengan pemeriksaan database, bukan hanya perkiraan dari tampilan.

Query pemeriksaan:

```sql
select count(*) as jumlah_pegawai
from public.pegawai;
```

Pada screenshot aplikasi yang ditinjau selama pengerjaan, dashboard sempat menampilkan **48 pegawai**. Oleh sebab itu, jumlah data saat pengumpulan perlu diperiksa ulang. Data hanya dinyatakan memenuhi ketentuan jika hasil query menunjukkan **50 atau lebih**.

Gunakan data fiktif untuk demonstrasi. Jangan memasukkan informasi personal pegawai sungguhan ke repository publik atau situs yang dapat diakses umum.

## 4.10 Screenshot Aplikasi

Screenshot belum tersedia pada folder `dokumentasi/screenshot/`. Agar laporan tetap dapat dibaca tanpa gambar rusak, bukti yang perlu dilampirkan dicatat pada tabel berikut. Tambahkan hasil tangkapan layar asli sebelum pengumpulan.

| No. | Bukti yang perlu dilampirkan | Nama file yang disarankan |
|---:|---|---|
| 1 | Halaman login | `login.png` |
| 2 | Dashboard Staffly | `dashboard.png` |
| 3 | Tabel data pegawai | `data-pegawai.png` |
| 4 | Form tambah atau edit pegawai | `form-pegawai.png` |
| 5 | Hasil pencarian dan filter | `pencarian-filter.png` |
| 6 | Tabel `pegawai` pada Supabase | `supabase-table.png` |
| 7 | Repository GitHub | `github-repository.png` |
| 8 | Deployment berhasil pada Netlify | `netlify-deployment.png` |

Simpan gambar pada `dokumentasi/screenshot/` dan cantumkan di bawah keterangan bukti terkait setelah tersedia.

---

# BAB V PENGUJIAN

## 5.1 Tujuan Pengujian

Pengujian dilakukan untuk memeriksa fungsi aplikasi dan alur publikasi. Pengujian mencakup:

- Tampilan website pada browser.
- Login dan logout.
- Navigasi dashboard dan data pegawai.
- Pencarian dan filter.
- Operasi tambah, ubah, dan hapus.
- Jumlah data pada Supabase.
- Alur push GitHub dan deployment Netlify.

## 5.2 Metode Pengujian

Pengujian fungsi aplikasi dilakukan secara black-box. Pengguna memberikan masukan melalui aplikasi dan membandingkan hasil aktual dengan hasil yang diharapkan.

Pengujian alur deployment dilakukan dengan mengubah file pada VS Code, melakukan commit dan push ke GitHub, kemudian memeriksa status deployment Netlify serta versi website yang terbit.

## 5.3 Tabel Pengujian Aplikasi

Hasil pengujian belum dicatat. Perbarui status hanya setelah setiap skenario benar-benar dijalankan.

| No. | Fungsi | Langkah Pengujian | Hasil yang Diharapkan | Status |
|---:|---|---|---|---|
| 1 | Membuka website | Buka URL Netlify | Website Staffly tampil | Belum diuji |
| 2 | Login valid | Masukkan akun terdaftar | Dashboard tampil | Belum diuji |
| 3 | Login tidak valid | Masukkan kredensial salah | Pesan kesalahan tampil | Belum diuji |
| 4 | Dashboard | Masuk ke aplikasi | Ringkasan pegawai tampil | Belum diuji |
| 5 | Navigasi pegawai | Klik Data Pegawai | Tampilan tabel terbuka | Belum diuji |
| 6 | Membaca data | Buka tabel pegawai | Data dari Supabase ditampilkan | Belum diuji |
| 7 | Pencarian | Masukkan NIP atau nama | Data yang cocok ditampilkan | Belum diuji |
| 8 | Filter departemen | Pilih satu departemen | Data departemen tersebut ditampilkan | Belum diuji |
| 9 | Filter status | Pilih status pegawai | Data dengan status tersebut ditampilkan | Belum diuji |
| 10 | Tambah data | Isi form dan simpan | Data baru tersimpan dan terlihat | Belum diuji |
| 11 | Validasi NIP | Masukkan NIP yang sudah digunakan | Database menolak NIP duplikat | Belum diuji |
| 12 | Edit data | Ubah salah satu informasi | Perubahan tersimpan dan tampil | Belum diuji |
| 13 | Membatalkan hapus | Batalkan konfirmasi hapus | Data tetap ada | Belum diuji |
| 14 | Hapus data | Konfirmasi penghapusan | Data terhapus dari tabel | Belum diuji |
| 15 | Logout | Klik Keluar dari aplikasi | Halaman login tampil | Belum diuji |
| 16 | Jumlah data | Jalankan query `count(*)` | Minimal 50 pegawai | Belum diuji |

## 5.4 Tabel Pengujian GitHub dan Netlify

| No. | Pengujian | Langkah | Hasil yang Diharapkan | Status |
|---:|---|---|---|---|
| 1 | Status Git | Jalankan `git status` | Perubahan file terlihat | Belum diuji |
| 2 | Commit | Jalankan `git add` dan `git commit` | Commit tercatat di Git lokal | Belum diuji |
| 3 | Push | Jalankan `git push` | Commit tampil di GitHub | Belum diuji |
| 4 | Deployment | Periksa deployment Netlify | Deployment selesai tanpa error | Belum diuji |
| 5 | Website terbaru | Buka URL Netlify setelah deployment | Perubahan terbaru terlihat | Belum diuji |

## 5.5 Verifikasi Jumlah Pegawai

Jalankan query berikut di Supabase SQL Editor:

```sql
select count(*) as jumlah_pegawai
from public.pegawai;
```

Catat hasil aktual:

| Pemeriksaan | Hasil |
|---|---|
| Jumlah pegawai | Belum diverifikasi |
| Apakah minimal 50? | Belum dapat dinyatakan |
| Tanggal pemeriksaan | Belum dicatat |

Screenshot sebelumnya memperlihatkan 48 pegawai. Jika hasil pemeriksaan terbaru masih 48 atau kurang, tambahkan data contoh hingga jumlah mencapai minimal 50 sebelum menyatakan persyaratan tugas terpenuhi.

## 5.6 Evaluasi Pengujian

Ringkasan hasil dan kendala belum tersedia. Lengkapi bagian ini setelah skenario pengujian dijalankan dan jumlah data diverifikasi.

---

# BAB VI PENUTUP

## 6.1 Kesimpulan

Sistem Informasi Kepegawaian Staffly dibuat sebagai aplikasi web untuk mengelola data pegawai. Aplikasi menyediakan halaman login, dashboard, tabel pegawai, pencarian, filter, tambah, ubah, hapus, dan logout.

Setiap teknologi memiliki fungsi yang berbeda. Visual Studio Code digunakan untuk mengembangkan kode. Git mencatat perubahan pada komputer lokal. GitHub menyimpan repository source code secara daring. Netlify menerbitkan file aplikasi sebagai website yang dapat dibuka melalui browser. Supabase menyediakan autentikasi cloud dan database PostgreSQL.

Alur pengembangan dimulai dari VS Code, dilanjutkan dengan Git dan GitHub, kemudian deployment oleh Netlify. Saat website digunakan, browser memuat aplikasi dari Netlify dan berkomunikasi langsung dengan Supabase sesuai konfigurasi Supabase client dan policy keamanan.

Sebelum laporan dikumpulkan, hasil pengujian perlu diisi berdasarkan pengujian nyata. Jumlah data juga perlu diverifikasi agar memenuhi ketentuan minimal 50 data pegawai.

## 6.2 Saran

1. Membuat policy RLS berdasarkan role atau organisasi, bukan hanya membatasi pengguna pada status `authenticated`.
2. Menambahkan pagination jika jumlah pegawai bertambah.
3. Menambahkan ekspor data ke CSV atau Excel.
4. Menambahkan audit log agar perubahan data dapat ditelusuri.
5. Menambahkan validasi data yang lebih lengkap.
6. Menghindari data pribadi pegawai sungguhan pada website demo.
7. Menghindari secret key dan password di dalam source code.
8. Menguji seluruh fungsi sesudah deployment, bukan hanya di komputer lokal.
9. Mengatur branch produksi Netlify sesuai branch utama yang digunakan di GitHub.

---

# DAFTAR PUSTAKA

1. Git. “Git Documentation.” [https://git-scm.com/doc](https://git-scm.com/doc)
2. GitHub Docs. “GitHub Documentation.” [https://docs.github.com/](https://docs.github.com/)
3. Netlify Docs. “Netlify Documentation.” [https://docs.netlify.com/](https://docs.netlify.com/)
4. Supabase Docs. “Supabase Documentation.” [https://supabase.com/docs](https://supabase.com/docs)
5. Supabase Docs. “Row Level Security.” [https://supabase.com/docs/guides/database/postgres/row-level-security](https://supabase.com/docs/guides/database/postgres/row-level-security)
6. MDN Web Docs. “HTML.” [https://developer.mozilla.org/en-US/docs/Web/HTML](https://developer.mozilla.org/en-US/docs/Web/HTML)
7. MDN Web Docs. “CSS.” [https://developer.mozilla.org/en-US/docs/Web/CSS](https://developer.mozilla.org/en-US/docs/Web/CSS)
8. MDN Web Docs. “JavaScript.” [https://developer.mozilla.org/en-US/docs/Web/JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
9. Mermaid. “Mermaid Documentation.” [https://mermaid.js.org/](https://mermaid.js.org/)

---

# LAMPIRAN A PERINTAH GIT

Contoh urutan kerja pada terminal VS Code:

```powershell
git status
git add .
git commit -m "Memperbarui sistem informasi kepegawaian"
git push
```

Jika branch belum terhubung ke remote upstream:

```powershell
git push -u origin main
```

Untuk melihat remote repository:

```powershell
git remote -v
```

Pastikan nama branch sesuai dengan branch yang dikonfigurasi untuk deployment Netlify.

# LAMPIRAN B QUERY VERIFIKASI

```sql
select count(*) as jumlah_pegawai
from public.pegawai;
```

# LAMPIRAN C KEAMANAN DAN PRIVASI

- Jangan mencantumkan password pada laporan.
- Jangan mengunggah Supabase Secret key atau service role key.
- Jangan menggunakan data pribadi sungguhan untuk demonstrasi pada website publik.
- Akun uji sebaiknya tidak dicantumkan secara lengkap pada repository publik.
- Publishable key hanya digunakan di frontend dengan RLS dan policy yang tepat.
- Repository publik harus diperiksa sebelum di-push untuk memastikan tidak berisi rahasia atau data pribadi.

# LAMPIRAN D INFORMASI PENGUMPULAN

| Keterangan | Isi |
|---|---|
| URL aplikasi | https://sistem-informasi-kepegawaian-k3w7.netlify.app/ |
| URL repository GitHub | ______________________________ |
| Tanggal pengujian | ______________________________ |
| Jumlah pegawai terverifikasi | ______________________________ |
| Status deployment terakhir | ______________________________ |