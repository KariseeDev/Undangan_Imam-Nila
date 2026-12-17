import { createClient, type SupabaseClient } from "@supabase/supabase-js";

/**
 * Klien Supabase untuk frontend.
 *
 * PENTING (keamanan):
 * - Hanya `anon key` yang boleh berada di frontend.
 * - JANGAN PERNAH menaruh `service_role key` di sini.
 * - Seluruh akses dibatasi oleh Row Level Security (RLS) —
 *   lihat `supabase/migrations/create_wedding_tables.sql`.
 *
 * Jika env belum diisi, aplikasi tetap berjalan dan menampilkan
 * petunjuk konfigurasi (tanpa data palsu).
 */
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const isSupabaseConfigured: boolean = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(supabaseUrl as string, supabaseAnonKey as string)
  : null;
