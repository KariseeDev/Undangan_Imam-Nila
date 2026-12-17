# Panduan Konfigurasi Supabase

Website undangan ini menggunakan **Supabase** sebagai backend untuk fitur
**Ucapan & Doa Tamu** (`wedding_messages`) dan **RSVP** (`wedding_rsvp`).

## 1. Buat Proyek Supabase

1. Buka [supabase.com](https://supabase.com) → **New project** (paket gratis sudah cukup).
2. Tunggu hingga proyek siap.

## 2. Jalankan Migrasi SQL

1. Buka **SQL Editor** pada dashboard proyek.
2. Salin seluruh isi file [`supabase/migrations/create_wedding_tables.sql`](supabase/migrations/create_wedding_tables.sql).
3. Klik **Run**.

Migrasi ini membuat:

| Tabel                | Kolom                                                              |
| -------------------- | ------------------------------------------------------------------ |
| `wedding_messages`   | `id (uuid)`, `guest_name`, `message`, `attendance`, `created_at`   |
| `wedding_rsvp`       | `id (uuid)`, `guest_name`, `attendance`, `guest_count`, `created_at` |

…lengkap dengan **Row Level Security (RLS)**:

- Pengunjung dapat **membaca** ucapan dan **mengirim** ucapan/RSVP baru.
- Pengunjung **tidak dapat** mengubah atau menghapus data apa pun
  (tidak ada policy `UPDATE`/`DELETE` → default-deny).
- Operasi admin hanya melalui `service_role` (Dashboard/CLI),
  **tidak pernah** dari frontend.

## 3. Isi Environment Variable

1. Salin `.env.example` menjadi `.env`:
   ```bash
   cp .env.example .env
   ```
2. Isi dari **Project Settings → API**:
   ```env
   VITE_SUPABASE_URL=https://xxxxx.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJhbGciOi...
   ```
3. Jalankan ulang `npm run dev` / `npm run build`.

> ⚠️ **Keamanan:** hanya `anon key` yang boleh berada di frontend.
> Jangan pernah mempublikasikan `service_role key`.

## 4. Verifikasi

- Buka halaman → section **Ucapan & Doa** → kirim ucapan → data masuk ke
  tabel `wedding_messages` dan langsung tampil di daftar tanpa reload.
- Section **RSVP** → kirim konfirmasi → masuk ke tabel `wedding_rsvp`.
- Jika env belum diisi, aplikasi tetap berjalan dan menampilkan petunjuk ini
  (tanpa data palsu/dummy).

## 5. Mengelola Data (Admin)

- Lihat/unduh ucapan & RSVP: **Table Editor** di dashboard.
- Hapus spam: hapus baris melalui Table Editor (memakai akses service role).
- (Opsional) Realtime: buang komentar pada baris terakhir file migrasi untuk
  menambahkan tabel ke publikasi `supabase_realtime`.
