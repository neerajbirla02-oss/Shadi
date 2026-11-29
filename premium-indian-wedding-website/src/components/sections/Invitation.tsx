import { wedding } from "../../config/wedding";
import { Reveal } from "../Reveal";
import { Divider, Lotus, Mandala, ScallopEdge } from "../ornaments/Ornaments";
import { PrintedCard } from "../ui";

export function Invitation() {
  const { invitation } = wedding;
  return (
    <section id="invitation" className="paper-blush relative px-4 pb-24 pt-24 sm:pb-32 sm:pt-32">
      <ScallopEdge color="#4f1020" />
      <Reveal className="mx-auto max-w-2xl">
        <PrintedCard>
          <div className="relative flex flex-col items-center overflow-hidden px-9 pb-16 pt-16 text-center sm:px-20 sm:pb-24 sm:pt-24">
            <Mandala className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[95%] -translate-x-1/2 -translate-y-1/2 opacity-[0.1]" />

            <Lotus className="relative h-9 w-[4.5rem]" />
            <p className="eyebrow relative mt-5 text-gold-dark">{invitation.eyebrow}</p>

            <p className="relative mt-8 max-w-md font-serif text-[1.3rem] italic leading-[1.65] text-ink sm:text-[1.55rem]">
              {invitation.before}
            </p>

            <p className="relative my-4 font-script text-[2.9rem] leading-tight text-maroon-700 sm:my-6 sm:text-6xl">
              {wedding.brideName} <span className="text-gold">&amp;</span> {wedding.groomName}
            </p>

            <p className="relative font-serif text-[1.3rem] italic leading-[1.65] text-ink sm:text-[1.55rem]">
              {invitation.after}
            </p>

            <Divider className="relative mt-10 h-8 w-60" />

            {/* classic invitation date lock-up */}
            <div className="relative mt-5 flex items-stretch justify-center text-maroon-700">
              <div className="flex flex-1 items-center justify-end border-r border-gold pr-4 sm:pr-6">
                <span className="eyebrow text-[0.66rem] sm:text-xs">{wedding.weekday}</span>
              </div>
              <span className="tabular px-4 font-serif text-6xl font-medium leading-none sm:px-6 sm:text-7xl">
                {wedding.day}
              </span>
              <div className="flex flex-1 items-center justify-start border-l border-gold pl-4 sm:pl-6">
                <span className="eyebrow text-[0.66rem] sm:text-xs">{wedding.monthYear}</span>
              </div>
            </div>
          </div>
        </PrintedCard>
      </Reveal>
    </section>
  );
}
