/** Utilitas bersama. */

/**
 * Bersihkan teks dari tag HTML & karakter berbahaya,
 * lipat spasi, dan batasi panjangnya. (Proteksi XSS + spam;
 * React juga melakukan escaping saat render sebagai lapisan kedua.)
 */
export function sanitizeText(input: string, maxLength = 500): string {
  return input
    .replace(/<[^>]*>/g, " ")
    .replace(/[<>`\\]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);
}

/** Format tanggal ISO → tampilan bahasa Indonesia yang rapi. */
export function formatDateTime(iso: string): string {
  try {
    return new Intl.DateTimeFormat("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

/** URL Google Maps untuk sebuah alamat/kueri. */
export function mapsUrl(query: string): string {
  if (/^https:\/\//i.test(query)) return query;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

/** Nama tamu dari URL: ?to=Bapak%20Andi */
export function guestNameFromUrl(): string | null {
  try {
    const raw = new URLSearchParams(window.location.search).get("to");
    if (!raw) return null;
    const clean = sanitizeText(raw, 80);
    return clean.length > 0 ? clean : null;
  } catch {
    return null;
  }
}
