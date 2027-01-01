import { BookCover } from "@/components/books/book-cover";
import { PurchaseLinks } from "@/components/books/purchase-links";
import { Reveal } from "@/components/ui/reveal";
import type { Book } from "@/types";

export function BookEntry({ book }: { book: Book }) {
  return (
    <article
      id={book.id}
      aria-labelledby={`${book.id}-title`}
      className="border-t border-brown/20 py-12 lg:py-16"
    >
      <Reveal className="grid gap-8 sm:grid-cols-[13rem_1fr] sm:gap-12 lg:grid-cols-[17rem_1fr] lg:gap-20">
        <BookCover
          book={book}
          sizes="17rem"
          className="max-w-52 sm:max-w-none"
        />
        <div className="sm:pt-2">
          <h2
            id={`${book.id}-title`}
            className="text-4xl text-forest lg:text-5xl"
          >
            {book.title}
          </h2>
          {book.subtitle ? (
            <p className="mt-3 max-w-[40ch] font-serif text-2xl leading-snug">
              {book.subtitle}
            </p>
          ) : null}
          <p className="mt-4 text-brown">By Mark Doherty</p>
          {book.publication ? (
            <p className="text-brown">{book.publication}</p>
          ) : null}
          {book.description ? (
            <div className="mt-5 max-w-[62ch] space-y-4">
              {book.description.split("\n\n").map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          ) : null}
          <div className="mt-5">
            <PurchaseLinks book={book} />
          </div>
        </div>
      </Reveal>
    </article>
  );
}
