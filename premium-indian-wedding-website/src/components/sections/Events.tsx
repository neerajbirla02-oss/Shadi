import { placeholders, wedding, type WeddingEvent } from "../../config/wedding";
import { Reveal } from "../Reveal";
import { EventIcon } from "../ornaments/EventIcons";
import { Lotus, ScallopEdge } from "../ornaments/Ornaments";
import { EditableText, PrintedCard, SectionHeading } from "../ui";

const numerals = ["I", "II", "III", "IV"];

function Row({ label, value, placeholder }: { label: string; value: string; placeholder: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-gold/25 py-2.5 last:border-b-0">
      <dt className="eyebrow text-[0.62rem] text-gold-dark">{label}</dt>
      <dd className="text-right font-serif text-[1.1rem] text-ink">
        <EditableText value={value} placeholder={placeholder} />
      </dd>
    </div>
  );
}

function EventItem({ event, index }: { event: WeddingEvent; index: number }) {
  // hairlines between the four quadrants (desktop) / between rows (mobile)
  const borders = [
    "md:border-b md:border-r",
    "md:border-b",
    "md:border-r",
    "",
  ][index];

  return (
    <Reveal delay={(index % 2) * 120} className={`border-gold/40 ${borders} ${index < 3 ? "max-md:border-b" : ""}`}>
      <article className="px-4 py-10 text-center sm:px-10 sm:py-12">
        <EventIcon id={event.id} className="mx-auto h-11 w-11" />
        <p className="eyebrow mt-4 text-[0.6rem] text-gold-dark/80">{numerals[index]}</p>
        <h3 className="mt-1 font-serif text-[1.7rem] font-medium leading-tight text-maroon-700 sm:text-3xl">
          {event.title}
        </h3>
        <p className="mt-1 font-script text-[1.65rem] leading-tight text-gold-dark">{event.subtitle}</p>

        <dl className="mx-auto mt-6 max-w-[17rem] text-left">
          <Row label="Date" value={event.date} placeholder={placeholders.date} />
          <Row label="Time" value={event.time} placeholder={placeholders.time} />
          <Row label="Venue" value={event.venue} placeholder={placeholders.venue} />
        </dl>
      </article>
    </Reveal>
  );
}

export function Events() {
  return (
    <section id="events" className="paper-ivory relative px-4 pb-24 pt-24 sm:pb-32 sm:pt-32">
      <ScallopEdge color="#4f1020" />
      <SectionHeading eyebrow="The Celebrations" title="Wedding Events" />

      <Reveal className="mx-auto mt-12 max-w-4xl sm:mt-16">
        <PrintedCard corner="w-20 sm:w-28">
          <div className="relative px-5 py-10 sm:px-12 sm:py-16">
            <div className="relative grid grid-cols-1 md:grid-cols-2">
              {wedding.events.map((e, i) => (
                <EventItem key={e.id} event={e} index={i} />
              ))}
              {/* lotus at the crossing of the hairlines */}
              <div className="pointer-events-none absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 bg-[#fbf5e8] px-2 py-1 md:block">
                <Lotus className="h-7 w-14" />
              </div>
            </div>
          </div>
        </PrintedCard>
      </Reveal>
    </section>
  );
}
