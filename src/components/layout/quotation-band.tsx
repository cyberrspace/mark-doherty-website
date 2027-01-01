import { Photo } from "@/components/ui/photo";
import { Reveal } from "@/components/ui/reveal";
import { photos } from "@/data/images";

/** A line about Lyrical set across a full-width landscape. */
export function QuotationBand({ children }: { children: string }) {
  return (
    <section
      aria-label="About Lyrical"
      className="relative overflow-hidden bg-charcoal text-cream"
    >
      <Photo
        photo={photos.lake}
        decorative
        sizes="100vw"
        className="absolute inset-0"
        imageClassName="object-[80%_50%]"
      />
      <div aria-hidden className="absolute inset-0 bg-charcoal/60" />
      <Reveal className="container-page relative py-28 lg:py-44">
        <p className="max-w-[24ch] font-serif text-4xl font-medium italic leading-[1.15] sm:text-5xl lg:text-6xl lg:leading-[1.12]">
          {children}
        </p>
      </Reveal>
    </section>
  );
}
