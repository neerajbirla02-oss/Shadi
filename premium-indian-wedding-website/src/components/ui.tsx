import type { ReactNode } from "react";
import { Divider, FloralCorner } from "./ornaments/Ornaments";
import { Reveal } from "./Reveal";

/** Eyebrow + serif title + lotus divider shared by every section. */
export function SectionHeading({
  eyebrow,
  title,
  tone = "light",
  className = "",
}: {
  eyebrow: string;
  title: string;
  tone?: "light" | "dark";
  className?: string;
}) {
  const dark = tone === "dark";
  return (
    <Reveal className={`text-center ${className}`}>
      <p className={`eyebrow ${dark ? "text-gold-light" : "text-gold-dark"}`}>{eyebrow}</p>
      <h2
        className={`mt-3 font-serif text-[2rem] font-medium leading-tight sm:text-5xl ${
          dark ? "text-ivory" : "text-maroon-700"
        }`}
      >
        {title}
      </h2>
      <Divider tone={tone} className="mx-auto mt-4 h-8 w-64" />
    </Reveal>
  );
}

/** Value that falls back to a soft, dotted "to be added" placeholder. */
export function EditableText({ value, placeholder }: { value: string; placeholder: string }) {
  return value.trim() ? <span>{value}</span> : <span className="placeholder-value">{placeholder}</span>;
}

/**
 * A printed card: ivory paper, double gold keyline & four floral corners —
 * used for the invitation and the events sheet.
 */
export function PrintedCard({
  children,
  className = "",
  corner = "w-24 sm:w-32",
}: {
  children: ReactNode;
  className?: string;
  corner?: string;
}) {
  return (
    <div
      className={`paper-card relative shadow-[0_1px_0_rgba(255,255,255,.7)_inset,0_22px_50px_-18px_rgba(79,16,32,.45),0_4px_10px_-4px_rgba(79,16,32,.25)] ${className}`}
    >
      <div className="pointer-events-none absolute inset-2.5 border border-gold/70 sm:inset-3.5" />
      <div className="pointer-events-none absolute inset-4 border border-gold/30 sm:inset-5" />
      <FloralCorner className={`pointer-events-none absolute left-1.5 top-1.5 sm:left-2.5 sm:top-2.5 ${corner}`} />
      <FloralCorner
        className={`pointer-events-none absolute right-1.5 top-1.5 scale-x-[-1] sm:right-2.5 sm:top-2.5 ${corner}`}
      />
      <FloralCorner
        className={`pointer-events-none absolute bottom-1.5 left-1.5 scale-y-[-1] sm:bottom-2.5 sm:left-2.5 ${corner}`}
      />
      <FloralCorner
        className={`pointer-events-none absolute bottom-1.5 right-1.5 scale-[-1] sm:bottom-2.5 sm:right-2.5 ${corner}`}
      />
      <div className="relative">{children}</div>
    </div>
  );
}
