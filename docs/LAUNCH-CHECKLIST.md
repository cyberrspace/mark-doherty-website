# Launch checklist

## Needed from Mark

- [ ] The text of the sonnets, word for word
- [ ] Confirmation of which sonnets to show. The brief says four, and the previous website shows five: Winter's Nocturn, Springsong Sonnet, Summerfull, Autumnways and Equinox. Delete a line in `src/data/sonnets.ts` to remove one.
- [ ] The text and pictures of the 37 blog posts
- [ ] The cropped Lyrical cover
- [ ] Covers for the seven published books
- [x] Photographs of Mark, landscapes and his music (received January 1, 2027)
- [ ] The photographs Mark likes on his old Stories and Essays page and Sonnets page
- [ ] Replacements for the last two stand-ins: the guitar (Lyrical page) and old books (Books page)
- [ ] A logo, if one exists
- [x] The year of the January 29 event: 2027 (confirmed January 1, 2027)
- [ ] The bookstore's page for the event
- [ ] His LinkedIn address. The site links to linkedin.com until then.
- [ ] His Teachers Pay Teachers store address. The site uses the old site's search link.
- [ ] Confirmation of the Goodreads and Book DNA links
- [ ] Descriptions for Walking Natural Pathways, Creativity, Teaching, and Natural Inspiration, Interstices and the Jack Carment novellas
- [ ] The direct Nook link for Interstices. The old site's "Nook" link opened Smashwords, so it was left out.
- [ ] Confirmation that "January 2027" is still right for Lyrical. It comes from the old site.
- [ ] Confirmation that the contact email should stay public

After Mark confirms a profile link, set `confirmed: true` in `src/data/site-config.ts` so search engines treat it as his.

## Before the domain moves

- [ ] Save the "Power of Tides" PDF as `public/documents/the-power-of-tides.pdf` and update its address in `src/data/books.ts`. The current link stops working when the domain moves.
- [ ] No "Temporary cover" or "Placeholder" text left on any page
- [ ] `npm run lint`, `npm run typecheck` and `npm run build` all pass
- [ ] Every external link opened by hand
- [ ] Mark has approved the `vercel.app` preview

## Already checked in this build

- [x] Lint, TypeScript and production build pass without errors
- [x] No browser console errors on any page type
- [x] No sideways scrolling at 320, 390, 768, 1024, 1440 and 1920 pixels
- [x] Every internal link, menu anchor and redirect lands on the right page
- [x] Automated WCAG A and AA checks (axe) report no problems
- [x] Text over photographs meets AA contrast
- [x] Menus work by keyboard and touch, and reduced motion is respected
- [x] Pages can be read with JavaScript turned off
