## Phase 7 report (hardening)
Preview: none (see HOW-TO-TEST.md)
Built: sitemap with real dates and the review gate, redirect map, robots, default share image on every page (/og/default), per-article share images, 404 and error pages, llms.txt, README
Checks: build ✔ / tsc ✔ / lint ✔ / placeholders: see OPEN-QUESTIONS.md
Screenshots: `.shots/final/` — 45 routes × 390/768/1440, no horizontal overflow, no HTTP errors (reviewed: yes)

### Mobile Lighthouse (local production build)
| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS |
| --- | --- | --- | --- | --- | --- | --- |
| Home | 91 | 100 | 100 | 100 | 3.4 s | 0 |
| Transaction monitoring | 93 | 100 | 100 | 100 | 3.2 s | 0 |
| Blog post | 93 | 96 | 100 | 100 | 3.2 s | 0 |
| Baseline Standards hub | 94 | 100 | 100 | 100 | 3.1 s | 0 |

**LCP misses the 2.5 s target.** These are Lighthouse's simulated slow-4G figures; the real paint on a fast connection is about 0.13 s. The time is spent on framework JavaScript and fonts in the simulation, not on any one page element. Inline CSS and a preloaded italic font have been applied. Measure again on the Vercel preview (PageSpeed Insights), where the CDN changes the picture; if still above 2.5 s, the next step is trimming client JavaScript on the home hero.

### Redirects verified
/solutions/microfinance-banks → /solutions/banks, /products/payment-screening → /products/aml-screening, /book-a-demo → /demo, /checklist → /baseline-ready, /developer-api → API docs; segment URLs serve real pages; unknown segments 404.

### Launch checklist for Genesis
- [ ] Compliance review ticked in `docs/COMPLIANCE-REVIEW.md` and `docs/BASELINE-READY-GATE.md`
- [ ] Every question in `docs/rebuild/OPEN-QUESTIONS.md` answered; placeholders at zero (`npm run check:placeholders`)
- [ ] Repo made private, or the handoff pack removed, before pushing (D10)
- [ ] New HubSpot form IDs set in Vercel (README, "Environment variables")
- [ ] Redirects tested on the preview
- [ ] Sitemap resubmitted in Google Search Console after launch
- [ ] `rebuild/2027` merged to `main` only after your written "approved"
