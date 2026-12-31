import type { SitePhoto } from "@/types";

const bySa2 = {
  licence: "CC BY-SA 2.0",
  licenceUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
};
const bySa4 = {
  licence: "CC BY-SA 4.0",
  licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
};

/**
 * TEMPORARY PHOTOGRAPHS. Replace each one with Mark's own picture: put the file
 * in public/images/photos, update src, width, height and alt, set `temporary`
 * to false and delete `credit`. The footer credits update by themselves.
 */
export const photos = {
  hero: {
    src: "/images/temporary/river-autumn-mountains.jpg",
    width: 2400,
    height: 1350,
    alt: "A clear river bending past golden autumn trees below a mountain ridge",
    temporary: true,
    credit: { title: "More Kamikochi", photographer: "mendhak", ...bySa2 },
  },
  canyon: {
    src: "/images/temporary/canyon-rim.jpg",
    width: 2400,
    height: 1599,
    alt: "Layered red canyon walls under scattered clouds",
    temporary: true,
    credit: {
      title: "Grand Canyon North Rim",
      photographer: "Rihards Vilks",
      ...bySa2,
    },
  },
  stream: {
    src: "/images/temporary/forest-stream.jpg",
    width: 2400,
    height: 1600,
    alt: "A mountain stream running over boulders through green forest",
    temporary: true,
    credit: { title: "Forest", photographer: "Moritz Reisinger", ...bySa2 },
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
  dusk: {
    src: "/images/temporary/mountain-dusk.jpg",
    width: 2400,
    height: 1350,
    alt: "Mountain ridges in silhouette at dusk",
    temporary: true,
    credit: {
      title: "Sochi Krasnaya Polyana mountains",
      photographer: "Alexander Lyubavin",
      ...bySa4,
    },
  },
  pines: {
    src: "/images/temporary/snowy-pines.jpg",
    width: 2400,
    height: 1350,
    alt: "Tall conifers at the edge of a snowy meadow",
    temporary: true,
    credit: {
      title: "Snowy pines above Planica",
      photographer: "Jan Makovecki",
      ...bySa4,
    },
  },
} satisfies Record<string, SitePhoto>;

export const photoCredits: SitePhoto[] = Object.values(photos).filter(
  (photo: SitePhoto) => photo.credit !== undefined,
);
