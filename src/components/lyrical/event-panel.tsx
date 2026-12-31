import { ArrowUpRight, Clock, MapPin } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { JsonLd } from "@/components/ui/json-ld";
import { Reveal } from "@/components/ui/reveal";
import { authorEvent } from "@/data/site-config";
import { eventIsoDate, eventMonthName, formatEventDate } from "@/lib/dates";
import { eventJsonLd } from "@/lib/structured-data";

export function EventPanel() {
  const isoDate = eventIsoDate(authorEvent);
  const structuredData = eventJsonLd();

  return (
    <section
      id="event"
      aria-labelledby="event-title"
      className="paper border-y border-brown/15"
    >
      <Reveal className="container-page grid items-center gap-8 py-16 md:grid-cols-[auto_1fr] md:gap-14 lg:gap-24 lg:py-24">
        <p className="flex items-baseline gap-4 font-serif font-semibold leading-none text-forest md:block md:text-center">
          <span className="sr-only">{formatEventDate(authorEvent)}</span>
          <span aria-hidden className="text-4xl md:block md:text-5xl">
            {eventMonthName(authorEvent)}
          </span>
          <span
            aria-hidden
            className="text-7xl lining-nums md:mt-1 md:block md:text-[9.5rem] md:leading-[0.85]"
          >
            {authorEvent.day}
          </span>
          {authorEvent.year ? (
            <span
              aria-hidden
              className="text-3xl lining-nums md:mt-3 md:block"
            >
              {authorEvent.year}
            </span>
          ) : null}
        </p>
        <div className="md:border-l md:border-gold md:pl-14 lg:pl-20">
          <h2
            id="event-title"
            className="max-w-[20ch] text-4xl text-forest lg:text-5xl"
          >
            {authorEvent.title}
          </h2>
          <p className="mt-5 max-w-[60ch] text-lg">
            {authorEvent.announcement}
          </p>
          <p className="mt-3 max-w-[60ch]">
            Featured book: <cite>{authorEvent.book}</cite>
          </p>
          <ul className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-x-10">
            <li className="flex items-center gap-2.5">
              <Clock aria-hidden className="size-5 shrink-0 text-forest" strokeWidth={1.6} />
              <time dateTime={isoDate ? `${isoDate}T${authorEvent.startTime}` : authorEvent.startTime}>
                {authorEvent.timeLabel}
              </time>
            </li>
            <li className="flex items-center gap-2.5">
              <MapPin aria-hidden className="size-5 shrink-0 text-forest" strokeWidth={1.6} />
              {authorEvent.venue}, {authorEvent.location}
            </li>
          </ul>
          {authorEvent.url ? (
            <div className="mt-8">
              <ButtonLink
                href={authorEvent.url}
                icon={<ArrowUpRight aria-hidden className="size-4" />}
              >
                Event details
              </ButtonLink>
            </div>
          ) : null}
        </div>
      </Reveal>
      {structuredData ? <JsonLd data={structuredData} /> : null}
    </section>
  );
}
