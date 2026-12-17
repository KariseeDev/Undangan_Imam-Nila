import { useEffect, useState } from "react";
import { ToastProvider } from "@/components/Toast";
import Cover from "@/components/Cover";
import MusicPlayer from "@/components/MusicPlayer";
import Navigation from "@/components/Navigation";
import BackToTop from "@/components/BackToTop";
import ScrollProgress from "@/components/ScrollProgress";
import Hero from "@/components/Hero";
import Couple from "@/components/Couple";
import Event from "@/components/Event";
import LoveStory from "@/components/LoveStory";
import Guestbook from "@/components/Guestbook";
import Gift from "@/components/Gift";
import Footer from "@/components/Footer";
import { gamelan } from "@/lib/gamelan";
import { guestNameFromUrl } from "@/lib/utils";

/**
 * Undangan Pernikahan Digital — Adat Jawa
 * Imam Miftahul Farid & Nila Ardila
 */
export default function App() {
  const [coverOpen, setCoverOpen] = useState(true);
  const [guestName] = useState<string | null>(() => guestNameFromUrl());

  // Kunci gulir selama sampul masih tampil
  useEffect(() => {
    document.body.style.overflow = coverOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [coverOpen]);

  const handleCoverDone = () => {
    setCoverOpen(false);
    // Musik dimulai HANYA setelah interaksi pengguna (klik "Buka Undangan")
    void gamelan.start();
  };

  return (
    <ToastProvider>
      {coverOpen && <Cover guestName={guestName} onDone={handleCoverDone} />}

      <ScrollProgress />
      <MusicPlayer />

      <main>
        <Hero />
        <Couple />
        <Event />
        <LoveStory />
        <Guestbook />
        <Gift />
      </main>
      <Footer />

      <Navigation visible={!coverOpen} />
      <BackToTop />
    </ToastProvider>
  );
}
