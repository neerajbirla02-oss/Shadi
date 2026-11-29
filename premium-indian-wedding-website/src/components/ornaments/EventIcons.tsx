import { palette } from "./Ornaments";

/** Fine-line gold icons for each ceremony (48 × 48). */
export function EventIcon({ id, className = "" }: { id: string; className?: string }) {
  const common = {
    viewBox: "0 0 48 48",
    className,
    fill: "none",
    stroke: palette.goldDark,
    strokeWidth: 1.2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
    focusable: false,
  };

  switch (id) {
    case "haldi": // bowl of turmeric with petals
      return (
        <svg {...common}>
          <path d="M7 26 H41 C41 36 33 42 24 42 C15 42 7 36 7 26Z" />
          <path d="M15 26 C17 17 31 17 33 26" />
          <path d="M19 42 L17.5 45 H30.5 L29 42" />
          <circle cx="24" cy="9" r="2.2" fill={palette.marigold} stroke="none" />
          <circle cx="16" cy="13" r="1.8" fill={palette.marigold} stroke="none" />
          <circle cx="32" cy="13" r="1.8" fill={palette.marigold} stroke="none" />
          <path d="M11 31 H37" strokeOpacity=".5" />
        </svg>
      );
    case "mehendi": // paisley (buta) motif
      return (
        <svg {...common}>
          <path d="M25 5 C38 7 42 22 34 32 C28 40 15 40 12 30 C10 22 17 17 22 20 C26 23 23 29 19 28" />
          <path d="M26 12 C33 14 35 22 31 28" strokeOpacity=".6" />
          <circle cx="30" cy="18" r="1" fill={palette.goldDark} stroke="none" />
          <circle cx="28" cy="25" r="1" fill={palette.goldDark} stroke="none" />
          <circle cx="22" cy="33" r="1" fill={palette.goldDark} stroke="none" />
          <path d="M8 40 C12 44 18 44 22 42" strokeOpacity=".6" />
        </svg>
      );
    case "sangeet": // dholak drum with a note
      return (
        <svg {...common}>
          <ellipse cx="9" cy="28" rx="3.5" ry="8" />
          <ellipse cx="39" cy="28" rx="3.5" ry="8" />
          <path d="M9 20 C18 17 30 17 39 20 M9 36 C18 39 30 39 39 36" />
          <path d="M14 19 L19 37 M21 18 L26 38 M28 18 L33 37 M34 19 L38 33" strokeOpacity=".55" />
          <path d="M30 6 V13" />
          <ellipse cx="28" cy="13.5" rx="2.6" ry="1.8" fill={palette.goldDark} stroke="none" />
          <path d="M30 6 C33 7 34 9 34 11" />
        </svg>
      );
    default: // wedding – kalash with mango leaves & coconut
      return (
        <svg {...common}>
          <path d="M17 21 C12 26 13 37 19 42 H29 C35 37 36 26 31 21Z" />
          <path d="M19 21 H29" />
          <path d="M16 31 H32" strokeOpacity=".5" />
          <path d="M24 19 C15 18 12 11 13 7 C19 8 24 12 24 19Z" />
          <path d="M24 19 C33 18 36 11 35 7 C29 8 24 12 24 19Z" />
          <circle cx="24" cy="11" r="4.2" fill={palette.blushPale} />
          <path d="M20 45 H28" />
        </svg>
      );
  }
}
