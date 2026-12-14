# Compliance review: solutions, hub, campaign, trust and commercial pages (Phases 5 and 6)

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
