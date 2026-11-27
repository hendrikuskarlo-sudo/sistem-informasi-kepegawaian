erDiagram
    AUTH_USERS ||--o{ PEGAWAI : mengelola

    AUTH_USERS {
        uuid id PK
        string email
    }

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