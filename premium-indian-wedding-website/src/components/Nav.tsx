import { useState } from "react";
import { wedding } from "../config/wedding";
import { useScrolledPast } from "../hooks/useScrolledPast";

/** Slim ivory bar that glides in once the hero has been scrolled past. */
export function Nav() {
  const shown = useScrolledPast(typeof window !== "undefined" ? window.innerHeight * 0.7 : 600);
  const [open, setOpen] = useState(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b border-gold/40 bg-ivory/95 backdrop-blur transition-all duration-500 ${
        shown ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"
      }`}
    >
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-5">
        <a href="#home" className="font-script text-2xl leading-none text-maroon-700" onClick={() => setOpen(false)}>
          {wedding.brideName[0]} <span className="text-gold">&amp;</span> {wedding.groomName[0]}
        </a>

        <nav className="hidden gap-8 sm:flex" aria-label="Sections">
          {wedding.nav.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="eyebrow text-[0.66rem] text-maroon-700/80 transition-colors hover:text-gold-dark"
            >
              {n.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="-mr-2 flex h-10 w-10 items-center justify-center sm:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span className="relative block h-3 w-5">
            <span
              className={`absolute left-0 h-px w-5 bg-maroon-700 transition-all ${open ? "top-1.5 rotate-45" : "top-0"}`}
            />
            <span
              className={`absolute left-0 h-px w-5 bg-maroon-700 transition-all ${open ? "top-1.5 -rotate-45" : "top-3"}`}
            />
          </span>
        </button>
      </div>

      <nav
        className={`overflow-hidden border-t border-gold/30 bg-ivory transition-all duration-300 sm:hidden ${
          open ? "max-h-72" : "max-h-0 border-t-0"
        }`}
        aria-label="Sections (mobile)"
      >
        <ul className="py-2 text-center">
          {wedding.nav.map((n) => (
            <li key={n.href}>
              <a
                href={n.href}
                onClick={() => setOpen(false)}
                className="eyebrow block py-3 text-[0.7rem] text-maroon-700"
              >
                {n.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
