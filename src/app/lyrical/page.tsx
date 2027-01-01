import type { Metadata } from "next";
import Link from "next/link";
import { BookCover } from "@/components/books/book-cover";
import { QuotationBand } from "@/components/layout/quotation-band";
import { EventPanel } from "@/components/lyrical/event-panel";
import { PreorderButton } from "@/components/lyrical/preorder-button";
import { JsonLd } from "@/components/ui/json-ld";
import { Photo } from "@/components/ui/photo";
import { Reveal } from "@/components/ui/reveal";
import { SmartLink } from "@/components/ui/smart-link";
import { TextLink } from "@/components/ui/text-link";
import { ProfileIcon } from "@/components/ui/profile-icon";
import { biography } from "@/data/biography";
import { lyrical, lyricalContent } from "@/data/books";
import { photos } from "@/data/images";
import { profiles } from "@/data/site-config";
import { pageMetadata } from "@/lib/metadata";
import { bookJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = pageMetadata({
  title: `${lyrical.title}: ${lyrical.subtitle}`,
  description:
    "In Lyrical, Mark Doherty revisits ninety-four songs for the history, poetry, and humanity hiding in familiar melodies. Preorder from Unsolicited Press.",
  path: "/lyrical",
});

const authorProfiles = [
  profiles.amazon,
  profiles.goodreads,
  profiles.youtube,
  profiles.linkedin,
];

export default function LyricalPage() {
  return (
    <>
      <header className="on-dark relative overflow-hidden bg-forest text-ivory">
        <Photo
          photo={photos.guitar}
          decorative
          eager
          sizes="100vw"
          className="absolute inset-0"
          imageClassName="object-[30%_50%] opacity-45 saturate-[0.35]"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-linear-to-r from-forest/40 via-forest/85 to-forest"
        />
        <div className="container-page relative grid items-center gap-12 py-16 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-14 lg:gap-24 lg:py-24">
          <Reveal when="load" className="w-60 sm:w-72 md:w-full md:max-w-[26rem]">
            <BookCover
              book={lyrical}
              sizes="(min-width: 48rem) 26rem, 18rem"
              className="ring-1 ring-ivory/25"
            />
          </Reveal>
          <Reveal when="load" delay={0.12}>
            <h1 className="text-cream">
              <span className="block text-7xl leading-[0.9] sm:text-8xl lg:text-9xl">
                {lyrical.title}
              </span>
              <span className="sr-only">: </span>
              <span className="mt-5 block max-w-[24ch] text-3xl font-medium leading-tight lg:text-4xl">
                {lyrical.subtitle}
              </span>
            </h1>
            <p className="mt-6">Mark Doherty</p>
            <p>{lyrical.publication}</p>
            <div className="mt-8">
              <PreorderButton />
            </div>
          </Reveal>
        </div>
      </header>

      <section
        aria-label="In brief"
        className="container-page grid gap-10 py-20 lg:grid-cols-2 lg:gap-24 lg:py-32"
      >
        <Reveal>
          <p className="max-w-[20ch] font-serif text-4xl font-medium italic leading-[1.15] text-forest lg:text-[3.25rem]">
            {lyricalContent.hooks[0]}
          </p>
        </Reveal>
        <Reveal delay={0.1} className="space-y-6 text-lg leading-[1.8]">
          {lyricalContent.shortSummary.map((paragraph) => (
            <p key={paragraph.slice(0, 24)} className="max-w-[60ch]">
              {paragraph}
            </p>
          ))}
        </Reveal>
      </section>

      <EventPanel />

      <section
        aria-labelledby="book-title"
        className="container-page grid gap-12 py-20 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20 lg:py-32"
      >
        <Photo
          photo={photos.records}
          sizes="(min-width: 64rem) 32rem, 100vw"
          className="relative aspect-[5/6] lg:sticky lg:top-28 lg:self-start"
        />
        <Reveal>
          <h2 id="book-title" className="text-5xl text-forest lg:text-6xl">
            About the book
          </h2>
          <div className="mt-8 space-y-7">
            {lyricalContent.longSummary.map((paragraph) => (
              <p
                key={paragraph.slice(0, 24)}
                className="max-w-[62ch] text-lg leading-[1.8]"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </Reveal>
      </section>

      <QuotationBand>{lyricalContent.hooks[1]}</QuotationBand>

      <section
        aria-labelledby="author-title"
        className="container-page grid gap-10 py-20 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16 lg:py-32"
      >
        <div>
          <h2 id="author-title" className="text-5xl text-forest lg:text-6xl">
            About the author
          </h2>
          <Photo
            photo={photos.author}
            sizes="(min-width: 64rem) 26rem, 100vw"
            className="relative mt-8 aspect-[10/9]"
          />
        </div>
        <Reveal>
          <div className="max-w-[62ch] space-y-6 text-lg leading-[1.8]">
            <p>{biography.early}</p>
            <p>{biography.teaching}</p>
            <p>
              {biography.booksBefore}
              <Link
                href="/"
                className="text-forest underline decoration-gold underline-offset-4"
              >
                {biography.booksLink}
              </Link>
              {biography.booksAfter}
            </p>
            <p>{biography.today}</p>
          </div>
          <TextLink href="/about" className="mt-5 text-forest">
            More about Mark
          </TextLink>
          <ul className="mt-8 flex flex-wrap gap-x-10 border-t border-brown/20 pt-4">
            {authorProfiles.map((profile) => (
              <li key={profile.id}>
                <SmartLink
                  href={profile.href}
                  aria-label={profile.accessibleLabel}
                  className="inline-flex min-h-12 items-center gap-3 font-medium text-forest decoration-gold underline-offset-4 hover:underline"
                >
                  <ProfileIcon id={profile.id} />
                  {profile.name}
                </SmartLink>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <JsonLd data={bookJsonLd(lyrical)} />
    </>
  );
}
