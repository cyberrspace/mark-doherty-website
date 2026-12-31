import type { AuthorEvent, Profile, ProfileId } from "@/types";

/**
 * Central settings for the whole site.
 * Change an address, the event or the contact email here and every page updates.
 */
export const siteConfig = {
  url: "https://www.moenkopimemories.org",
  name: "Mark Doherty",
  title: "Mark Doherty | Stories and Songs",
  tagline: "Stories and Songs",
  description:
    "Mark Doherty is a writer, acoustic musician, and retired high school English teacher raised in the Colorado Rockies. Books, poetry, essays, sonnets, and blog.",
  email: "dohertymark999@gmail.com",
} as const;

export const lyricalPreorderUrl =
  "https://www.unsolicitedpress.com/shop/p/lyrical";

/**
 * The January 29 book event.
 * Set `year` once Mark confirms it (for example 2027). Until then the site
 * shows the date without a year and leaves the event out of search data.
 */
export const authorEvent: AuthorEvent = {
  title: "Reading, acoustic music, and book signing",
  announcement:
    "Local author Mark Doherty will be doing a reading, acoustic music, and book signing evening at The Printed Garden Bookstore in Sandy, Utah.",
  author: "Mark Doherty",
  book: "Lyrical: Culture, Context, History, and Humanity in Song",
  venue: "The Printed Garden Bookstore",
  location: "Sandy, Utah",
  month: 1,
  day: 29,
  year: null,
  startTime: "19:00",
  endTime: "21:00",
  timeLabel: "7:00 PM–9:00 PM",
  url: null,
};

export const profiles: Record<ProfileId, Profile> = {
  amazon: {
    id: "amazon",
    name: "Amazon",
    href: "https://www.amazon.com/author/markdoherty-markscreativeworks",
    accessibleLabel: "Mark Doherty's Amazon author page",
    confirmed: true,
  },
  goodreads: {
    id: "goodreads",
    name: "Goodreads",
    // Lists both Unsolicited Press titles. Ask Mark to confirm it is his page.
    href: "https://www.goodreads.com/author/show/1046475.Mark_Doherty",
    accessibleLabel: "Mark Doherty on Goodreads",
    confirmed: false,
  },
  bookdna: {
    id: "bookdna",
    name: "Book DNA",
    // Copied from the previous website. Ask Mark for the direct list address.
    href: "https://bookdna.com/search/book/101842",
    accessibleLabel: "Mark's book list on Book DNA",
    confirmed: false,
  },
  youtube: {
    id: "youtube",
    name: "YouTube",
    href: "https://www.youtube.com/channel/UCBY6A6tRcQFe566QIYnFcNA/videos",
    accessibleLabel: "Mark Doherty's YouTube channel",
    confirmed: true,
  },
  tpt: {
    id: "tpt",
    name: "Teachers Pay Teachers",
    // The previous website linked to this search, not to a store profile.
    href: "https://www.teacherspayteachers.com/Browse/Search:Poetry%20and%20Song,%20A%20Daily%20Starter%20Activity",
    accessibleLabel: "Mark's teaching resource on Teachers Pay Teachers",
    confirmed: false,
  },
  linkedin: {
    id: "linkedin",
    name: "LinkedIn",
    // TEMPORARY: replace with Mark's own profile address.
    href: "https://www.linkedin.com/",
    accessibleLabel: "LinkedIn",
    confirmed: false,
  },
};

export const profileList: Profile[] = Object.values(profiles);
