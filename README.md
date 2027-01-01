# Mark Doherty author website

The author website for Mark Doherty, built with Next.js (App Router), TypeScript, Tailwind CSS and Framer Motion. Every page is prebuilt as a static file. There is no database and there are no secret keys, so no `.env` file is needed.

## Run it on your computer

You need [Node.js](https://nodejs.org) 20.9 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000. Pages refresh as you save.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development site |
| `npm run lint` | Checks code quality |
| `npm run typecheck` | Checks TypeScript |
| `npm run build` | Builds the production site |
| `npm run start` | Runs the production build |

## Pages

| Address | Page |
| --- | --- |
| `/` | Home |
| `/about` | About Mark |
| `/books` | More books, stories, and essays Mark has published |
| `/sonnets` | Some Unique Sonnets |
| `/lyrical` | Lyrical book feature |
| `/blog` | All blog posts by year |
| `/blog/[slug]` | The eight posts from 2025 and 2026, at their original addresses |
| `/contact` | Contact |

Addresses from the previous website redirect permanently. They are listed in `next.config.ts`.

## Change the content

| To change | Edit |
| --- | --- |
| Event date and year, email, profile and preorder links | `src/data/site-config.ts` |
| Books, stories, essays and their links | `src/data/books.ts` |
| Biography | `src/data/biography.ts` |
| Menu | `src/data/navigation.ts` |
| Photographs and credits | `src/data/images.ts` |
| Blog post list | `src/data/blog.ts` |
| Blog post and sonnet text | `content/` (see `content/README.md`) |

### Update the event

In `src/data/site-config.ts`, edit `month`, `day` and `year`. They appear on the site and in the search data. If a year isn't confirmed, use `year: null` and none is shown. Add the official event address to `url` to show an "Event details" button.

### Add a book cover

1. Save the file in `public/images/book-covers`, for example `lyrical-cover.jpg`. To line up with its neighbours, make it 1200 by 1800 pixels, or 1200 by 1600 for The Jack Carment Tales.
2. In `src/data/books.ts`, add this to the book, using the picture's own width and height in pixels:

```ts
cover: { src: "/images/book-covers/lyrical-cover.jpg", width: 1200, height: 1800 },
```

### Replace a photograph

Mark's own photographs are in `public/images/photos`. Two licensed stand-ins are still in use: the guitar on the Lyrical page and the old books on the Books page. To replace one, save the new picture in `public/images/photos`. In `src/data/images.ts`, update `src`, `width`, `height` and `alt`, set `temporary: false`, and delete `credit`. `public/images/social-preview.jpg` (1200 by 630) is the picture shown when a link is shared.

The two stand-ins are used under Creative Commons BY-SA licences, which require the credit shown in the footer. Keep it for as long as a temporary photograph is in use.

### Publish a new blog post

1. Add its `slug`, `title` and `date` at the top of the list in `src/data/blog.ts`.
2. Save its text as `content/blog/<slug>.txt`.
3. Optional: put a picture in `public/images/blog` and add `image: { src, alt, width, height }`.

The newest post appears on the homepage by itself.

## Folders

```
content/          Blog post and sonnet text
docs/             Deployment guide and launch checklist
public/           Images, logos and documents
src/app/          Pages, sitemap, robots file and global styles
src/components/   Reusable interface pieces, grouped by area
src/data/         Site content and settings
src/lib/          Helpers for content, dates, metadata and structured data
src/types/        Shared TypeScript types
```

## Publishing

See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) for GitHub, Vercel and domain steps, and [docs/LAUNCH-CHECKLIST.md](docs/LAUNCH-CHECKLIST.md) for what is still needed.
