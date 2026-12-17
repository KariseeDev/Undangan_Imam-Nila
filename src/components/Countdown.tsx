import { wedding } from "@/config/wedding";
import { pad2, useCountdown } from "@/hooks/useCountdown";

/** Hitung mundur real-time menuju akad nikah. */
export default function Countdown() {
  const parts = useCountdown(wedding.countdownTarget);

  if (parts.passed) {
    return (
      <div className="paper-card ornate-frame mx-auto mt-12 max-w-xl rounded-xl px-8 py-8 text-center">
        <p className="font-display text-2xl font-semibold text-brown">
          Alhamdulillah, acara telah berlangsung.
        </p>
        <p className="mt-2 text-sm text-brown-mid">
          Terima kasih atas seluruh doa restu yang telah diberikan.
        </p>
      </div>
    );
  }

  const cells = [
    { value: parts.days, label: "Hari" },
    { value: parts.hours, label: "Jam" },
    { value: parts.minutes, label: "Menit" },
    { value: parts.seconds, label: "Detik" },
  ];

  return (
    <div className="mx-auto mt-12 grid max-w-xl grid-cols-4 gap-2 sm:gap-4">
      {cells.map((cell) => (
        <div key={cell.label} className="paper-card ornate-frame rounded-lg px-1 py-4 text-center sm:py-5">
          <span
            key={cell.value}
            className="countdown-tick font-display block text-3xl font-semibold tabular-nums text-brown sm:text-5xl"
          >
            {pad2(cell.value)}
          </span>
          <span className="mt-1.5 block text-[9px] font-semibold uppercase tracking-[0.28em] text-gold-dark sm:text-[11px]">
            {cell.label}
          </span>
        </div>
      ))}
    </div>
  );
}
