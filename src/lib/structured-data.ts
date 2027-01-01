import { authorEvent, profileList, siteConfig } from "@/data/site-config";
import { eventIsoDate } from "@/lib/dates";
import type { BlogPost, Book } from "@/types";

export type JsonLdObject = Record<string, unknown>;

const authorId = `${siteConfig.url}/#mark-doherty`;
const authorReference = {
  "@type": "Person",
  "@id": authorId,
  name: siteConfig.name,
};

export function authorJsonLd(): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": authorId,
    name: siteConfig.name,
    url: siteConfig.url,
    jobTitle: "Author",
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Western State College of Colorado",
    },
    // Only addresses the client has confirmed are claimed as his.
    sameAs: profileList.filter((p) => p.confirmed).map((p) => p.href),
  };
}

export function websiteJsonLd(): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    alternateName: siteConfig.tagline,
    url: siteConfig.url,
    author: authorReference,
  };
}

export function bookJsonLd(book: Book): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "Book",
    name: book.subtitle ? `${book.title}: ${book.subtitle}` : book.title,
    author: authorReference,
    ...(book.description ? { description: book.description.replace(/\s+/g, " ") } : {}),
    ...(book.cover ? { image: `${siteConfig.url}${book.cover.src}` } : {}),
    ...(book.series
      ? { isPartOf: { "@type": "BookSeries", name: book.series } }
      : {}),
    ...(book.links[0] ? { url: book.links[0].href } : {}),
  };
}

export function blogPostJsonLd(post: BlogPost): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    datePublished: post.date,
    author: authorReference,
    mainEntityOfPage: `${siteConfig.url}/blog/${post.slug}`,
    ...(post.excerpt ? { description: post.excerpt } : {}),
    ...(post.image ? { image: `${siteConfig.url}${post.image.src}` } : {}),
  };
}

/** Search engines require a full date, so this is null until the year is set. */
export function eventJsonLd(): JsonLdObject | null {
  const date = eventIsoDate(authorEvent);
  if (!date) return null;
  // January in Utah is Mountain Standard Time.
  return {
    "@context": "https://schema.org",
    "@type": "Event",
    name: `${authorEvent.title} with ${authorEvent.author}`,
    description: authorEvent.announcement,
    startDate: `${date}T${authorEvent.startTime}:00-07:00`,
    endDate: `${date}T${authorEvent.endTime}:00-07:00`,
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    eventStatus: "https://schema.org/EventScheduled",
    location: {
      "@type": "Place",
      name: authorEvent.venue,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Sandy",
        addressRegion: "UT",
        addressCountry: "US",
      },
    },
    performer: authorReference,
    ...(authorEvent.url ? { url: authorEvent.url } : {}),
  };
}
