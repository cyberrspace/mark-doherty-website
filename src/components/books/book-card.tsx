import Link from "next/link";
import { BookCover } from "@/components/books/book-cover";
import type { Book } from "@/types";

type BookCardProps = {
  book: Book;
  /** Section of the books page with this title's details. */
  anchor?: string;
  sizes: string;
  size?: "large" | "small";
};

export function BookCard({
  book,
  anchor = book.id,
  sizes,
  size = "large",
}: BookCardProps) {
  return (
    <Link href={`/books#${anchor}`} className="group block">
      {/* Covers differ in shape, so they stand on one line, like a shelf. */}
      <div
        className={`flex items-end ${size === "large" ? "aspect-[65/100]" : "aspect-[72/100]"}`}
      >
        <BookCover
          book={book}
          sizes={sizes}
          className="transition-transform duration-500 ease-out group-hover:-translate-y-2 motion-reduce:transform-none"
        />
      </div>
      <h3
        className={`mt-5 text-forest decoration-gold decoration-1 underline-offset-4 group-hover:underline ${
          size === "large" ? "text-2xl sm:text-[1.75rem]" : "text-xl"
        }`}
      >
        {book.title}
      </h3>
      {size === "large" && book.publication ? (
        <p className="mt-2 text-[0.9375rem] text-brown">{book.publication}</p>
      ) : null}
    </Link>
  );
}
