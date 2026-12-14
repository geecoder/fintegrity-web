# Questions for Genesis: home and product pages

Each line is one question. Answer them inline, and someone will update the copy or swap the `<Confirm>` chip for the fact.

1. Headline: keep "Prove every transaction was *checked*.", or use one of the alternates: "Meet the CBN Baseline Standards *before your deadline*." or "The compliance brain behind your *money flows*."?
2. Facts line (D5): can we say "Live in production"? It shows as a `<Confirm>` chip.
3. Facts line (D5): can we say "Four products, one customer record"? It shows as a `<Confirm>` chip.
4. Customer lifecycle (D5): is it available to customers today, or should it show as coming soon?
5. Verification (D5): which Nigerian checks are on the final list? The API guide lists NIN, BVN and CAC. The schema also lists NIN_BASIC, NIN_L2, BVN_BASIC, PHONE, PASSPORT, DRIVERS_LICENCE, VOTERS_CARD, BANK_ACCOUNT, CAC_BASIC and TIN.
6. Virtual NIN: the brief lists it, but the API reference does not. Is it supported?
7. Verification outside Nigeria: the API schema already lists Ghana, Kenya and South Africa types, but the site offers a waitlist. Is the waitlist still right?
8. AML screening: which sanctions, PEP and adverse-media lists are covered, and how often is each one updated?
9. AML screening: are existing customers rescreened automatically when lists change? If so, on what schedule? The default WhatWeDo row claims they are, so our pages pass their own rows without that claim.
10. `POST /v1/screenings` returns `ALLOW`/`REVIEW`/`BLOCK`, not the four transaction decisions. The site shows what the docs show. Is that the intended long-term contract, or will screenings move to CLEAR/FLAGGED/HELD_FOR_REVIEW/BLOCKED?
11. The samples leave out `legacy_decision`, which is deprecated and will be removed on 2027-04-30. Are they happy to leave it out?
12. The samples include `latency_ms` because the schema requires it (the values come from the docs). Are they happy for it to be visible, given we make no latency claim?
13. The AML screening demo uses the docs' sample name "Viktor Petrov" against OFAC SDN. Is it OK to show that, or do we need a neutral made-up name?
14. Evidence pack: can the portal export an evidence pack, and is the record chained by hash? The illustration shows a "Record chain" strip. The docs mention an immutable audit trail and a SHA-256 checksummed change log.
15. Portal hostname: BrowserFrame shows `portal.getfintegrity.com`, but the docs call it the "Fintegrity Dashboard" at `app.getfintegrity.com`. Which should we use?
16. NFIU reporting: does the product produce STR/CTR files in the NFIU's format today, or does it only gather the evidence?
17. Can customers run rule simulations or back-tests before going live? The copy currently avoids saying so.
18. The second founder's full name and role are still `{{CONFIRM}}` in `site.ts`. The home page shows them as Confirm chips.
19. The docs page's canonical tag points to `api.getfintegrity.com/docs`, but `API_DOCS_URL` points to `api.dev.getfintegrity.com/docs`. Which should the site link to?
20. Fail open: the docs say fail open is optional and the default calibration assumes 800 ms. Do they want fail open mentioned anywhere on the marketing site? The Transaction monitoring page currently says fail open is "possible only as a policy you choose and write down".
