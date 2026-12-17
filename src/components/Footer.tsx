import { wedding } from "@/config/wedding";
import {
  FallingPetal,
  Gunungan,
  KambojaFlower,
  OrnamentDivider,
} from "@/components/Ornaments";
import Reveal from "@/components/Reveal";

const PETALS = [
  { left: "10%", duration: "15s", delay: "0s", size: "w-3.5" },
  { left: "38%", duration: "18s", delay: "5s", size: "w-3" },
  { left: "70%", duration: "16s", delay: "2.5s", size: "w-4" },
  { left: "90%", duration: "14s", delay: "7s", size: "w-3" },
];

/** Section penutup: terima kasih, doa, dan nama mempelai. */
export default function Footer() {
  return (
    <footer className="bg-night-jawa relative overflow-hidden">
      <div className="bg-kawung-dark absolute inset-0 opacity-[0.12]" aria-hidden="true" />
      {PETALS.map((p, i) => (
        <FallingPetal
          key={i}
          className={`petal absolute -top-10 ${p.size} opacity-60`}
          style={{ left: p.left, animationDuration: p.duration, animationDelay: p.delay }}
        />
      ))}
      <KambojaFlower className="animate-float-slow absolute -left-10 bottom-16 h-28 w-28 opacity-40" />
      <KambojaFlower className="animate-float-slow absolute -right-8 top-20 h-24 w-24 rotate-[120deg] opacity-40" />

      <div className="relative mx-auto max-w-2xl px-6 py-20 text-center sm:py-24">
        <Reveal>
          <Gunungan className="animate-float-slow mx-auto h-28 w-auto" variant="gold" />
          <p className="mt-8 text-[11px] font-medium uppercase tracking-[0.34em] text-gold-light/90">
            Penutup
          </p>
          <h2 className="font-display mt-3 text-4xl font-semibold text-cream sm:text-5xl">
            Ucapan Terima Kasih
          </h2>
        </Reveal>

        <Reveal delay={120}>
          <p className="mt-6 text-[15px] leading-relaxed text-cream/70">
            Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila
            Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu kepada kedua
            mempelai. Atas perhatian dan doa baiknya, kami ucapkan terima kasih.
          </p>
          <p className="font-display mt-5 text-lg italic text-cream/80">
            Wassalamu&rsquo;alaikum Warahmatullahi Wabarakatuh
          </p>
        </Reveal>

        {/* Doa untuk mempelai */}
        <Reveal delay={200}>
          <div className="mt-10 rounded-xl border border-gold/40 bg-brown-ink/45 px-6 py-7 backdrop-blur-sm sm:px-10">
            <p className="font-arabic text-2xl leading-[2.2] text-gold-light" lang="ar" dir="rtl">
              {wedding.prayer.arabic}
            </p>
            <OrnamentDivider className="mx-auto mt-4 h-7 w-44" />
            <p className="font-display mt-3 text-base italic leading-relaxed text-cream/75">
              {wedding.prayer.translation}
            </p>
            <p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.3em] text-gold/80">
              {wedding.prayer.source}
            </p>
          </div>
        </Reveal>

        <Reveal delay={260}>
          <p className="mt-12 text-sm tracking-wide text-cream/60">Kami yang berbahagia,</p>
          <p className="font-script text-shadow-gold mt-4 text-5xl text-gold-light sm:text-6xl">
            {wedding.groom.callName}
            <span className="mx-2.5 text-gold/80">&amp;</span>
            {wedding.bride.callName}
          </p>
          <p className="mt-3 text-xs uppercase tracking-[0.26em] text-cream/50">
            Beserta Keluarga Besar Kedua Mempelai
          </p>
        </Reveal>

        <div className="mt-14 border-t border-gold/25 pt-6">
          <p className="text-[11px] tracking-wide text-cream/40">
            Undangan Pernikahan Digital · {wedding.dateDisplay} · Ds. Terban, Warungasem, Kab. Batang
          </p>
        </div>
      </div>
    </footer>
  );
}
