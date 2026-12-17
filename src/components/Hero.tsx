import { CalendarDays } from "lucide-react";
import { wedding } from "@/config/wedding";
import { KambojaFlower, Mandala, OrnamentDivider } from "@/components/Ornaments";
import Reveal from "@/components/Reveal";

/** Section pembuka: basmalah, ayat pernikahan, nama mempelai. */
export default function Hero() {
  const { groom, bride, quranQuote } = wedding;

  return (
    <section id="beranda" className="relative overflow-hidden bg-cream">
      <div className="bg-kawung absolute inset-0 opacity-[0.14]" aria-hidden="true" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(90% 60% at 50% 0%, rgba(255,253,249,.95), transparent 65%), radial-gradient(80% 50% at 50% 100%, rgba(233,221,213,.85), transparent 60%)",
        }}
        aria-hidden="true"
      />
      <Mandala className="animate-spin-slower absolute left-1/2 top-[38%] h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 text-gold/15" />

      <KambojaFlower className="animate-float-slow absolute -left-10 top-16 h-32 w-32 opacity-60" />
      <KambojaFlower className="animate-float-slow absolute -right-12 bottom-24 h-36 w-36 rotate-[140deg] opacity-50" />

      <div className="relative mx-auto max-w-3xl px-6 py-24 text-center sm:py-28">
        <Reveal>
          <p className="font-arabic text-3xl text-brown sm:text-4xl" lang="ar" dir="rtl">
            بِسْمِ اللهِ الرَّحْمَنِ الرَّحِيْمِ
          </p>
          <p className="font-display mt-3 text-lg italic text-brown-mid sm:text-xl">
            Assalamu&rsquo;alaikum Warahmatullahi Wabarakatuh
          </p>
        </Reveal>

        <Reveal delay={120}>
          <p className="mx-auto mt-8 max-w-xl text-[15px] leading-relaxed text-brown-mid">
            Dengan memohon rahmat dan ridha Allah SWT, kami bermaksud menyelenggarakan
            pernikahan putra-putri kami:
          </p>
        </Reveal>

        <Reveal delay={200}>
          <div className="mt-8">
            <h2 className="font-script text-shadow-gold text-6xl leading-tight text-brown sm:text-7xl">
              {groom.callName}
              <span className="mx-3 text-5xl text-gold-dark sm:text-6xl">&amp;</span>
              {bride.callName}
            </h2>
            <p className="mt-5 text-sm font-medium uppercase tracking-[0.22em] text-brown-mid sm:text-base">
              {groom.fullName} <span className="text-gold-dark">&amp;</span> {bride.fullName}
            </p>
          </div>
        </Reveal>

        <Reveal delay={280}>
          <div className="mt-8 inline-flex items-center gap-2.5 rounded-full border border-gold/60 bg-ivory/80 px-6 py-2.5 shadow-[0_12px_28px_-18px_rgba(73,58,50,.8)]">
            <CalendarDays className="h-4 w-4 text-gold-dark" />
            <span className="text-sm font-medium tracking-wide text-brown">
              {wedding.dateDisplay}
            </span>
          </div>
        </Reveal>

        {/* Kutipan Ar-Rum 21 */}
        <Reveal delay={340}>
          <figure className="paper-card ornate-frame mx-auto mt-14 max-w-2xl rounded-xl px-6 py-8 sm:px-10">
            <p
              className="font-arabic text-2xl leading-[2.4] text-brown sm:text-[28px]"
              lang="ar"
              dir="rtl"
            >
              {quranQuote.arabic}
            </p>
            <OrnamentDivider className="mx-auto mt-5 h-7 w-44" />
            <blockquote className="font-display mt-4 text-base italic leading-relaxed text-brown-mid sm:text-lg">
              {quranQuote.translation}
            </blockquote>
            <figcaption className="mt-4 text-[11px] font-semibold uppercase tracking-[0.3em] text-gold-dark">
              {quranQuote.source}
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
