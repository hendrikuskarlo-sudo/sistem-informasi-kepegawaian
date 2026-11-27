# Sistem Informasi Kepegawaian

Aplikasi web pembelajaran untuk mengelola data pegawai menggunakan HTML, CSS, JavaScript, Supabase Auth, dan Supabase Database.

## Menjalankan aplikasi

1. Buat proyek di Supabase.
2. Jalankan `supabase/schema.sql` melalui SQL Editor.
3. Jalankan `supabase/seed.sql` untuk menambahkan 50 data contoh.
4. Masukkan Project URL dan publishable/anon key ke `assets/js/supabase-client.js`.
5. Buka folder proyek di VS Code.
6. Jalankan `index.html` dengan ekstensi Live Server.
7. Daftar akun melalui halaman login atau buat akun di Supabase Authentication.

## Keamanan

- Jangan masukkan `service_role key` ke frontend.
- Pertahankan RLS aktif.
- Jangan masukkan data pegawai pribadi ke repository publik.
- Aplikasi ini adalah demo pembelajaran, bukan sistem produksi.

## Dokumen

- Laporan sumber: `laporan/laporan.md`
- Sumber presentasi: `presentasi/presentasi.md`
- Diagram: `laporan/diagram/`