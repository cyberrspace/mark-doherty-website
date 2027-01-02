import type { SitePhoto } from "@/types";

const bySa2 = {
  licence: "CC BY-SA 2.0",
  licenceUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
};

/**
 * Mark's own photographs are in public/images/photos. Two licensed stand-ins
 * remain, marked `temporary: true`. To replace one, put the new file in
 * public/images/photos, update src, width, height and alt, set `temporary` to
 * false and delete `credit`. The footer credits update by themselves.
 */
export const photos = {
  sunset: {
    src: "/images/photos/sunset-over-water.jpg",
    width: 2400,
    height: 1799,
    alt: "Red and gold clouds reflected in still water at sunset, with dark rocks in the foreground",
    temporary: false,
  },
  lake: {
    src: "/images/photos/lake-mountains.jpg",
    width: 2560,
    height: 928,
    alt: "A brown hillside in front of snow-covered mountains under a clear blue sky",
    temporary: false,
  },
  sailboat: {
    src: "/images/photos/sailboat-at-sunset.jpg",
    width: 1536,
    height: 1152,
    alt: "A person in a small boat with a red, yellow, and blue sail on calm water at sunset, with low hills on the horizon",
    temporary: false,
  },
  author: {
    src: "/images/photos/mark-doherty-with-guitar.jpg",
    width: 1100,
    height: 990,
    alt: "Mark Doherty holding an acoustic guitar beside a sign that reads Author and Poet Mark Doherty",
    temporary: false,
  },
  records: {
    src: "/images/photos/record-collection.jpg",
    width: 1600,
    height: 1920,
    alt: "Records, cassettes, and CDs on a wooden floor, including albums by Kate Wolf, Gordon Lightfoot, John Denver, Bob Dylan, and Paul Simon",
    temporary: false,
  },
  guitar: {
    src: "/images/temporary/acoustic-guitar.jpg",
    width: 2400,
    height: 1598,
    alt: "Close view of the strings and sound hole of an acoustic guitar",
    temporary: true,
    credit: {
      title: "Classic Guitar Detail",
      photographer: "Sten Jørgen Pettersen",
      ...bySa2,
    },
  },
  books: {
    src: "/images/temporary/old-books.jpg",
    width: 2400,
    height: 1500,
    alt: "Worn cloth spines of a stack of old books",
    temporary: true,
    credit: {
      title: "Some Light Reading",
      photographer: "Brandilyn Carpenter",
      ...bySa2,
    },
  },
} satisfies Record<string, SitePhoto>;

export const photoCredits: SitePhoto[] = Object.values(photos).filter(
  (photo: SitePhoto) => photo.credit !== undefined,
);
