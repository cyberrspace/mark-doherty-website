import { BookCard } from "@/components/books/book-card";
import { Reveal } from "@/components/ui/reveal";
import { TextLink } from "@/components/ui/text-link";
import { jackCarmentTales, standaloneBooks } from "@/data/books";

export function HomeBooks() {
  return (
    <section
      aria-labelledby="books-title"
      className="container-page py-20 lg:py-32"
    >
      <Reveal className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
        <h2 id="books-title" className="text-5xl text-forest lg:text-6xl">
          Books by Mark
        </h2>
        <TextLink href="/books" className="text-forest">
          All books, stories, and essays
        </TextLink>
      </Reveal>
      <ul className="mt-12 grid gap-12 sm:grid-cols-3 sm:gap-8 lg:mt-16 lg:gap-16">
        {standaloneBooks.map((book, index) => (
          <li key={book.id}>
            <Reveal delay={index * 0.08} className="max-w-72 sm:max-w-none">
              <BookCard
                book={book}
                sizes="(min-width: 78rem) 22rem, (min-width: 40rem) 30vw, 18rem"
              />
            </Reveal>
          </li>
        ))}
      </ul>
      <div className="mt-20 grid gap-10 border-t border-brown/20 pt-12 lg:mt-24 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16 lg:pt-16">
        <Reveal>
          <h3 className="text-4xl text-forest lg:text-5xl">
            {jackCarmentTales.title}
          </h3>
          <p className="mt-4 text-lg">{jackCarmentTales.description}</p>
          <TextLink
            href={`/books#${jackCarmentTales.id}`}
            className="mt-3 text-forest"
          >
            See the series
          </TextLink>
        </Reveal>
        <ul className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4">
          {jackCarmentTales.books.map((book, index) => (
            <li key={book.id}>
              <Reveal delay={index * 0.06}>
                <BookCard
                  book={book}
                  anchor={jackCarmentTales.id}
                  size="small"
                  sizes="(min-width: 40rem) 12rem, 45vw"
                />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
