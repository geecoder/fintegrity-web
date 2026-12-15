# Baseline Ready: the publishing gate

All ten articles in `content/blog/` are `contentType: regulatory` and `reviewStatus: pending`.

**While pending:** on preview and local builds each article is fully visible, with an "Awaiting compliance review" ribbon and `noindex`. On the live site (`VERCEL_ENV=production`) it is not listed on `/blog` or the series hub, not in the sitemap, and its URL returns 404.

**To publish one article:** open its file in `content/blog/`, change the line `reviewStatus: pending` to `reviewStatus: approved`, set `publishedAt` to the real date, and deploy. Do this only when the boxes below that apply to that article are ticked.

The two checklists below are copied from `handoff/content/series-plan-and-ads.md`, "Before publishing".

## Regulatory facts used in the series

Each of these needs sign-off from a Nigerian compliance professional against the official CBN text. The sources below are law-firm and press summaries, not the Standards themselves.

- [ ] Standards issued 10 March 2026. Used in: episodes 1 and 10, blog, ads. Source: [BusinessDay](https://businessday.ng/news/legal-business/article/key-highlights-of-the-central-bank-of-nigerias-baseline-standards-for-automated-anti-money-laundering-solution/), [KPMG](https://kpmg.com/ng/en/insights/2026/10/cbn-automated-aml-solutions-baseline-standards.html)
- [ ] Deadline 10 September 2027 for deposit money banks, 10 March 2028 for other financial institutions. Used in: every countdown figure, ads. Source: BusinessDay, KPMG
- [ ] Implementation roadmaps were due 10 June 2026. Used in: episode 1. Source: BusinessDay, KPMG
- [ ] Eight capability areas: verification, risk assessment, sanctions screening, transaction and fraud monitoring, case management, reporting, audit and governance, data protection. Used in: episode 1. Source: BusinessDay, citing Article 8
- [ ] Monitoring in real time or near real time. Used in: episodes 1 and 2. Source: BusinessDay
- [ ] Tamper-proof, immutable audit trail of system and user activity. Used in: episode 7. Source: BusinessDay
- [ ] Sanctions for non-compliance can reach accountable individuals. Used in: blog, episode 1. Source: BusinessDay
- [ ] Beneficiary screening is expected. Used in: episode 6. Source: a Moody's summary seen in search results only; check the CBN text before leaning on it

## Product lines to confirm with Daniel

- [ ] All four products in the portal (Verification, AML screening, Transaction monitoring, Customer lifecycle) are available to customers, not only in a demo tenant
- [ ] Verification supports single checks and bulk upload (episodes 3 and 9)
- [ ] A customer's risk rating from Customer lifecycle feeds the monitoring rules (episode 3)
- [ ] Simulations run a rule against past transactions before it goes live (episode 4)
- [ ] The four decisions are shown as Clear, Flagged, Held for review and Blocked (episodes 4 and 9)
- [ ] An engine outage defaults to Held for review in production (episode 5)
- [ ] AML screening: which lists are covered, and whether rescreening is automatic (episode 6)
- [ ] Verification, screening, alerts, reviews and approvals sit on one customer record (episodes 7 and 9)
- [ ] Approvals works as a second sign-off, and what the NFIU reporting screen produces (episodes 7 and 9)
- [ ] Typical integration time, for the open answer in the episode 8 article

## Also before the first article is approved

- [ ] D8 decided: eight capability areas (the series) or twelve requirements (the older post `cbnaml-baseline-standards`). The older post is unchanged and still says 12.
- [ ] The edits in `docs/BASELINE-READY-CHANGES.md` approved.
- [ ] The regulatory lines in `docs/compliance/blog.md` ticked.
- [ ] The real publish date set in `publishedAt`.
