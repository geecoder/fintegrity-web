# Baseline Ready: edits made to the articles

The ten articles in `handoff/content/baseline-ready-articles.md` were written to publish weekly from 6 January 2027. They are now in `content/blog/*.mdx` so they can publish early. Only the edits in brief section 6.4 were made. Every one is listed below for Genesis to approve.

"Source" lines refer to `handoff/content/baseline-ready-articles.md`. "MDX" lines refer to the file in `content/blog/`.

Nothing else in the article text was changed. Things added around the text, not in it, are listed at the end.

**To approve:** tick each box, or note what you want instead. One item (E10.2, the episode 10 title) is a proposal and has **not** been applied.

## Edits that apply to all ten articles

- [ ] **A1. Date line removed** (source lines 15, 94, 138, 188, 234, 284, 328, 378, 422, 471). Before: `*Baseline Ready, episode N of 10. Published 6 January 2027.*` (or "Publishes … URL: …"). After: removed. The page template shows the series number on the cover and the real publish date in the byline.
- [ ] **A2. "Next week" line replaced** with `<SeriesNav />`, which shows the next episode's question and links to it (episodes 1 to 9). Before: `*Next week: …*`. After: "Next in Baseline Ready, No. 0N" and the same question as a link. Episode 10 had no such line.
- [ ] **A3. Closing line added.** Every article now ends with "*Fintegrity provides technology, not legal or compliance advice.*" (episodes 1 to 9: new last line; episode 10: see E10.3).
- [ ] **A4. Section headings moved up one level.** The source uses `###` under a `##` article title. In MDX the title is in the front matter and becomes the page's `<h1>`, so sections are `##` (`<h2>`). Words unchanged.
- [ ] **A5. Self-test blocks wrapped** in `<SelfTest>` so they render as a checklist. Words unchanged.
- [ ] **A6. Product names in the CTA lines.** "See how Fintegrity handles it: [getfintegrity.com](https://www.getfintegrity.com)" pointed to the home page; it now points to the matching product page (see table below).

## Episode by episode

| # | File, line | Before (source line) | After |
| --- | --- | --- | --- |
| E1.1 | `cbn-baseline-standards-automated-aml.mdx:25` | "As of today, non-bank institutions have 429 days left to comply. Banks have 247." (19) | "As of today, non-bank institutions have `<DaysLeft to="2028-03-10" />` days left to comply. Banks have `<DaysLeft to="2027-09-10" />`." The figures are computed each hour. |
| E1.2 | `cbn-baseline-standards-automated-aml.mdx:96-98` | "**Download the Baseline Ready checklist:** all 10 questions on one page, to work through with your team. [Get the checklist](https://www.getfintegrity.com/baseline-ready)" (77) | Same sentence inside `<ChecklistCta>`; the "Get the checklist" button links to `/baseline-ready`. |
| E1.3 | `cbn-baseline-standards-automated-aml.mdx:106` | "### Sources for review" (85) | "## Sources" |
| E1.4 | `cbn-baseline-standards-automated-aml.mdx:111` | (none) | Closing line added after the sources (A3). The existing footer paragraph above the sources already contains the same sentence and is unchanged. |
| E2.1 | `real-time-vs-batch-transaction-monitoring.mdx:25` | "…and 422 days remain for non-bank institutions to get there." (98) | "…and `<DaysLeft />` days remain for non-bank institutions to get there." |
| E2.2 | `real-time-vs-batch-transaction-monitoring.mdx:62-64` | "**Download the Baseline Ready checklist** to work through all 10 questions with your team." (130, no link) | Same sentence in `<ChecklistCta>` with a "Get the checklist" button to `/baseline-ready`. |
| E3.1 | `kyc-collected-vs-kyc-enforced.mdx:68-70` | As E2.2 (180) | As E2.2 |
| E4.1 | `alert-fatigue-control-failure.mdx:62-64` | As E2.2 (226) | As E2.2 |
| E5.1 | `fail-open-or-fail-closed-aml.mdx:66-68` | "**See how Fintegrity handles it:** [getfintegrity.com](https://www.getfintegrity.com)" (276) | "**See how Fintegrity handles it.**" in `<ProductCta product="transaction-monitoring">`, button to `/products/transaction-monitoring`. |
| E6.1 | `aml-rescreening-counterparties-decision-trail.mdx:62-64` | As E5.1 (320) | Same, product `aml-screening` → `/products/aml-screening`. |
| E7.1 | `24-hour-evidence-test-aml.mdx:67-69` | As E5.1 (370) | Same, product `customer-lifecycle` → `/products/customer-lifecycle` (the episode is about one customer record). |
| E8.1 | `build-buy-or-wait-automated-aml.mdx:23` | "With 380 days left for non-bank institutions…" (380) | "With `<DaysLeft />` days left for non-bank institutions…" |
| E8.2 | `build-buy-or-wait-automated-aml.mdx:52` | `\[CONFIRM: typical integration time, and what Fintegrity's team does versus the customer's engineers.\]` (408) | `<Confirm>typical integration time, and what Fintegrity's team does versus the customer's engineers.</Confirm>`, which renders as `{{CONFIRM: …}}` on the page. MDX reads `{` as code, so the component is used instead of the literal braces. `scripts/check-placeholders.mjs` counts it; it would block this article from a production build once approved, until answered. |
| E8.3 | `build-buy-or-wait-automated-aml.mdx:60-62` | As E5.1 (414) | Same, product `transaction-monitoring`. |
| E9.1 | `inside-fintegrity-one-customer-onboarding-to-report.mdx:70-72` | "**Book a 30-minute walkthrough** and see this path with your own flows: [getfintegrity.com](https://www.getfintegrity.com)" (463) | "**Book a 30-minute walkthrough** and see this path with your own flows." in `<WalkthroughCta>`, button to `/demo?intent=walkthrough`. |
| E10.1 | `baseline-ready-scorecard.mdx:22` | "One year ago today, the CBN issued the Baseline Standards for Automated AML Solutions. Non-bank institutions now have 366 days left to comply. Banks have 184." (473) | "On 10 March 2026 the CBN issued the Baseline Standards for Automated AML Solutions. Non-bank institutions now have `<DaysLeft />` days left to comply. Banks have `<DaysLeft to="2027-09-10" />`." |
| E10.2 | `baseline-ready-scorecard.mdx:2` | Title "The Baseline Ready scorecard: 10 questions, 12 months to go" (469) | **Proposal, not applied:** "The Baseline Ready scorecard: 10 questions before the deadline". The page still uses the source title until Genesis approves. |
| E10.3 | `baseline-ready-scorecard.mdx:65` | "*Fintegrity provides technology, not legal or compliance advice. Refer to the official CBN publication for the full text of the Standards and your obligations. This line closes every article in the series.*" (510) | "*Refer to the official CBN publication for the full text of the Standards and your obligations. Fintegrity provides technology, not legal or compliance advice.*" The editorial note "This line closes every article in the series." is removed and the two sentences swapped so the article ends with the required line. |
| E10.4 | `baseline-ready-scorecard.mdx:28-39` | The numbered list of 10 questions (479-488) | Same list inside `<SelfTest variant="scorecard">`: readers can tick each question and see their score and band. Each question links back to its episode. |
| E10.5 | `baseline-ready-scorecard.mdx:59-61` | "**Book a walkthrough:** [getfintegrity.com](https://www.getfintegrity.com)" (508) | "**Book a walkthrough.**" in `<WalkthroughCta>`, button to `/demo?intent=walkthrough`. |

## Lines left as written that read differently when published early

Not changed (outside the 6.4 list). Flagged so Genesis can decide:

- Episode 1, line 27 (MDX): "It is the first of 10 weekly pieces" — true of the series plan, but all ten may publish at once (D9).
- Episode 10, lines 24 and 43: "Over the past 10 weeks…" and "Use the next 12 months to test" — accurate only if published around 10 March 2027.
- Episode 9: "Book a 30-minute walkthrough" — the walkthrough length is still to confirm (series plan, "Production").

## Added around the text (not edits to it)

- Front matter per article: title (unchanged from the source), a shorter `seoTitle` for search results, a `description` written from the first two paragraphs (episode 1 uses the source meta description, trimmed to 154 characters by changing "Here are the dates, the eight required capabilities and a self-test" to "The dates, the eight capabilities and a self-test"), `question` and `emphasis` (the italic emerald phrase on the cover).
- Figures placed beside the paragraphs they illustrate: four-dates and eight-requirements (ep 1), transaction monitoring (ep 2), verification and customer lifecycle (ep 3), four-answers (ep 4 and 5), AML screening (ep 6), full-history (ep 7), eight-requirements (ep 8), all four product illustrations (ep 9). Alt text states what each graphic says.
- `{/* NEEDS COMPLIANCE REVIEW */}` comments beside each regulatory line (invisible on the page). See `docs/compliance/blog.md`.
- `publishedAt: "2026-12-14"` is a placeholder; set the real date when each article is approved.
