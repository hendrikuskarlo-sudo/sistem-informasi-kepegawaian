sequenceDiagram
    actor Pengguna
    participant UI as Aplikasi HTML/JS
    participant Auth as Supabase Auth
    participant DB as Supabase Database

    Pengguna->>UI: Masukkan email dan password
    UI->>Auth: signInWithPassword()
    Auth-->>UI: Sesi pengguna
    UI->>DB: SELECT data pegawai
    DB-->>UI: Daftar pegawai
    UI-->>Pengguna: Tampilkan dashboard

    Pengguna->>UI: Tambah atau edit pegawai
    UI->>DB: INSERT atau UPDATE
    DB-->>UI: Hasil operasi
    UI->>DB: SELECT ulang data
    DB-->>UI: Data terbaru
    UI-->>Pengguna: Perbarui tabel