# Compliance review: blog and Baseline Ready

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
