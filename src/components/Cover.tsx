import { useState } from "react";
import { Loader2, MailOpen } from "lucide-react";
import { wedding } from "@/config/wedding";
import { FallingPetal, Gunungan, Mandala, OrnamentDivider } from "@/components/Ornaments";

const PETALS = [
  { left: "6%", duration: "13s", delay: "0s", size: "w-4" },
  { left: "20%", duration: "17s", delay: "3.2s", size: "w-3" },
  { left: "42%", duration: "15s", delay: "6.4s", size: "w-5" },
  { left: "63%", duration: "18s", delay: "1.6s", size: "w-3" },
  { left: "80%", duration: "14s", delay: "4.8s", size: "w-4" },
  { left: "92%", duration: "16s", delay: "8.2s", size: "w-3" },
];

/**
 * Halaman sampul undangan.
 * Nama tamu dibaca dari URL (?to=Nama%20Tamu) dan ditampilkan dinamis.
 */
export default function Cover({
  guestName,
  onDone,
}: {
  guestName: string | null;
  onDone: () => void;
}) {
  const [phase, setPhase] = useState<"idle" | "loading" | "closing">("idle");

  const handleOpen = () => {
    if (phase !== "idle") return;
    setPhase("loading");
    window.setTimeout(() => setPhase("closing"), 1200);
    window.setTimeout(onDone, 2150);
  };

  return (
    <div
      className={`bg-night-jawa fixed inset-0 z-[100] overflow-hidden ${
        phase === "closing" ? "animate-cover-exit" : ""
      }`}
    >
      {/* Lapisan latar: pola kawung + mandala berputar + kelopak jatuh */}
      <div className="bg-kawung-dark absolute inset-0 opacity-[0.13]" aria-hidden="true" />
      <Mandala className="animate-spin-slower absolute left-1/2 top-1/2 h-[620px] w-[620px] -translate-x-1/2 -translate-y-1/2 text-gold/15" />
      {PETALS.map((p, i) => (
        <FallingPetal
          key={i}
          className={`petal absolute -top-12 ${p.size}`}
          style={{ left: p.left, animationDuration: p.duration, animationDelay: p.delay }}
        />
      ))}

      <div className="relative z-10 h-full overflow-y-auto overscroll-contain">
        <div className="flex min-h-full flex-col items-center justify-center px-6 py-10 text-center">
        <Gunungan className="animate-float-slow h-36 w-auto sm:h-44" variant="gold" />

        <div className="mt-6 flex items-center gap-4">
          <span className="gold-rule w-12 sm:w-20" />
          <p className="text-[11px] font-medium uppercase tracking-[0.42em] text-gold-light/90 sm:text-xs">
            {wedding.title}
          </p>
          <span className="gold-rule w-12 sm:w-20" />
        </div>

        <h1 className="font-script text-shadow-gold mt-5 text-6xl leading-tight text-gold-light sm:text-7xl">
          {wedding.groom.callName}
          <span className="mx-3 text-gold/80">&amp;</span>
          {wedding.bride.callName}
        </h1>

        <p className="mt-4 text-[11px] uppercase tracking-[0.3em] text-cream/75 sm:text-xs">
          {wedding.dateDisplay}
        </p>

        <OrnamentDivider className="mt-6 h-8 w-52" />

        {/* Panel tamu undangan */}
        <div className="mt-7 w-full max-w-sm rounded-xl border border-gold/45 bg-brown-ink/45 px-6 py-5 backdrop-blur-sm">
          <p className="text-xs leading-relaxed text-cream/70">
            Kepada Yth. Bapak/Ibu/Saudara/i
          </p>
          <p className="font-script mt-2 text-3xl leading-snug text-cream sm:text-4xl">
            {guestName ?? "Tamu Undangan"}
          </p>
          <p className="mt-3 text-[11px] leading-relaxed text-cream/50">
            Mohon maaf apabila terdapat kesalahan penulisan nama &amp; gelar.
          </p>
        </div>

        <button onClick={handleOpen} disabled={phase !== "idle"} className="btn-gold mt-8 px-8 py-3 text-sm">
          {phase === "loading" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Membuka Undangan…
            </>
          ) : (
            <>
              <MailOpen className="h-4 w-4" />
              Buka Undangan
            </>
          )}
        </button>
        </div>
      </div>
    </div>
  );
}
