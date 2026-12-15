# How to test the rebuilt site

Everything is on the branch `rebuild/2027` in `/Users/genesis/fintegrity-web`. Nothing has been pushed to GitHub, and `main` and the live site are unchanged.

## 1. Start the site on your computer

Open Terminal and paste these lines one at a time:

```bash
cd ~/fintegrity-web
git checkout rebuild/2027
npm ci
npm run build
npm start
```

`npm run build` takes about a minute and ends with a list of pages. `npm start` prints `Ready`. Then open **http://localhost:3000** in your browser. To stop the site, go back to Terminal and press Ctrl+C.

The yellow `{{CONFIRM: …}}` chips are facts only you can supply. They are listed with one-line questions in `docs/rebuild/OPEN-QUESTIONS.md`.

## 2. What to check (on your laptop, and again with the browser narrowed to phone width)

- [ ] **Home:** the countdown chip says how many days are left, the Decision Gate animation plays, and all four products appear in "Eight requirements. *One platform.*"
- [ ] **Product pages:** open each one from the Products menu. Each has the examiner's question, a "how it works" diagram, portal views captioned "Illustrative data", the request and response code, and "What we do, and what stays with you".
- [ ] **Verification** (`/products/verification`): the identity card resolves NIN, BVN and CAC in turn.
- [ ] **Solutions:** all six segment pages open from the Solutions menu.
- [ ] **Baseline Standards hub** (`/baseline-standards`): the days figure, the four dates, the eight areas, the coverage map and the reading path. No checklist anywhere (removed 15 Dec 2026).
- [ ] **Old checklist links** (`/baseline-ready`, `/checklist`, `/baseline-ready/checklist`): each redirects to `/baseline-standards`.
- [ ] **Blog** (`/blog`): the Baseline Ready rail comes first. Open episode 1: it has the cover, the "Awaiting compliance review" ribbon, the live day count, figures and a link to the next episode. Episode 10 has the interactive scorecard.
- [ ] **Founding Partners** (`/founding-partners`): five seats, ninety days; "Apply now" opens the demo form with Founding Partners preselected.
- [ ] **Book a demo** (`/demo?intent=security`): "Security" is preselected; submitting goes to the thank-you page.
- [ ] **Old links still work:** `/products/payment-screening` lands on AML screening; `/solutions/banks` is a real page.
- [ ] **Reading the copy:** anything that sounds like a promise we cannot keep is in `docs/COMPLIANCE-REVIEW.md` for review.

Forms work locally but send nothing to HubSpot until the new form IDs are set in Vercel (see the README).

## 3. Getting it online for a preview link

The GitHub account signed in on this computer (`Fintegrity-tech-group`) can read `geecoder/fintegrity-web` but not push to it. To get a Vercel preview link:

1. **Decide D10 first.** The branch includes the `handoff/` folder (campaign plan, audit, unpublished articles). The repo is public, so pushing makes those public. Make the repo private on GitHub (Settings → General → Danger zone → Change visibility), or ask Claude Code to remove `handoff/` from the branch before pushing.
2. Give `Fintegrity-tech-group` write access to the repo (Settings → Collaborators), or sign in as `geecoder` with `gh auth login`.
3. Then, in Terminal:
   ```bash
   cd ~/fintegrity-web
   git push -u origin rebuild/2027
   git push -u origin hotfix/2026-12-14
   ```
   Vercel builds a preview for each branch and shows the link on GitHub. The preview is not production, so the yellow placeholders and the held articles show there, which is intended.
4. While in Vercel → Project → Settings, check: build command `npm run build`, install command `npm ci`, Node.js 20.x. Delete `DATABASE_URI`, `PAYLOAD_SECRET` and `R2_*` (no longer used), and add the four new HubSpot form IDs.

## 4. The same-day hotfix

The branch `hotfix/2026-12-14` is a small fix against `main` for the live site today: a working docs link, the simulated counter removed, HELD_FOR_REVIEW, single-brand titles, case studies marked illustrative and kept out of search, the floating cookie button removed, and no sideways scrolling on phones. Before and after screenshots are in `.shots/baseline/` and `.shots/hotfix-after/`. It can ship on its own, before the rebuild.
