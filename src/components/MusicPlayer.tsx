import { useEffect, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { gamelan } from "@/lib/gamelan";

/** Tombol musik latar melayang (gamelan sintesis Web Audio). */
export default function MusicPlayer() {
  const [playing, setPlaying] = useState(false);

  useEffect(() => gamelan.subscribe(setPlaying), []);

  return (
    <button
      onClick={() => gamelan.toggle()}
      aria-label={playing ? "Matikan musik latar" : "Putar musik latar"}
      className="fixed right-4 top-4 z-[90] flex items-center gap-2.5 rounded-full border border-gold/60 bg-brown-deep/90 py-2.5 pl-3 pr-3.5 text-gold-light shadow-[0_14px_30px_-12px_rgba(36,28,23,.9)] backdrop-blur transition-all duration-300 hover:scale-105 hover:bg-brown-deep sm:pr-4"
    >
      <span className="relative flex h-6 w-6 items-center justify-center">
        {playing && (
          <span className="animate-glow-ring absolute inset-0 rounded-full border border-gold/60" />
        )}
        {playing ? <Volume2 className="h-[18px] w-[18px]" /> : <VolumeX className="h-[18px] w-[18px]" />}
      </span>

      {playing && (
        <span className="flex h-3.5 items-end gap-[3px]" aria-hidden="true">
          <span className="eq-bar w-[3px] rounded-sm bg-gold-light" style={{ height: "100%", animationDelay: "0s" }} />
          <span className="eq-bar w-[3px] rounded-sm bg-gold-light" style={{ height: "70%", animationDelay: "0.22s" }} />
          <span className="eq-bar w-[3px] rounded-sm bg-gold-light" style={{ height: "90%", animationDelay: "0.44s" }} />
        </span>
      )}

      <span className="hidden text-[10px] font-medium uppercase tracking-[0.22em] sm:inline">
        {playing ? "Gamelan" : "Musik"}
      </span>
    </button>
  );
}
