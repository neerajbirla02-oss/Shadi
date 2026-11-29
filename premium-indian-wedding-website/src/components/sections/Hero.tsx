import { wedding } from "../../config/wedding";
import { Diamond, FloralCorner, Lotus, Mandala, Toran } from "../ornaments/Ornaments";

/** Arch radius = half the card width, so the top is always a perfect semicircle. */
const ARCH_W = "min(90vw, 540px)";
const ARCH_R = "min(45vw, 270px)";

export function Hero() {
  const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

  return (
    <section
      id="home"
      className="paper-maroon relative flex min-h-screen items-start justify-center overflow-hidden px-4 pb-24 pt-[84px] sm:pt-[100px]"
    >
      <div className="anim-unfurl absolute inset-x-0 top-0 z-10">
        <Toran />
      </div>

      {/* the arch */}
      <div
        className="anim-settle relative"
        style={{ width: ARCH_W, ["--r" as string]: ARCH_R } as React.CSSProperties}
      >
        <div
          className="paper-card relative shadow-[0_30px_70px_-20px_rgba(0,0,0,.65),0_0_0_1px_rgba(217,191,130,.5)]"
          style={{ borderRadius: "var(--r) var(--r) 0 0" }}
        >
          {/* gold keylines following the arch */}
          <div
            className="pointer-events-none absolute inset-2.5 border border-gold sm:inset-3.5"
            style={{ borderRadius: "calc(var(--r) - 10px) calc(var(--r) - 10px) 0 0" }}
          />
          <div
            className="pointer-events-none absolute inset-4 border border-gold/35 sm:inset-5"
            style={{ borderRadius: "calc(var(--r) - 16px) calc(var(--r) - 16px) 0 0" }}
          />

          {/* faint mandala, like a blind-embossed watermark behind the names */}
          <Mandala className="pointer-events-none absolute left-1/2 top-[56%] aspect-square w-[88%] -translate-x-1/2 -translate-y-1/2 opacity-[0.12]" />

          <FloralCorner className="pointer-events-none absolute bottom-2 left-2 w-24 scale-y-[-1] sm:w-36" />
          <FloralCorner className="pointer-events-none absolute bottom-2 right-2 w-24 scale-[-1] sm:w-36" />

          <div className="relative flex flex-col items-center px-8 pb-14 pt-16 text-center sm:px-14 sm:pb-20 sm:pt-24">
            <Lotus className="anim-rise h-9 w-[4.5rem] sm:h-11 sm:w-24" fill="#f5d9d3" />

            <p
              className="anim-rise mt-4 font-deva text-[0.95rem] text-maroon-700 sm:text-lg"
              style={d(350)}
            >
              {wedding.invocation}
            </p>

            <h1 className="mt-5 sm:mt-7">
              <span className="sr-only">
                {wedding.brideName} Weds {wedding.groomName}
              </span>
              <span
                aria-hidden="true"
                className="anim-rise block font-script text-[3.6rem] leading-[1.05] text-maroon-700 sm:text-[5.6rem]"
                style={d(550)}
              >
                {wedding.brideName}
              </span>
              <span
                aria-hidden="true"
                className="anim-rise my-1 flex items-center justify-center gap-3 sm:my-2"
                style={d(800)}
              >
                <span className="h-px w-8 bg-gold sm:w-14" />
                <span className="eyebrow text-gold-dark">Weds</span>
                <span className="h-px w-8 bg-gold sm:w-14" />
              </span>
              <span
                aria-hidden="true"
                className="anim-rise block font-script text-[3.6rem] leading-[1.05] text-maroon-700 sm:text-[5.6rem]"
                style={d(1000)}
              >
                {wedding.groomName}
              </span>
            </h1>

            <div className="anim-rise mt-7 flex items-center gap-3 sm:mt-9" style={d(1300)}>
              <Diamond className="h-2 w-2" />
              <p className="font-serif text-xl font-medium tracking-[0.14em] text-maroon-700 sm:text-2xl">
                {wedding.dateDisplay.toUpperCase()}
              </p>
              <Diamond className="h-2 w-2" />
            </div>

            <p
              className="anim-rise mt-5 max-w-[16rem] font-serif text-lg italic leading-snug text-ink/80 sm:max-w-none sm:text-[1.35rem]"
              style={d(1500)}
            >
              {wedding.tagline}
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
