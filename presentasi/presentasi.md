---
marp: true
theme: default
paginate: true
header: STAFFLY  /  CLOUD COMPUTING
footer: Hendrikus Karlo  ·  2026/2027
style: |
  section {
    background: #f7f8fc;
    color: #20233a;
    font-family: "Aptos", "Segoe UI", sans-serif;
    font-size: 24px;
    line-height: 1.35;
    padding: 48px 58px;
  }
  h1, h2, h3 {
    color: #25264a;
    letter-spacing: -0.035em;
  }
  h1 { font-size: 1.75em; margin: 0 0 0.55em; }
  h2 { font-size: 1.3em; margin: 0 0 0.75em; }
  h3 { font-size: 1em; }
  p, li { line-height: 1.4; }
  li { margin: 0.25em 0; }
  strong { color: #5549c7; }
  table {
    width: 100%;
    border-collapse: collapse;
    font-size: 0.78em;
    background: #fff;
    border-radius: 12px;
    overflow: hidden;
  }
  th {
    background: #e9e8fb;
    color: #38346f;
    text-align: left;
  }
  th, td { padding: 0.65em 0.8em; border-bottom: 1px solid #e9eaf2; }
  blockquote {
    background: #eeedff;
    border-left: 5px solid #6658d3;
    border-radius: 0 10px 10px 0;
    color: #38346f;
    margin: 1em 0;
    padding: 0.8em 1em;
  }
  code {
    color: #5144bd;
    background: #eeedff;
    padding: 0.1em 0.3em;
    border-radius: 4px;
  }
  header, footer {
    color: #85879a;
    font-size: 13px;
    letter-spacing: 0.06em;
  }
  section.lead {
    background: linear-gradient(135deg, #171a3b 0%, #41389c 68%, #675bd8 100%);
    color: #fff;
    justify-content: center;
  }
  section.lead h1, section.lead h2, section.lead strong { color: #fff; }
  section.lead h1 { font-size: 2.2em; max-width: 850px; }
  section.lead h2 { font-size: 1.1em; font-weight: 400; opacity: 0.9; }
  section.lead header, section.lead footer { color: #d3d1f6; }
---

<!-- _class: lead -->

# SISTEM INFORMASI KEPEGAWAIAN STAFFLY

## Aplikasi web berbasis cloud

**Cloud Computing**<br>
Hendrikus Karlo · 248111003<br>
Teknologi Informasi · Kelas A (Angkatan 6)<br>
Universitas Citra Bangsa · Tahun Akademik 2026/2027

---

## Staffly dalam Sekilas

| Aplikasi | Pengembangan | Hosting | Backend |
|---|---|---|---|
| Sistem informasi kepegawaian berbasis web | HTML, CSS, JavaScript | Netlify | Supabase Auth + PostgreSQL |

Staffly menyediakan satu antarmuka untuk melihat dan mengelola data pegawai melalui browser.

> **Tujuan proyek:** menerapkan alur pengembangan, version control, deployment, dan penyimpanan data berbasis cloud.

---

## Latar Belakang & Tujuan

**Kebutuhan**

- Data pegawai perlu tersimpan rapi dan mudah dicari.
- Pembaruan data harus tercatat pada database, bukan hanya di browser.
- Aplikasi perlu tersedia melalui internet dengan akses yang dikendalikan.

**Tujuan**

- Membangun aplikasi web untuk pengelolaan data pegawai.
- Menghubungkan frontend dengan autentikasi dan database cloud.
- Menerbitkan website melalui alur GitHub dan Netlify.

---

## Arsitektur Pengembangan

| Tahap | Komponen | Peran |
|---:|---|---|
| 01 | **Visual Studio Code** | Menulis dan menguji kode |
| 02 | **Git** | Merekam perubahan dalam commit |
| 03 | **GitHub** | Menyimpan repository source code |
| 04 | **Netlify** | Menerbitkan website dari repository |
| 05 | **Browser** | Mengakses aplikasi Staffly |

**Alur:** VS Code → Git → GitHub → Netlify → Browser

---

## Arsitektur Aplikasi

| Pengguna | Aplikasi | Layanan cloud |
|---|---|---|
| Membuka Staffly | HTML, CSS, dan JavaScript berjalan di browser | Netlify menyajikan file website |
| Login | Supabase client mengirim permintaan | Supabase Auth memverifikasi sesi |
| Membaca atau mengubah data | Browser mengirim operasi dengan sesi | Data API memeriksa RLS lalu mengakses PostgreSQL |

**Alur data:** Browser → Supabase Auth/Data API → PostgreSQL → Browser

---

## Teknologi dan Tanggung Jawab

| Teknologi | Tanggung jawab dalam proyek |
|---|---|
| Visual Studio Code | Editor dan terminal pengembangan |
| Git | Riwayat versi lokal |
| GitHub | Repository daring dan sumber deployment |
| Netlify | Hosting frontend dan deployment |
| Supabase Auth | Login dan sesi pengguna |
| Supabase PostgreSQL | Penyimpanan data pegawai |

Setiap layanan menangani bagian yang berbeda; **Netlify bukan database**.

---

## Fitur Utama Staffly

**Akses dan ringkasan**

- Login dan logout
- Dashboard ringkasan pegawai
- Daftar data dari Supabase

**Pengelolaan data**

- Pencarian dan filter departemen/status
- Tambah dan ubah data pegawai
- Hapus data setelah konfirmasi

---

## Struktur Data

Tabel utama: **`public.pegawai`**

| Kolom | Keterangan |
|---|---|
| `id` | UUID, primary key |
| `nip` | Nomor pegawai, unik |
| `nama` | Nama pegawai |
| `departemen`, `jabatan` | Informasi penempatan |
| `email`, `status` | Kontak dan status kepegawaian |
| `created_at` | Waktu pembuatan data |

Database menggunakan **PostgreSQL** yang dikelola melalui Supabase.

---

## Keamanan dan Privasi

- Aktifkan **Row Level Security (RLS)** pada tabel.
- Gunakan autentikasi dan policy yang sesuai untuk operasi data.
- Publishable key dapat digunakan pada frontend dengan policy yang benar.
- **Jangan** menaruh secret/service role key atau password di source code.
- Gunakan data fiktif untuk demonstrasi publik.

> Policy yang hanya mensyaratkan pengguna sudah login belum otomatis membatasi akses berdasarkan organisasi atau kepemilikan data.

---

## Pengujian yang Perlu Dibuktikan

| Area | Pemeriksaan |
|---|---|
| Autentikasi | Login valid/tidak valid dan logout |
| Data | Baca, cari, filter, tambah, ubah, dan hapus |
| Validasi | NIP duplikat dan konfirmasi penghapusan |
| Deployment | Push GitHub, status Netlify, dan versi website |
| Persyaratan data | Jumlah baris pada tabel pegawai |

**Status hasil:** isi berdasarkan pengujian aktual sebelum laporan dan presentasi dikumpulkan.

---

## Verifikasi Jumlah Data

Jalankan di Supabase SQL Editor:

```sql
select count(*) as jumlah_pegawai
from public.pegawai;
```

| Ketentuan | Informasi |
|---|---|
| Target tugas | Minimal **50** data pegawai |
| Catatan pemeriksaan sebelumnya | Dashboard pernah menampilkan **48** |
| Status terbaru | **Belum diverifikasi** — isi dengan hasil query terkini |

Jangan menyatakan target terpenuhi sebelum hasil query terbaru menunjukkan 50 atau lebih.

---

## Bukti Antarmuka dan Deployment

Sebelum ekspor final, lampirkan tangkapan layar asli untuk:

1. Login dan dashboard Staffly
2. Tabel pegawai serta form tambah/edit
3. Pencarian dan filter
4. Tabel Supabase
5. Repository GitHub dan deployment Netlify

**Lokasi berkas:** `dokumentasi/screenshot/`
Folder bukti saat ini belum berisi tangkapan layar.

---

## Alur Pembaruan Website

1. Ubah dan uji file di VS Code.
2. Catat perubahan dengan Git.
3. Push commit ke branch GitHub yang terhubung.
4. Netlify menjalankan deployment.
5. Buka URL publik dan periksa perubahan.

```text
git status → git add → git commit → git push → Netlify deploy
```

**URL aplikasi:** [sistem-informasi-kepegawaian-k3w7.netlify.app](https://sistem-informasi-kepegawaian-k3w7.netlify.app/)

---

## Kesimpulan dan Pengembangan

Staffly mendemonstrasikan integrasi antara **pengembangan frontend**, **version control**, **hosting**, **autentikasi**, dan **database cloud**.

**Pengembangan berikutnya**

- Verifikasi dan lengkapi data demo hingga memenuhi target.
- Perketat policy RLS sesuai role atau organisasi.
- Lengkapi bukti screenshot dan hasil pengujian.
- Pertimbangkan pagination, ekspor data, serta audit log.

---

## Referensi

- [Git Documentation](https://git-scm.com/doc)
- [GitHub Docs](https://docs.github.com/)
- [Netlify Docs](https://docs.netlify.com/)
- [Supabase Docs](https://supabase.com/docs)
- [Supabase Row Level Security](https://supabase.com/docs/guides/database/postgres/row-level-security)
- [Mermaid Documentation](https://mermaid.js.org/)

---

<!-- _class: lead -->

# TERIMA KASIH

## Pertanyaan dan diskusi

**Hendrikus Karlo** · 248111003
Sistem Informasi Kepegawaian Staffly
