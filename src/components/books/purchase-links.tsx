import { ArrowUpRight } from "lucide-react";
import { SmartLink } from "@/components/ui/smart-link";
import type { Book } from "@/types";

/** Where to buy a book. The label names the book for screen readers. */
export function PurchaseLinks({ book }: { book: Book }) {
  return (
    <ul className="flex flex-wrap gap-x-6">
      {book.links.map((link) => (
        <li key={link.href}>
          <SmartLink
            href={link.href}
            aria-label={`${link.label}: buy ${book.title}`}
            className="inline-flex min-h-11 items-center gap-1.5 font-medium text-forest"
          >
            <span className="link-line pb-0.5">{link.label}</span>
            <ArrowUpRight aria-hidden className="size-4" />
          </SmartLink>
        </li>
      ))}
    </ul>
  );
}
