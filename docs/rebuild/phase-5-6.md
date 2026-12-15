# Phases 5 and 6: solutions, hub, campaign, trust and commercial pages

Branch `rebuild/pages`, from 6e04954 (Phase 2 foundation).

## Routes

| Route | What it is | Notes |
| --- | --- | --- |
| `/solutions` | Typographic index of the six segments | Server-rendered; old client switcher (`ModelSwitcher`) removed |
| `/solutions/[segment]` × 6 | Three failure patterns, the rules that answer them, an illustrative portal view, two related reads, CTA | `generateStaticParams`, `dynamicParams = false`, unique metadata, breadcrumb JSON-LD. **Needs the six `/solutions/<x>` → `/solutions#hash` redirects removed from `next.config.ts` before they can be reached.** |
| `/baseline-standards` | The hub (main SEO target) | Countdown chip, live days figure (`revalidate = 3600`), four dates, eight areas with typical owner, coverage map (port of `Info2.dc.html`), What we do / what stays with you, reading path to all ten episodes and the series hub, checklist form, sources |
| `/baseline-ready` | Checklist landing page | Route group `(app)/(landing)`: logo, no nav, small legal footer. Four fields, success shows check-confirm animation and the PDF download |
| `/baseline-ready/checklist` | Print-styled A4 checklist | `noindex`; printed to `public/downloads/baseline-ready-checklist.pdf` by `scripts/build-checklist-pdf.mjs` |
| `/founding-partners` | Campaign page, section by section from the campaign doc | Seats from `FOUNDING_PARTNERS`; visuals rebuilt in SVG/HTML; no commercial terms on the page |
| `/sandbox` | Sandbox request (email, company, role) | Success explains next steps; timing is a `{{CONFIRM}}` |
| `/about`, `/security`, `/pricing` | Trust and commercial pages | Unknowns are `{{CONFIRM}}`; `Pricing Viewed` fires on mount |
| `/demo`, `/thank-you` | Demo form with `?intent=` preselected; success goes to `/thank-you` (noindex) with the booking link | `/api/demo` now carries intent, volume band and UTM, and logs a server-side count |
| `/contact` | Routes by need | Raw calendar link removed |
| `/privacy`, `/terms`, `/cookie-policy`, `/cookie-settings` | Restyled, content unchanged | Shared `src/components/legal/Legal.module.css` |
| `/partners`, `/case-studies` | noindex | Case studies: every example labelled illustrative; invented figures removed |

## Regenerating the checklist PDF

```
npm run build
npx next start -p 4403          # in one terminal
node scripts/build-checklist-pdf.mjs --base=http://localhost:4403
```

It writes `public/downloads/baseline-ready-checklist.pdf` and fails if the content no longer fits one A4 page. Commit the PDF.

## Env vars

No new ones beyond `src/lib/leads.ts`: `HUBSPOT_CHECKLIST_FORM_ID`, `HUBSPOT_SANDBOX_FORM_ID`, `HUBSPOT_FOUNDING_PARTNERS_FORM_ID`, plus the existing `NEXT_PUBLIC_HUBSPOT_PORTAL_ID` and `NEXT_PUBLIC_HUBSPOT_FORM_ID` for the demo form. HubSpot needs `demo_intent` and `monthly_volume_band` contact properties if those should be stored as fields.

Compliance lines: `docs/compliance/pages.md`. Questions for Genesis: `docs/rebuild/questions-pages.md`.
