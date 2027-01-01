import type { Metadata } from "next";
import { Photo } from "@/components/ui/photo";
import { MissingText } from "@/components/ui/missing-text";
import { Reveal } from "@/components/ui/reveal";
import { photos } from "@/data/images";
import { pageMetadata } from "@/lib/metadata";
import { getSonnets } from "@/lib/sonnets";

export const metadata: Metadata = pageMetadata({
  title: "Some Unique Sonnets",
  description:
    "Sonnets by Mark Doherty: Winter’s Nocturn, Springsong Sonnet, Summerfull, Autumnways, and Equinox.",
  path: "/sonnets",
  index: getSonnets().some((sonnet) => sonnet.stanzas !== null),
});

export default function SonnetsPage() {
  const sonnets = getSonnets();

  return (
    <div className="paper">
      <header className="container-page grid items-end gap-10 pt-14 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16 lg:pt-20">
        <h1 className="pb-2 text-6xl text-forest sm:text-7xl lg:text-8xl">
          Some Unique Sonnets
        </h1>
        <Photo
          photo={photos.snow}
          eager
          sizes="(min-width: 64rem) 32rem, 100vw"
          className="relative aspect-[16/9] lg:aspect-[4/3]"
        />
      </header>
      <div className="container-page grid gap-12 py-16 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16 lg:py-28">
        <nav
          aria-label="Sonnets on this page"
          className="lg:sticky lg:top-32 lg:self-start"
        >
          <ol>
            {sonnets.map((sonnet) => (
              <li key={sonnet.slug}>
                <a
                  href={`#${sonnet.slug}`}
                  className="inline-flex min-h-11 items-center font-serif text-2xl font-medium italic text-brown decoration-gold underline-offset-4 hover:text-forest hover:underline"
                >
                  {sonnet.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <div>
          {sonnets.map((sonnet) => (
            <article
              key={sonnet.slug}
              id={sonnet.slug}
              aria-labelledby={`${sonnet.slug}-title`}
              className="border-t border-gold py-14 first:border-t-0 first:pt-0 lg:py-20"
            >
              <Reveal>
                <h2
                  id={`${sonnet.slug}-title`}
                  className="text-4xl text-forest lg:text-5xl"
                >
                  {sonnet.title}
                </h2>
                <div className="mt-8 max-w-[44rem]">
                  {sonnet.stanzas ? (
                    sonnet.stanzas.map((lines, stanza) => (
                      <p
                        key={stanza}
                        className="mt-7 font-serif text-[1.1875rem] font-medium leading-[1.75] first:mt-0 sm:text-[1.375rem] sm:leading-[1.65] lg:text-2xl lg:leading-[1.7]"
                      >
                        {lines.map((line, index) => (
                          // A turned line hangs, so it never looks like a new one.
                          <span
                            key={index}
                            className="block whitespace-pre-wrap pl-8 -indent-8"
                          >
                            {line}
                          </span>
                        ))}
                      </p>
                    ))
                  ) : (
                    <MissingText>
                      Mark’s original poem goes here, word for word.
                    </MissingText>
                  )}
                </div>
              </Reveal>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
