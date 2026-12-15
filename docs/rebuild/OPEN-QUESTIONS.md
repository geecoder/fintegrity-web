# Open questions for Genesis

Answer each in one line (write the answer under the question, or tell Claude Code). Until a `{{CONFIRM}}` fact is answered it shows on the page as a yellow chip, and the production build on Vercel refuses to go live.

## The decisions from the brief (D1–D11)

| # | Decision | What was done |
| --- | --- | --- |
| D1 | Remove Payload CMS? | **Removed** (default). `DATABASE_URI`, `PAYLOAD_SECRET` and `R2_*` can be deleted from Vercel. |
| D2 | Move to Lora + Inter? | **Done** (default). |
| D3 | Endpoint and docs URL | Samples now match the published docs: `POST /oauth/token`, then `POST /v1/transactions`. The one docs link is `https://api.dev.getfintegrity.com/docs` (the only one that loads). Is there a production docs host to switch to? |
| D4 | Founder bios, byline | Genesis is the series author; monograms, no photos. Confirmed: Genesis Enwenyeokwu, Co-founder & CEO; Daniel Adebeshin, Co-founder & CTO. Bios drafted 14 Dec 2026 (no invented history). |
| D5 | "Live in production", product availability, real figures | Answered 14 Dec 2026: all four products live in production; Customer lifecycle available today. **Still open:** the final list of Nigerian verification checks. |
| D6 | Starting price, currency | Pricing still says "quoted". Illustrative sample quote added 14 Dec 2026, in naira; billing currency still a placeholder. |
| D7 | Demo response time, who runs the call | Answered 14 Dec 2026: Genesis runs demo calls; no reply time is stated (removed 15 Dec 2026). |
| D8 | Eight areas vs "12 requirements" | Old post left unchanged and flagged. Decide before approving any series article. |
| D9 | Publish all ten at once or weekly | All ten are built and held behind the review gate; each goes live when its line is set to `reviewStatus: approved`. |
| D10 | Keep the repo public? | **Flagged.** The handoff pack (campaign plan, audit, unpublished articles) is committed on `rebuild/2027`. If the repo stays public, pushing this branch publishes them. Recommend making the repo private before pushing. |
| D11 | Lottie/MP4 motion files | Not supplied; the animations are built in CSS and SVG. |

## Home and product pages

Each line is one question. Answer them inline, and someone will update the copy or swap the `<Confirm>` chip for the fact.

1. Headline: keep "Prove every transaction was *checked*.", or use one of the alternates: "Meet the CBN Baseline Standards *before your deadline*." or "The compliance brain behind your *money flows*."?
2. ~~"Live in production"~~ Answered 14 Dec 2026: yes, all four products are live in production.
3. ~~"Four products, one customer record"~~ Answered 14 Dec 2026: yes.
4. ~~Customer lifecycle availability~~ Answered 14 Dec 2026: available today.
5. Verification (D5): which Nigerian checks are on the final list? The API guide lists NIN, BVN and CAC. The schema also lists NIN_BASIC, NIN_L2, BVN_BASIC, PHONE, PASSPORT, DRIVERS_LICENCE, VOTERS_CARD, BANK_ACCOUNT, CAC_BASIC and TIN.
6. Virtual NIN: the brief lists it, but the API reference does not. Is it supported?
7. ~~Verification outside Nigeria~~ Answered 15 Dec 2026: verification is supported in other African countries too. The waitlist became a "Check your countries" coverage form. **Still open:** the exact country list, if you want it published.
8. AML screening: ~~which lists are covered~~ Answered 14 Dec 2026: local and global sanctions, PEP and adverse-media lists. **Still open:** how often each list is updated.
9. ~~Rescreening~~ Answered 14 Dec 2026: clients can enable ongoing monitoring, which rescreens existing customers as lists change.
10. `POST /v1/screenings` returns `ALLOW`/`REVIEW`/`BLOCK`, not the four transaction decisions. The site shows what the docs show. Is that the intended long-term contract, or will screenings move to CLEAR/FLAGGED/HELD_FOR_REVIEW/BLOCKED?
11. The samples leave out `legacy_decision`, which is deprecated and will be removed on 2027-04-30. Are they happy to leave it out?
12. The samples include `latency_ms` because the schema requires it (the values come from the docs). Are they happy for it to be visible, given we make no latency claim?
13. The AML screening demo uses the docs' sample name "Viktor Petrov" against OFAC SDN. Is it OK to show that, or do we need a neutral made-up name?
14. Evidence pack: can the portal export an evidence pack, and is the record chained by hash? The illustration shows a "Record chain" strip. The docs mention an immutable audit trail and a SHA-256 checksummed change log.
15. Portal hostname: BrowserFrame shows `portal.getfintegrity.com`, but the docs call it the "Fintegrity Dashboard" at `app.getfintegrity.com`. Which should we use?
16. NFIU reporting: does the product produce STR/CTR files in the NFIU's format today, or does it only gather the evidence?
17. Can customers run rule simulations or back-tests before going live? The copy currently avoids saying so.
18. ~~The second founder's full name and role are still `{{CONFIRM}}` in `site.ts`. The home page shows them as Confirm chips.~~ Removed from the site 15 Dec 2026 at Genesis's request.
19. The docs page's canonical tag points to `api.getfintegrity.com/docs`, but `API_DOCS_URL` points to `api.dev.getfintegrity.com/docs`. Which should the site link to?
20. Fail open: the docs say fail open is optional and the default calibration assumes 800 ms. Do they want fail open mentioned anywhere on the marketing site? The Transaction monitoring page currently says fail open is "possible only as a policy you choose and write down".

## Blog and the Baseline Ready series

Each answerable in one line. Genesis can reply inline.

1. **Publish dates.** Every series article has `publishedAt: "2026-12-14"` as a placeholder. What date should each carry when approved (all ten at once, or weekly from 6 January 2027, D9)?
2. **Episode 10 title.** Approve "The Baseline Ready scorecard: 10 questions before the deadline" in place of "…10 questions, 12 months to go"?
3. **Article edits.** Approve the edits listed in `docs/BASELINE-READY-CHANGES.md`?
4. **D8.** Eight capability areas (series) or twelve requirements (older post `cbnaml-baseline-standards`)? After review, should the older post redirect to episode 1?
5. **Episode 8, question 5.** What is the typical integration time, and what does Fintegrity's team do versus the customer's engineers? (`{{CONFIRM}}` in `build-buy-or-wait-automated-aml.mdx`.)
6. **Walkthrough offer.** Is the walkthrough 30 minutes, who runs it, and is `/demo?intent=walkthrough` the right booking path? (Episodes 9 and 10.)
7. **Product pages per episode.** The "See how Fintegrity handles it" buttons go to: ep 5 transaction monitoring, ep 6 AML screening, ep 7 customer lifecycle, ep 8 transaction monitoring. Change any?
8. ~~Checklist delivery~~ Moot: the checklist was removed on 15 Dec 2026.
9. **Reviewer byline.** Should approved articles show "Reviewed by" a named compliance reviewer? If so, who (name and role)? The template supports a `reviewedBy` line.
10. **Author bio.** Genesis is shown as "Genesis Enwenyeokwu, Founder & CEO" with a GE monogram. Add a one-line bio or a photo (D4)?
11. **"Ask us" for data protection.** The eight-requirements graphic says "Ask us" against data protection. Keep that wording on the website?

## Hub, campaign, trust and commercial pages

Each can be answered in one line. Until then the page shows a visible `{{CONFIRM}}` (production build fails while any remain).

## Founding Partners (`/founding-partners`)
1. Are the programme dates right as written in the campaign doc: applications close Friday 26 February 2027, cohort starts Monday 15 March 2027? (Shown on the page.)
2. Is it still five seats? `FOUNDING_PARTNERS.seats` in `src/lib/site.ts`; change `seatsOpen` as seats fill.
3. Should the page go live before the 12 January 2027 launch, or be held (noindex, or out of nav) until then?
4. Are the licence options in the form right? (PSP/PSSP, mobile money operator, IMTO, microfinance bank, switching and processing, payment solution service provider, digital lender, commercial or merchant bank, other.)
5. The campaign doc's form also asks for monthly transaction volume in bands. The `founding-partners` lead schema has no volume field yet. Add it? (See "Shared changes needed" in the report.)
6. Commercial terms (no licence fee during the pilot, founding-partner pricing afterwards) are deliberately NOT on the page. Confirm they stay off the public page.

## Demo and thank-you (`/demo`, `/thank-you`) — D7
7. ~~What response time can we promise after a demo request?~~ Answered, then removed at Genesis's request (15 Dec 2026): the site states no reply time.
8. ~~Who runs demo calls?~~ Answered: Genesis (Co-founder & CEO) runs them.
9. Can the booking calendar be embedded? The current link (calendar.app.google short link) is shown as a "Pick a time" button that opens in a new tab. An embeddable Google appointment-schedule URL would let us show it in the page.
10. Should HubSpot get two new contact properties, `demo_intent` and `monthly_volume_band`? The demo route now sends both (and also writes them into the challenge text so nothing is lost meanwhile).

## Sandbox (`/sandbox`)
11. How long after a request do people get sandbox credentials?
12. Is the process right: we review the request, then email credentials and a docs link?

## About (`/about`) — D4
13. ~~Daniel's full name and role~~ Answered: Daniel Adebeshin, Co-founder & CTO.
14. ~~A short bio for Genesis~~ Drafted 14 Dec 2026 at Genesis's request (in `src/lib/site.ts`); no invented career history.
15. ~~A short bio for Daniel~~ Drafted 14 Dec 2026 at Genesis's request; Daniel may want to review it.

## Security (`/security`)
16. Hosting provider and region; does client customer data stay in Nigeria?
17. Minimum TLS version, at-rest encryption algorithm and who manages the keys.
18. ~~Do client portal users get SSO and MFA?~~ Removed from the site 15 Dec 2026 at Genesis's request.
19. How long is evidence (the decision record) retained?
20. Has an independent penetration test been run? When? Can a summary be shared?
21. ~~Is there a status page? If yes, its URL.~~ Removed from the site 15 Dec 2026 at Genesis's request.
22. ~~Confirm the data protection position: Fintegrity is the processor for client customer data and offers a DPA.~~ Removed from the site 15 Dec 2026 at Genesis's request.
23. ~~The sub-processor list (hosting, the verification data source described generically, email, and anything else that touches client customer data), with where each processes data.~~ Removed from the site 15 Dec 2026 at Genesis's request.
24. ~~How quickly are clients told about a personal data breach?~~ Removed from the site 15 Dec 2026 at Genesis's request.
25. ~~Security reporting address~~ Answered 15 Dec 2026: gee@getfintegrity.com is the one address for everything, including security and personal data requests (privacy@ is no longer used).

## Pricing (`/pricing`) — D6
26. Billing currency: naira, dollars or both?
27. ~~Worked example~~ Superseded 15 Dec 2026: no sample prices on the site; visitors ask for a quote.

## Hub
28. ~~Checklist PDF~~ Moot: the checklist, its page and the PDF were removed on 15 Dec 2026.

