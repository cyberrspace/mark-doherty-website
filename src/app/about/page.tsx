import type { Metadata } from "next";
import Link from "next/link";
import { ProfileLinks } from "@/components/layout/profile-links";
import { Photo } from "@/components/ui/photo";
import { Reveal } from "@/components/ui/reveal";
import { biography } from "@/data/biography";
import { photos } from "@/data/images";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "About Mark",
  description:
    "Mark Doherty was raised in the Colorado Rockies, guided in Moab, taught high school English for 28 years, and still writes, plays acoustic music, and explores the outdoors.",
  path: "/about",
});

const textClass = "max-w-[58ch] text-lg leading-[1.8] lg:text-xl lg:leading-[1.75]";

export default function AboutPage() {
  return (
    <>
      <div className="container-page pt-14 lg:pt-20">
        <h1 className="text-6xl text-forest sm:text-7xl lg:text-8xl">
          About Mark
        </h1>
      </div>
      <Photo
        photo={photos.lake}
        eager
        sizes="(min-aspect-ratio: 3/1) 100vw, 175svh"
        className="relative mt-10 h-[38svh] min-h-64 lg:mt-14 lg:h-[56svh]"
        imageClassName="object-[75%_50%]"
      />
      <div className="container-page">
        <div className="grid items-center gap-10 py-16 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-20 lg:py-28">
          <Photo
            photo={photos.author}
            sizes="(min-width: 64rem) 40rem, 100vw"
            className="relative aspect-[10/9]"
          />
          <Reveal>
            <p className={textClass}>{biography.early}</p>
          </Reveal>
        </div>
        <Reveal className="space-y-7 border-t border-gold py-16 lg:py-28 lg:pl-[25%]">
          <p className={textClass}>{biography.teaching}</p>
          <p className={textClass}>
            {biography.booksBefore}
            <Link
              href="/"
              className="text-forest underline decoration-gold underline-offset-4"
            >
              {biography.booksLink}
            </Link>
            {biography.booksAfter}
          </p>
        </Reveal>
        <div className="grid items-center gap-10 pb-16 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-20 lg:pb-28">
          <Reveal className="order-2 lg:order-1">
            <p className={textClass}>{biography.today}</p>
          </Reveal>
          <Photo
            photo={photos.records}
            sizes="(min-width: 64rem) 34rem, 100vw"
            className="relative order-1 aspect-[5/6] lg:order-2"
          />
        </div>
      </div>
      <section aria-labelledby="profiles-title" className="paper">
        <div className="container-page grid gap-8 py-16 lg:grid-cols-[1fr_2fr] lg:gap-16 lg:py-24">
          <h2 id="profiles-title" className="text-4xl text-forest lg:text-5xl">
            Find Mark online
          </h2>
          <ProfileLinks />
        </div>
      </section>
    </>
  );
}
