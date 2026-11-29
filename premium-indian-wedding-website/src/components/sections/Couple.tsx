import { wedding, type Person } from "../../config/wedding";
import { photos } from "../../config/photos";
import { Reveal } from "../Reveal";
import { Lotus, Mandala, ScallopEdge, palette } from "../ornaments/Ornaments";
import { SectionHeading } from "../ui";

/** An arched portrait: real photo if provided, otherwise a monogram placeholder. */
function PortraitArch({
  src,
  initial,
  alt,
  wide = false,
}: {
  src?: string;
  initial: string;
  alt: string;
  wide?: boolean;
}) {
  return (
    <div
      className={`relative mx-auto ${wide ? "w-[17.5rem] sm:w-[22rem]" : "w-[14.5rem] sm:w-[17rem]"} p-2 shadow-[0_18px_40px_-16px_rgba(79,16,32,.5)]`}
      style={{
        borderRadius: "999px 999px 4px 4px",
        background: "#fbf5e8",
        boxShadow: "0 18px 40px -16px rgba(79,16,32,.5), 0 0 0 1px rgba(176,141,74,.8)",
      }}
    >
      <div
        className="relative aspect-[3/4] overflow-hidden"
        style={{ borderRadius: "999px 999px 2px 2px", boxShadow: "inset 0 0 0 1px rgba(176,141,74,.6)" }}
      >
        {src ? (
          <img src={src} alt={alt} className="h-full w-full object-cover object-top" loading="lazy" />
        ) : (
          <div className="relative flex h-full w-full flex-col items-center justify-center bg-[#f1d9d2]">
            <Mandala className="absolute left-1/2 top-1/2 w-[130%] -translate-x-1/2 -translate-y-1/2 opacity-30" stroke={palette.goldDark} />
            <span className="relative font-script text-[6.5rem] leading-none text-maroon-700 sm:text-[8rem]">
              {initial}
            </span>
            <span className="eyebrow relative mt-2 text-[0.58rem] text-gold-dark/80">Photo placeholder</span>
          </div>
        )}
      </div>
    </div>
  );
}

function PersonBlock({ person, photo, align }: { person: Person; photo?: string; align: "left" | "right" }) {
  const showPortrait = !photos.couple || !!photo;
  return (
    <Reveal className="text-center" delay={align === "left" ? 0 : 150}>
      {showPortrait && <PortraitArch src={photo} initial={person.name[0]} alt={`Portrait of ${person.name}`} />}
      <p className={`eyebrow text-gold-dark ${showPortrait ? "mt-8" : ""}`}>{person.role}</p>
      <h3 className="mt-2 font-script text-5xl leading-tight text-maroon-700 sm:text-6xl">{person.name}</h3>
      {person.family.trim() && <p className="mt-1 font-serif text-lg italic text-ink/70">{person.family}</p>}
      <p className="mx-auto mt-4 max-w-xs font-serif text-[1.15rem] leading-relaxed text-ink/85">
        {person.description}
      </p>
    </Reveal>
  );
}

export function Couple() {
  const sharedPhoto = photos.couple && !photos.bride && !photos.groom;

  return (
    <section id="couple" className="paper-ivory relative px-5 pb-24 pt-24 sm:pb-32 sm:pt-32">
      <ScallopEdge color="#efd6cf" />
      <SectionHeading eyebrow={wedding.coupleSection.eyebrow} title={wedding.coupleSection.title} />

      {sharedPhoto && (
        <Reveal className="mt-12 sm:mt-16">
          <PortraitArch src={photos.couple} initial="" alt={`${wedding.brideName} and ${wedding.groomName}`} wide />
        </Reveal>
      )}

      <div
        className={`mx-auto max-w-4xl items-start gap-10 ${sharedPhoto ? "mt-12" : "mt-14 sm:mt-20"} grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] md:gap-8`}
      >
        <PersonBlock person={wedding.bride} photo={photos.bride} align="left" />

        <Reveal className="flex flex-col items-center justify-center md:h-full md:pt-24">
          <span className="font-script text-5xl text-gold md:text-6xl">&amp;</span>
          <Lotus className="mt-1 hidden h-8 w-16 md:block" />
        </Reveal>

        <PersonBlock person={wedding.groom} photo={photos.groom} align="right" />
      </div>
    </section>
  );
}
