# Compliance review: home and product pages (Phases 3 and 4)

Every regulatory claim on these pages has a `NEEDS COMPLIANCE REVIEW` comment in the source. There are 25 in total. Search for that string to find them. Each one needs sign-off before launch.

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

The table has 17 rows because rows 2–9 group the eight per-row flags in one file. The list above is the full set. Copy notes for the reviewer:

- Decisions are always written in full: CLEAR, FLAGGED, HELD_FOR_REVIEW, BLOCKED. The site always says "STR", never "SAR", including the portal case states. The API docs label a case state "SAR/STR filed"; the site does not use that label.
- Each `<Confirm>` chip on these pages stands for a fact that is still missing. They are listed in `docs/rebuild/questions-home-products.md`.
- All portal data is fictional, marked "Illustrative data", and shows customers only as "Customer ending NNNN".
- The page makes no latency claim. The `latency_ms` value appears only inside API response samples, copied from the docs.
