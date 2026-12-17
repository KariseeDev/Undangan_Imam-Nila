/** Tipe data global aplikasi undangan. */

export type Attendance = "hadir" | "tidak_hadir" | "belum_pasti";

export const ATTENDANCE_OPTIONS: { value: Attendance; label: string }[] = [
  { value: "hadir", label: "Hadir" },
  { value: "tidak_hadir", label: "Tidak Hadir" },
  { value: "belum_pasti", label: "Belum Pasti" },
];

export function attendanceLabel(value: string): string {
  const found = ATTENDANCE_OPTIONS.find((o) => o.value === value);
  return found ? found.label : value;
}

/** Baris tabel `wedding_messages` di Supabase. */
export interface WeddingMessage {
  id: string;
  guest_name: string;
  message: string;
  attendance: string;
  created_at: string;
}

/** Baris tabel `wedding_rsvp` di Supabase. */
export interface WeddingRsvp {
  id: string;
  guest_name: string;
  attendance: string;
  guest_count: number;
  created_at: string;
}

/** Profil mempelai (konfigurasi). */
export interface PersonProfile {
  initial: string;
  callName: string;
  fullName: string;
  childOfLabel: string;
  father: string;
  mother: string;
  address: string;
  instagram: string;
}

/** Data acara (konfigurasi). */
export interface WeddingEventData {
  id: string;
  name: string;
  icon: "gem" | "party";
  day: string;
  date: string;
  dateISO: string;
  time: string;
  venue: string;
  mapsQuery: string;
}

/** Item perjalanan cinta (konfigurasi). */
export interface LoveStoryItem {
  period: string;
  title: string;
  icon: "sparkles" | "heart" | "gem" | "flower";
  text: string;
}

/** Notifikasi toast. */
export type ToastType = "success" | "error" | "info";

export interface ToastItem {
  id: number;
  type: ToastType;
  message: string;
}
