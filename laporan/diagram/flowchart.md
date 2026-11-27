flowchart TD
    A([Mulai]) --> B[Pengguna membuka aplikasi]
    B --> C{Sudah login?}
    C -- Tidak --> D[Masukkan email dan password]
    D --> E{Login berhasil?}
    E -- Tidak --> D
    E -- Ya --> F[Ambil data pegawai dari Supabase]
    C -- Ya --> F
    F --> G[Tampilkan dashboard dan tabel]
    G --> H{Pilih tindakan}
    H -- Cari/filter --> I[Tampilkan data sesuai kriteria]
    I --> G
    H -- Tambah/edit --> J[Isi formulir pegawai]
    J --> K[Simpan perubahan ke Supabase]
    K --> G
    H -- Hapus --> L[Konfirmasi penghapusan]
    L --> M[Hapus data dari Supabase]
    M --> G
    H -- Keluar --> N[Logout]
    N --> O([Selesai])