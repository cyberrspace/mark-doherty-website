import { lyricalPreorderUrl } from "@/data/site-config";
import type { Book, BookSeries, ShortWork } from "@/types";

/**
 * Covers are in public/images/book-covers. Set `width` and `height` to the
 * file’s own pixel size, so a cover is never stretched. Covers in a row share
 * one shape, so they line up: 1200 by 1800 for single books, 1200 by 1600 for
 * The Jack Carment Tales. Interstices still needs a cover. Descriptions are the publishers’ own words. Start a new
 * paragraph with \n\n.
 */
export const lyrical: Book = {
  id: "lyrical",
  title: "Lyrical",
  subtitle: "Culture, Context, History, and Humanity in Song",
  publication: "Unsolicited Press, January 2027",
  description:
    "Lyrical invites readers to discover how certain folk and popular songs become experiences rich in memoir, cultural context, teachable moments, and literary excellence. Celebrating a renaissance of American folk and popular songwriting, the book blends storytelling with classroom anecdotes that merit each chosen lyrical song as being extraordinary.",
  cover: {
    src: "/images/book-covers/lyrical-cover.jpg",
    width: 1200,
    height: 1800,
  },
  tone: "gold",
  links: [{ label: "Preorder Lyrical", href: lyricalPreorderUrl }],
};

export const lyricalContent = {
  hooks: [
    "Some special songs and lyrics hold the histories, heartaches, and hard-won wisdoms we can’t afford to lose.",
    "A renaissance of folk and popular lyrical music is celebrated through stories, anecdotes, and reflective joy.",
  ],
  shortSummary: [
    "Lyrical invites readers to discover how certain folk and popular songs become experiences rich in memoir, cultural context, teachable moments, and literary excellence. Celebrating a renaissance of American folk and popular songwriting, the book blends storytelling with classroom anecdotes that merit each chosen lyrical song as being extraordinary.",
    "This book is for anyone who has ever listened to a song over again, who appreciates finely crafted poetry, who likes cultural storytelling, or who applauds creative teaching approaches.",
  ],
  longSummary: [
    "Some songs stay with us for years. Others change what we understand about the world. In Lyrical: Culture, Context, History, and Humanity in Song, musician, outdoor guide, and longtime English teacher Mark Doherty invites readers to listen again, this time for the history, poetry, and humanity hiding in familiar melodies.",
    "Drawing on thirty years of teaching and a lifetime spent playing acoustic music, Doherty revisits ninety-four songs that opened conversations in his classroom and shaped his own life. From Bob Dylan and Joni Mitchell to John Prine, Gordon Lightfoot, Kate Wolf, and lesser-known folk songwriters, each chapter employs one specific song as a doorway into a larger story. A lyric about a railroad leads to the transformation of the American West. A ballad opens questions about war, poverty, or the people society leaves behind. A tender verse about childhood becomes a meditation on growing older, while songs rooted in the natural world ask what we’re willing to preserve.",
    "Part literary appreciation, part cultural history, and part personal reflection, Lyrical is animated by Doherty’s experiences as a performer, teacher, and lifelong learner. His classroom anecdotes are often funny, sometimes moving, and always grounded in the conviction that music can help people think more deeply and connect across generations.",
  ],
} as const;

export const walkingNaturalPathways: Book = {
  id: "walking-natural-pathways",
  title: "Walking Natural Pathways",
  publication: "Poetry chapbook. Unsolicited Press, 2018",
  description:
    "Walking Natural Pathways is eclectic, each section its own ecosystem. Doherty pays special attention to the natural world, celebrating it with diverse and stylistic poems.",
  cover: {
    src: "/images/book-covers/walking-natural-pathways-cover.jpg",
    width: 1200,
    height: 1800,
  },
  tone: "moss",
  links: [
    {
      label: "Unsolicited Press",
      href: "https://www.unsolicitedpress.com/shop/p/walkingnatural?rq=Walking%20Natural%20Pathways",
    },
    {
      label: "Amazon",
      href: "https://www.amazon.com/s/ref=nb_sb_noss?url=search-alias%3Daps&field-keywords=Walking+Natural+Pathways+by+Mark+A+Doherty&rh=i%3Aaps%2Ck%3AWalking+Natural+Pathways+by+Mark+A+Doherty",
    },
  ],
};

export const creativityTeaching: Book = {
  id: "creativity-teaching-and-natural-inspiration",
  title: "Creativity, Teaching, and Natural Inspiration",
  publication: "Anecdote-filled nonfiction. Unsolicited Press, 2019",
  description:
    "Creativity, Teaching, and Natural Inspiration follows the evolution of a high school English teacher as he develops a creative and innovative teaching style despite being juxtaposed against a public education system bent on didactic, normalizing regulations and political demands.\n\nDoherty crafts an engaging nonfiction story that utilizes memoir, anecdote, poetry, and dialogue to explore how mixing creativity and pedagogy can change the way budding students visualize creative writing: A chunk of firewood plunked on a classroom table becomes part of a sawmill, a mine timber, an Anasazi artifact...it also becomes a poem, a song, an essay, and a memoir. The long, slender feather of a Sandhill Crane evokes Muir, Thoreau, Audubon, Leopold, Carson...even parables of lore and magic.\n\nCreativity holds the stitches of this book together and runs throughout each chapter like fragrant woodsmoke.",
  cover: {
    src: "/images/book-covers/creativity-teaching-and-natural-inspiration-cover.jpg",
    width: 1200,
    height: 1800,
  },
  tone: "ivory",
  links: [
    {
      label: "Unsolicited Press",
      href: "https://www.unsolicitedpress.com/shop/p/creativityteaching?rq=Creativity%2C%20Teaching%2C%20and%20Natural%20Inspiration",
    },
    { label: "Amazon", href: "https://amzn.to/2Y5j56w" },
  ],
};

export const interstices: Book = {
  id: "interstices",
  title: "Interstices",
  subtitle:
    "Outdoors, Out West, Out of the Ordinary & Memorable Desert and Mountain Moments",
  publication: "Ebook. Smashwords, 2013",
  tone: "brown",
  links: [
    {
      label: "Smashwords",
      href: "https://www.smashwords.com/books/view/359755",
    },
  ],
};

export const yuccaBraids: Book = {
  id: "yucca-braids",
  title: "Yucca Braids",
  subtitle: "A poetic wilderness dedicated to places in the West",
  publication: "Poetry. Ebook, 2023",
  description:
    "This is one of Mark’s early poetry volumes, inspired by places and experiences in the great outdoors of the West.",
  cover: {
    src: "/images/book-covers/yucca-braids-cover.jpg",
    width: 1200,
    height: 1800,
  },
  tone: "moss",
  links: [
    {
      label: "Apple Books",
      href: "https://books.apple.com/ca/book/yucca-braids/id6473284594",
    },
    {
      label: "Barnes & Noble",
      href: "https://www.barnesandnoble.com/w/yucca-braids-mark-doherty/1144421580",
    },
  ],
};

export const jackCarmentTales: BookSeries = {
  id: "the-jack-carment-tales",
  title: "The Jack Carment Tales",
  description: "A series of four novellas.",
  books: [
    {
      id: "the-howling-of-holcomb-peak",
      title: "The Howling of Holcomb Peak",
      series: "The Jack Carment Tales",
      publication: "Ebook. Smashwords, 2013",
      cover: {
        src: "/images/book-covers/the-howling-of-holcomb-peak-cover.jpg",
        width: 1200,
        height: 1600,
      },
      tone: "forest",
      links: [
        {
          label: "Smashwords",
          href: "https://www.smashwords.com/books/view/333962",
        },
      ],
    },
    {
      id: "the-light-of-shimmering-cove",
      title: "The Light of Shimmering Cove",
      series: "The Jack Carment Tales",
      publication: "Ebook. Smashwords, 2013",
      cover: {
        src: "/images/book-covers/the-light-of-shimmering-cove-cover.jpg",
        width: 1200,
        height: 1600,
      },
      tone: "moss",
      links: [
        {
          label: "Smashwords",
          href: "https://www.smashwords.com/books/view/339735",
        },
      ],
    },
    {
      id: "the-gliding-through-nordic-fields",
      title: "The Gliding Through Nordic Fields",
      series: "The Jack Carment Tales",
      publication: "Ebook. Smashwords, 2024",
      cover: {
        src: "/images/book-covers/the-gliding-through-nordic-fields-cover.jpg",
        width: 1200,
        height: 1600,
      },
      tone: "ivory",
      links: [
        {
          label: "Smashwords",
          href: "https://www.smashwords.com/books/view/1530018",
        },
      ],
    },
    {
      id: "the-cascading-of-mountain-poetry",
      title: "The Cascading of Mountain Poetry",
      series: "The Jack Carment Tales",
      publication: "Ebook. Smashwords, 2024",
      cover: {
        src: "/images/book-covers/the-cascading-of-mountain-poetry-cover.jpg",
        width: 1200,
        height: 1600,
      },
      tone: "brown",
      links: [
        {
          label: "Smashwords",
          href: "https://www.smashwords.com/books/view/1530034",
        },
      ],
    },
  ],
};

export const standaloneBooks: Book[] = [
  walkingNaturalPathways,
  creativityTeaching,
  yuccaBraids,
  interstices,
];

export const shortWorks: ShortWork[] = [
  {
    title: "The Singing Rainbow",
    venue: "Consciousness, Literature and the Arts",
    href: "http://dmd27.org/dohertycreative1.html",
    linkLabel: "Read online",
  },
  {
    title: "Power Out One Night at the Outlaw Saloon",
    venue: "Consciousness, Literature and the Arts",
    href: "http://dmd27.org/dohertycreative2.html",
    linkLabel: "Read online",
  },
  {
    title:
      "The Adverb Surfaces in Poetic Prose and Intimates Dramatic Dialogue: Steinbeck and Hemingway",
    venue: "Consciousness, Literature and the Arts",
    href: "http://dmd27.org/dohertyarticle1.html",
    linkLabel: "Read online",
  },
  {
    title: "The Evolving Storm of Science Captured in English Verse",
    venue: "Consciousness, Literature and the Arts",
    href: "https://dmd27.org/dohertyarticle2.html",
    linkLabel: "Read online",
  },
  {
    title: "Seasonal Sonnets (acrostic)",
    venue: "Society of Classical Poets Journal",
    details: "Volume 6",
    href: "https://classicalpoets.org/2018/03/20/seasonal-sonnets-acrostic-by-mark-a-doherty/",
    linkLabel: "Read online",
  },
  {
    title: "Changes Rippling Rare Waters",
    venue: "Friends of Great Salt Lake",
    details: "Living With the Great Salt Lake, 2019",
    href: "https://fogsl.org/newsroom/living-with-great-salt-lake/new",
    linkLabel: "Read online",
  },
  {
    title:
      "The Power of Tides, The Impulses of Mankind: A Marxist and Cultural Materialist View of Conrad’s Heart of Darkness",
    venue: "Pennsylvania English Literary Journal",
    details: "Volume IX, Issue 2, Summer 2017",
    // BEFORE LAUNCH: save this PDF as public/documents/the-power-of-tides.pdf and
    // change the address to "/documents/the-power-of-tides.pdf". The current
    // address stops working when the domain moves to this website.
    href: "https://www.moenkopimemories.org/storage/39598/01a22f09-5986-7350-a2ee-b08de1b4d960/the_power_of_tides_the_impulses_of_mankind-a_marxist_and_cultural_materialist_view_of_conrads_heart_of_darkness__by_mark_a_doherty.pdf?download=1",
    linkLabel: "Download PDF",
  },
];
