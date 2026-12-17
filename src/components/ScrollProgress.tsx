import { useEffect, useState } from "react";

/** Bilah progres gulir tipis berwarna emas di puncak halaman. */
export default function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div className="fixed left-0 top-0 z-[95] h-[3px] w-full" aria-hidden="true">
      <div
        className="h-full bg-gradient-to-r from-gold-dark via-gold-light to-gold-dark shadow-[0_0_8px_rgba(198,164,119,.8)]"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}
