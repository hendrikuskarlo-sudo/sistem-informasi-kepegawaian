create table if not exists public.pegawai (
  id uuid primary key default gen_random_uuid(),
  nip text not null unique,
  nama text not null,
  departemen text not null,
  jabatan text not null,
  email text,
  status text not null default 'Aktif'
    check (status in ('Aktif', 'Cuti', 'Nonaktif')),
  created_at timestamptz not null default now()
);

create index if not exists pegawai_nama_idx
  on public.pegawai (nama);

create index if not exists pegawai_departemen_idx
  on public.pegawai (departemen);

alter table public.pegawai enable row level security;

drop policy if exists "pegawai_select_authenticated" on public.pegawai;
drop policy if exists "pegawai_insert_authenticated" on public.pegawai;
drop policy if exists "pegawai_update_authenticated" on public.pegawai;
drop policy if exists "pegawai_delete_authenticated" on public.pegawai;

create policy "pegawai_select_authenticated"
on public.pegawai for select
to authenticated
using (true);

create policy "pegawai_insert_authenticated"
on public.pegawai for insert
to authenticated
with check (true);

create policy "pegawai_update_authenticated"
on public.pegawai for update
to authenticated
using (true)
with check (true);

create policy "pegawai_delete_authenticated"
on public.pegawai for delete
to authenticated
using (true);

grant select, insert, update, delete
on public.pegawai to authenticated;