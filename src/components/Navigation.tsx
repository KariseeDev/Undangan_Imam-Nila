import {
  CalendarDays,
  Gift,
  Heart,
  Home,
  MessageCircle,
  Users,
  type LucideIcon,
} from "lucide-react";
import { useScrollSpy } from "@/hooks/useScrollSpy";

const ITEMS: { id: string; label: string; Icon: LucideIcon }[] = [
  { id: "beranda", label: "Beranda", Icon: Home },
  { id: "mempelai", label: "Mempelai", Icon: Users },
  { id: "acara", label: "Acara", Icon: CalendarDays },
  { id: "cerita", label: "Kisah", Icon: Heart },
  { id: "ucapan", label: "Ucapan", Icon: MessageCircle },
  { id: "gift", label: "Gift", Icon: Gift },
];

const IDS = ITEMS.map((item) => item.id);

const goTo = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
};

/**
 * Navigasi section: dock melayang di bawah (mobile, gaya undangan digital premium)
 * dan rel titik di sisi kanan (desktop).
 */
export default function Navigation({ visible }: { visible: boolean }) {
  const active = useScrollSpy(IDS);

  return (
    <nav
      aria-label="Navigasi section"
      className={`transition-all duration-700 ${
        visible ? "opacity-100" : "pointer-events-none translate-y-6 opacity-0"
      }`}
    >
      {/* Dock bawah — mobile */}
      <div
        className="fixed inset-x-3 bottom-3 z-[85] mx-auto max-w-md rounded-full border border-gold/45 bg-brown-deep/95 px-2 pt-2 shadow-[0_18px_40px_-14px_rgba(36,28,23,.95)] backdrop-blur md:hidden"
        style={{ paddingBottom: "calc(0.5rem + env(safe-area-inset-bottom))" }}
      >
        <div className="flex items-center justify-between">
          {ITEMS.map(({ id, label, Icon }) => (
            <button
              key={id}
              onClick={() => goTo(id)}
              aria-label={`Ke section ${label}`}
              className={`flex flex-1 flex-col items-center gap-1 rounded-full px-1 py-1.5 transition-colors duration-300 ${
                active === id ? "text-gold-light" : "text-cream/50 hover:text-cream/85"
              }`}
            >
              <Icon className="h-[19px] w-[19px]" />
              <span
                className={`h-1 w-1 rounded-full transition-all duration-300 ${
                  active === id ? "bg-gold-light" : "bg-transparent"
                }`}
              />
            </button>
          ))}
        </div>
      </div>

      {/* Rel samping — desktop */}
      <div className="fixed right-5 top-1/2 z-[85] hidden -translate-y-1/2 flex-col items-center gap-3.5 md:flex">
        {ITEMS.map(({ id, label, Icon }) => (
          <button
            key={id}
            onClick={() => goTo(id)}
            aria-label={`Ke section ${label}`}
            className="group relative flex items-center justify-center"
          >
            <span
              className={`absolute right-11 whitespace-nowrap rounded-md border border-gold/40 bg-brown-deep px-2.5 py-1 text-[11px] tracking-wide text-cream opacity-0 transition-all duration-300 group-hover:opacity-100 ${
                active === id ? "" : "translate-x-1 group-hover:translate-x-0"
              }`}
            >
              {label}
            </span>
            <span
              className={`flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-300 ${
                active === id
                  ? "scale-110 border-gold bg-gold text-brown-ink shadow-lg"
                  : "border-gold/40 bg-brown-deep/85 text-gold-light/80 hover:border-gold/80 hover:text-gold-light"
              }`}
            >
              <Icon className="h-4 w-4" />
            </span>
          </button>
        ))}
      </div>
    </nav>
  );
}
