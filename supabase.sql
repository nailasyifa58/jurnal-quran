-- Jalankan sekali di Supabase: SQL Editor > New query > tempel > Run.
create table if not exists public.catatan (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  id text not null check (length(id) < 40),
  data jsonb,                               -- null berarti catatan dihapus
  up bigint not null,                       -- waktu edit di perangkat
  diubah timestamptz not null default now(),-- waktu masuk server, dipakai untuk sinkron
  primary key (user_id, id)
);
create index if not exists catatan_diubah on public.catatan (user_id, diubah);

-- Edit yang lebih lama tidak boleh menimpa yang lebih baru.
create or replace function public.catatan_jaga() returns trigger
language plpgsql set search_path = '' as $$
begin
  if tg_op = 'UPDATE' and new.up <= old.up then return null; end if;
  new.diubah := clock_timestamp();
  return new;
end $$;
drop trigger if exists catatan_jaga on public.catatan;
create trigger catatan_jaga before insert or update on public.catatan
  for each row execute function public.catatan_jaga();

-- Setiap orang hanya bisa membaca dan menulis catatannya sendiri.
alter table public.catatan enable row level security;
drop policy if exists "catatan sendiri" on public.catatan;
create policy "catatan sendiri" on public.catatan for all to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
revoke all on public.catatan from anon, authenticated;
grant select, insert, update on public.catatan to authenticated;
