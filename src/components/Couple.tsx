import { AtSign, MapPin } from "lucide-react";
import { wedding } from "@/config/wedding";
import type { PersonProfile } from "@/types";
import { Mandala, OrnateCorners } from "@/components/Ornaments";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

function PersonCard({ person, delay }: { person: PersonProfile; delay: number }) {
  const portrait = person.initial === wedding.groom.initial
    ? "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=480&q=80"
    : "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=480&q=80";
  return (
    <Reveal delay={delay} dir={person.initial === wedding.groom.initial ? "left" : "right"}>
      <article className="paper-card ornate-frame relative h-full rounded-xl px-6 py-10 text-center sm:px-8">
        <OrnateCorners />

        {/* Foto sementara dalam mandala berputar pelan */}
        <div className="relative mx-auto h-32 w-32">
          <Mandala className="animate-spin-slower absolute inset-0 h-full w-full text-gold-dark/80" />
          <img
            src={portrait}
            alt={`Foto sementara ${person.callName}`}
            className="absolute inset-3 h-[calc(100%-1.5rem)] w-[calc(100%-1.5rem)] rounded-full border-2 border-gold/70 object-cover shadow-md"
            loading="lazy"
          />
        </div>

        <h3 className="font-script mt-6 text-4xl text-brown sm:text-[44px]">
          {person.callName}
        </h3>
        <p className="mt-3 font-display text-lg font-semibold tracking-wide text-brown">
          {person.fullName}
        </p>

        <span className="gold-rule mx-auto mt-5 block w-24" />

        <p className="font-display mt-5 text-base italic text-brown-mid">{person.childOfLabel}</p>
        <p className="font-display mt-1 text-lg font-medium text-brown">
          {person.father}
          <span className="text-gold-dark"> &amp; </span>
          {person.mother}
        </p>

        <p className="mx-auto mt-5 flex max-w-[240px] items-start justify-center gap-1.5 text-sm leading-relaxed text-brown-mid">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />
          {person.address}
        </p>

        <p className="mt-3 inline-flex items-center gap-1.5 text-xs tracking-wide text-gold-dark">
          <AtSign className="h-3.5 w-3.5" />
          {person.instagram}
        </p>
      </article>
    </Reveal>
  );
}

/** Profil kedua mempelai dengan foto sementara yang dapat diganti nanti. */
export default function Couple() {
  return (
    <section id="mempelai" className="relative overflow-hidden bg-beige">
      <div className="bg-kawung absolute inset-0 opacity-[0.18]" aria-hidden="true" />
      <div className="relative mx-auto max-w-4xl px-6 py-20 sm:py-24">
        <SectionHeading
          eyebrow="Mempelai"
          title="Kedua Insan Bahagia"
          sub="Atas rahmat Allah SWT dan restu kedua keluarga, dua insan ini dipertemukan dalam ikatan pernikahan yang suci."
        />

        <div className="relative mt-14 grid gap-10 md:grid-cols-2 md:gap-8">
          <PersonCard person={wedding.groom} delay={80} />

          {/* Simpul & di antara kedua kartu (desktop) */}
          <div
            className="pointer-events-none absolute left-1/2 top-1/2 z-10 hidden -translate-x-1/2 -translate-y-1/2 md:block"
            aria-hidden="true"
          >
            <div className="flex h-16 w-16 rotate-45 items-center justify-center border border-gold bg-ivory shadow-[0_16px_36px_-16px_rgba(73,58,50,.7)]">
              <span className="font-script -rotate-45 text-4xl text-gold-dark">&amp;</span>
            </div>
          </div>

          <PersonCard person={wedding.bride} delay={180} />
        </div>
      </div>
    </section>
  );
}
