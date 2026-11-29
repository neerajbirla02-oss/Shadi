import { wedding } from "../../config/wedding";
import { Reveal } from "../Reveal";
import { Divider, FloralCorner, Lotus, Mandala, ScallopEdge } from "../ornaments/Ornaments";

export function Blessings() {
  const { blessing } = wedding;
  return (
    <section id="blessings" className="paper-maroon relative overflow-hidden px-6 pb-20 pt-28 sm:pb-24 sm:pt-36">
      <ScallopEdge color="#e3e7d6" />
      <Mandala
        className="pointer-events-none absolute left-1/2 top-1/2 w-[44rem] max-w-none -translate-x-1/2 -translate-y-1/2 opacity-[0.07]"
        stroke="#d9bf82"
      />
      <FloralCorner tone="dark" className="pointer-events-none absolute left-0 top-8 w-28 sm:w-44" />
      <FloralCorner tone="dark" className="pointer-events-none absolute right-0 top-8 w-28 scale-x-[-1] sm:w-44" />
      <FloralCorner tone="dark" className="pointer-events-none absolute bottom-0 left-0 w-28 scale-y-[-1] sm:w-44" />
      <FloralCorner tone="dark" className="pointer-events-none absolute bottom-0 right-0 w-28 scale-[-1] sm:w-44" />

      <Reveal className="relative mx-auto flex max-w-2xl flex-col items-center text-center">
        <Lotus className="h-9 w-[4.5rem]" fill="#7d2236" stroke="#d9bf82" />
        <p className="mt-5 font-deva text-lg text-gold-light">{blessing.shloka}</p>

        <p className="mt-8 font-serif text-[1.65rem] italic leading-[1.5] text-ivory sm:text-4xl">{blessing.text}</p>

        <Divider tone="dark" className="mt-9 h-8 w-60" />

        <p className="eyebrow mt-6 text-gold-light">{blessing.closing}</p>
        <p className="mt-2 font-script text-[3.4rem] leading-tight text-ivory sm:text-7xl">{blessing.signature}</p>

        <p className="eyebrow mt-14 text-[0.62rem] text-gold-light/70">{wedding.dateDisplay}</p>
      </Reveal>
    </section>
  );
}
