# Compliance review register

Every regulatory claim on the site carries `{/* NEEDS COMPLIANCE REVIEW */}` in code
(or `{/* NEEDS COMPLIANCE REVIEW */}` in MDX). Each is listed here, grouped by page.
Tick a line when a reviewer has checked it against the source (for dates and
requirements, the CBN text itself).

Fintegrity is a technology provider, not an MLRO: copy describes capabilities,
never legal obligations or advice.


## Home and product pages

Every regulatory claim on these pages has a `NEEDS COMPLIANCE REVIEW` comment in the source. There are 17 in total. Search for that string to find them. Each one needs sign-off before launch.

| # | File | What to review |
|---|------|----------------|
| 1 | `src/components/home/EightRequirements.tsx` (header comment) | Paraphrase of the eight Baseline Standards areas and what each asks for |
| 2–9 | `src/components/home/EightRequirements.tsx` (one per row) | Area name, "what it asks", the product mapping and the "how" line. These cover: identification and verification; risk assessment; sanctions screening; transaction and fraud monitoring; case management; reporting (STR/CTR formats); audit and governance; data protection ("Ask us") |
| 10 | `src/components/home/FourDates.tsx` | The four dates and what each one means, against the CBN text |
| 11 | `src/app/(app)/(site)/page.tsx` (section 2) | The Baseline Standards' dates and scope ("automated monitoring the minimum for regulated institutions") |
| 12 | `src/components/product/what-we-do.ts` | The split between what Fintegrity does and what stays with the institution (MLRO, NFIU filings, programme). Fintegrity is described as a technology provider |
| 13 | `src/app/(app)/(site)/products/transaction-monitoring/page.tsx` | The examiner question, and the "real time or near real time" expectation |
| 14 | `src/app/(app)/(site)/products/transaction-monitoring/decision-api/page.tsx` | The examiner question from Baseline Ready episode 5 (fail closed) |
| 15 | `src/app/(app)/(site)/products/aml-screening/page.tsx` | The examiner question, and the screening expectation (sanctions, PEP, adverse media) |
| 16 | `src/app/(app)/(site)/products/verification/page.tsx` | The examiner question from episode 3 |
| 17 | `src/app/(app)/(site)/products/customer-lifecycle/page.tsx` | The examiner question from episode 3, and the risk-assessment expectation |

Rows 2–9 are the eight per-row flags in one file, so the numbering runs to 17. Copy notes for the reviewer:

- Decisions are always written in full: CLEAR, FLAGGED, HELD_FOR_REVIEW, BLOCKED. The site always says "STR", never "SAR", including the portal case states. The API docs label a case state "SAR/STR filed"; the site does not use that label.
- Each `<Confirm>` chip on these pages stands for a fact that is still missing. They are listed in `docs/rebuild/questions-home-products.md`.
- All portal data is fictional, marked "Illustrative data", and shows customers only as "Customer ending NNNN".
- The page makes no latency claim. The `latency_ms` value appears only inside API response samples, copied from the docs.

## Blog and the Baseline Ready series

Each line below is marked `{/* NEEDS COMPLIANCE REVIEW */}` in the file named. Tick it when a reviewer has checked it against the official CBN text. All ten series articles stay off the live site until approved (see `docs/BASELINE-READY-GATE.md`).

## Series articles (content/blog/)

- [ ] `cbn-baseline-standards-automated-aml.mdx:21` Issue date (10 March 2026), the Standards' title, and that every CBN-regulated institution is expected to run an automated AML system
- [ ] `cbn-baseline-standards-automated-aml.mdx:24` Deadlines: 10 March 2028 for non-bank institutions, 10 September 2027 for banks (live countdown)
- [ ] `cbn-baseline-standards-automated-aml.mdx:31` Scope: banks, PSPs, mobile money operators, IMTOs and microfinance banks
- [ ] `cbn-baseline-standards-automated-aml.mdx:34` Expected depth scales with size, risk profile and volume
- [ ] `cbn-baseline-standards-automated-aml.mdx:39` The three dates table, including "18 months" and "24 months after issue"
- [ ] `cbn-baseline-standards-automated-aml.mdx:52` The eight capability areas (Article 8) and each one-line description
- [ ] `cbn-baseline-standards-automated-aml.mdx:72` Real time or near real time monitoring
- [ ] `cbn-baseline-standards-automated-aml.mdx:75` The Standards ask for an audit trail showing the policy was applied
- [ ] `cbn-baseline-standards-automated-aml.mdx:78` Remedial directives, sanctions and penalties can reach accountable individuals
- [ ] `real-time-vs-batch-transaction-monitoring.mdx:24` Real time or near real time expectation; non-bank countdown
- [ ] `real-time-vs-batch-transaction-monitoring.mdx:49` What "near real time" allows
- [ ] `aml-rescreening-counterparties-decision-trail.mdx:24` Screening against sanctions, PEP and adverse media is a required capability
- [ ] `aml-rescreening-counterparties-decision-trail.mdx:33` Beneficiary (counterparty) screening expectation — source is a search-result summary only
- [ ] `24-hour-evidence-test-aml.mdx:46` Tamper-proof audit trail of system and user activity
- [ ] `build-buy-or-wait-automated-aml.mdx:22` Non-bank deadline used for the countdown
- [ ] `build-buy-or-wait-automated-aml.mdx:35` The Standards expect the capabilities to work as one system
- [ ] `baseline-ready-scorecard.mdx:21` Issue date and both deadlines

## Components and pages

- [ ] `src/components/blog/figures/FourDates.tsx` All four dates (from `BASELINE` in `src/lib/site.ts`) and "731 days, from issue to final deadline"
- [ ] `src/components/blog/figures/EightRequirements.tsx` The eight capability areas as named in the Standards
- [ ] `src/app/(app)/(site)/blog/page.tsx` "days to 10 March 2028, the deadline for non-bank institutions"
- [ ] `src/app/(app)/(site)/blog/series/baseline-ready/page.tsx` Deadlines 10 March 2028 (non-bank) and 10 September 2027 (banks)
- [ ] `src/components/blog/SeriesCover.tsx` and `src/app/(app)/(site)/blog/[slug]/opengraph-image.tsx` The day count to 10 March 2028 on every cover and share image (same date as above)

## Existing posts

- [ ] `src/lib/blog.ts` and `src/content/blog/cbnaml-baseline-standards.ts`: "the Standards define 12 requirements" conflicts with the eight capability areas in the series (D8). Not edited. Decide before any series article is approved.

Total: 23 lines.

## Hub, campaign, trust and commercial pages

Every line below is marked `NEEDS COMPLIANCE REVIEW` in code. Fintegrity is a technology provider; these lines describe the Standards from public commentary (KPMG Nigeria, BusinessDay), not the CBN text. Tick each once checked against the official CBN publication.

| # | Claim | Where |
| --- | --- | --- |
| 1 | The Standards were issued on 10 March 2026 by the CBN as "Baseline Standards for Automated Anti-Money Laundering Solutions" | `/baseline-standards` hero; `src/components/hub/FourDates.tsx`; `src/lib/site.ts` BASELINE |
| 2 | Implementation roadmaps were due on 10 June 2026 | `FourDates.tsx` |
| 3 | Deposit money banks must comply by 10 September 2027 (18 months after issue) | `FourDates.tsx`, hub hero, checklist PDF |
| 4 | Other financial institutions must comply by 10 March 2028 (24 months after issue) | `FourDates.tsx`, hub hero, `/baseline-ready`, `/founding-partners` "Why now", checklist PDF |
| 5 | The deadlines are for a working system: deployed, integrated and tested | `/baseline-standards` section 02 |
| 6 | Scope: banks and other financial institutions under CBN supervision, including PSPs, MMOs, IMTOs and microfinance banks | `/baseline-standards` section 01 |
| 7 | Proportionality: expected depth scales with size, risk profile and volume | `/baseline-standards` section 01 |
| 8 | The Standards define an AML solution by eight capability areas, with the plain-language descriptions shown | `src/components/hub/baseline.ts` AREAS; hub section 03; checklist PDF |
| 9 | The "usually owned by" column (typical owner of each area inside an institution) | `baseline.ts` AREAS `owner`; hub section 03 |
| 10 | Coverage map: which Fintegrity product addresses each area; data protection is "Ask us" | `src/components/hub/CoverageMap.tsx`; hub section 04 |
| 11 | "Fintegrity covers seven of the areas across four products" | hub section 04 |
| 12 | Division of responsibilities (what Fintegrity does / what stays with you) | `src/components/ui/WhatWeDo.tsx` (shared), used on the hub |
| 13 | Licence categories offered in the Founding Partners form (PSP/PSSP, MMO, IMTO, MFB, switching and processing, PSSP, digital lender, commercial or merchant bank). Note: digital lenders are not generally CBN-licensed | `src/app/(app)/(site)/founding-partners/page.tsx` LICENCES |
| 14 | Rule `threshold.ctr_reporting`: "Currency transaction reporting threshold tracked" (the old "7 days CTR filing window" and "NFIU filing window enforced" lines were removed as unverified) | `src/components/solutions/segments.ts`, banks |
| 15 | Data protection position on `/security`: Fintegrity as processor for client customer data under a DPA | `src/app/(app)/(site)/security/page.tsx` |
| 16 | Checklist wording: the ten questions and the score bands (from article 10) | `baseline.ts` CHECKLIST; `/baseline-ready/checklist`; `public/downloads/baseline-ready-checklist.pdf` |

Removed as unverifiable during this phase: "<50 ms P99 decision latency" (old solutions switcher), latency and outcome figures on `/case-studies` ("<80 ms", "<50 ms", "same-day", counts), and "Examiners flagged the lag during a routine CBN review".

## Shared components and older content

- [ ] `src/components/ui/WhatWeDo.tsx`: the division of responsibilities ("what we do / what stays with you"), shown on most pages.
- [ ] `src/lib/site.ts` `BASELINE`: the four dates (10 March 2026, 10 June 2026, 10 September 2027, 10 March 2028), used site-wide and in every countdown.
- [ ] Older post `real-time-vs-batch-aml`: claims "Sub-50ms P99" and "P99 latency under 50ms". Unverified (claims ledger 8.4); left unchanged, needs Daniel's confirmation or removal.
- [ ] Older post `cbnaml-baseline-standards`: "12 requirements" vs the series' eight capability areas (D8).
- [ ] `public/llms.txt`: one-paragraph company and product description.
