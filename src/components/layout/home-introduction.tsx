import { Photo } from "@/components/ui/photo";
import { Reveal } from "@/components/ui/reveal";
import { TextLink } from "@/components/ui/text-link";
import { biography } from "@/data/biography";
import { photos } from "@/data/images";

export function HomeIntroduction() {
  return (
    <section
      aria-labelledby="introduction-title"
      className="grid bg-moss text-ivory on-dark lg:grid-cols-2"
    >
      <Photo
        photo={photos.author}
        sizes="(min-width: 64rem) 75vw, 130vw"
        className="relative min-h-80 sm:min-h-[28rem] lg:min-h-[42rem]"
        imageClassName="object-[60%_50%]"
      />
      <Reveal className="flex max-w-2xl flex-col justify-center px-5 py-16 sm:px-8 lg:px-20 lg:py-28">
        <h2
          id="introduction-title"
          className="text-5xl text-cream lg:text-6xl"
        >
          About Mark
        </h2>
        <p className="mt-7 text-lg leading-relaxed">{biography.early}</p>
        <TextLink href="/about" className="mt-5 self-start">
          Read Mark’s biography
        </TextLink>
      </Reveal>
    </section>
  );
}
