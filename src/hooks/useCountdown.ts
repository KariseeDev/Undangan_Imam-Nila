import { useEffect, useMemo, useState } from "react";

export interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  passed: boolean;
}

function compute(target: number): CountdownParts {
  const diff = target - Date.now();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0, passed: true };
  return {
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor(diff / 3_600_000) % 24,
    minutes: Math.floor(diff / 60_000) % 60,
    seconds: Math.floor(diff / 1_000) % 60,
    passed: false,
  };
}

/** Hitung mundur real-time menuju tanggal target (ISO 8601). */
export function useCountdown(targetISO: string): CountdownParts {
  const target = useMemo(() => new Date(targetISO).getTime(), [targetISO]);
  const [parts, setParts] = useState<CountdownParts>(() => compute(target));

  useEffect(() => {
    const timer = window.setInterval(() => setParts(compute(target)), 1000);
    return () => window.clearInterval(timer);
  }, [target]);

  return parts;
}

export const pad2 = (n: number): string => String(n).padStart(2, "0");
