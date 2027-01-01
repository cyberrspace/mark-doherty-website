# Adding the original text

Each poem and blog post is one plain text file. Paste the words exactly as Mark wrote them.

- A blank line starts a new paragraph or stanza.
- A single line break is kept.
- No quotation marks, code or formatting symbols are needed.
- Do not include the title or date. The site adds them.

When a file exists, its placeholder disappears, the page is offered to search engines, and (for blog posts) the homepage excerpt appears.

## Sonnets: `content/sonnets/`

`winters-nocturn.txt`, `springsong-sonnet.txt`, `summerfull.txt`, `autumnways.txt`, `equinox.txt`

## Blog posts: `content/blog/`

Name the file after the last part of the post's address. For example, the post at
`/blog/winter-solstice-2026-seeking-spaces` uses `winter-solstice-2026-seeking-spaces.txt`.
All eight names are listed as `slug` in `src/data/blog.ts`.
