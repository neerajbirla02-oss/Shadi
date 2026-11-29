import { palette } from "./Ornaments";

/** A soft, hand-drawn style map used until a real map link is added. */
export function MapIllustration({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 300" className={className} preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <rect width="400" height="300" fill="#efe6cf" />
      {/* parks */}
      <path d="M0 210 C40 190 90 200 130 230 L110 300 H0Z" fill="#d8dfc6" />
      <path d="M270 0 H400 V90 C350 80 300 60 270 0Z" fill="#d8dfc6" />
      {/* river */}
      <path
        d="M-10 120 C60 90 120 160 200 140 S340 90 410 130"
        fill="none"
        stroke="#d2dcd2"
        strokeWidth="26"
        strokeLinecap="round"
      />
      <path
        d="M-10 120 C60 90 120 160 200 140 S340 90 410 130"
        fill="none"
        stroke="#e4ebe2"
        strokeWidth="18"
        strokeLinecap="round"
      />
      {/* blocks */}
      <g fill="#e6d9bb">
        <rect x="150" y="190" width="70" height="40" rx="3" />
        <rect x="230" y="190" width="50" height="40" rx="3" />
        <rect x="300" y="170" width="70" height="55" rx="3" />
        <rect x="40" y="20" width="60" height="50" rx="3" />
        <rect x="120" y="30" width="80" height="36" rx="3" />
        <rect x="210" y="24" width="40" height="50" rx="3" />
      </g>
      {/* roads */}
      <g fill="none" stroke="#faf4e4" strokeLinecap="round">
        <path d="M-10 250 C80 240 160 260 410 240" strokeWidth="9" />
        <path d="M110 -10 C115 80 105 180 130 310" strokeWidth="8" />
        <path d="M290 -10 C285 90 295 200 280 310" strokeWidth="8" />
        <path d="M-10 175 L410 190" strokeWidth="5" />
        <path d="M205 -10 L215 170" strokeWidth="4" />
      </g>
      <g fill="none" stroke={palette.goldLight} strokeOpacity=".7" strokeWidth=".8" strokeDasharray="3 5">
        <path d="M-10 250 C80 240 160 260 410 240" />
        <path d="M110 -10 C115 80 105 180 130 310" />
      </g>
      {/* pin */}
      <g transform="translate(200 150)">
        <ellipse cx="0" cy="30" rx="12" ry="4" fill="#4f1020" opacity=".18" />
        <path
          d="M0 28 C-16 8 -20 -2 -20 -12 A20 20 0 1 1 20 -12 C20 -2 16 8 0 28Z"
          fill={palette.maroon}
          stroke={palette.goldLight}
          strokeWidth="1.5"
        />
        <circle cx="0" cy="-12" r="8" fill={palette.ivory} />
        <circle cx="0" cy="-12" r="3" fill={palette.gold} />
      </g>
      {/* compass */}
      <g transform="translate(352 252)" stroke={palette.goldDark} strokeWidth=".9" fill="none" opacity=".75">
        <circle r="17" />
        <path d="M0 -22 L4 0 L0 22 L-4 0Z" fill={palette.goldLight} fillOpacity=".5" />
        <path d="M-22 0 L0 4 L22 0 L0 -4Z" strokeOpacity=".5" />
        <text y="-26" textAnchor="middle" fontSize="9" fill={palette.goldDark} stroke="none" fontFamily="serif">
          N
        </text>
      </g>
    </svg>
  );
}
