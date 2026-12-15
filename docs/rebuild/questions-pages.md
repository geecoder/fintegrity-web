# Open questions for Genesis: Phases 5 and 6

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

## Hub and checklist
28. Should the checklist PDF be regenerated after compliance review of the dates? Run `node scripts/build-checklist-pdf.mjs` against a running site and commit the new PDF.
