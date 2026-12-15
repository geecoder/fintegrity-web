# Fintegrity Web

The public website for Fintegrity, www.getfintegrity.com: the real-time decision and evidence layer for CBN-regulated fintechs.

The rebuild brief, content and campaign graphics are in [`handoff/`](handoff/). Phase reports are in [`docs/rebuild/`](docs/rebuild/).

## Stack

- Next.js 16 App Router, React 19, TypeScript (strict), CSS Modules. **Webpack only; never Turbopack.**
- Design tokens in `src/styles/tokens.css`; shared primitives (`fg-*` classes) in `src/app/(app)/globals.css`; components in `src/components/ui/`. See them all at `/styleguide` (not served in production).
- Fonts through `next/font`: Lora (headlines and the italic emerald phrase), Inter (text and figures), JetBrains Mono (labels and code).
- Blog: Baseline Ready series as MDX in `content/blog/*.mdx`; the 13 earlier posts as typed blocks in `src/content/blog/*.ts`.
- One form, Book a demo (`/demo`), posts to HubSpot from the server (`/api/demo`). Sandbox, Founding Partners and verification coverage requests open the same form with the request preselected (`/demo?intent=sandbox|partner|coverage`).
- Hosted on Vercel. No database, no CMS (Payload was removed in December 2026).
- Node 20.18.3 (`.nvmrc`).

## Run it on your computer

You need Node 20 and Google Chrome installed.

```bash
npm ci                 # install exactly what the lockfile lists
npm run dev            # development server on http://localhost:3000
```

To test the production build, which is what visitors get:

```bash
npm run build          # checks placeholders, then builds
npm start              # serves the build on http://localhost:3000
```

You should see the home page with "Prove every transaction was *checked*." and a countdown chip above it.

## Checks

| Command | What it does |
| --- | --- |
| `npm run build` | Runs `scripts/check-placeholders.mjs`, then `next build --webpack`. On Vercel production (`VERCEL_ENV=production`) the build **fails** while any `{{CONFIRM: …}}` placeholder remains in a page that production would serve. |
| `npx tsc --noEmit` | Type check. |
| `npm run lint` | ESLint (flat config in `eslint.config.mjs`). |
| `npm run shots -- <label> --base=http://localhost:3000` | Screenshots every route at 390, 768 and 1440 px into `.shots/<label>/` and reports horizontal overflow. Uses your installed Chrome. |
| `node scripts/render-graphics.mjs` | Re-renders the campaign boards in `handoff/graphics-src/` to PNG. |
| `node scripts/convert-figures.mjs` | Converts blog figures to WebP in `public/blog/baseline-ready/`. |

## Publishing a Baseline Ready article

Each series article is `contentType: regulatory`. While `reviewStatus: pending` it shows on preview deployments with an "Awaiting compliance review" ribbon and is hidden in production (not listed, not in the sitemap, URL returns 404). To publish one, tick its checklist in `docs/BASELINE-READY-GATE.md`, then change one line in its file in `content/blog/` to `reviewStatus: approved` and set the real `publishedAt` date.

## Facts that live in one place

- `src/lib/site.ts`: company name and RC number, founders, the four Baseline Standards dates, Founding Partners seats (change `seatsOpen` as seats fill), products, segments, decision states.
- `src/lib/config.ts`: the one docs URL, contact email, booking link, default share image.
- `src/lib/leads.ts`: which HubSpot form each lead form uses.

## Environment variables (Vercel → Project → Settings → Environment Variables)

| Variable | Used for |
| --- | --- |
| `NEXT_PUBLIC_GTM_ID` | Google Tag Manager (consent-gated) |
| `NEXT_PUBLIC_MIXPANEL_TOKEN`, `NEXT_PUBLIC_MIXPANEL_API_HOST` | Mixpanel (consent-gated) |
| `NEXT_PUBLIC_HUBSPOT_PORTAL_ID` | HubSpot portal |
| `NEXT_PUBLIC_HUBSPOT_FORM_ID` | Book a demo form |
| `NEXT_PUBLIC_POSTHOG_KEY` | PostHog: analytics, session replay, heatmaps, web vitals, feature flags (consent-gated, EU region, proxied through `/ingest`). Dashboards: `POSTHOG_PERSONAL_API_KEY=phx_… node scripts/posthog-setup.mjs` |

If either HubSpot variable is missing, the form still shows its success message, so previews work; nothing reaches HubSpot until both are set. `NEXT_PUBLIC_HUBSPOT_NEWSLETTER_FORM_ID`, `HUBSPOT_PRIVATE_TOKEN`, `HUBSPOT_SANDBOX_FORM_ID`, `HUBSPOT_FOUNDING_PARTNERS_FORM_ID` and `HUBSPOT_VERIFICATION_WAITLIST_FORM_ID` are no longer used. `DATABASE_URI`, `PAYLOAD_SECRET` and the `R2_*` variables are no longer used and can be deleted from Vercel.

Vercel settings: Framework preset Next.js, Node.js version 20.x, build command `npm run build` (the default), install command `npm ci`.

## Rules worth knowing

- Decision states: `CLEAR`, `FLAGGED`, `HELD_FOR_REVIEW`, `BLOCKED` in code; Clear, Flagged, Held for review, Blocked in prose.
- Fintegrity is a technology provider, not an MLRO. Every regulatory claim carries `NEEDS COMPLIANCE REVIEW` in code and is listed in `docs/COMPLIANCE-REVIEW.md`.
- No invented customers, logos, quotes, figures or certifications. Fictional product data appears only inside browser frames captioned "Illustrative data".
- Never name the verification data provider.
- Canonical host: `https://www.getfintegrity.com`.
