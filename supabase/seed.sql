insert into public.pegawai (nip, nama, departemen, jabatan, email, status)
select
  'PG-' || lpad(n::text, 4, '0'),
  'Pegawai Contoh ' || lpad(n::text, 2, '0'),
  (array['HRD', 'Keuangan', 'IT', 'Operasional', 'Pemasaran'])[((n - 1) % 5) + 1],
  (array['Staf', 'Analis', 'Supervisor', 'Admin', 'Koordinator'])[((n - 1) % 5) + 1],
  'pegawai' || lpad(n::text, 2, '0') || '@contoh.test',
  case
    when n % 10 = 0 then 'Cuti'
    when n % 13 = 0 then 'Nonaktif'
    else 'Aktif'
  end
from generate_series(1, 50) as n
on conflict (nip) do nothing;