# Fintegrity website rebuild — execution brief for Claude Code

Version 1.0 · 14 December 2026 · Owner: Genesis Enwenyeokwu (Founder & CEO)
Repo: `geecoder/fintegrity-web` · Live site: https://www.getfintegrity.com

This brief tells Claude Code what to build, in what order, to what standard, and where to stop for approval. Everything it refers to is in the `handoff/` folder beside it.

---

## 0. Start here

### For Genesis: how to run this

1. Unzip the handoff pack into the repo root so the path is `fintegrity-web/handoff/`.
2. Commit it on a new branch: `git checkout -b rebuild/2027 && git add handoff && git commit -m "Add rebuild handoff pack"`.
3. Open Claude Code in the repo and paste the kickoff prompt below.
4. At the end of each phase Claude Code stops and gives you a preview URL and a checklist. Open the preview on your phone and laptop, tick the checklist, then paste the next phase prompt.
5. Nothing reaches `main` or production without your written "approved".

### Kickoff prompt (paste into Claude Code)

```
Read handoff/WEBSITE-REBUILD-BRIEF.md in full, then handoff/README.md.
You are rebuilding the Fintegrity marketing site. Follow the brief exactly.
Start with Phase 0 only. Do not start Phase 1 until I approve the Phase 0 report.
Work on branch rebuild/2027. Never push to main. Never run `npm audit fix --force`.
When a fact is missing, do not invent it: use a {{CONFIRM: ...}} placeholder and list it.
```

### Per-phase prompt

```
Phase <N> approved. Proceed with Phase <N+1> from handoff/WEBSITE-REBUILD-BRIEF.md.
Finish with the Definition of Done for that phase, the screenshots, and the preview checklist.
```

---

## 1. Mission and success bar

Rebuild the public site so a head of compliance, a CTO and a CEO at a CBN-regulated fintech each conclude within one visit: this is real, it covers what the CBN now requires, and the next step is obvious.

The current site explains the idea well but undersells the product, hides the mandate, shows no people or proof, and has one conversion path. The full audit is in `handoff/content/website-audit-2026-12.md`. Read it before Phase 0.

The rebuild is done when all of these hold:

| Area | Bar |
| --- | --- |
| Craft | Looks designed by a senior brand team. No section could be mistaken for a template. Passes the anti-pattern list in section 4.7. |
| Message | Homepage names the CBN Baseline Standards and the deadline above the fold. All four products are shown. |
| Proof | Founders named, RC number shown, security specifics published, zero invented customers, logos, quotes or metrics. |
| Conversion | Three paths live and measured: book a demo, get the checklist, request sandbox access. |
| Blog | All ten Baseline Ready articles in the repo with covers, series hub and in-article graphics. |
| Speed | Mobile Lighthouse: Performance ≥ 90, LCP < 2.5 s, CLS < 0.1, on Home, a product page and a blog post. |
| Access | WCAG 2.2 AA. Keyboard reachable. `prefers-reduced-motion` honoured everywhere. |
| SEO | Unique title, description, canonical, OG image and JSON-LD on every indexable page. Sitemap accurate. |
| Consistency | One endpoint, one set of decision names, one docs URL, one use-case list, everywhere. |

---

## 2. Non-negotiable rules

Break none of these. If one blocks you, stop and ask.

**Engineering**

- Node 20.18.3. Add `.nvmrc` and `"engines"` if missing.
- Webpack only: `next dev --webpack`, `next build --webpack`. Never Turbopack.
- Never run `npm audit fix --force`.
- TypeScript strict. No `any` in new code.
- Work on `rebuild/2027`. One PR per phase. Never push to `main`. Never force-push.
- Never commit secrets. `.env` stays untracked.
- Do not add a UI kit or CSS framework. Keep CSS Modules plus `src/styles/tokens.css`.
- New dependencies need a one-line justification in the phase report. Prefer none.

**Brand and content**

- Stripe indigo `#635BFF` is banned.
- Decision states in code and API samples: `CLEAR`, `FLAGGED`, `HELD_FOR_REVIEW`, `BLOCKED`. In prose: Clear, Flagged, Held for review, Blocked. Never `HELD` alone. Never ALLOW/REVIEW/BLOCK.
- Fintegrity is a technology provider, not an MLRO. Describe capabilities, never legal obligations or advice.
- Every regulatory claim carries `{/* NEEDS COMPLIANCE REVIEW */}` in code and is listed in `docs/COMPLIANCE-REVIEW.md`.
- Never invent a customer, logo, testimonial, statistic, certification, partner, team member or screenshot of real data.
- Illustrative data is labelled "Illustrative data" on screen.
- Never name the verification data provider. Clients see Fintegrity only.
- Never claim ISO 27001, SOC 2, PCI or CBN approval. "Aligning with" is allowed only where the current site already says it.
- Canonical host is `https://www.getfintegrity.com`.

**Working method**

- Do not report a phase complete from the build log alone. Run the build, take screenshots at 390, 768 and 1440 px for every changed route, look at them, and fix what you see.
- Missing fact → `{{CONFIRM: what is needed}}`. A script must fail the production build while any remain (section 9, Phase 0).
- Analytics: reuse the existing consent gate (`src/lib/consent.ts`, `src/lib/analytics.ts`, `src/lib/mixpanel.ts`). No second consent mechanism. No personal or transaction data in events.
- Genesis is non-technical and runs commands himself. Give exact commands and say what he should see.

---

## 3. Current state of the repo

Verified on commit `317a69e` (20 August 2026), which matches production.

| Item | Fact |
| --- | --- |
| Stack | Next `^16.2.9` App Router, React 19, TypeScript, CSS Modules, deployed on Vercel |
| Routes | `src/app/(app)/(site)/…` — home, 4 product routes, solutions, pricing, demo, thank-you, about, security, contact, partners, case-studies, blog, legal |
| Tokens | `src/styles/tokens.css` — navy `#0A1F44`, emerald `#0E9F6E`, bone `#F7F3EC`, decision-state colours |
| Fonts | `next/font`: Fraunces (display), Inter Tight (UI), JetBrains Mono |
| Blog | Metadata in `src/lib/blog.ts`. Bodies as typed block arrays in `src/content/blog/*.ts`. Renderer `src/components/blog/ArticleBody.tsx`. 13 posts. No tables, links or h3 in the block model. |
| Forms | `src/components/demo/DemoForm.tsx` → `/api/demo` → HubSpot. `/api/newsletter` → HubSpot. `/thank-you` exists. |
| Config | `src/lib/config.ts` holds `API_DOCS_URL`, `DEVELOPER_DOCS_URL`, `BOOKING_URL`, `CONTACT_EMAIL` |
| Home parts | `HeroSwirl`, `LiveStrip`, `DecisionTheatre`, `BusinessModelTabs` in `src/components/home/` |
| Brand assets | `public/brand/*.svg` — mark, wordmark, lockup, loaders |
| SEO | `robots.ts`, `sitemap.ts`, JSON-LD components, root `opengraph-image.tsx` |

### Things that are wrong or stale

| # | Finding | Where |
| --- | --- | --- |
| R1 | Payload CMS is still wired in: `payload.config.ts`, `withPayload` in `next.config.ts`, `src/app/(payload)/`, `src/collections`, `src/blocks`, `src/globals`, `src/access`, four `@payloadcms/*` packages. The site content is static. | repo root, `src/` |
| R2 | `README.md` and `IMPLEMENTATION_NOTES.md` describe an older build (Next 15, Sora, routes that no longer exist, Payload as live). | repo root |
| R3 | No `build` script in `package.json`. No `.nvmrc` although the README says one exists. | `package.json` |
| R4 | `API_DOCS_URL = 'https://www.api.getfintegrity.com/'` does not resolve. It feeds the main-nav Developer link. | `src/lib/config.ts` |
| R5 | The hero counter starts at 128409 and adds 1–4 every 900 ms in the browser. It is not real data. | `src/components/home/LiveStrip.tsx` |
| R6 | `HELD` used instead of `HELD_FOR_REVIEW`. | `LiveStrip.tsx:28`, `(site)/page.tsx:131` |
| R7 | Page titles duplicate the brand: page sets `'… — Fintegrity'` and the layout template appends `— Fintegrity` again. | product `page.tsx` files, `(app)/layout.tsx:56` |
| R8 | `/case-studies` is indexable and in the sitemap, describes "a Tier-2 Nigerian commercial bank" in production, and carries no illustrative label. | `(site)/case-studies/page.tsx` |
| R9 | Marketing code samples call `POST /v1/decide` with a bearer key. The published docs list `POST /v1/transactions` and `POST /oauth/token`. | `CodePanel`, `DecisionTheatre`, `PipelineInfographic`, product pages, one blog post |
| R10 | Six per-segment URLs redirect to `/solutions#hash`. Segment copy renders client-side behind tabs, so no segment can rank or be linked. | `next.config.ts`, `ModelSwitcher.tsx` |
| R11 | `sitemap.ts` stamps every page with `new Date()` at build time. | `src/app/sitemap.ts` |
| R12 | Floating "Cookie preferences" button overlaps footer text and mobile content. | `ConsentBanner.tsx` |
| R13 | Mobile hero overflows: page is 430 px wide in a 390 px viewport. | home hero CSS |
| R14 | `.claude/settings.json` is committed with local machine paths. The repo is public. | repo root |
| R15 | The existing post `cbnaml-baseline-standards` says the Standards define 12 requirements. The new series says eight capability areas. | `src/lib/blog.ts`, content file |

---

## 4. Design direction

### 4.1 The idea

**A ledger that moves.** The campaign kit already defines Fintegrity's visual voice: regulator navy, emerald, ledger paper, a serif headline with one phrase in italic emerald, hairline rules, big tabular figures. The website adopts that voice and adds what a site can do and a poster cannot: real product on screen, depth, and motion that explains.

Open `handoff/graphics/type-and-colour-system.png` and four or five of the rendered boards before you design anything. The site and the campaign must look like one company.

### 4.2 What to take from each reference

Claude Code cannot see Dribbble, so the lessons are written out here. Take structure and energy. Do not copy layouts, colours or artwork.

| Reference | Take this | Use it for | Leave this |
| --- | --- | --- | --- |
| Keyvo (Heyo) | Mono eyebrow tags in small pills. Product card sitting in the hero. Line illustrations in one accent colour. Bright full-width CTA panel. Dark footer with an oversized wordmark. | Eyebrows, CTA bands, footer, illustration style | Neon green. Car imagery. |
| Roobinium AI cybersecurity | Dark hero with one glowing isometric object. Status chips above the headline. Headline in two tones. Then a calm light section of thin isometric line diagrams in columns divided by hairlines. | Home hero, "how it works" diagrams | Fake customer logos. "SOC 2 certified" style badges we cannot back. |
| Monevi finance SaaS | Live dashboard beside the headline, visible on first paint. Sans headline with one serif-italic word. Feature grid showing real interfaces instead of icons. Blur-to-sharp text reveals. Integrations on an arc. | Platform and product sections, integrations | Near-black background. Glass blur on everything. |
| Proof AI identity platform | A five-word hero next to a tangible credential card. Sections numbered in mono ("01 / The problem"). Near-black, white and one saturated colour alternating, where each switch marks a new argument. Sourced stat tiles. Vertical step list beside a device mock. | **Verification page**, section rhythm site-wide | Electric blue. Lime buttons. A real person's face on the card. |
| Awwwards: Legacy Bridge (scandiweb) | Deep-green hero block with a paper-document illustration on white. | Evidence pack visuals | — |
| Awwwards: verteal | Restrained dotted-grid texture on dark. | Navy section texture | — |
| Awwwards: Nualt | Flat colour blocks on a visible grid, confident whitespace. | Blog and hub layouts | — |

The three Awwwards picks were judged from listing thumbnails only.

### 4.3 Tokens

Treat `handoff/graphics-src/TypeSystem.dc.html` as the newest brand sheet. Reconcile `tokens.css` to it and list every changed value in the Phase 2 report.

| Role | Value | Note |
| --- | --- | --- |
| Regulator navy | `#0A1F44` | Dark surface, primary ink |
| Emerald | `#0E9F6E` | Accent on light |
| Emerald on navy | `#45D9A4` | Accent on dark |
| Ledger paper | `#EEF3EC` | Default light surface |
| White | `#FFFFFF` | Alternate light surface, cards |
| Slate | `#4A5B7A` | Secondary text on light |
| Mist | `#A9B8D3` | Secondary text on navy |
| Decision colours | keep the existing `--fg-clear-*`, `--fg-flagged-*`, `--fg-held-*`, `--fg-blocked-*` | Never remap |

Rules from the brand sheet, binding on the site: hairlines instead of boxes; no drop shadows on content; no icons as decoration; one italic emerald phrase per headline.

One exception for the web: a single soft emerald light field is allowed behind the hero object on navy sections. Nowhere else. No gradient text, no gradient buttons, no glassmorphism.

### 4.4 Type

Default (see decision D2): move the site to the campaign pair.

| Use | Face | Detail |
| --- | --- | --- |
| Headlines | Lora 600 | `letter-spacing: -0.022em`, `line-height: 1.03–1.08`. One phrase in Lora italic 500, emerald. |
| Lead lines | Lora italic 400 | Sparingly, under H1 and on quotes |
| Body, UI | Inter 400/500 | 17–18 px body, 1.6 line height, 62–72 character measure |
| Figures | Inter 800, tabular | Countdown, stats, step numbers |
| Labels, code | JetBrains Mono 500 | 11–12 px, `letter-spacing: 0.08em`, uppercase for eyebrows |

Load through `next/font`, self-hosted, `display: swap`, only the weights listed.

### 4.5 Layout and rhythm

- 12-column grid, 1200 px max, 24 px gutters, 20 px side padding on mobile. No horizontal overflow at 360 px.
- Each page alternates ledger paper, white and navy. A surface change always means a new argument, never decoration.
- Sections are numbered in mono where the page tells a sequence: `01 / Why now`. Do not put an eyebrow on every section.
- Visible structure: hairline column rules and small registration marks at section corners on navy sections.
- Vary section shapes on purpose: full-bleed statement, two-column argument, wide diagram, bento of unequal tiles, single quote. Never three identical cards in a row more than once per page.

### 4.6 Signature elements

1. **The Decision Gate (home hero).** An isometric stack of four plates, one per product, drawn in SVG. A payment token travels a rail, pauses at the gate and resolves to one of four outcomes with its colour. Built in SVG and CSS. No WebGL, no canvas, no video in the hero. Base it on `handoff/graphics/product-*.png` and the four-plate idea in the motion kit.
2. **Live countdown chip.** `CBN BASELINE STANDARDS · 452 DAYS LEFT` computed on the server from today to 10 March 2028. Shown in the hero and on the hub.
3. **Real product on screen.** Portal views inside a plain browser frame: alert queue, a case, a customer record, an evidence pack. Build them as HTML components with fictional data and an "Illustrative data" caption. Do not ship a fake animated dashboard.
4. **The verified identity card (Verification page).** A tilted card showing one customer's NIN, BVN and CAC checks reconciled into one status. Monogram avatar, fictional name, no photograph.
5. **Paper evidence.** The evidence pack drawn as a document on ledger paper with a hash chain strip, used wherever the page says "prove".
6. **Footer.** Navy, with the Fintegrity wordmark set very large and cropped by the bottom edge.

### 4.7 Motion

- Purpose only: reveal structure, show cause and effect, confirm an action.
- Durations 180–420 ms for UI, up to 1200 ms for the hero sequence. Easing `cubic-bezier(0.2, 0.8, 0.2, 1)`.
- Scroll reveals: opacity plus 12 px rise, once, staggered 60 ms. Headline words may sharpen from a 6 px blur on first view.
- The hero sequence loops slowly and pauses when off-screen and when the tab is hidden.
- `prefers-reduced-motion: reduce` → no movement, final states shown.
- If Genesis adds `handoff/motion/` (Lottie JSON and MP4 from the campaign kit), use `check-confirm` on form success, `five-seats` on Founding Partners, `decision-dots` and `payment-at-the-gate` on product pages. Lazy-load the player. If the folder is absent, build the same four animations in CSS and SVG.

### 4.8 What must not appear

- Everything inside a rounded card with a shadow.
- An eyebrow label on every section.
- Three equal feature cards with an icon, a title and two lines, repeated down the page.
- Gradient blobs, glass panels, glowing borders, emoji, stock photos of people in offices.
- Counters or charts that animate invented numbers.
- Customer logo strips. There are none to show yet.
- Centre-aligned paragraphs longer than two lines.

---

## 5. Site map and page specs

### 5.1 Routes

| Route | Status | Job | Primary CTA |
| --- | --- | --- | --- |
| `/` | Rebuild | Prove relevance, range and credibility in one scroll | Book a demo |
| `/products/transaction-monitoring` | Rebuild | Decisions before money moves | Book a demo |
| `/products/transaction-monitoring/decision-api` | Rebuild | Engineer's view; matches the docs exactly | Get sandbox access |
| `/products/aml-screening` | New (301 from `/products/payment-screening`) | Customer and payment screening, rescreening | Book a demo |
| `/products/verification` | New | Identity and business verification | Book a demo |
| `/products/customer-lifecycle` | Rebuild | Risk rating, reviews, one record | Book a demo |
| `/solutions` | Rebuild | Index of six segments | — |
| `/solutions/[segment]` × 6 | New real pages | Reuse the original slugs: `digital-wallets`, `fintechs`, `payment-service-providers`, `remittance-companies`, `banks`, `crypto-businesses` | Book a demo |
| `/baseline-standards` | New | The hub: dates, eight areas, coverage map, checklist | Get the checklist |
| `/baseline-ready` | New | Checklist landing page, no site nav, four-field form | Get the checklist |
| `/founding-partners` | New | Five seats, ninety days; application form | Apply |
| `/sandbox` | New | Request sandbox credentials | Request access |
| `/blog`, `/blog/[slug]` | Rebuild | Reading experience, series, subscribe | Subscribe / series CTA |
| `/blog/series/baseline-ready` | New | Series hub with progress | Get the checklist |
| `/pricing` | Rebuild | What drives cost; starting point | Request a quote |
| `/security` | Rebuild | Specifics a reviewer needs | Request security pack |
| `/about` | Rebuild | Founders, company facts, principles | Talk to a founder |
| `/demo`, `/thank-you` | Rebuild | Form, then calendar | — |
| `/contact` | Rebuild | Routes by need | — |
| `/partners` | `noindex` until content exists | — | — |
| `/case-studies` | `noindex`, out of sitemap, every example labelled illustrative | — | — |
| Legal pages | Keep content, restyle | — | — |

Remove the six `/solutions/<x>` → `/solutions#hash` redirects in `next.config.ts` so those URLs serve real pages again. Keep `/solutions/microfinance-banks` → `/solutions/banks` and `/solutions/embedded-finance` → `/solutions`. Add 301s from every other retired URL to its new home.

### 5.2 Home, section by section

| # | Surface | Content |
| --- | --- | --- |
| 1 | Navy | Countdown chip. H1 (see 8.2). One-line lead. CTAs: "Book a demo", "Get the Baseline Ready checklist". Right: the Decision Gate. Below: a quiet line of facts — "Live in production · Four products, one customer record · Built in Lagos" (each needs confirmation, D5). |
| 2 | Ledger paper | `01 / Why now`. The four dates as a horizontal timeline with a "today" marker (redraw `infographic-four-dates`). Link to `/baseline-standards`. |
| 3 | White | `02 / The gap`. "Money moves in seconds. Most monitoring looks the next morning." The before/after diagram from `ep02`. |
| 4 | Navy | `03 / The platform`. "Eight requirements. *One platform.*" An interactive version of `infographic-eight-requirements`: the Standards' areas on the left, the Fintegrity product that covers each on the right, "Ask us" for data protection. Four product plates link to product pages. |
| 5 | White | "See a decision happen." Keep `DecisionTheatre`, restyle it, and make its request and response match the published docs (D3). |
| 6 | Ledger paper | For compliance teams. Three real portal views in browser frames with one sentence each: work the queue, close a case, hand over the evidence. |
| 7 | White | For engineers. One request, one response, link to docs, "Get sandbox access". |
| 8 | White | Six segments as a typographic list with one line each, linking to segment pages. |
| 9 | Ledger paper | Who is behind it. Founders with names and roles, RC number, Lagos, and the "what we do / what stays with you" table. |
| 10 | Navy | Founding Partners band: "Five seats. *Ninety days.*" Seats-open figure from one config constant. CTA to `/founding-partners`. |
| 11 | Navy | Footer with oversized wordmark. |

### 5.3 Product pages (shared skeleton)

1. Hero: plain-language promise, the product illustration, primary CTA, secondary "See it in the portal".
2. The question an examiner asks (lifted from the matching Baseline Ready article).
3. How it works: three to five steps as an isometric line diagram.
4. In the portal: two or three real views with captions.
5. For engineers: the request and response, from the docs.
6. What we do / what stays with you.
7. Related reading: the matching Baseline Ready episodes.
8. CTA band.

| Page | Draw on | Notes |
| --- | --- | --- |
| Transaction monitoring | Articles 2, 4, 5; `infographic-four-answers`; `product-transaction-monitoring` | Fail-closed gets its own section: "Held for review. Never Clear." |
| AML screening | Article 6; `product-aml-screening` | Customer screening, payment screening, rescreening, watch-list hits queue. Lists covered and rescreening behaviour need confirmation. |
| Verification | Article 3 and 9; `product-verification`; the Proof reference | See 5.4. |
| Customer lifecycle | Article 3; `product-customer-lifecycle` | Remove "Soon" only if D5 confirms it is available to customers. |
| Decision API | Published docs | Must match docs field for field. |

### 5.4 Verification page

Pattern it on the Proof reference: five-word hero, tangible card, numbered sections, alternating surfaces.

| # | Surface | Content |
| --- | --- | --- |
| 1 | Navy | H1: "Know who they are. *Prove you checked.*" Lead: one sentence. The verified identity card on the right with three check rows resolving in sequence. |
| 2 | White | `01 / The problem`. KYC collected at signup and never used again. No statistics unless sourced and approved. |
| 3 | Ledger paper | `02 / How it works`. Vertical step list beside a portal mock: New customer → Verify identity → Screen → Risk-rate → Ready for decisions. Clicking a step changes the mock. |
| 4 | White | Three ways in: single check, bulk upload, API. One tile each, unequal sizes. |
| 5 | Navy | What is checked. Nigeria: NIN, virtual NIN, BVN, CAC. Other regions: "Tell us where you operate" waitlist form. Confirm the list (D5). |
| 6 | Ledger paper | One record. Verification result feeds screening, risk rating and monitoring. Small diagram. |
| 7 | White | What we do / what stays with you. |
| 8 | Navy | CTA band. |

### 5.5 Other pages

- **Solutions segments.** Each page: the segment's three failure patterns, the rules that answer them, one portal view, two related articles, CTA. Reuse the copy already in `ModelSwitcher.tsx`; render it on the server.
- **Baseline Standards hub.** Countdown, the four dates, the eight areas with who is responsible for each, the coverage map, the ten articles as a reading path, the checklist form. This page is the main SEO target. Every regulatory line is flagged for review.
- **Baseline Ready landing page.** No header navigation. Headline, three benefit lines, four fields (first name, last name, work email, company), consent line, submit. Success state shows the download and the `check-confirm` animation. Build the checklist as a print-styled route and export it to `public/downloads/baseline-ready-checklist.pdf` with Playwright. The ten questions are in article 10.
- **Founding Partners.** Follow "Landing page" in `handoff/content/founding-partners-campaign.md` section by section. Use `founding-partners-*.png` as the visual source. Form fields are listed there. Must be ready before 12 January 2027.
- **Pricing.** Keep "quoted", but add what drives cost, a worked example and the currency once D6 is answered.
- **Security.** Hosting region, encryption, access control, audit trail, data protection position, sub-processors, responsible disclosure, status link. Every unknown is a `{{CONFIRM}}`.
- **About.** Two founders with names, roles and short bios supplied by Genesis (D4). Company name, RC 9642721, Lagos. Principles. No stock photography.
- **Demo.** Form above the fold on mobile. Intent carried from the CTA by query string (`?intent=quote|partner|security|walkthrough`) and preselected. Success goes to `/thank-you`, which embeds the calendar and states the response time (D7).
- **Sandbox.** Email, company, role. Success explains what happens next.

---

## 6. Blog and Baseline Ready — do this first

This is Phase 1 and it ships before any redesign. The goal is all ten articles in the repo, rendering well, with their graphics, on a preview URL in the first working session.

### 6.1 What is in the pack

| Path | Contents |
| --- | --- |
| `handoff/content/baseline-ready-articles.md` | All ten articles, in order, exported from the series doc |
| `handoff/content/linkedin-episodes-and-blog-briefs.md` | LinkedIn post and blog brief per episode |
| `handoff/content/series-plan-and-ads.md` | Series plan, calendar, "Before publishing" checklists, ad copy |
| `handoff/content/founding-partners-campaign.md` | Offer, timeline, landing page outline |
| `handoff/content/instagram-and-motion-kit.md` | Captions, video and Lottie inventory |
| `handoff/graphics/*.png` | 27 boards rendered at 2× from the design canvas |
| `handoff/graphics-src/*.dc.html` | The HTML source of each board (inline styles; port these to components) |

### 6.2 Content engine

Replace the block-array model with MDX files. The articles arrive as Markdown with tables, links and sub-headings, which the current model cannot hold.

- `content/blog/<slug>.mdx` with front matter. Parse with `gray-matter`; render with `next-mdx-remote/rsc`, `remark-gfm` and `rehype-slug`. These are the only new dependencies allowed in this phase.
- Keep the 13 existing posts working. Either convert them to MDX with a one-off script and compare screenshots before and after, or keep the old renderer for them. Their URLs must not change.
- Custom MDX components: `<DaysLeft to="2028-03-10" />`, `<Figure src alt caption />`, `<Callout>`, `<SelfTest>`, `<SeriesNav>`, `<ChecklistCta>`, `<ProductCta>`, `<WalkthroughCta>`.

Front matter:

```yaml
title: "The CBN Baseline Standards for Automated AML: what they require, and by when"
description: "…"
slug: cbn-baseline-standards-automated-aml
series: baseline-ready
episode: 1
question: "What do the Baseline Standards require, and by when?"
emphasis: "by when"            # the phrase set in italic emerald on the cover
category: Regulation
author: genesis-enwenyeokwu    # see D4
publishedAt: 2026-12-__        # the real publish date
contentType: regulatory        # regulatory | product | engineering
reviewStatus: pending          # pending | approved
cta: checklist                 # checklist | product | walkthrough
tone: navy                     # navy for teaching episodes, light for 5, 8, 9
figures: [infographic-four-dates, infographic-eight-requirements]
related: [cbnaml-baseline-standards]
```

### 6.3 The ten articles

Split `baseline-ready-articles.md` at each `## ` heading. Only article 1 carries a page title, meta description and URL in the source; write descriptions for the rest from each article's first two paragraphs, and use the slugs below.

| Ep | Slug | Title (from source) | CTA | Tone | In-article figures |
| --- | --- | --- | --- | --- | --- |
| 1 | `cbn-baseline-standards-automated-aml` | The CBN Baseline Standards for Automated AML: what they require, and by when | checklist | navy | four-dates, eight-requirements |
| 2 | `real-time-vs-batch-transaction-monitoring` | Real-time vs batch transaction monitoring: what "near real time" means in practice | checklist | navy | product-transaction-monitoring |
| 3 | `kyc-collected-vs-kyc-enforced` | KYC collected vs KYC enforced: wiring customer risk into every decision | checklist | navy | product-verification, product-customer-lifecycle |
| 4 | `alert-fatigue-control-failure` | Alert fatigue is a control failure: how to measure and fix a noisy monitoring queue | checklist | navy | four-answers |
| 5 | `fail-open-or-fail-closed-aml` | Fail open or fail closed: the AML design decision nobody writes down | product | light | four-answers |
| 6 | `aml-rescreening-counterparties-decision-trail` | Screening is not a one-time event: rescreening, counterparties and the decision trail | product | navy | product-aml-screening |
| 7 | `24-hour-evidence-test-aml` | The 24-hour evidence test: can your AML system prove what it did? | product | navy | full-history |
| 8 | `build-buy-or-wait-automated-aml` | Build, buy or wait: choosing an automated AML system before the CBN deadline | product | light | eight-requirements |
| 9 | `inside-fintegrity-one-customer-onboarding-to-report` | Inside Fintegrity: one customer, from onboarding to report | walkthrough | light | all four product illustrations |
| 10 | `baseline-ready-scorecard` | The Baseline Ready scorecard: 10 questions, 12 months to go | walkthrough | navy | — (build the scorecard as an interactive self-test) |

### 6.4 Edits the articles need before they can be published early

The series was written to publish weekly from 6 January to 10 March 2027. Publishing now makes some lines wrong. Make only these changes, and record each in `docs/BASELINE-READY-CHANGES.md` for Genesis to approve. Do not otherwise rewrite the articles.

| Source text | Change |
| --- | --- |
| "*Baseline Ready, episode N of 10. Published 6 January 2027.*" under each title | Remove the date; the template shows the real one |
| "As of today, non-bank institutions have 429 days left to comply. Banks have 247." (ep 1) | `<DaysLeft to="2028-03-10" />` and `<DaysLeft to="2027-09-10" />` |
| "…and 422 days remain for non-bank institutions…" (ep 2) | `<DaysLeft />` |
| "With 380 days left for non-bank institutions…" (ep 8) | `<DaysLeft />` |
| "One year ago today, the CBN issued… now have 366 days… Banks have 184." (ep 10) | "On 10 March 2026 the CBN issued…" plus `<DaysLeft />` twice |
| Title "…10 questions, 12 months to go" (ep 10) | Propose "…10 questions before the deadline"; wait for approval |
| "*Next week: …*" at the end of episodes 1–9 | Replace with `<SeriesNav>` linking to the next episode |
| `[CONFIRM: typical integration time…]` (ep 8, question 5) | Keep as `{{CONFIRM}}`; blocks that article's production build |
| "Sources for review" | Rename "Sources" |
| Checklist and product links | Point to `/baseline-ready`, the matching product page, or `/demo?intent=walkthrough` |

Every article ends with: "Fintegrity provides technology, not legal or compliance advice."

`<DaysLeft>` is a server component. Set `export const revalidate = 3600` on routes that use it so the figure never goes stale.

### 6.5 Covers, graphics and sharing

- **Cover.** Build `<SeriesCover>` as an HTML and CSS component modelled on `graphics-src/BlogHeader.dc.html`: series name and number, title with the `emphasis` phrase in italic emerald, the live days figure, the bar. It is the article header and the blog index card.
- **OG image.** `blog/[slug]/opengraph-image.tsx` renders the same design at 1200 × 630 with `next/og`. Bundle Lora and Inter font files for it.
- **In-article figures.** Convert the PNGs named in the table to WebP at 1080 px and 2160 px with `sharp`, store in `public/blog/baseline-ready/`, serve with `next/image`, write real alt text that states what the graphic says. Where a figure is mostly text (`four-dates`, `eight-requirements`, `full-history`), prefer porting the `.dc.html` to a responsive component so the text is selectable and indexable; keep the PNG as the fallback.
- **Share card.** At the end of each article, offer the 4:5 episode card (`ep01.png` … `ep10.png`) as "Save the card". Note that these cards show the day count for their scheduled social date.
- **Re-rendering.** Add `scripts/render-graphics.mjs`: Playwright opens each `handoff/graphics-src/*.dc.html` at the size in `canvas.json`, device scale 2, and saves a PNG. Ignore the missing `support.js`.

### 6.6 Series hub, index and article template

- `/blog/series/baseline-ready`: the promise ("10 weeks, 10 questions your AML system must answer before the deadline"), the countdown, ten rows with number, question and status, a progress bar of ten segments, the checklist form.
- `/blog`: featured series rail first, then all posts, category filter kept, subscribe form.
- Article page: cover, byline with a named author and "reviewed by" when present, reading time, sticky contents list on desktop, figures, self-test block styled as a checklist, series navigation, subscribe form, related posts, CTA by `cta` type.
- JSON-LD `BlogPosting` with a `Person` author. Breadcrumbs.

### 6.7 The publishing gate

Fintegrity's own rule is that regulatory content is reviewed before it goes public, and the series plan lists the facts and product lines to confirm (`series-plan-and-ads.md`, "Before publishing").

- An article with `contentType: regulatory` and `reviewStatus: pending` is fully visible on preview deployments with an "Awaiting compliance review" ribbon and `noindex`.
- In production (`VERCEL_ENV === 'production'`) it is not listed, not in the sitemap, and its route returns 404.
- Genesis publishes an article by changing one line to `reviewStatus: approved`.
- Copy the two checklists from "Before publishing" into `docs/BASELINE-READY-GATE.md` as tick boxes.

All ten series articles are `regulatory`.

### 6.8 Existing posts

- Cross-link old and new where they overlap: `real-time-vs-batch-aml` ↔ ep 2, `build-vs-buy-transaction-monitoring-engine` ↔ ep 8, `regulator-ready-audit-trail-payment-decisions` ↔ ep 7.
- Do not edit the "12 requirements" claim in `cbnaml-baseline-standards` yourself. Flag it (D8).
- Rename nothing. Old URLs stay.

---

## 7. Conversion and measurement

| Path | Entry points | Flow | Event |
| --- | --- | --- | --- |
| Book a demo | Nav, heroes, CTA bands | `/demo?intent=…` → `/api/demo` → `/thank-you` with calendar | `demo_form_started`, `demo_form_submitted`, `demo_booking_completed` |
| Get the checklist | Home hero, hub, episodes 1–4, ads | `/baseline-ready` → HubSpot → download | `checklist_form_submitted`, `checklist_downloaded` |
| Sandbox access | Decision API, engineer sections | `/sandbox` → HubSpot | `sandbox_request_submitted` |
| Founding Partners | Home band, campaign | `/founding-partners` → HubSpot | `founding_partner_application_submitted` |
| Subscribe | Blog index and every article | `/api/newsletter` | `newsletter_subscribed` |

- One booking flow. Remove the raw Google Calendar link from Contact.
- Also fire `decision_demo_interacted`, `docs_link_clicked`, `pricing_viewed`.
- Count form submissions on the server too, so visitors who decline cookies are still counted without tracking them.
- Each new form needs its own HubSpot form ID in an env var. If unset, the route returns the existing "unconfigured" success so the UI still works. List the env vars for Genesis.
- UTM parameters are captured and passed to HubSpot.

---

## 8. Content and SEO

### 8.1 Positioning

For CBN-regulated fintechs that must evidence automated AML controls, Fintegrity is the real-time decision and evidence layer. It checks every transaction before money moves and leaves a record an examiner can follow. Unlike KYC vendors and bank-grade AML suites, it enforces the outcome in the payment path and explains every decision with versioned rules.

Lead with the category buyers search for ("real-time AML monitoring", "automated AML"), then the difference ("decision and evidence layer"). Say Nigeria first, Africa later.

### 8.2 Home headline

Default: **"Prove every transaction was *checked*."**
Lead: "Verification, AML screening and transaction monitoring for CBN-regulated fintechs. One decision before money moves, with the evidence to show for it."
Alternates to show Genesis side by side: "Meet the CBN Baseline Standards *before your deadline*." and "The compliance brain behind your *money flows*."

### 8.3 Voice

Plain, specific, calm. Short sentences. Rule names, state names and real numbers. No scare figures, no unnamed fines, no superlatives. Write for a compliance officer first and an engineer second.

### 8.4 Claims ledger

| Claim | Status |
| --- | --- |
| Standards issued 10 March 2026; roadmaps due 10 June 2026; banks 10 September 2027; others 10 March 2028 | From press and advisory summaries. Needs compliance sign-off against the CBN text. |
| Eight capability areas | Same. Conflicts with "12" in an existing post (D8). |
| "Live in production", any volume figure | Needs Genesis and Daniel (D5) |
| "< 50 ms P99" | Unverified. Use only if Daniel confirms a measured figure. |
| Four products available to customers | Needs Daniel (D5) |
| ISO 27001 | Roadmap only |
| "Works with Mono, Flutterwave, Paystack, NIBSS" | Reword to "sits above any rails" unless partnerships exist |
| "SAR" | Use "STR" for Nigerian filings |

### 8.5 SEO

- Fix the title template so the brand appears once. Titles under 60 characters, descriptions under 155.
- Proposed titles: Home "Real-time AML Monitoring for Nigerian Fintechs | Fintegrity"; Transaction monitoring "AML Transaction Monitoring Software for Nigeria | Fintegrity"; AML screening "Sanctions and PEP Screening, Nigeria | Fintegrity"; Verification "KYC and KYB Verification for Nigerian Fintechs | Fintegrity"; Hub "CBN Baseline Standards for Automated AML: Dates and Checklist | Fintegrity".
- Every indexable page: canonical, unique OG title and image, breadcrumb JSON-LD. Product pages add `SoftwareApplication`. Organization JSON-LD gains RC number and founders.
- `sitemap.ts`: real `lastModified` per page from a constant or file mtime, not `new Date()`.
- `noindex` and out of sitemap: `/case-studies`, `/partners`, `/thank-you`, `/baseline-ready` success state, preview hosts.
- One docs URL constant. Today it must be a URL that loads (D3).
- Internal links: every product page links to its episodes; every episode links to its product page and the hub; the hub links to all ten.
- Add `public/llms.txt` with a plain description of the company, products and key pages.

---

## 9. Phases

Each phase ends with: `npm run build` clean, `npx tsc --noEmit` clean, lint clean, screenshots reviewed, a short report in `docs/rebuild/phase-N.md`, a preview URL and a checklist for Genesis. Then stop.

### Phase 0 — Recon, guardrails and hotfixes

1. Read the pack. Read the repo. Confirm or correct every row in section 3.
2. Ask Genesis what Vercel's build command and Node version are set to, and whether `DATABASE_URI` is set in production. Then propose: remove Payload entirely (R1) or keep it. Default is remove (D1).
3. Add `"build": "next build --webpack"`, `.nvmrc`, `engines`.
4. Add `scripts/shots.mjs` (Playwright; every route at 390, 768, 1440; saves to `.shots/`) and `scripts/check-placeholders.mjs` (fails if `{{CONFIRM` or `[CONFIRM` appears in content that would build for production). Wire the check into `build` for production only.
5. Capture baseline screenshots and Lighthouse scores for Home, Transaction monitoring and one blog post.
6. Rewrite `README.md` to match reality. Move `IMPLEMENTATION_NOTES.md` to `docs/archive/`. Remove `.claude/settings.json` from git and ignore it (R14).
7. **Hotfix PR against `main`, separate from the rebuild branch**, for Genesis to ship today: R4 (docs link to a URL that loads), R5 (remove the fake counter; show a static line), R6, R7, R8 (`noindex`, out of sitemap, "Illustrative example" labels), R12, R13.

Done when: the report lists confirmed findings, the Payload decision, baseline scores, and the hotfix PR is open with before and after screenshots.

### Phase 1 — Blog engine and Baseline Ready

Everything in section 6.

Done when: ten articles render on the preview with covers, figures, series navigation and working OG images; the series hub and blog index are live; the 13 old posts are unchanged at the same URLs; the gate behaves as specified in both environments; `BASELINE-READY-CHANGES.md` and `BASELINE-READY-GATE.md` exist.

### Phase 2 — Design system and shell

Tokens, type, grid, surfaces, buttons, links, forms, eyebrow tag, section index, figure frame, browser frame, table, callout, CTA band, nav (desktop and mobile), footer, motion utilities. Build a private `/styleguide` route (`noindex`) showing every primitive on all three surfaces.

Done when: `/styleguide` passes the anti-pattern list, contrast checks and keyboard checks, and the blog from Phase 1 has been moved onto the new primitives.

### Phase 3 — Home

Section 5.2, including the Decision Gate.

Done when: LCP < 2.5 s on mobile, no layout shift from the hero, reduced motion verified, and Genesis has chosen the headline.

### Phase 4 — Products

Transaction monitoring, Decision API, AML screening, Verification, Customer lifecycle. Portal view components with illustrative data.

Done when: every API sample matches the docs, "what we do / what stays with you" appears on each page, and redirects from old product URLs work.

### Phase 5 — Solutions, hub and campaign pages

Six segment pages, `/solutions` index, `/baseline-standards`, `/baseline-ready` with the PDF, `/founding-partners`, `/sandbox`.

Done when: each form submits end to end on the preview, events fire, and Founding Partners is ready to switch on for 12 January 2027.

### Phase 6 — Trust and commercial

About, Security, Pricing, Demo, Thank-you, Contact, legal restyle.

Done when: no `{{CONFIRM}}` remains on these pages or each remaining one is listed for Genesis with the question to answer.

### Phase 7 — Hardening and launch

SEO pass (8.5), analytics events (7), accessibility audit, performance budget, 404 and error pages, redirect map test, cross-browser check, `llms.txt`.

Launch checklist for Genesis: compliance review ticked, placeholders at zero, env vars set, redirects tested, Search Console sitemap resubmitted, merge `rebuild/2027` to `main`.

---

## 10. Decisions for Genesis

Claude Code proceeds on the default unless told otherwise. Ask about each at the start of the phase that needs it.

| # | Decision | Default | Needed by |
| --- | --- | --- | --- |
| D1 | Remove Payload CMS from the repo? | Remove | Phase 0 |
| D2 | Move the site from Fraunces and Inter Tight to Lora and Inter so it matches the campaign kit? | Yes | Phase 2 |
| D3 | Which endpoint and docs URL are public and correct: `/v1/decide` or `/v1/transactions`; `docs.getfintegrity.com` or `api.dev.getfintegrity.com/docs`? | Match the published docs; link to the URL that loads today | Phase 0 hotfix |
| D4 | Founder bios, photos or monograms, and the byline for the series | Genesis as author; monograms; bios as `{{CONFIRM}}` | Phase 1, Phase 6 |
| D5 | Can the site say "live in production"? Which of the four products are available to customers? Any real figure to show? | Say nothing unconfirmed | Phase 3 |
| D6 | Show a starting price or worked example? In naira? | Keep "quoted" until answered | Phase 6 |
| D7 | Demo response-time promise and who runs the call | `{{CONFIRM}}` | Phase 6 |
| D8 | Eight capability areas or twelve requirements? What happens to the old Baseline Standards post? | Hold the old post unchanged; after review, redirect it to episode 1 | Before any series article is approved |
| D9 | Publish all ten articles at once, or release weekly from 6 January 2027 as the series plan says? | All ten, each when approved | Phase 1 |
| D10 | The repo is public on GitHub. Keep it public? | Flag only | Phase 0 |
| D11 | Supply `handoff/motion/` (Lottie and MP4) from the campaign kit? | Rebuild the four animations in CSS | Phase 2 |

---

## 11. Report format at the end of every phase

```
## Phase N report
Preview: <url>
Built: <routes>
Changed files: <count>, key ones listed
New dependencies: <name — why> or none
Checks: build ✔ / tsc ✔ / lint ✔ / placeholders <n> / Lighthouse mobile <scores>
Screenshots: .shots/phase-N/ (reviewed: yes)
Compliance flags added: <n>, listed in docs/COMPLIANCE-REVIEW.md
Open questions for Genesis: numbered, each answerable in one line
What to check on the preview: 5–10 tick boxes in plain language
```
