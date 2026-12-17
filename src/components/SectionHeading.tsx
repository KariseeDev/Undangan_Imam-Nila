import type { ReactNode } from "react";
import { OrnamentDivider } from "@/components/Ornaments";
import Reveal from "@/components/Reveal";

/** Judul section konsisten: eyebrow kecil berjarak lebar + judul serif + divider emas. */
export default function SectionHeading({
  eyebrow,
  title,
  sub,
  tone = "dark",
}: {
  eyebrow: string;
  title: ReactNode;
  sub?: string;
  tone?: "dark" | "light";
}) {
  const light = tone === "light";
  return (
    <div className="mx-auto max-w-2xl text-center">
      <Reveal>
        <p
          className={`text-[11px] font-medium uppercase tracking-[0.34em] sm:text-xs ${
            light ? "text-gold-light/90" : "text-gold-dark"
          }`}
        >
          {eyebrow}
        </p>
      </Reveal>
      <Reveal delay={90}>
        <h2
          className={`mt-3 font-display text-4xl font-semibold sm:text-5xl ${
            light ? "text-cream" : "text-brown"
          }`}
        >
          {title}
        </h2>
      </Reveal>
      <Reveal delay={160}>
        <OrnamentDivider className="mx-auto mt-4 h-8 w-56" />
      </Reveal>
      {sub && (
        <Reveal delay={230}>
          <p
            className={`mt-4 text-[15px] leading-relaxed ${
              light ? "text-cream/70" : "text-brown-mid"
            }`}
          >
            {sub}
          </p>
        </Reveal>
      )}
    </div>
  );
}
