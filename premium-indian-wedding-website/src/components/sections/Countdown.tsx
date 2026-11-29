import { wedding } from "../../config/wedding";
import { useCountdown } from "../../hooks/useCountdown";
import { Reveal } from "../Reveal";
import { FloralCorner, Mandala, ScallopEdge } from "../ornaments/Ornaments";
import { SectionHeading } from "../ui";

const pad = (n: number, min = 2) => String(n).padStart(min, "0");

function Unit({ value, label, first = false }: { value: string; label: string; first?: boolean }) {
  return (
    <div className={`flex flex-col items-center px-1 sm:px-6 ${first ? "" : "border-l border-gold-light/35"}`}>
      {/* key forces a soft fade whenever the number changes */}
      <span
        key={value}
        className="anim-tick tabular font-serif text-[2.35rem] font-medium leading-none text-ivory sm:text-7xl"
      >
        {value}
      </span>
      <span className="eyebrow mt-3 text-[0.55rem] text-gold-light sm:mt-4 sm:text-[0.68rem]">{label}</span>
    </div>
  );
}

export function Countdown() {
  const { days, hours, minutes, seconds, done } = useCountdown(wedding.countdownTarget);

  return (
    <section id="countdown" className="paper-maroon relative overflow-hidden px-4 pb-24 pt-24 sm:pb-32 sm:pt-32">
      <ScallopEdge color="#f8f0e0" />
      <Mandala
        className="pointer-events-none absolute left-1/2 top-1/2 w-[46rem] max-w-none -translate-x-1/2 -translate-y-1/2 opacity-[0.07]"
        stroke="#d9bf82"
      />
      <FloralCorner tone="dark" className="pointer-events-none absolute left-0 top-6 w-24 opacity-90 sm:w-40" />
      <FloralCorner
        tone="dark"
        className="pointer-events-none absolute right-0 top-6 w-24 scale-x-[-1] opacity-90 sm:w-40"
      />

      <div className="relative">
        <SectionHeading eyebrow={wedding.countdown.eyebrow} title={wedding.countdown.title} tone="dark" />

        <Reveal className="mx-auto mt-12 max-w-3xl sm:mt-16">
          {done ? (
            <p className="text-center font-script text-5xl text-gold-light sm:text-6xl">
              {wedding.countdown.doneMessage}
            </p>
          ) : (
            <div
              className="mx-auto grid grid-cols-4 border-y border-gold-light/50 py-8 sm:py-11"
              role="timer"
              aria-label={`Time remaining until ${wedding.dateDisplay}`}
            >
              <Unit first value={pad(days, 3)} label="Days" />
              <Unit value={pad(hours)} label="Hours" />
              <Unit value={pad(minutes)} label="Minutes" />
              <Unit value={pad(seconds)} label="Seconds" />
            </div>
          )}
          <p className="mt-8 text-center font-serif text-xl italic text-blush">
            {wedding.weekday}, {wedding.dateDisplay}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
