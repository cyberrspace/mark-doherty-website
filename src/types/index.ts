export type ExternalLink = {
  label: string;
  href: string;
};

export type Season = "Spring" | "Summer" | "Autumn" | "Winter";

export type CoverTone = "forest" | "moss" | "ivory" | "brown" | "gold";

export type BookCoverImage = {
  src: string;
  width: number;
  height: number;
};

export type Book = {
  id: string;
  title: string;
  subtitle?: string;
  series?: string;
  /** Short factual line, such as the publisher and date. */
  publication?: string;
  /** Leave empty until the client supplies a description. \n\n starts a new paragraph. */
  description?: string;
  /** Leave empty to show a typeset temporary cover. */
  cover?: BookCoverImage;
  tone: CoverTone;
  links: ExternalLink[];
};

export type BookSeries = {
  id: string;
  title: string;
  description: string;
  books: Book[];
};

export type ShortWork = {
  title: string;
  venue: string;
  details?: string;
  href: string;
  linkLabel: string;
};

export type SonnetEntry = {
  slug: string;
  title: string;
};

export type Sonnet = SonnetEntry & {
  /** Stanzas of lines, exactly as typed in the content file. */
  stanzas: string[][] | null;
};

export type BlogImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type BlogEntry = {
  slug: string;
  title: string;
  /** ISO date, YYYY-MM-DD. */
  date: string;
  image?: BlogImage;
};

export type BlogPost = BlogEntry & {
  paragraphs: string[] | null;
  excerpt: string | null;
};

export type ProfileId =
  | "amazon"
  | "goodreads"
  | "bookdna"
  | "youtube"
  | "tpt"
  | "linkedin";

export type Profile = {
  id: ProfileId;
  name: string;
  href: string;
  /** Read out by screen readers, so it names the destination. */
  accessibleLabel: string;
  /** False while the address still needs the client's confirmation. */
  confirmed: boolean;
};

export type AuthorEvent = {
  title: string;
  announcement: string;
  author: string;
  book: string;
  venue: string;
  location: string;
  /** 1 to 12. */
  month: number;
  day: number;
  /** Stays null, and no year is shown, until the client confirms it. */
  year: number | null;
  startTime: string;
  endTime: string;
  timeLabel: string;
  /** Official event or bookstore page. The button is hidden while null. */
  url: string | null;
};

export type SitePhoto = {
  src: string;
  width: number;
  height: number;
  alt: string;
  temporary: boolean;
  credit?: {
    title: string;
    photographer: string;
    licence: string;
    licenceUrl: string;
  };
};
