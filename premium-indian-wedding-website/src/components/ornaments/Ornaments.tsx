import { useId } from "react";

/**
 * Hand-built SVG ornaments used throughout the invitation.
 * Everything is drawn in code (no raster art) so it stays crisp at any size
 * and uses the exact wedding palette.
 */

export const palette = {
  maroon: "#6b1829",
  maroonDeep: "#4f1020",
  gold: "#b08d4a",
  goldDark: "#8a6a2c",
  goldLight: "#d9bf82",
  blush: "#e3a8a1",
  blushPale: "#f5d9d3",
  rose: "#7d2236",
  sage: "#8b9a7c",
  sageDeep: "#5f7054",
  ivory: "#f8f0e0",
  marigold: "#c9973a",
  marigoldDeep: "#a9772a",
};

const range = (n: number) => Array.from({ length: n }, (_, i) => i);

/* ─────────────────────────── building blocks ─────────────────────────── */

interface FlowerProps {
  x: number;
  y: number;
  r: number;
  petals?: number;
  fill: string;
  inner?: string;
  center?: string;
  stroke?: string;
}

function Flower({ x, y, r, petals = 8, fill, inner, center, stroke }: FlowerProps) {
  const step = 360 / petals;
  const petal = (s: number) =>
    `M0 0 C ${-s * 0.46} ${-s * 0.3} ${-s * 0.46} ${-s * 0.88} 0 ${-s} C ${s * 0.46} ${-s * 0.88} ${s * 0.46} ${-s * 0.3} 0 0Z`;
  return (
    <g transform={`translate(${x} ${y})`}>
      {range(petals).map((i) => (
        <path
          key={`o${i}`}
          d={petal(r)}
          fill={fill}
          stroke={stroke}
          strokeWidth={stroke ? 0.5 : 0}
          transform={`rotate(${i * step})`}
        />
      ))}
      {inner &&
        range(petals).map((i) => (
          <path key={`i${i}`} d={petal(r * 0.62)} fill={inner} transform={`rotate(${i * step + step / 2})`} />
        ))}
      {center && <circle r={r * 0.17} fill={center} />}
    </g>
  );
}

function Leaf({ x, y, a, s = 1, fill }: { x: number; y: number; a: number; s?: number; fill: string }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
      <path d="M0 0 C 5 -8 18 -9 28 0 C 18 9 5 8 0 0Z" fill={fill} />
      <path d="M2 0 H23" stroke="#f8f0e0" strokeOpacity=".45" strokeWidth=".6" />
    </g>
  );
}

/* ───────────────────────────── floral corner ─────────────────────────── */

/**
 * A floral corner piece, drawn for the TOP-LEFT. Flip it with CSS
 * (`scale-x-[-1]`, `scale-y-[-1]`) for the other corners.
 */
export function FloralCorner({ className = "", tone = "light" }: { className?: string; tone?: "light" | "dark" }) {
  const leaf = tone === "dark" ? "#93a384" : palette.sageDeep;
  const leafAlt = tone === "dark" ? "#a9b79b" : palette.sage;
  const vine = "M6 6 C 40 44 74 12 116 26 S 172 36 214 12";

  const half = (
    <g>
      <path d={vine} fill="none" stroke={leaf} strokeWidth="1.5" strokeLinecap="round" />
      {/* leaves along the vine */}
      <Leaf x={32} y={23} a={72} s={0.9} fill={leaf} />
      <Leaf x={58} y={25} a={-62} s={1} fill={leafAlt} />
      <Leaf x={86} y={22} a={70} s={0.95} fill={leaf} />
      <Leaf x={143} y={33} a={-68} s={0.95} fill={leafAlt} />
      <Leaf x={165} y={33} a={68} s={0.9} fill={leaf} />
      <Leaf x={188} y={26} a={-58} s={0.85} fill={leafAlt} />
      <Leaf x={206} y={16} a={-22} s={0.6} fill={leaf} />
      {/* leaves hugging the main bloom */}
      <Leaf x={62} y={42} a={18} s={0.9} fill={leaf} />
      {/* blooms on the vine */}
      <Flower x={116} y={25} r={11} petals={6} fill={palette.rose} inner="#9b3248" center={palette.goldLight} />
      <Flower x={190} y={22} r={6.5} petals={5} fill={palette.blush} center={palette.gold} />
      <Flower x={84} y={58} r={13} petals={7} fill={palette.blush} inner={palette.blushPale} center={palette.gold} />
      {/* buds */}
      <circle cx={144} cy={42} r={2.6} fill={palette.goldLight} />
      <circle cx={170} cy={44} r={2} fill={palette.goldLight} />
      <circle cx={100} cy={38} r={2} fill={palette.goldLight} />
    </g>
  );

  return (
    <svg viewBox="0 0 220 220" className={className} aria-hidden="true" focusable="false">
      {half}
      <g transform="matrix(0 1 1 0 0 0)">{half}</g>
      {/* main bloom in the corner */}
      <Flower x={38} y={38} r={32} petals={10} fill={palette.blush} inner={palette.blushPale} />
      <Flower x={38} y={38} r={17} petals={8} fill={palette.rose} inner="#a03a50" center={palette.goldLight} />
      <circle cx={38} cy={38} r={3.2} fill={palette.goldLight} />
    </svg>
  );
}

/* ─────────────────────────────── mandala ─────────────────────────────── */

export function Mandala({
  className = "",
  stroke = palette.gold,
  fill = "none",
}: {
  className?: string;
  stroke?: string;
  fill?: string;
}) {
  return (
    <svg viewBox="-100 -100 200 200" className={className} aria-hidden="true" focusable="false">
      <g fill="none" stroke={stroke} strokeWidth="0.8">
        <circle r="97" />
        <circle r="93" strokeWidth="0.4" />
        {range(32).map((i) => (
          <circle key={i} cx="0" cy="-88" r="1.4" fill={stroke} stroke="none" transform={`rotate(${i * 11.25})`} />
        ))}
        {/* outer petals */}
        {range(16).map((i) => (
          <path
            key={i}
            d="M0 -54 C 10 -64 10 -76 0 -85 C -10 -76 -10 -64 0 -54Z"
            fill={fill}
            transform={`rotate(${i * 22.5})`}
          />
        ))}
        {/* small pointed petals between */}
        {range(16).map((i) => (
          <path key={i} d="M0 -58 L4 -70 L0 -80 L-4 -70Z" strokeWidth="0.5" transform={`rotate(${i * 22.5 + 11.25})`} />
        ))}
        <circle r="50" />
        {/* mid petals */}
        {range(12).map((i) => (
          <path
            key={i}
            d="M0 -26 C 9 -34 9 -43 0 -50 C -9 -43 -9 -34 0 -26Z"
            fill={fill}
            transform={`rotate(${i * 30})`}
          />
        ))}
        <circle r="25" />
        {range(8).map((i) => (
          <path
            key={i}
            d="M0 -8 C 6 -13 6 -19 0 -24 C -6 -19 -6 -13 0 -8Z"
            fill={fill}
            transform={`rotate(${i * 45})`}
          />
        ))}
        <circle r="6" />
        <circle r="2" fill={stroke} stroke="none" />
      </g>
    </svg>
  );
}

/* ──────────────────────────────── lotus ──────────────────────────────── */

export function Lotus({
  className = "",
  fill = palette.blushPale,
  stroke = palette.gold,
}: {
  className?: string;
  fill?: string;
  stroke?: string;
}) {
  const petal = "M0 0 C -9 -8 -12 -24 0 -42 C 12 -24 9 -8 0 0Z";
  return (
    <svg viewBox="-54 -48 108 56" className={className} aria-hidden="true" focusable="false">
      <g fill={fill} stroke={stroke} strokeWidth="1" strokeLinejoin="round">
        <path d={petal} transform="rotate(-68) scale(.82)" />
        <path d={petal} transform="rotate(68) scale(.82)" />
        <path d={petal} transform="rotate(-36) scale(.95)" />
        <path d={petal} transform="rotate(36) scale(.95)" />
        <path d={petal} />
      </g>
      <path d="M-30 4 C -14 9 14 9 30 4" fill="none" stroke={stroke} strokeWidth="1" strokeLinecap="round" />
    </svg>
  );
}

/* ─────────────────────────────── dividers ────────────────────────────── */

/** Thin gold rule – lotus – gold rule. */
export function Divider({ className = "", tone = "light" }: { className?: string; tone?: "light" | "dark" }) {
  const line = tone === "dark" ? palette.goldLight : palette.gold;
  const id = useId();
  return (
    <svg viewBox="0 0 280 34" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${id}l`} x1="0" x2="1">
          <stop offset="0" stopColor={line} stopOpacity="0" />
          <stop offset="1" stopColor={line} />
        </linearGradient>
        <linearGradient id={`${id}r`} x1="1" x2="0">
          <stop offset="0" stopColor={line} stopOpacity="0" />
          <stop offset="1" stopColor={line} />
        </linearGradient>
      </defs>
      <rect x="6" y="20" width="102" height="1" fill={`url(#${id}l)`} />
      <rect x="172" y="20" width="102" height="1" fill={`url(#${id}r)`} />
      <path d="M114 20.5 l4 -3.5 l4 3.5 l-4 3.5z" fill={line} />
      <path d="M158 20.5 l4 -3.5 l4 3.5 l-4 3.5z" fill={line} />
      <g transform="translate(140 29) scale(.5)">
        <g fill={tone === "dark" ? "#7d2236" : palette.blushPale} stroke={line} strokeWidth="1.6" strokeLinejoin="round">
          <path d="M0 0 C -9 -8 -12 -24 0 -42 C 12 -24 9 -8 0 0Z" transform="rotate(-68) scale(.82)" />
          <path d="M0 0 C -9 -8 -12 -24 0 -42 C 12 -24 9 -8 0 0Z" transform="rotate(68) scale(.82)" />
          <path d="M0 0 C -9 -8 -12 -24 0 -42 C 12 -24 9 -8 0 0Z" transform="rotate(-36) scale(.95)" />
          <path d="M0 0 C -9 -8 -12 -24 0 -42 C 12 -24 9 -8 0 0Z" transform="rotate(36) scale(.95)" />
          <path d="M0 0 C -9 -8 -12 -24 0 -42 C 12 -24 9 -8 0 0Z" />
        </g>
      </g>
    </svg>
  );
}

/* ───────────────────────── toran (marigold door hanging) ─────────────── */

export function Toran({ className = "" }: { className?: string }) {
  const id = useId();
  return (
    <svg className={className} width="100%" height="96" aria-hidden="true" focusable="false">
      <defs>
        <pattern id={id} width="64" height="96" patternUnits="userSpaceOnUse">
          <path d="M0 5 Q32 17 64 5" fill="none" stroke={palette.goldLight} strokeWidth="1.6" />
          <circle cx="0" cy="5" r="4.2" fill={palette.marigold} />
          <circle cx="64" cy="5" r="4.2" fill={palette.marigold} />
          <path d="M32 11 V24" stroke={palette.goldLight} strokeWidth="1" />
          <Flower x={32} y={30} r={8} petals={12} fill={palette.marigold} inner={palette.marigoldDeep} center="#f3dca0" />
          <path
            d="M32 40 C 43 54 41 74 32 90 C 23 74 21 54 32 40Z"
            fill={palette.sageDeep}
            stroke={palette.goldLight}
            strokeOpacity=".5"
            strokeWidth=".6"
          />
          <path d="M32 44 V84" stroke="#a9b79b" strokeWidth=".7" opacity=".7" />
          <circle cx="32" cy="92" r="2" fill={palette.goldLight} />
        </pattern>
      </defs>
      <rect width="100%" height="96" fill={`url(#${id})`} />
    </svg>
  );
}

/* ───────────────────── scalloped section transition ──────────────────── */

/**
 * Pointed-arch (jharokha style) edge placed at the TOP of a section.
 * `color` must be the background colour of the section ABOVE.
 */
export function ScallopEdge({ color, className = "" }: { color: string; className?: string }) {
  const id = useId();
  return (
    <svg
      className={`pointer-events-none absolute left-0 top-[-1px] z-10 w-full ${className}`}
      height="30"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <pattern id={id} width="48" height="30" patternUnits="userSpaceOnUse">
          <path d="M0 0 H48 Q48 18 24 27 Q0 18 0 0Z" fill={color} />
          <path d="M48 0 Q48 18 24 27 Q0 18 0 0" fill="none" stroke={palette.gold} strokeWidth="1" />
          <circle cx="24" cy="27.5" r="1.8" fill={palette.gold} />
        </pattern>
      </defs>
      <rect width="100%" height="2" fill={color} />
      <rect width="100%" height="30" fill={`url(#${id})`} />
    </svg>
  );
}

/* ─────────────────────────── small diamond ornament ──────────────────── */

export function Diamond({ className = "", color = palette.gold }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 10 10" className={className} aria-hidden="true" focusable="false">
      <path d="M5 0 L10 5 L5 10 L0 5Z" fill={color} />
    </svg>
  );
}
