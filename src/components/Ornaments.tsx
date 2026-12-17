/**
 * Seluruh ornamen visual undangan — 100% SVG, tanpa foto.
 * Gunungan (kayon), mandala, bunga kamboja, sulur sudut, dan divider emas.
 */
import { useId, type CSSProperties } from "react";

function useGid(prefix: string): string {
  const raw = useId();
  return `${prefix}-${raw.replace(/[^a-zA-Z0-9_-]/g, "")}`;
}

const GOLD_STOPS = (
  <>
    <stop offset="0%" stopColor="#E7D3AC" />
    <stop offset="45%" stopColor="#C6A477" />
    <stop offset="100%" stopColor="#9F7E50" />
  </>
);

/* ————————————————————————— GUNUNGAN / KAYON ————————————————————————— */

const GUNUNGAN_PATH =
  "M100 10 C 109 26 118 36 130 46 C 124 50 120 55 118 62 C 133 71 145 85 151 102 " +
  "C 143 104 137 109 133 116 C 149 128 159 146 163 166 C 154 167 147 171 141 178 " +
  "C 152 192 158 210 158 230 L 158 244 L 42 244 L 42 230 C 42 210 48 192 59 178 " +
  "C 53 171 46 167 37 166 C 41 146 51 128 67 116 C 63 109 57 104 49 102 " +
  "C 55 85 67 71 82 62 C 80 55 76 50 70 46 C 82 36 91 26 100 10 Z";

export function Gunungan({
  className,
  variant = "gold",
}: {
  className?: string;
  variant?: "gold" | "line";
}) {
  const gid = useGid("gunungan");
  const gold = `url(#${gid})`;
  return (
    <svg
      viewBox="0 0 200 292"
      className={className}
      role="img"
      aria-label="Ornamen gunungan Jawa"
      fill="none"
    >
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="0.35" y2="1">
          {GOLD_STOPS}
        </linearGradient>
      </defs>

      {variant === "gold" ? (
        <path d={GUNUNGAN_PATH} fill={gold} stroke="#8A6B42" strokeWidth="1.5" />
      ) : (
        <path d={GUNUNGAN_PATH} stroke="currentColor" strokeWidth="2" />
      )}

      {/* Siluet dalam */}
      <g transform="translate(30 46) scale(0.7)">
        <path
          d={GUNUNGAN_PATH}
          stroke={variant === "gold" ? "#6E5138" : "currentColor"}
          strokeWidth="1.6"
          opacity="0.75"
        />
      </g>

      {/* Pohon hayat + sulur */}
      <g
        stroke={variant === "gold" ? "#5E4634" : "currentColor"}
        strokeWidth="1.8"
        strokeLinecap="round"
        fill="none"
        opacity="0.9"
      >
        <path d="M100 104 L100 224" />
        <path d="M100 82 C 95 90 95 97 100 104 C 105 97 105 90 100 82 Z" />
        <path d="M100 126 C 91 122 85 114 87 104 C 88 99 92 96 96 99" />
        <path d="M100 126 C 109 122 115 114 113 104 C 112 99 108 96 104 99" />
        <path d="M100 158 C 89 154 81 145 84 134 C 85.5 128 90 125 95 128" />
        <path d="M100 158 C 111 154 119 145 116 134 C 114.5 128 110 125 105 128" />
        <path d="M100 192 C 87 188 78 178 81 165 C 83 158 89 154 95 158" />
        <path d="M100 192 C 113 188 122 178 119 165 C 117 158 111 154 105 158" />
        <path d="M100 224 C 93 229 85 230 78 227" />
        <path d="M100 224 C 107 229 115 230 122 227" />
      </g>
      <g fill={variant === "gold" ? "#5E4634" : "currentColor"} opacity="0.9">
        <circle cx="87" cy="103" r="2.6" />
        <circle cx="113" cy="103" r="2.6" />
        <circle cx="84" cy="133" r="2.6" />
        <circle cx="116" cy="133" r="2.6" />
        <circle cx="81" cy="164" r="2.6" />
        <circle cx="119" cy="164" r="2.6" />
      </g>

      {/* Alas */}
      {variant === "gold" ? (
        <>
          <path d="M32 252 L168 252 L158 270 L42 270 Z" fill={gold} stroke="#8A6B42" strokeWidth="1.4" />
          <rect x="52" y="276" width="96" height="7" rx="3.5" fill={gold} stroke="#8A6B42" strokeWidth="1.2" />
        </>
      ) : (
        <>
          <path d="M32 252 L168 252 L158 270 L42 270 Z" stroke="currentColor" strokeWidth="2" />
          <rect x="52" y="276" width="96" height="7" rx="3.5" stroke="currentColor" strokeWidth="2" />
        </>
      )}
    </svg>
  );
}

/* ————————————————————————— MANDALA / ROSET ————————————————————————— */

export function Mandala({ className, style }: { className?: string; style?: CSSProperties }) {
  const petals = Array.from({ length: 12 }, (_, i) => i * 30);
  const innerPetals = Array.from({ length: 12 }, (_, i) => i * 30 + 15);
  const dots = Array.from({ length: 12 }, (_, i) => i * 30);
  return (
    <svg viewBox="0 0 200 200" className={className} style={style} aria-hidden="true" fill="none">
      <circle cx="100" cy="100" r="97" stroke="currentColor" strokeWidth="1" />
      <circle cx="100" cy="100" r="90" stroke="currentColor" strokeWidth="0.8" strokeDasharray="3 5" />
      <g stroke="currentColor" strokeWidth="1.1">
        {petals.map((r) => (
          <path
            key={r}
            d="M100 6 C 109 24 109 46 100 62 C 91 46 91 24 100 6 Z"
            transform={`rotate(${r} 100 100)`}
          />
        ))}
      </g>
      <circle cx="100" cy="100" r="56" stroke="currentColor" strokeWidth="1" />
      <g stroke="currentColor" strokeWidth="0.9">
        {innerPetals.map((r) => (
          <path
            key={r}
            d="M100 48 C 107 58 107 72 100 84 C 93 72 93 58 100 48 Z"
            transform={`rotate(${r} 100 100)`}
          />
        ))}
      </g>
      <circle cx="100" cy="100" r="20" stroke="currentColor" strokeWidth="1.1" />
      <circle cx="100" cy="100" r="9" fill="currentColor" opacity="0.85" />
      <g fill="currentColor">
        {dots.map((r) => (
          <circle key={r} cx="100" cy="15" r="2.4" transform={`rotate(${r} 100 100)`} />
        ))}
      </g>
    </svg>
  );
}

/* ————————————————————————— DIVIDER EMAS ————————————————————————— */

export function OrnamentDivider({ className }: { className?: string }) {
  const gid = useGid("divider");
  const petals = [0, 45, 90, 135, 180, 225, 270, 315];
  return (
    <svg viewBox="0 0 320 40" className={className} aria-hidden="true" fill="none">
      <defs>
        <linearGradient id={`${gid}-l`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#C6A477" stopOpacity="0" />
          <stop offset="100%" stopColor="#B08D5C" />
        </linearGradient>
        <linearGradient id={`${gid}-r`} x1="1" y1="0" x2="0" y2="0">
          <stop offset="0%" stopColor="#C6A477" stopOpacity="0" />
          <stop offset="100%" stopColor="#B08D5C" />
        </linearGradient>
      </defs>
      <path d="M6 20 H126" stroke={`url(#${gid}-l)`} strokeWidth="1.2" />
      <path d="M194 20 H314" stroke={`url(#${gid}-r)`} strokeWidth="1.2" />
      <g stroke="#B08D5C" strokeWidth="1.1">
        {petals.map((r) => (
          <path
            key={r}
            d="M160 6 C 163.5 12 163.5 16 160 20 C 156.5 16 156.5 12 160 6 Z"
            transform={`rotate(${r} 160 20)`}
          />
        ))}
      </g>
      <circle cx="160" cy="20" r="3.2" fill="#B08D5C" />
      <rect x="131" y="15.5" width="9" height="9" transform="rotate(45 135.5 20)" stroke="#B08D5C" strokeWidth="1.1" />
      <rect x="180" y="15.5" width="9" height="9" transform="rotate(45 184.5 20)" stroke="#B08D5C" strokeWidth="1.1" />
      <circle cx="146" cy="20" r="1.7" fill="#B08D5C" />
      <circle cx="174" cy="20" r="1.7" fill="#B08D5C" />
    </svg>
  );
}

/* ————————————————————————— SULUR SUDUT ————————————————————————— */

export function CornerFlourish({
  className,
  rotate = 0,
}: {
  className?: string;
  rotate?: 0 | 90 | 180 | 270;
}) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      style={{ transform: `rotate(${rotate}deg)` }}
      aria-hidden="true"
      fill="none"
    >
      <g stroke="currentColor" strokeLinecap="round">
        <path d="M6 118 C 6 62 14 26 56 10" strokeWidth="2" />
        <path d="M56 10 C 45 15 39 23 41 33 C 42.5 39 48 41 52 37 C 55 34 54 29 50 28" strokeWidth="1.6" />
        <path d="M22 76 C 30 68 42 66 50 72" strokeWidth="1.4" opacity="0.85" />
        <path d="M10 100 C 20 96 28 98 34 106" strokeWidth="1.4" opacity="0.85" />
        <path d="M30 46 C 38 40 48 40 53 46 C 48 52 38 52 30 46 Z" strokeWidth="1.4" />
        <path d="M14 84 C 22 78 32 78 37 84 C 32 90 22 90 14 84 Z" strokeWidth="1.4" />
      </g>
      <g fill="currentColor">
        <circle cx="56" cy="10" r="2.6" />
        <circle cx="50" cy="72" r="2.2" />
        <circle cx="34" cy="106" r="2.2" />
        <circle cx="74" cy="6" r="1.8" opacity="0.8" />
        <circle cx="6" cy="74" r="1.8" opacity="0.8" />
      </g>
    </svg>
  );
}

/* ————————————————————————— BUNGA KAMBOJA ————————————————————————— */

export function KambojaFlower({ className }: { className?: string }) {
  const petals = [0, 72, 144, 216, 288];
  const gid = useGid("kamboja");
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true" fill="none">
      <defs>
        <radialGradient id={gid} cx="0.5" cy="0.35" r="0.75">
          <stop offset="0%" stopColor="#FFFDF9" />
          <stop offset="70%" stopColor="#F1E4CF" />
          <stop offset="100%" stopColor="#DCC49C" />
        </radialGradient>
      </defs>
      <g transform="rotate(8 50 50)">
        {petals.map((r) => (
          <path
            key={r}
            d="M50 50 C 41 41 38.5 23 50 6 C 61.5 23 59 41 50 50 Z"
            transform={`rotate(${r} 50 50)`}
            fill={`url(#${gid})`}
            stroke="#C6A477"
            strokeWidth="1"
          />
        ))}
      </g>
      <circle cx="50" cy="50" r="6.5" fill="#C6A477" />
      <circle cx="50" cy="50" r="3" fill="#A8875A" />
    </svg>
  );
}

/* ————————————————————————— KELopak BUNGA JATUH ————————————————————————— */

export function FallingPetal({ style, className }: { style?: CSSProperties; className?: string }) {
  return (
    <svg viewBox="0 0 24 40" className={className} style={style} aria-hidden="true">
      <path
        d="M12 1.5 C 20 11 21.5 26 12 38.5 C 2.5 26 4 11 12 1.5 Z"
        fill="#F3E7D2"
        stroke="#D3B98D"
        strokeWidth="0.8"
        opacity="0.85"
      />
      <path d="M12 5 C 12.5 16 12.5 27 12 35" stroke="#D3B98D" strokeWidth="0.7" opacity="0.7" />
    </svg>
  );
}

/* ————————————————————————— BINGKAI KARTU ORNAMENTAL ————————————————————————— */

export function OrnateCorners({ tone = "text-gold-dark" }: { tone?: string }) {
  return (
    <>
      <CornerFlourish className={`pointer-events-none absolute left-1.5 top-1.5 h-12 w-12 ${tone}`} />
      <CornerFlourish rotate={90} className={`pointer-events-none absolute right-1.5 top-1.5 h-12 w-12 ${tone}`} />
      <CornerFlourish rotate={270} className={`pointer-events-none absolute bottom-1.5 left-1.5 h-12 w-12 ${tone}`} />
      <CornerFlourish rotate={180} className={`pointer-events-none absolute bottom-1.5 right-1.5 h-12 w-12 ${tone}`} />
    </>
  );
}
