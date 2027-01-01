import { ButtonLink } from "@/components/ui/button-link";
import { Photo } from "@/components/ui/photo";
import { Reveal } from "@/components/ui/reveal";
import { photos } from "@/data/images";
import { siteConfig } from "@/data/site-config";

export function HomeHero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="on-dark relative flex min-h-[max(34rem,calc(100svh-4.5rem))] items-end overflow-hidden bg-forest text-cream lg:min-h-[max(38rem,calc(100svh-5rem))]"
    >
      <Photo
        photo={photos.sunset}
        eager
        sizes="100vw"
        className="absolute inset-x-0 top-0 h-[74%] lg:h-[86%]"
        imageClassName="object-[60%_45%]"
      />
      {/* The photograph stops short of the section, which lifts its bright horizon
          above the headline. This fade hides the edge and keeps the text legible. */}
      <div
        aria-hidden
        className="absolute inset-0 bg-linear-to-t from-forest from-[26%] via-forest/55 via-[58%] to-transparent lg:from-[14%]"
      />
      <div className="container-page relative pb-28 pt-24 md:pb-40 lg:pb-44">
        <Reveal when="load">
          <h1
            id="hero-title"
            className="text-[clamp(3.5rem,11vw,9rem)] font-semibold leading-[0.9] tracking-[-0.03em]"
          >
            {siteConfig.tagline}
          </h1>
        </Reveal>
        <Reveal when="load" delay={0.15}>
          <p className="mt-6 max-w-[34rem] text-lg sm:text-xl sm:leading-relaxed">
            Mark Doherty writes poetry, essays, and stories shaped by the
            Colorado Rockies, acoustic music, and 28 years as a high school
            English teacher.
          </p>
        </Reveal>
        <Reveal when="load" delay={0.3} className="mt-9 flex flex-wrap gap-4">
          <ButtonLink href="/books" variant="gold">
            Explore Mark’s books
          </ButtonLink>
          <ButtonLink href="/lyrical" variant="outlineLight">
            Discover Lyrical
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
