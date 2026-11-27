# LAPORAN PROYEK
# SISTEM INFORMASI KEPEGAWAIAN BERBASIS WEB

**Disusun oleh:**  
Nama: [Nama Anda]  
NIM: [NIM Anda]  
Kelas: [Kelas Anda]  
Mata kuliah: [Nama Mata Kuliah]  
Dosen: [Nama Dosen]

---

## ABSTRAK

Proyek ini membahas perancangan aplikasi Sistem Informasi Kepegawaian berbasis web. Aplikasi dibuat menggunakan HTML, CSS, JavaScript, dan Supabase. Fitur utama meliputi login, menampilkan data pegawai, pencarian, filter, tambah, ubah, dan hapus data. Sistem menggunakan Row Level Security agar tabel hanya dapat diakses oleh pengguna yang terautentikasi. Pengujian dilakukan terhadap fitur autentikasi dan pengelolaan data.

**Kata kunci:** sistem informasi, kepegawaian, Supabase, database, aplikasi web.

---

# BAB I PENDAHULUAN

## 1.1 Latar Belakang

Data pegawai merupakan informasi penting yang perlu dikelola dengan teratur. Pengelolaan manual dapat menyulitkan pencarian, pembaruan, dan pemantauan data. Oleh karena itu, dibuat aplikasi web sederhana yang dapat menampilkan dan mengelola data pegawai melalui satu antarmuka.

## 1.2 Rumusan Masalah

1. Bagaimana merancang aplikasi informasi kepegawaian berbasis web?
2. Bagaimana menghubungkan aplikasi dengan database cloud Supabase?
3. Bagaimana menerapkan fitur pencarian dan pengelolaan data pegawai?

## 1.3 Tujuan

1. Membuat aplikasi untuk menampilkan dan mengelola data pegawai.
2. Menggunakan Supabase sebagai database cloud.
3. Membuat dokumentasi berupa diagram, laporan, dan presentasi.

## 1.4 Batasan Masalah

1. Aplikasi dibuat sebagai proyek pembelajaran.
2. Antarmuka menggunakan HTML, CSS, dan JavaScript.
3. Database menggunakan Supabase.
4. Data contoh yang digunakan adalah data fiktif.
5. Pengguna harus login sebelum mengakses data.

# BAB II ANALISIS DAN PERANCANGAN

## 2.1 Pengguna Sistem

Pengguna sistem adalah pengguna yang memiliki akun Supabase dan telah berhasil login.

## 2.2 Kebutuhan Fungsional

- Pengguna dapat login dan logout.
- Sistem menampilkan ringkasan jumlah pegawai.
- Sistem menampilkan sekurang-kurangnya 50 data pegawai contoh.
- Pengguna dapat mencari dan memfilter data.
- Pengguna dapat menambah, mengubah, dan menghapus data pegawai.

## 2.3 Kebutuhan Nonfungsional

- Aplikasi dapat dijalankan melalui browser.
- Tampilan responsif untuk desktop dan perangkat seluler.
- Data tersimpan di Supabase.
- Row Level Security diaktifkan pada tabel pegawai.

## 2.4 Data Pegawai

Tabel `pegawai` terdiri dari kolom `id`, `nip`, `nama`, `departemen`, `jabatan`, `email`, `status`, dan `created_at`.

## 2.5 Flowchart

![Flowchart sistem](diagram/flowchart.png)

## 2.6 Use Case Diagram

![Use case sistem](diagram/use-case.png)

## 2.7 Activity Diagram

![Activity diagram](diagram/activity-diagram.png)

## 2.8 Sequence Diagram

![Sequence diagram](diagram/sequence-diagram.png)

## 2.9 ERD

![ERD sistem](diagram/erd.png)

# BAB III IMPLEMENTASI

## 3.1 Teknologi

- HTML untuk struktur halaman.
- CSS untuk desain antarmuka.
- JavaScript untuk interaksi dan komunikasi dengan API.
- Supabase Auth untuk autentikasi pengguna.
- Supabase Database untuk penyimpanan data.
- GitHub Pages untuk publikasi aplikasi statis.

## 3.2 Implementasi Database

Tabel `pegawai` dibuat pada schema `public`. RLS diaktifkan dan kebijakan akses diberikan kepada role `authenticated`.

## 3.3 Implementasi Fitur

1. Login menggunakan Supabase Auth.
2. Data pegawai dimuat dari tabel Supabase.
3. Pencarian dan filter dilakukan pada data yang dimuat.
4. Tambah, ubah, dan hapus mengirim operasi ke Supabase.
5. Ringkasan dashboard dihitung dari data pegawai.

## 3.4 Cara Menjalankan

1. Buat proyek Supabase.
2. Jalankan `supabase/schema.sql`.
3. Jalankan `supabase/seed.sql`.
4. Masukkan URL dan publishable key ke `assets/js/supabase-client.js`.
5. Jalankan `index.html` melalui Live Server.
6. Daftar akun atau gunakan akun yang dibuat di Supabase Auth.

# BAB IV PENGUJIAN

| No. | Skenario | Hasil yang diharapkan |
|---|---|---|
| 1 | Login dengan kredensial valid | Pengguna masuk ke dashboard |
| 2 | Login dengan kredensial salah | Pesan kesalahan ditampilkan |
| 3 | Memuat daftar pegawai | Data dari Supabase tampil |
| 4 | Mencari pegawai | Tabel menampilkan data yang cocok |
| 5 | Menambah pegawai | Data baru tersimpan |
| 6 | Mengubah pegawai | Perubahan tersimpan |
| 7 | Menghapus pegawai | Data terhapus setelah konfirmasi |
| 8 | Logout | Pengguna kembali ke halaman login |

# BAB V PENUTUP

## 5.1 Kesimpulan

Aplikasi Sistem Informasi Kepegawaian berhasil dirancang menggunakan HTML, CSS, JavaScript, dan Supabase. Aplikasi mendukung autentikasi serta operasi dasar pengelolaan data pegawai.

## 5.2 Saran

Pengembangan berikutnya dapat menambahkan pembagian peran, ekspor laporan, validasi yang lebih lengkap, dan pencatatan riwayat perubahan.

# DAFTAR PUSTAKA

1. Supabase. Dokumentasi Supabase. https://supabase.com/docs
2. MDN Web Docs. HTML, CSS, dan JavaScript. https://developer.mozilla.org/
3. Mermaid. Dokumentasi diagram. https://mermaid.js.org/