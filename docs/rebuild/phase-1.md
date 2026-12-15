## Phase 1 report

Branch: `rebuild/blog` (based on `rebuild/2027`, 6e04954)

Built:
- `/blog`: the blog index. It has the series rail, a filter over all posts, and a subscribe block.
- `/blog/series/baseline-ready`: the series hub. It shows a countdown, progress, ten episode rows with their status, and the checklist form.
- `/blog/[slug]`: the article template.
  - The ten Baseline Ready episodes are written in MDX in `content/blog/`.
  - The 13 older posts are unchanged and stay at the same URLs.
- `/blog/[slug]/opengraph-image`: a share image for every post, 1200×630.

Changed files: 104. Key ones:
- `src/lib/mdx.ts`: loads, checks and gates the MDX posts.
- `src/lib/blog-posts.ts`: one list of posts covering both old and new. It also has `getSitemapEntries()`.
- `src/lib/blog-series.ts`, `src/lib/blog-types.ts`
- `content/blog/*.mdx`: the ten episodes.
- `src/components/blog/`:
  - SeriesCover, MdxArticle, SelfTest and Scorecard, SeriesNav, ArticleCtas, ArticleParts, Subscribe, NewsletterForm.
  - `figures/`: HTML versions of four-dates, eight-requirements and full-history.
  - `og-fonts/`: Lora and Inter, with their OFL licences.
- `scripts/convert-figures.mjs`, `scripts/render-graphics.mjs`
- `public/blog/baseline-ready/`: WebP figures and the save-the-card images (PNG and WebP).
- `docs/BASELINE-READY-CHANGES.md`, `docs/BASELINE-READY-GATE.md`, `docs/compliance/blog.md`, `docs/rebuild/questions-blog.md`

New dependencies:
- gray-matter: reads the front matter of each article.
- next-mdx-remote: renders MDX inside server components.
- remark-gfm: Markdown tables.
- rehype-slug: heading anchors for the table of contents.

Checks:
- build ✔ / tsc ✔ / lint ✔
- Placeholders: 2 in served content (`src/lib/site.ts`, Daniel's name and role, which are not blog content) and 1 held back in episode 8.
- Lighthouse: not run.
- Production gate build (`VERCEL_ENV=production`): passed.
  - All ten episodes and their share images return 404.
  - None of the ten appears on `/blog`, on the hub or in the sitemap.
  - The older posts still return 200.

Screenshots: `.shots/blog/` (reviewed: yes). I looked at:
- the index, the hub and the scorecard;
- episodes 1 and 9;
- an older post, at desktop and mobile width;
- the index and the hub in production mode.

Compliance flags added: 23, listed in `docs/compliance/blog.md`. There are 17 `NEEDS COMPLIANCE REVIEW` markers in the MDX.

Open questions for Genesis: there are 11, in `docs/rebuild/questions-blog.md`. The main ones:
- publish dates;
- the episode 10 title;
- approval of the article edits;
- D8 (eight areas or twelve requirements);
- the episode 8 integration time;
- how the checklist is delivered.

What to check on the preview:
- [ ] `/blog` shows the Baseline Ready rail first, then all older posts. The category filter works.
- [ ] Every Baseline Ready article shows the "Awaiting compliance review" ribbon.
- [ ] The days-left number on episode 1 matches the hub countdown.
- [ ] Episode 10's scorecard: tick boxes, check the score and band, then "Clear my answers".
- [ ] "Save the card" downloads both PNG and WebP.
- [ ] The series list at the foot of each episode links the other nine.
- [ ] The hub's checklist form submits and shows the thank-you message.
- [ ] An older post, for example `/blog/real-time-vs-batch-aml`, looks right and links to its Baseline Ready episode.
- [ ] Paste an episode URL into a link previewer. It shows the navy or ledger share image with the title.
- [ ] Each article ends with "Fintegrity provides technology, not legal or compliance advice."
