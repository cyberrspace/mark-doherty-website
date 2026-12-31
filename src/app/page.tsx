import type { Metadata } from "next";
import { HomeBlog } from "@/components/blog/home-blog";
import { HomeBooks } from "@/components/books/home-books";
import { HomeHero } from "@/components/hero/home-hero";
import { HomeElsewhere } from "@/components/layout/home-elsewhere";
import { HomeIntroduction } from "@/components/layout/home-introduction";
import { QuotationBand } from "@/components/layout/quotation-band";
import { EventPanel } from "@/components/lyrical/event-panel";
import { LyricalFeature } from "@/components/lyrical/lyrical-feature";
import { HomeSonnets } from "@/components/sonnets/home-sonnets";
import { lyricalContent } from "@/data/books";
import { siteConfig } from "@/data/site-config";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: siteConfig.title,
  description: siteConfig.description,
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <LyricalFeature />
      <EventPanel />
      <HomeBooks />
      <HomeIntroduction />
      <HomeSonnets />
      <QuotationBand>{lyricalContent.hooks[1]}</QuotationBand>
      <HomeBlog />
      <HomeElsewhere />
    </>
  );
}
