import { Flower2, Gem, Heart, Sparkles, type LucideIcon } from "lucide-react";
import { wedding } from "@/config/wedding";
import type { LoveStoryItem } from "@/types";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

const ICONS: Record<LoveStoryItem["icon"], LucideIcon> = {
  sparkles: Sparkles,
  heart: Heart,
  gem: Gem,
  flower: Flower2,
};

/** Perjalanan cinta kedua mempelai dalam timeline elegan. */
export default function LoveStory() {
  return (
    <section id="cerita" className="relative overflow-hidden bg-beige">
      <div className="bg-kawung absolute inset-0 opacity-[0.18]" aria-hidden="true" />
      <div className="relative mx-auto max-w-3xl px-6 py-20 sm:py-24">
        <SectionHeading
          eyebrow="Love Story"
          title="Perjalanan Cinta Kami"
          sub="Setiap langkah adalah bagian dari takdir yang indah — hingga akhirnya kami memutuskan untuk berjalan bersama selamanya."
        />

        <div className="relative mt-16">
          {/* Garis waktu vertikal */}
          <span
            className="absolute bottom-2 left-5 top-2 w-px bg-gradient-to-b from-transparent via-gold-dark/70 to-transparent md:left-1/2"
            aria-hidden="true"
          />

          {wedding.loveStory.map((item, i) => {
            const Icon = ICONS[item.icon];
            const onLeft = i % 2 === 0;
            return (
              <div
                key={item.title}
                className="relative mb-12 last:mb-0 md:grid md:grid-cols-2 md:gap-16"
              >
                {/* Penanda timeline */}
                <span className="absolute left-5 top-1 z-10 -translate-x-1/2 md:left-1/2">
                  <span className="flex h-11 w-11 rotate-45 items-center justify-center border border-gold bg-ivory shadow-[0_12px_24px_-12px_rgba(73,58,50,.7)]">
                    <Icon className="h-[18px] w-[18px] -rotate-45 text-gold-dark" />
                  </span>
                </span>

                <div className={onLeft ? "md:col-start-1" : "md:col-start-2"}>
                  <Reveal delay={80} dir={onLeft ? "left" : "right"}>
                    <article
                      className={`paper-card ornate-frame ml-12 rounded-xl p-6 md:ml-0 ${
                        onLeft ? "md:text-right" : ""
                      }`}
                    >
                      <p className="font-display text-base font-semibold italic text-gold-dark">
                        {item.period}
                      </p>
                      <h3 className="font-display mt-1.5 text-2xl font-semibold text-brown">
                        {item.title}
                      </h3>
                      <span
                        className={`gold-rule mt-3 block w-14 ${onLeft ? "md:ml-auto" : ""}`}
                      />
                      <p className="mt-3 text-sm leading-relaxed text-brown-mid">{item.text}</p>
                    </article>
                  </Reveal>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
