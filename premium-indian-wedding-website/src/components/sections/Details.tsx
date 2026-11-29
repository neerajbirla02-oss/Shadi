import { placeholders, wedding } from "../../config/wedding";
import { Reveal } from "../Reveal";
import { Diamond, ScallopEdge } from "../ornaments/Ornaments";
import { MapIllustration } from "../ornaments/MapIllustration";
import { EditableText, SectionHeading } from "../ui";

function Detail({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="border-b border-gold/40 py-6 first:pt-0 last:border-b-0">
      <p className="eyebrow flex items-center justify-center gap-3 text-gold-dark md:justify-start">
        <Diamond className="h-1.5 w-1.5" />
        {label}
      </p>
      <p className="mt-2 text-center font-serif text-[1.65rem] leading-snug text-maroon-700 md:text-left sm:text-3xl">
        {children}
      </p>
    </div>
  );
}

export function Details() {
  const { details } = wedding;
  const hasEmbed = details.mapEmbedUrl.trim().length > 0;

  return (
    <section id="details" className="paper-sage relative px-5 pb-24 pt-24 sm:pb-32 sm:pt-32">
      <ScallopEdge color="#f8f0e0" />
      <SectionHeading eyebrow={details.eyebrow} title={details.title} />

      <div className="mx-auto mt-12 grid max-w-5xl items-center gap-12 sm:mt-16 md:grid-cols-[0.9fr_1.1fr] md:gap-16">
        <Reveal>
          <Detail label="Date">
            {wedding.dateDisplay}
            <span className="mt-1 block font-serif text-lg italic text-ink/70">{wedding.weekday}</span>
          </Detail>
          <Detail label="Venue">
            <EditableText value={details.venue} placeholder={placeholders.venue} />
          </Detail>
          <Detail label="Location">
            <EditableText value={details.location} placeholder={placeholders.location} />
          </Detail>
        </Reveal>

        <Reveal delay={150}>
          {/* framed like a mounted print */}
          <div className="bg-[#fbf5e8] p-3 shadow-[0_20px_44px_-18px_rgba(79,16,32,.45),0_0_0_1px_rgba(176,141,74,.7)] sm:p-4">
            <div className="relative aspect-[4/3] overflow-hidden shadow-[inset_0_0_0_1px_rgba(176,141,74,.6)]">
              {hasEmbed ? (
                <iframe
                  title="Wedding venue map"
                  src={details.mapEmbedUrl}
                  className="h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              ) : (
                <>
                  <MapIllustration className="absolute inset-0 h-full w-full" />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#4f1020]/70 to-transparent px-4 pb-3 pt-10 text-center">
                    <span className="eyebrow text-[0.62rem] text-ivory">Map to be added</span>
                  </div>
                </>
              )}
            </div>
          </div>

          {details.mapLink.trim() && (
            <div className="mt-6 text-center">
              <a
                href={details.mapLink}
                target="_blank"
                rel="noreferrer"
                className="eyebrow inline-block border border-maroon-700 px-7 py-3 text-[0.68rem] text-maroon-700 transition-colors hover:bg-maroon-700 hover:text-ivory"
              >
                Open in Maps
              </a>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
