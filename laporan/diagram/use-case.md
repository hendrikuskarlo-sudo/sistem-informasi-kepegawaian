flowchart LR
    U[Pengguna terautentikasi]
    A((Login))
    B((Melihat dashboard))
    C((Melihat data pegawai))
    D((Mencari dan memfilter pegawai))
    E((Menambah pegawai))
    F((Mengubah data pegawai))
    G((Menghapus pegawai))
    H((Logout))
    DB[(Supabase Database)]

    U --> A
    U --> B
    U --> C
    U --> D
    U --> E
    U --> F
    U --> G
    U --> H
    C --> DB
    E --> DB
    F --> DB
    G --> DB