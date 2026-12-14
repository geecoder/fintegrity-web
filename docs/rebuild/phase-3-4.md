# Phases 3 and 4: home and product pages

Branch `rebuild/home-products`, cut from `rebuild/2027` (6e04954, Phase 2 foundation). Not pushed.

## Routes

| Route | Title (8.5) | Notes |
|---|---|---|
| `/` | Real-time AML Monitoring for Nigerian Fintechs | Rebuilt as the ten sections of 5.2, with the existing footer as section 11. `revalidate = 3600`, so the today marker on the timeline stays current |
| `/products/transaction-monitoring` | AML Transaction Monitoring Software for Nigeria | Includes the fail-closed section ("Held for review. *Never Clear.*", `#fail-closed`) and portal views (`#portal`, `#evidence`) |
| `/products/transaction-monitoring/decision-api` | Decision API for Real-time AML Screening | Matches the published docs field for field. Primary CTA is Get sandbox access → `/sandbox` |
| `/products/aml-screening` | Sanctions and PEP Screening, Nigeria | New page. Lists covered and rescreening behaviour are `<Confirm>` chips |
| `/products/verification` | KYC and KYB Verification for Nigerian Fintechs | New page. Identity card, "Three ways in" tiles, Nigeria list and the waitlist `LeadForm` (`verification-waitlist`, event 'Waitlist Joined') |
| `/products/customer-lifecycle` | Customer Risk Rating and Reviews | Availability is a neutral `<Confirm>` chip |
| `/products/payment-screening` | Deleted | Needs a 301 to `/products/aml-screening`; see Shared changes needed |

Every product page has:
- a hero with the product's SVG illustration
- the examiner question (flagged for compliance review)
- an isometric line diagram (`IsoSteps`) showing how it works
- two or three portal views in a `BrowserFrame`, each marked "Illustrative data"
- a request and response for engineers, taken from the docs
- WhatWeDo, related reading and CtaBand
- `SoftwareApplication` JSON-LD

## Components

- `src/components/portal/`: these views take clean props and do not depend on any page. Fixtures are fictional; customers appear only as "Customer ending NNNN".
  - AlertQueue, CaseView, EvidencePack, CustomerRecord, WatchlistHits, VerificationHistory, ReviewSchedule
- `src/components/illustrations/`: the Decision Gate hero, the four product illustrations ported from the handoff SVGs, IsoSteps and IdentityCard.
  - The Decision Gate loops through CLEAR, FLAGGED, HELD_FOR_REVIEW and BLOCKED.
  - It pauses when off-screen or in a hidden tab.
  - Under reduced motion it shows the final state.
  - Its size is fixed by the viewBox, so it causes no layout shift.
- `src/components/home/`: FourDates (the today marker is computed on the server), GapDiagram, EightRequirements (a keyboard tablist), ProductPlates and DecisionTheatre (fires 'Decision Demo Interacted').
- `src/components/product/`: `api-samples.ts` is the single source for every API sample. Also CodeSample, ProductHero, ExaminerQuestion, RelatedReading, DocsLink, VerificationJourney and `what-we-do.ts`.
- Removed:
  - HeroSwirl, LiveStrip and the latency claim
  - BusinessModelTabs
  - CodePanel and PipelineInfographic
  - the old per-route CSS

## API accuracy (D3)

The samples follow the published reference at `API_DOCS_URL` and its OpenAPI 3.1 spec. Copies were fetched to scratch, outside the repo.

- **Envelope:** `POST /v1/transactions` uses `source_format`, `transaction`, `customer` and `counterparty`. Amounts are in naira (major units) and requests carry an `Idempotency-Key`.
- **Response fields:** they match the `ScreeningResult` schema.
  - `decision` is one of CLEAR / FLAGGED / HELD_FOR_REVIEW / BLOCKED, which matches the brief.
  - `system_action` is COMPLETE / HOLD_UNTIL_CLEARED / REJECT.
- **Auth:** OAuth client credentials. Secrets are shown only as environment variables; the docs' example secret is not reproduced.
- **Screenings** returns ALLOW / REVIEW / BLOCK in the docs. Those values appear only inside code samples, never in prose. Raised as question 10.
- **Omitted:** `legacy_decision`, which is deprecated (question 11).
- **Kept:** `latency_ms`, because the schema requires it (question 12).
- **Docs links** go only through `API_DOCS_URL`, with the event 'Docs Link Clicked'.

## Checks

- `npx tsc --noEmit`: clean.
- `npx eslint` on every owned path: clean.
- `npm run build`: exit 0. All six routes are static; `/` revalidates hourly.
- Screenshots: `node scripts/shots.mjs home-products …` covered the six routes at 390, 768 and 1440 px, with reduced motion. Result: no overflow or HTTP errors.
  - I reviewed crops of every page.
  - A separate check at 390 px found no element outside the viewport except code inside scrollable `<pre>` blocks and tables inside `fg-table-wrap`.
- Lighthouse, mobile:

  | Route | Performance | Accessibility | LCP | CLS | TBT |
  |---|---|---|---|---|---|
  | `/` | 92 | 97 | 3.4 s | 0 | 20 ms |
  | `/products/transaction-monitoring` | 93 | 97 | 3.2 s | 0 | 20 ms |

  - LCP misses the 2.5 s target. The LCP element is the hero lead paragraph, which is text, and its delay is render delay, not load time.
  - The baseline is shared: the old site measured 4.1 s on home, and the blog article measured 3.1 s.
  - That baseline comes from six render-blocking CSS chunks plus the JS loaded by the layout (≈130 KB). The Lora italic font is also not preloaded.
  - The remaining accessibility failure is the Footer's giant wordmark (contrast 1.26). Both points are under Shared changes needed.

## Fixed after reviewing screenshots

- Code panels fell back to the UA monospace font; they now inherit the panel font.
- The evidence pack, the alert queue and the review dates overflowed or clipped at 390 px.
- The timeline's today marker was wrong on mobile.
- Product plates were cramped on mobile.
- `.splitEven` had no grid, so some sections were single-column at 1440 px.
- The Decision Gate plates were too dark and its posts were hidden.
- Related reading had a double rule.
- The code stacks were 2 px too wide.
- The last label in the record chain failed contrast (4.44).

## Not done, and why

- LCP is not under 2.5 s, because the cause is in shared layout files (see above).
- Seven facts are still missing and show as `<Confirm>` chips. They are among the 20 questions in `docs/rebuild/questions-home-products.md`.
