import { Clock, Gem, MapPin, PartyPopper } from "lucide-react";
import { wedding } from "@/config/wedding";
import type { WeddingEventData } from "@/types";
import { Gunungan, OrnateCorners } from "@/components/Ornaments";
import Countdown from "@/components/Countdown";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

function EventCard({
  event,
  delay,
  dir,
}: {
  event: WeddingEventData;
  delay: number;
  dir: "left" | "right";
}) {
  const Icon = event.icon === "gem" ? Gem : PartyPopper;

  return (
    <Reveal delay={delay} dir={dir} className="h-full">
      <article className="paper-card ornate-frame relative mt-16 h-full rounded-xl px-6 pb-8 pt-4 text-center sm:px-8">
        <OrnateCorners />

        {/* Gunungan mengapung di atas kartu */}
        <Gunungan
          variant="gold"
          className="absolute -top-[86px] left-1/2 h-[86px] w-auto -translate-x-1/2 drop-shadow-[0_12px_18px_rgba(73,58,50,.35)]"
        />

        <div className="mt-10 flex items-center justify-center gap-3">
          <span className="gold-rule w-10" />
          <span className="flex h-10 w-10 rotate-45 items-center justify-center border border-gold/70 bg-ivory shadow-sm">
            <Icon className="h-[18px] w-[18px] -rotate-45 text-gold-dark" />
          </span>
          <span className="gold-rule w-10" />
        </div>

        <h3 className="font-display mt-4 text-3xl font-semibold text-brown">{event.name}</h3>
        <p className="font-display mt-2.5 text-xl font-medium text-brown-mid">
          {event.day}, {event.date}
        </p>

        <span className="gold-rule mx-auto mt-5 block w-20" />

        <p className="mt-5 inline-flex items-center gap-2 text-sm text-brown-mid">
          <Clock className="h-4 w-4 shrink-0 text-gold-dark" />
          {event.time}
        </p>
        <p className="mx-auto mt-3 flex max-w-xs items-start justify-center gap-1.5 text-sm leading-relaxed text-brown-mid">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />
          {event.venue}
        </p>

        {/* Google Maps dinonaktifkan sementara.
        <a
          href={mapsUrl(event.mapsQuery)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-outline-gold mt-7 px-6 py-2.5 text-sm"
        >
          <ExternalLink className="h-4 w-4" />
          Lihat Google Maps
        </a>
        */}
      </article>
    </Reveal>
  );
}

/** Detail Akad Nikah & Resepsi + hitung mundur real-time. */
export default function Event() {
  return (
    <section id="acara" className="relative overflow-hidden bg-cream">
      <div className="bg-kawung absolute inset-0 opacity-[0.12]" aria-hidden="true" />
      <div className="relative mx-auto max-w-4xl px-6 py-20 sm:py-24">
        <SectionHeading
          eyebrow="Rangkaian Acara"
          title="Waktu & Tempat"
          sub="Dengan penuh rasa syukur, kami mengundang Bapak/Ibu/Saudara/i untuk hadir pada rangkaian acara pernikahan kami."
        />

        <Reveal delay={200}>
          <p className="mt-14 text-center text-[11px] font-semibold uppercase tracking-[0.34em] text-gold-dark">
            Menghitung Hari Bahagia
          </p>
        </Reveal>
        <Countdown />

        <div className="mt-10 grid gap-12 pt-10 md:grid-cols-2 md:gap-10">
          {wedding.events.map((event, i) => (
            <EventCard
              key={event.id}
              event={event}
              delay={i * 140}
              dir={i === 0 ? "left" : "right"}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
