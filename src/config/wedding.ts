/**
 * ═══════════════════════════════════════════════════════════════
 *  KONFIGURASI DATA PERNIKAHAN — Pusat seluruh konten undangan.
 *  Cukup ubah file ini untuk mengganti nama, tanggal, lokasi,
 *  kisah cinta, dan kutipan tanpa menyentuh komponen apa pun.
 * ═══════════════════════════════════════════════════════════════
 */
import type { LoveStoryItem, PersonProfile, WeddingEventData } from "@/types";

export const wedding = {
  /** Judul umum */
  title: "The Wedding of",
  coupleShort: "Imam & Nila",
  dateDisplay: "Rabu · 13 Januari 2027",

  /** Target hitung mundur (ISO 8601, WIB = UTC+7) */
  countdownTarget: "2027-01-14T07:00:00+07:00",

  /** ——— Mempelai Pria ——— */
  groom: {
    initial: "I",
    callName: "Imam",
    fullName: "Imam Miftahul Farid",
    childOfLabel: "Putra dari",
    father: "Bapak Nur Hamzah",
    mother: "Ibu Robiyanah",
    address: "Terban, Warungasem, Kab. Batang",
    instagram: "@imam.mfarid",
  } satisfies PersonProfile,

  /** ——— Mempelai Wanita ——— */
  bride: {
    initial: "N",
    callName: "Nila",
    fullName: "Nila Ardila",
    childOfLabel: "Putri dari",
    father: "Bapak Abdurrahman",
    mother: "Ibu Zuhriyah",
    address: "Soko, Pekalongan",
    instagram: "@nilaardila",
  } satisfies PersonProfile,

  /** ——— Rangkaian Acara ——— */
  events: [
    {
      id: "akad",
      name: "Akad Nikah",
      icon: "gem",
      day: "Kamis",
      date: "14 Januari 2027",
      dateISO: "2027-01-14T07:00:00+07:00",
      time: "Pukul 07.00 WIB s.d. selesai",
      venue: "Jl. Otto Iskandar Dinata, RT 01 / RW 04, Gang 14, Soko, Pekalongan",
      mapsQuery: "https://www.google.com/maps/place/6%C2%B055%2739.9%22S+109%C2%B041%2737.7%22E/@-6.92774,109.693797,17z/data=!3m1!4b1!4m4!3m3!8m2!3d-6.92774!4d109.693797?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D",
    },
    {
      id: "resepsi",
      name: "Resepsi",
      icon: "party",
      day: "Kamis Malam Jumat",
      date: "14 Januari 2027",
      dateISO: "2027-01-13T19:30:00+07:00",
      time: "Pukul 19.30 WIB s.d. selesai",
      venue: "Jl. Otto Iskandar Dinata, RT 01 / RW 04, Gang 14, Soko, Pekalongan",
      mapsQuery: "https://www.google.com/maps/place/6%C2%B055%2739.9%22S+109%C2%B041%2737.7%22E/@-6.92774,109.693797,17z/data=!3m1!4b1!4m4!3m3!8m2!3d-6.92774!4d109.693797?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D",
    },
  ] satisfies WeddingEventData[],

  /** ——— Perjalanan Cinta (mudah diedit: tambah/kurangi item) ——— */
  loveStory: [
    {
      period: "Tahun 2019",
      title: "Pertemuan Pertama",
      icon: "sparkles",
      text: "Takdir mempertemukan keduanya di Pekalongan, dalam sebuah silaturahmi keluarga besar. Sapa sederhana yang tak pernah disangka menjadi awal dari segalanya.",
    },
    {
      period: "Tahun 2023",
      title: "Menjalin Taaruf",
      icon: "heart",
      text: "Dengan niat yang baik serta restu kedua orang tua, keduanya menjalani proses taaruf — saling mengenal dalam ketaatan dan menjaga adab.",
    },
    {
      period: "Tahun 2026",
      title: "Khitbah · Lamaran",
      icon: "gem",
      text: "Keluarga besar Bapak Nur Hamzah datang meminang Nila untuk Imam. Dua keluarga menjadi satu, diikat oleh doa dan restu para sesepuh.",
    },
    {
      period: "14 Januari 2027",
      title: "Akad Nikah",
      icon: "flower",
      text: "InsyaAllah, keduanya menyempurnakan separuh agama dalam ikatan pernikahan yang sakral, disaksikan keluarga dan handai taulan.",
    },
  ] satisfies LoveStoryItem[],

  /** ——— Kutipan Pembuka (QS. Ar-Rum: 21) ——— */
  quranQuote: {
    arabic:
      "وَمِنْ اٰيٰتِهٖٓ اَنْ خَلَقَ لَكُمْ مِّنْ اَنْفُسِكُمْ اَزْوَاجًا لِّتَسْكُنُوْٓا اِلَيْهَا وَجَعَلَ بَيْنَكُمْ مَوَدَّةً وَّرَحْمَةً ۗ",
    translation:
      "“Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang.”",
    source: "QS. Ar-Rum : 21",
  },

  /** ——— Doa Penutup ——— */
  prayer: {
    arabic: "بَارَكَ اللهُ لَكَ وَبَارَكَ عَلَيْكَ وَجَمَعَ بَيْنَكُمَا فِيْ خَيْرٍ",
    translation:
      "“Semoga Allah memberkahimu di waktu bahagia dan memberkahimu di waktu susah, serta mengumpulkan kalian berdua dalam kebaikan.”",
    source: "HR. Abu Dawud",
  },

  /** ——— Pengaturan Buku Tamu ——— */
  guestbook: {
    pageSize: 6,
    maxMessageLength: 500,
    /** Jeda minimum antar kiriman (anti spam) dalam milidetik */
    cooldownMs: 20_000,
  },
} as const;
