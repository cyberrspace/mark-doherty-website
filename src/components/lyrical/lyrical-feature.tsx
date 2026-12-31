import { BookCover } from "@/components/books/book-cover";
import { PreorderButton } from "@/components/lyrical/preorder-button";
import { Reveal } from "@/components/ui/reveal";
import { TextLink } from "@/components/ui/text-link";
import { lyrical, lyricalContent } from "@/data/books";

/** Homepage feature. The cover rises over the edge of the hero photograph. */
export function LyricalFeature() {
  return (
    <section
      aria-labelledby="lyrical-title"
      className="on-dark relative bg-forest text-ivory"
    >
      <div className="container-page grid gap-10 pb-20 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-14 lg:gap-24 lg:pb-28">
        <Reveal className="relative z-10 -mt-14 w-60 sm:w-72 md:-mt-24 md:w-full md:max-w-[25rem]">
          <BookCover
            book={lyrical}
            sizes="(min-width: 48rem) 25rem, 18rem"
            className="ring-1 ring-ivory/25"
          />
        </Reveal>
        <Reveal className="md:pt-20 lg:pt-24" delay={0.1}>
          <h2 id="lyrical-title" className="text-cream">
            <span className="block text-6xl lg:text-8xl">{lyrical.title}</span>
            <span className="mt-3 block text-2xl font-medium leading-snug lg:text-[1.75rem]">
              {lyrical.subtitle}
            </span>
          </h2>
          <p className="mt-8 border-l-2 border-gold pl-6 font-serif text-2xl font-medium italic leading-snug lg:text-[1.75rem]">
            {lyricalContent.hooks[0]}
          </p>
          <p className="mt-7 max-w-[62ch] text-lg">
            {lyricalContent.shortSummary[0]}
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-3">
            <PreorderButton />
            <TextLink href="/lyrical">More about the book</TextLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
