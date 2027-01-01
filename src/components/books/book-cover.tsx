import Image from "next/image";
import type { Book, CoverTone } from "@/types";

const tones: Record<CoverTone, string> = {
  forest: "bg-forest text-ivory",
  moss: "bg-moss text-ivory",
  ivory: "bg-ivory text-brown",
  brown: "bg-brown text-ivory",
  gold: "bg-gold text-charcoal",
};

type BookCoverProps = {
  book: Book;
  sizes: string;
  className?: string;
};

/** Shows the real cover when one is set, otherwise a typeset stand-in. */
export function BookCover({ book, sizes, className = "" }: BookCoverProps) {
  if (book.cover) {
    return (
      <Image
        src={book.cover.src}
        width={book.cover.width}
        height={book.cover.height}
        sizes={sizes}
        alt={`Cover of ${book.title} by Mark Doherty`}
        className={`h-auto w-full shadow-cover outline-1 -outline-offset-1 outline-charcoal/10 ${className}`}
      />
    );
  }

  return (
    <div
      role="img"
      aria-label={`${book.title} by Mark Doherty. Temporary cover.`}
      className={`@container relative aspect-[2/3] w-full select-none overflow-hidden shadow-cover ${tones[book.tone]} ${className}`}
    >
      <span
        aria-hidden
        className="absolute inset-y-0 left-0 w-[5%] border-r border-current/15 bg-black/10"
      />
      <span
        aria-hidden
        className="absolute inset-0 flex flex-col justify-between py-[9cqw] pl-[13cqw] pr-[8cqw]"
      >
        <span>
          <span className="block font-serif text-[13cqw] font-semibold leading-[1.02] tracking-tight">
            {book.title}
          </span>
          <span className="mt-[6cqw] block h-px w-[18cqw] bg-current opacity-60" />
        </span>
        <span>
          <span className="block font-serif text-[8cqw] leading-tight">
            Mark Doherty
          </span>
          <span className="mt-[3cqw] block text-[max(0.625rem,4.6cqw)] leading-tight">
            Temporary cover
          </span>
        </span>
      </span>
    </div>
  );
}
