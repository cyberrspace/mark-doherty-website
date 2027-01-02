# Launch checklist

## Needed from Mark

- [x] The text of all five sonnets (received January 1, 2027). Seven typing slips were corrected, so Mark should read them once.
- [ ] Mark's answer on one line in Summerfull: "which burgeons form the trees" may be meant as "from the trees". It is shown as he typed it.
- [x] The text of the eight blog posts from 2025 and 2026 (received January 1, 2027). Five spelling slips were corrected.
- [ ] Whether the March 2025 post, titled "Vernal Equinox 2024", should say 2025. It keeps its original title until Mark answers.
- [x] Covers for Lyrical and seven published books (received January 1, 2027)
- [x] The cover of Interstices (received January 2, 2027)
- [ ] A larger file of the Interstices cover, if Mark has one. The one received is 300 by 375 pixels.
- [ ] The original Yucca Braids cover file. The one in use was restored from a photograph of a screen.
- [x] Photographs of Mark, landscapes and his music (received January 1, 2027)
- [x] The balanced rock tower photograph, for the Books page (received January 2, 2027)
- [x] A photograph for the Sonnets page (sailboat at sunset, received January 2, 2027). Confirm it is the one Mark calls "Background 8".
- [ ] A replacement for the guitar stand-in on the Lyrical page, if Mark has one
- [ ] A logo, if one exists
- [x] The year of the January 29 event: 2027 (confirmed January 1, 2027)
- [ ] The bookstore's page for the event
- [x] His LinkedIn address (received January 1, 2027)
- [ ] His Teachers Pay Teachers store address. The site uses the old site's search link.
- [ ] Confirmation of the Goodreads and Book DNA links
- [ ] Descriptions for Interstices and the Jack Carment novellas
- [ ] The direct Nook link for Interstices. The old site's "Nook" link opened Smashwords, so it was left out.
- [ ] Confirmation that "January 2027" is still right for Lyrical. It comes from the old site.
- [ ] Confirmation that the contact email should stay public

After Mark confirms a profile link, set `confirmed: true` in `src/data/site-config.ts` so search engines treat it as his.

## Before the domain moves

- [x] The "Power of Tides" PDF is hosted on this site, so its link keeps working when the domain moves
- [x] No "Temporary cover" or "Placeholder" text left on any page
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
