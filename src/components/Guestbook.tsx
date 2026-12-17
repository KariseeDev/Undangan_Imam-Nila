import { useCallback, useEffect, useState, type FormEvent } from "react";
import {
  Loader2,
  MessageSquareHeart,
  RefreshCw,
  Send,
  Settings2,
} from "lucide-react";
import { isSupabaseConfigured, supabase } from "@/lib/supabase";
import { wedding } from "@/config/wedding";
import {
  ATTENDANCE_OPTIONS,
  attendanceLabel,
  type Attendance,
  type WeddingMessage,
} from "@/types";
import { formatDateTime, sanitizeText } from "@/lib/utils";
import { useToast } from "@/components/Toast";
import { OrnateCorners } from "@/components/Ornaments";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

const PAGE_SIZE = wedding.guestbook.pageSize;
const COOLDOWN_KEY = "wedding_last_message";

const BADGE_STYLE: Record<string, string> = {
  hadir: "border-sage/60 bg-sage/10 text-[#5c6b52]",
  tidak_hadir: "border-rose-dust/60 bg-rose-dust/10 text-[#8f635c]",
  belum_pasti: "border-gold/70 bg-gold/10 text-gold-dark",
};

/** Buku tamu: ucapan & doa tersimpan real-time di Supabase. */
export default function Guestbook() {
  const { push } = useToast();

  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [attendance, setAttendance] = useState<Attendance>("hadir");
  const [sending, setSending] = useState(false);

  const [messages, setMessages] = useState<WeddingMessage[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [fetchError, setFetchError] = useState(false);

  const fetchPage = useCallback(async (from: number) => {
    if (!supabase) return;
    const { data, error, count } = await supabase
      .from("wedding_messages")
      .select("*", { count: "exact" })
      .order("created_at", { ascending: false })
      .range(from, from + PAGE_SIZE - 1);
    if (error) throw error;
    const rows = (data ?? []) as WeddingMessage[];
    setMessages((prev) => (from === 0 ? rows : [...prev, ...rows]));
    setTotal(count ?? rows.length);
  }, []);

  useEffect(() => {
    if (!isSupabaseConfigured) {
      setLoading(false);
      return;
    }
    setLoading(true);
    fetchPage(0)
      .then(() => setFetchError(false))
      .catch(() => {
        setFetchError(true);
        push("error", "Gagal memuat ucapan. Silakan coba lagi.");
      })
      .finally(() => setLoading(false));
  }, [fetchPage, push]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!supabase) return;

    const cleanName = sanitizeText(name, 60);
    const cleanMessage = sanitizeText(message, wedding.guestbook.maxMessageLength);

    if (cleanName.length < 2) {
      push("error", "Mohon isi nama Anda terlebih dahulu (minimal 2 karakter).");
      return;
    }
    if (cleanMessage.length < 3) {
      push("error", "Mohon tulis ucapan & doa Anda (minimal 3 karakter).");
      return;
    }

    // Proteksi spam: jeda minimum antar kiriman dari perangkat yang sama
    try {
      const last = Number(localStorage.getItem(COOLDOWN_KEY) ?? 0);
      if (Date.now() - last < wedding.guestbook.cooldownMs) {
        push("error", "Mohon tunggu sebentar sebelum mengirim ucapan berikutnya.");
        return;
      }
      localStorage.setItem(COOLDOWN_KEY, String(Date.now()));
    } catch {
      /* localStorage tidak tersedia — lanjutkan */
    }

    setSending(true);
    const { data, error } = await supabase
      .from("wedding_messages")
      .insert({ guest_name: cleanName, message: cleanMessage, attendance })
      .select()
      .single();
    setSending(false);

    if (error) {
      try {
        localStorage.removeItem(COOLDOWN_KEY);
      } catch {
        /* abaikan */
      }
      push("error", "Gagal mengirim ucapan. Periksa koneksi Anda lalu coba lagi.");
      return;
    }

    // Tampil seketika tanpa reload
    setMessages((prev) => [data as WeddingMessage, ...prev]);
    setTotal((t) => t + 1);
    setName("");
    setMessage("");
    setAttendance("hadir");
    push("success", "Terima kasih! Ucapan & doa Anda telah terkirim.");
  };

  const handleLoadMore = async () => {
    setLoadingMore(true);
    try {
      await fetchPage(messages.length);
    } catch {
      push("error", "Gagal memuat ucapan lainnya.");
    } finally {
      setLoadingMore(false);
    }
  };

  return (
    <section id="ucapan" className="relative overflow-hidden bg-cream">
      <div className="bg-kawung absolute inset-0 opacity-[0.12]" aria-hidden="true" />
      <div className="relative mx-auto max-w-2xl px-6 py-20 sm:py-24">
        <SectionHeading
          eyebrow="Ucapan & Doa"
          title="Kirim Doa Restu"
          sub="Doa dan ucapan dari Bapak/Ibu/Saudara/i adalah hadiah terindah bagi kedua mempelai."
        />

        {/* Petunjuk bila Supabase belum dikonfigurasi (tanpa data palsu) */}
        {!isSupabaseConfigured && (
          <Reveal delay={120}>
            <div className="paper-card ornate-frame mt-12 rounded-xl p-6">
              <div className="flex items-start gap-3">
                <Settings2 className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" />
                <div className="text-sm leading-relaxed text-brown-mid">
                  <p className="font-semibold text-brown">Integrasi Supabase belum aktif</p>
                  <ol className="mt-2 list-decimal space-y-1 pl-4">
                    <li>Buat proyek gratis di supabase.com</li>
                    <li>
                      Jalankan SQL pada <code className="text-gold-dark">supabase/migrations/create_wedding_tables.sql</code>
                    </li>
                    <li>
                      Salin URL &amp; anon key ke <code className="text-gold-dark">.env</code> (lihat{" "}
                      <code className="text-gold-dark">.env.example</code>)
                    </li>
                    <li>Jalankan ulang aplikasi</li>
                  </ol>
                </div>
              </div>
            </div>
          </Reveal>
        )}

        {/* Formulir ucapan */}
        <Reveal delay={160}>
          <form
            onSubmit={handleSubmit}
            className="paper-card ornate-frame relative mt-10 rounded-xl p-6 sm:p-8"
          >
            <OrnateCorners />

            <fieldset disabled={!isSupabaseConfigured || sending} className="space-y-5">
              <div>
                <label htmlFor="guest-name" className="mb-1.5 block text-sm font-medium text-brown">
                  Nama
                </label>
                <input
                  id="guest-name"
                  type="text"
                  className="input-field"
                  placeholder="Tulis nama Anda"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  maxLength={60}
                />
              </div>

              <div>
                <span className="mb-1.5 block text-sm font-medium text-brown">Konfirmasi Kehadiran</span>
                <div className="grid grid-cols-3 gap-2" role="radiogroup" aria-label="Konfirmasi kehadiran">
                  {ATTENDANCE_OPTIONS.map((opt) => (
                    <button
                      type="button"
                      key={opt.value}
                      role="radio"
                      aria-checked={attendance === opt.value}
                      onClick={() => setAttendance(opt.value)}
                      className={`rounded-lg border px-1 py-2.5 text-xs font-medium transition-all duration-300 sm:text-sm ${
                        attendance === opt.value
                          ? "border-gold-dark bg-gold/20 text-brown shadow-inner"
                          : "border-gold/40 bg-ivory/70 text-brown-mid hover:border-gold/70"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="mb-1.5 flex items-baseline justify-between">
                  <label htmlFor="guest-message" className="text-sm font-medium text-brown">
                    Ucapan &amp; Doa
                  </label>
                  <span className="text-xs tabular-nums text-brown-mid/70">
                    {message.length}/{wedding.guestbook.maxMessageLength}
                  </span>
                </div>
                <textarea
                  id="guest-message"
                  rows={4}
                  className="input-field resize-none"
                  placeholder="Tulis ucapan dan doa terbaik untuk kedua mempelai…"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  maxLength={wedding.guestbook.maxMessageLength}
                />
              </div>

              <button type="submit" className="btn-gold w-full px-6 py-3 text-sm">
                {sending ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Mengirim…
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Kirim Ucapan
                  </>
                )}
              </button>
            </fieldset>
          </form>
        </Reveal>

        {/* Daftar ucapan */}
        <Reveal delay={220}>
          <div className="mt-14">
            <div className="flex items-center justify-center gap-3">
              <span className="gold-rule w-10" />
              <h3 className="inline-flex items-center gap-2 font-display text-2xl font-semibold text-brown">
                <MessageSquareHeart className="h-6 w-6 text-gold-dark" />
                Doa &amp; Ucapan Tamu
              </h3>
              <span className="gold-rule w-10" />
            </div>
            {isSupabaseConfigured && total > 0 && (
              <p className="mt-2 text-center text-xs tracking-wide text-brown-mid">
                {total} ucapan telah dikirim
              </p>
            )}
          </div>
        </Reveal>

        <div className="mt-7 space-y-4">
          {loading &&
            Array.from({ length: 3 }, (_, i) => (
              <div key={i} className="rounded-xl border border-gold/30 bg-ivory/70 p-5">
                <div className="gold-shimmer h-4 w-2/5 rounded bg-beige" />
                <div className="gold-shimmer mt-3 h-3 w-full rounded bg-beige" />
                <div className="gold-shimmer mt-2 h-3 w-3/4 rounded bg-beige" />
              </div>
            ))}

          {!loading && fetchError && (
            <div className="paper-card rounded-xl p-6 text-center">
              <p className="text-sm text-brown-mid">Ucapan belum dapat dimuat.</p>
              <button
                onClick={() => {
                  setLoading(true);
                  fetchPage(0)
                    .then(() => setFetchError(false))
                    .catch(() => setFetchError(true))
                    .finally(() => setLoading(false));
                }}
                className="btn-outline-gold mt-4 px-5 py-2 text-sm"
              >
                <RefreshCw className="h-4 w-4" />
                Coba Lagi
              </button>
            </div>
          )}

          {!loading &&
            !fetchError &&
            isSupabaseConfigured &&
            messages.length === 0 && (
              <p className="rounded-xl border border-dashed border-gold/50 bg-ivory/60 p-6 text-center text-sm text-brown-mid">
                Belum ada ucapan. Jadilah yang pertama mengirim doa untuk kedua mempelai. 🤍
              </p>
            )}

          {!loading &&
            !fetchError &&
            messages.map((m) => (
              <article
                key={m.id}
                className="rounded-xl border border-gold/35 bg-ivory/85 p-5 shadow-[0_14px_30px_-22px_rgba(73,58,50,.6)] transition-transform duration-300 hover:-translate-y-0.5"
              >
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                  <span className="font-display flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brown text-lg font-semibold text-gold-light">
                    {m.guest_name.charAt(0).toUpperCase()}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-brown">{m.guest_name}</p>
                    <p className="text-[11px] text-brown-mid/80">{formatDateTime(m.created_at)}</p>
                  </div>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                      BADGE_STYLE[m.attendance] ?? BADGE_STYLE.belum_pasti
                    }`}
                  >
                    {attendanceLabel(m.attendance)}
                  </span>
                </div>
                <p className="mt-3 whitespace-pre-wrap break-words text-[15px] leading-relaxed text-brown">
                  {m.message}
                </p>
              </article>
            ))}

          {isSupabaseConfigured && !loading && !fetchError && messages.length < total && (
            <div className="pt-2 text-center">
              <button
                onClick={handleLoadMore}
                disabled={loadingMore}
                className="btn-outline-gold px-7 py-2.5 text-sm"
              >
                {loadingMore ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Memuat…
                  </>
                ) : (
                  "Muat Lebih Banyak"
                )}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
