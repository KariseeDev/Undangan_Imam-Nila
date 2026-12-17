-- ═══════════════════════════════════════════════════════════════════
--  MIGRASI DATABASE — Undangan Pernikahan Digital
--  Jalankan pada SQL Editor proyek Supabase Anda.
-- ═══════════════════════════════════════════════════════════════════

create extension if not exists "pgcrypto";

-- ————————————————— Tabel Ucapan & Doa Tamu —————————————————
create table if not exists public.wedding_messages (
  id          uuid primary key default gen_random_uuid(),
  guest_name  text        not null,
  message     text        not null,
  attendance  text        not null default 'belum_pasti',
  created_at  timestamptz not null default now()
);

create index if not exists wedding_messages_created_at_idx
  on public.wedding_messages (created_at desc);

-- ————————————————— Tabel RSVP —————————————————
create table if not exists public.wedding_rsvp (
  id          uuid primary key default gen_random_uuid(),
  guest_name  text        not null,
  attendance  text        not null,
  guest_count integer     not null default 1,
  created_at  timestamptz not null default now()
);

create index if not exists wedding_rsvp_created_at_idx
  on public.wedding_rsvp (created_at desc);

-- ═══════════════════════════════════════════════════════════════════
--  ROW LEVEL SECURITY (RLS)
--
--  Ketentuan:
--  • Pengunjung (anon/authenticated) DAPAT membaca ucapan.
--  • Pengunjung DAPAT mengirim ucapan baru & RSVP baru.
--  • Pengunjung TIDAK DAPAT mengubah/menghapus data siapa pun —
--    karena tidak ada policy UPDATE/DELETE (default-deny).
--  • Operasi administratif hanya via `service_role key`
--    (Dashboard / Supabase CLI) — JANGAN pernah dipakai di frontend.
-- ═══════════════════════════════════════════════════════════════════

alter table public.wedding_messages enable row level security;
alter table public.wedding_rsvp     enable row level security;

-- Baca ucapan yang sudah terkirim
drop policy if exists "messages_public_read" on public.wedding_messages;
create policy "messages_public_read"
  on public.wedding_messages
  for select
  to anon, authenticated
  using (true);

-- Kirim ucapan baru (dengan pembatasan dasar)
drop policy if exists "messages_public_insert" on public.wedding_messages;
create policy "messages_public_insert"
  on public.wedding_messages
  for insert
  to anon, authenticated
  with check (
    char_length(guest_name) between 1 and 80
    and char_length(message) between 1 and 600
  );

-- Kirim RSVP baru
drop policy if exists "rsvp_public_insert" on public.wedding_rsvp;
create policy "rsvp_public_insert"
  on public.wedding_rsvp
  for insert
  to anon, authenticated
  with check (
    char_length(guest_name) between 1 and 80
    and guest_count between 0 and 20
  );

-- Catatan: sengaja TIDAK dibuat policy UPDATE/DELETE
-- sehingga pengunjung tidak bisa mengubah/menghapus data orang lain.
-- Admin mengelola data melalui Supabase Dashboard (service role).

-- (Opsional) Aktifkan realtime bila ingin push ucapan baru secara live:
-- alter publication supabase_realtime add table public.wedding_messages;
