flowchart TD
    A([Mulai]) --> B[Login]
    B --> C{Login valid?}
    C -- Tidak --> B
    C -- Ya --> D[Tampilkan dashboard]
    D --> E[Pilih menu data pegawai]
    E --> F{Pilih aktivitas}
    F -- Tambah --> G[Isi formulir]
    F -- Edit --> H[Pilih pegawai dan ubah data]
    F -- Hapus --> I[Pilih pegawai dan konfirmasi]
    F -- Cari --> J[Masukkan kata kunci/filter]
    G --> K[Validasi formulir]
    H --> K
    K --> L{Data valid?}
    L -- Tidak --> G
    L -- Ya --> M[Simpan ke Supabase]
    I --> M
    J --> N[Tampilkan hasil pencarian]
    M --> O[Muat ulang tabel]
    N --> F
    O --> F