import type { Metadata } from "next";
import { BookCover } from "@/components/books/book-cover";
import { BookEntry } from "@/components/books/book-entry";
import { PurchaseLinks } from "@/components/books/purchase-links";
import { PreorderButton } from "@/components/lyrical/preorder-button";
import { JsonLd } from "@/components/ui/json-ld";
import { Photo } from "@/components/ui/photo";
import { Reveal } from "@/components/ui/reveal";
import { TextLink } from "@/components/ui/text-link";
import {
  jackCarmentTales,
  lyrical,
  shortWorks,
  standaloneBooks,
} from "@/data/books";
import { photos } from "@/data/images";
import { pageMetadata } from "@/lib/metadata";
import { bookJsonLd } from "@/lib/structured-data";

const title = "More books, stories, and essays Mark has published";

export const metadata: Metadata = pageMetadata({
  title,
  description:
    "Books, stories, and essays by Mark Doherty, including Lyrical, Walking Natural Pathways, Creativity, Teaching, and Natural Inspiration, Yucca Braids, Interstices, and The Jack Carment Tales.",
  path: "/books",
});

export default function BooksPage() {
  return (
    <>
      <header className="on-dark relative overflow-hidden bg-charcoal text-cream">
        <Photo
          photo={photos.books}
          decorative
          eager
          sizes="100vw"
          className="absolute inset-0"
          imageClassName="object-[70%_50%]"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-linear-to-r from-charcoal/80 via-charcoal/45 to-transparent"
        />
        <div className="container-page relative py-24 lg:py-36">
          <h1 className="max-w-[15ch] text-5xl sm:text-6xl lg:text-[5.25rem] lg:leading-none">
            {title}
          </h1>
        </div>
      </header>

      <div className="container-page">
        <article
          id={lyrical.id}
          aria-labelledby="lyrical-entry-title"
          className="py-16 lg:py-24"
        >
          <Reveal className="grid gap-10 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-14 lg:gap-24">
            <BookCover
              book={lyrical}
              sizes="(min-width: 48rem) 28rem, 18rem"
              className="max-w-72 md:max-w-none"
            />
            <div className="md:self-center">
              <h2
                id="lyrical-entry-title"
                className="text-6xl text-forest lg:text-7xl"
              >
                {lyrical.title}
              </h2>
              <p className="mt-3 font-serif text-2xl leading-snug lg:text-[1.75rem]">
                {lyrical.subtitle}
              </p>
              <p className="mt-5 text-brown">By Mark Doherty</p>
              <p className="text-brown">{lyrical.publication}</p>
              <p className="mt-6 max-w-[62ch] text-lg">{lyrical.description}</p>
              <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
                <PreorderButton />
                <TextLink href="/lyrical" className="text-forest">
                  More about the book
                </TextLink>
              </div>
            </div>
          </Reveal>
        </article>

        {standaloneBooks.map((book) => (
          <BookEntry key={book.id} book={book} />
        ))}
      </div>

      <section
        id={jackCarmentTales.id}
        aria-labelledby="series-title"
        className="paper mt-6 lg:mt-10"
      >
        <div className="container-page py-16 lg:py-24">
          <Reveal>
            <h2 id="series-title" className="text-5xl text-forest lg:text-6xl">
              {jackCarmentTales.title}
            </h2>
            <p className="mt-4 text-lg">{jackCarmentTales.description}</p>
            <p className="text-brown">By Mark Doherty</p>
          </Reveal>
          <ul className="mt-12 grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4 lg:gap-x-10">
            {jackCarmentTales.books.map((book, index) => (
              <li key={book.id}>
                <Reveal delay={index * 0.06}>
                  <div className="flex aspect-[72/100] items-end">
                    <BookCover
                      book={book}
                      sizes="(min-width: 64rem) 17rem, 45vw"
                    />
                  </div>
                  <h3 className="mt-5 text-2xl text-forest">{book.title}</h3>
                  <p className="mt-2 text-[0.9375rem] text-brown">
                    {book.publication}
                  </p>
                  <PurchaseLinks book={book} />
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        id="stories-and-essays"
        aria-labelledby="works-title"
        className="container-page grid gap-10 py-16 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16 lg:py-28"
      >
        <h2
          id="works-title"
          className="text-5xl text-forest lg:sticky lg:top-32 lg:self-start lg:text-6xl"
        >
          Stories and essays
        </h2>
        <ul>
          {shortWorks.map((work) => (
            <li
              key={work.href}
              className="border-t border-brown/20 py-7 last:border-b"
            >
              <h3 className="text-[1.75rem] text-forest">{work.title}</h3>
              <p className="mt-2 text-brown">
                {work.venue}
                {work.details ? `. ${work.details}` : ""}
              </p>
              <TextLink href={work.href} className="mt-1 text-forest">
                {work.linkLabel}
                <span className="sr-only">: {work.title}</span>
              </TextLink>
            </li>
          ))}
        </ul>
      </section>
      <JsonLd
        data={[lyrical, ...standaloneBooks, ...jackCarmentTales.books].map(
          bookJsonLd,
        )}
      />
    </>
  );
}
