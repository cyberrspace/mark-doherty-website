import type { Metadata } from "next";
import { Mail } from "lucide-react";
import { ProfileLinks } from "@/components/layout/profile-links";
import { ButtonLink } from "@/components/ui/button-link";
import { Photo } from "@/components/ui/photo";
import { photos } from "@/data/images";
import { siteConfig } from "@/data/site-config";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description:
    "Contact author Mark Doherty by email, or find him on YouTube, Amazon, Goodreads, Book DNA, and Teachers Pay Teachers.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="grid lg:min-h-[calc(100svh-5rem)] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <Photo
        photo={photos.stream}
        eager
        sizes="(min-width: 64rem) 42vw, 100vw"
        className="relative h-64 sm:h-80 lg:h-auto"
      />
      <div className="px-5 py-14 sm:px-8 lg:px-20 lg:py-24">
        <h1 className="text-6xl text-forest sm:text-7xl lg:text-8xl">Contact</h1>
        <p className="mt-6 text-lg">Write to Mark by email.</p>
        <p className="mt-2 break-all font-serif text-2xl lining-nums font-semibold text-forest sm:text-3xl">
          {siteConfig.email}
        </p>
        <div className="mt-6">
          <ButtonLink
            href={`mailto:${siteConfig.email}`}
            icon={<Mail aria-hidden className="size-4" />}
          >
            Email Mark
          </ButtonLink>
        </div>
        <h2 className="mt-16 text-4xl text-forest">Find Mark online</h2>
        <div className="mt-5 max-w-2xl">
          <ProfileLinks />
        </div>
      </div>
    </div>
  );
}
