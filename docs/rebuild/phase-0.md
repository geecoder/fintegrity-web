## Phase 0 report
Preview: none (the GitHub account on this machine can read the repo but not push; see "Getting it online" in docs/rebuild/HOW-TO-TEST.md)
Built: guardrails, hotfix branch `hotfix/2026-12-14`
New dependencies: playwright (dev) — screenshot and PDF scripts; uses the installed Chrome, no browser download
Checks: build ✔ / tsc ✔ / lint ✔ (flat config; `next lint` no longer exists in Next 16)

### Section 3 findings, checked against commit 317a69e
| # | Result |
| --- | --- |
| R1 | Confirmed. Payload removed on `rebuild/2027` (D1 default). |
| R2 | Confirmed. README rewritten; IMPLEMENTATION_NOTES and DEPLOY moved to docs/archive. |
| R3 | Confirmed. Added `build`, `.nvmrc` 20.18.3, `engines`. **New:** the committed lockfile was out of sync, so `npm ci` failed; re-synced. |
| R4 | Confirmed: www.api.getfintegrity.com does not resolve, api.getfintegrity.com returns 502, docs.getfintegrity.com does not resolve; api.dev.getfintegrity.com/docs loads. Fixed in the hotfix. |
| R5 | Confirmed (128409, +1–4 every 900 ms). Removed in the hotfix. |
| R6 | Confirmed at both places. Fixed in the hotfix. |
| R7 | Confirmed on two product pages. Fixed in the hotfix; template is now `%s | Fintegrity` on the rebuild. |
| R8 | Confirmed. Hotfix: noindex, out of sitemap, every example labelled illustrative. |
| R9 | Confirmed: the docs list `POST /oauth/token` and `POST /v1/transactions`, no `/v1/decide`. All samples rewritten from the docs. |
| R10 | Confirmed. Six segment pages are real pages again. |
| R11 | Confirmed. Sitemap now uses fixed dates per page. |
| R12 | Confirmed. Floating button removed (footer link stays). |
| R13 | **Wider than reported:** every page was 430 px wide at 390 (footer line), plus the blog TOC, lists, decorative washes and missing side gutters on the home hero and articles. All fixed in the hotfix. |
| R14 | Confirmed. `.claude/settings.json` untracked and ignored. |
| R15 | Confirmed. Left unchanged and flagged (D8). |

### Baseline (current production code, mobile Lighthouse, local)
| Page | Performance | Accessibility | LCP |
| --- | --- | --- | --- |
| Home | 82 | 97 | 4.1 s |
| Transaction monitoring | 91 | 96 | 3.4 s |
| Blog post | 94 | 96 | 3.1 s |

Screenshots: `.shots/baseline/` and `.shots/hotfix-after/`.

### Not asked (the session ran without stopping)
Vercel build command, Node version and whether `DATABASE_URI` is set in production: please check in Vercel → Settings (see HOW-TO-TEST.md). Nothing in the site needs `DATABASE_URI` any more.
