import { useEffect, useState } from "react";
import { ChevronUp } from "lucide-react";

/** Tombol kembali ke atas — muncul setelah halaman digulir. */
export default function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Kembali ke atas"
      className={`fixed bottom-24 right-4 z-[84] rounded-full border border-gold/60 bg-brown-deep/95 p-3 text-gold-light shadow-xl backdrop-blur transition-all duration-500 hover:scale-110 hover:bg-brown-deep md:bottom-8 md:right-6 ${
        show ? "opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <ChevronUp className="h-5 w-5" />
    </button>
  );
}
