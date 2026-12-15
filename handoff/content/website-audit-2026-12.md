# Fintegrity website audit

Dec 14, 2026 · @Genesis Enwenyeokwu

## Verdict

The site explains the core idea well and looks credible on desktop, but it undersells the product and gives a ready buyer too little reason to act now. It describes a narrower, earlier-stage product than the one you run today, it does not name the CBN Baseline Standards on the homepage, and it shows no people, customers or prices.

The design and the central message are assets. "One call before money moves. A decision you can prove." is clear in ten seconds, and the interactive decision demo is the best thing on the site. The problems are proof, urgency and consistency, plus a few real defects.

| Lens | Score (of 5) | Why |
| --- | --- | --- |
| UX and visual design | 3.5 | Calm, distinctive desktop design. Mobile hero overflows, the Developer link fails, and a floating cookie button covers content. |
| Product understanding | 3 | The decision model lands fast. The site, the API docs and the live product disagree on endpoint, products and maturity. |
| Brand positioning | 3.5 | A sharp line and a consistent voice. No named founders, no registration number, and three competing descriptions of what Fintegrity is. |
| Market fit as shown | 2.5 | The segments match your ICP. The mandate that creates the demand is missing from the homepage, and rivals claim fuller coverage of it. |
| Visitor conversion | 2 | Every call to action leads to one six-field demo form. There is no proof, no price and no lower-commitment step. |
| Growth pull | 2 | Thirteen good posts, then nothing since 15 July 2026. No lead capture, a stub partners page, and segment content that search engines cannot index separately. |

Scores are my judgement from the review, not measured data.

### Five fixes that matter most

1. **Repair the Developer link.** The main navigation points to `www.api.getfintegrity.com`, which does not load. The working docs are at `api.dev.getfintegrity.com/docs`.
2. **Lead with the Baseline Standards and their dates.** Your own principle is that regulatory urgency converts faster than product. The homepage cites a 2024 BVN and NIN directive and NFIU thresholds instead.
3. **Bring the site up to the product.** Say it is live in production, show all four products, and use the real endpoint and decision names.
4. **Add proof and faces.** Name the founders, show the RC number, publish security specifics and one design-partner story.
5. **Add a second way to convert.** Offer sandbox access or a readiness checklist for visitors who are not ready for a call.

## Product understanding

A first-time visitor understands what Fintegrity does within one screen, but cannot tell whether it is real, who uses it, what it costs or how to try it.

### What lands

- **The mechanism.** One synchronous call before a debit or credit returns a decision, the reasons and an evidence reference.
- **The four states.** CLEAR, FLAGGED, HELD and BLOCKED appear in the hero and repeat through the page.
- **The boundary.** "We decide. Your system moves the money." answers the payment-processor question before it is asked.
- **The demo.** Three scripted transactions show a request, a response and a rule trace. It teaches the product better than any paragraph on the site.

### Questions the site leaves open

- Is this in production or still a sandbox?
- Who is using it, and who built it?
- Does it cover everything the CBN now requires, or only monitoring?
- What does it cost, even roughly, and in which currency?
- How does a developer get a key without sitting through a call?

### Where the site and the product disagree

These gaps matter more for a compliance product than for most. A buyer who sells "defensible" will check whether your own details are consistent.

| Topic | Marketing site | API docs or live product |
| --- | --- | --- |
| Decision endpoint | `POST /v1/decide` with a bearer key | Docs list `POST /v1/transactions` and `POST /oauth/token`. No `/v1/decide`. |
| Held state | `HELD` on the homepage | `HELD_FOR_REVIEW` on product pages, the meta description and the docs |
| Maturity | "decisions evidenced in sandbox", "active development", "early-stage" | Transaction monitoring has been live in production since November 2026 |
| Product range | Transaction Monitoring, Payment Screening, Customer Lifecycle marked "Soon" | The portal has four products, and the docs expose `/v1/verifications` and `/v1/screenings` |
| Hostnames | Samples call `api.dev`; the nav links to `www.api` | Docs mention dev, staging and a `QA` environment without explaining them |
| Evidence reference | `evd_b91f4a72c` on feature cards | A UUID in every sample response |
| Amounts | `45000000` shown beside ₦450,000 with no kobo label on product pages | The homepage demo does label kobo |
| Timestamps | `14:37:11Z` in the response | "14:37 WAT" on the evidence card, which is an hour apart |
| FLAGGED action | Sample returns `["PROCEED"]` | The state table says PROCEED plus a case |
| Use cases | Four tabs on the homepage, five in the desktop menu | Six on the Solutions page and in the mobile menu |
| Pricing modules | Screening and the rules engine are listed as add-ons | Both are also listed inside the Growth plan |
| Case outcome | "SAR filed" | Nigerian filings to the NFIU are STRs |

### The hero counter

The "decisions evidenced in sandbox" number is animated in the browser. It climbed to 128,491 during one visit, then showed 128,417 after a reload. A compliance buyer who notices will read it as decoration. Replace it with a real production figure, or a static claim you can evidence.

## UX audit

The desktop experience is polished and easy to follow; the defects sit in the navigation, on mobile and in first-load speed.

### What works

- **Visual identity.** Navy, emerald and a serif display face read as serious without looking like a bank. It does not look templated.
- **Hierarchy.** One idea per section, short headings, generous spacing. The homepage runs problem, capabilities, demo, segments, boundary, offer.
- **Show, then tell.** The decision demo, rule names and state chips make an abstract product concrete.
- **Demo page framing.** It says what happens on the call, how long it takes and who the visitor will speak to.
- **Consent.** The cookie banner offers "Reject non-essential" at equal weight to "Accept all".
- **Basics.** Canonical tag, Open Graph image, Organization and BlogPosting structured data, and a working mobile menu are all present.

### Fix first

| Issue | Where | Fix |
| --- | --- | --- |
| Developer link does not load | Main navigation, every page | Point it to the docs host that resolves, and drop the `www.` prefix |
| Hero overflows on phones | Homepage at 390px wide: the page is 430px wide, the headline touches the left edge and the sub-headline is clipped | Restore side padding on the hero container and remove the horizontal overflow |
| Slow first paint | Homepage, one desktop load: first byte 1.0s, largest paint 7.7s, full load 5.4s | Confirm with PageSpeed Insights, then look at the hero graphic and font loading |
| Stub page in the footer | Partners page says content is coming soon | Publish a short programme page or remove the link |

### Fix next

| Issue | Where | Fix |
| --- | --- | --- |
| Floating "Cookie preferences" button covers content | Footer legal line on desktop; stat chips, code and menu items on mobile | Move it into the footer as a link |
| Translucent sticky header | Body text shows through the menu while scrolling | Make the header opaque or add a stronger blur |
| Code samples clip on phones | Decision demo response: evidence reference and timestamp are cut off | Allow horizontal scroll with a visible cue, or wrap long values |
| Form sits below the explainer on phones | Demo page | Put the form first on small screens, with the three reassurance cards after it |
| Many CTAs, one generic form | "Become a design partner", "Request a quote", "Join the early list", "Security review request" all open the same form | Pass the intent in the link and preselect it on the form |
| Two booking routes | Demo form on most pages; a direct Google Calendar link on Contact | Choose one flow so bookings can be counted in one place |

### Polish

- "See a decision happen." sits flush against its buttons on desktop. Add spacing.
- On mobile, 32 of 42 visible links and buttons are under 40px tall. Raise tap targets to about 44px.
- Twenty-nine text elements on the homepage render below 12px. Most are code labels; check them for legibility.
- The Solutions headline says six threat models while the desktop menu lists five.
- Blog posts show "Fintegrity Team" with no named author or reviewer.

### Page by page

| Page | Strongest element | Main gap |
| --- | --- | --- |
| Home | Hero line and decision demo | No mandate, no proof, no people, animated counter |
| Transaction Monitoring | Pipeline, rule library and case flow in one read | "For financial institutions" headline is broader than your ICP; no screenshot of the analyst screen |
| Decision API | Clear state-to-action table | Endpoint and auth differ from the docs; sandbox access only through a call |
| Payment Screening | Five-field screening is a real differentiator | PEP and adverse-media sources unnamed; list sync shows a time but no date |
| Customer Lifecycle | Good outline of onboarding to review | Marked "Soon" although verification and screening exist in the portal and docs |
| Solutions | Six segments with their own failure patterns and rules | Tabs share one URL, so no segment page can rank or be linked in outreach |
| Pricing | Honest about what drives cost | No number, no currency, no worked example |
| Demo | Sets expectations well | No calendar step, no response time, nothing about what follows submission |
| About | Clear problem statement and values | No founder, team, RC number or advisers |
| Security | Candid that ISO 27001 is a roadmap item | No hosting region, NDPA position, sub-processors, status link or test evidence |
| Blog | Thirteen substantive posts on the right topics | Last post 15 July 2026; no email field on post pages |
| Contact | Simple and direct | One shared inbox for sales, press, support and security reports |
| Partners | None | Placeholder |

## Brand positioning

Fintegrity has a distinctive point of view and voice, but the brand is anonymous and describes itself in too many ways.

### Strengths to keep

- **The line.** "We don't sell checks. We sell defensible compliance decisions." separates you from KYC vendors in one breath.
- **The category idea.** A decision and evidence layer that sits above the rails is easy to picture and hard for a suite vendor to claim.
- **The voice.** Precise, calm and specific. Rule names, state names and latency figures sound like people who have built payments.
- **Restraint.** "Aligning with ISO 27001", "not legal advice" and "your responsibility" on four of the twelve standards build more trust than a badge would.

### Gaps

**Four descriptions compete.** The hero says "compliance brain behind your money flows". The page title says "compliance decision and evidence layer". The footer says "embedded compliance decisioning". The product page says "real-time AML transaction monitoring". Buyers search for the last one. Lead with the category people already look for, and use "decision and evidence layer" as the reason you are different.

**The voice speaks to engineers; the buyer is compliance.** Your project document names the head of compliance as primary buyer and champion. The site leads with JSON, P99 and idempotency. No page shows the case queue, an evidence pack or an examiner request. Add a compliance-officer route through the site with screenshots of the analyst portal.

**Nobody is behind it.** No founder is named anywhere, though "Talk to the founder" appears as a button. The RC number is absent. In a trust sale, anonymity reads as risk. Your operating background and Daniel's payments track record are the strongest credibility you have at this stage.

**Nigeria or Africa.** The title and footer say African fintechs. The badge, the regulation and the About page say Nigeria. Say Nigeria first and treat other markets as a later chapter.

**The language signals pre-product.** "Design partner", "sandbox" and "active development" were accurate in mid-2026. With monitoring live, they now understate you. Keep the design-partner offer, but frame it as early-customer terms on a live product.

**The responsibility split is implicit.** "Technology provider, not MLRO" is a core principle, and the Baseline Standards post applies it well. Put a short "what we do, what stays with you" table on the product pages. Compliance buyers want that boundary in writing.

### A sharper statement

For CBN-regulated fintechs that must evidence automated AML controls, Fintegrity is the real-time decision and evidence layer. It checks every transaction before money moves and leaves a record an examiner can follow. Unlike KYC vendors and bank-grade AML suites, it enforces the outcome in the payment path and explains every decision with versioned rules.

### Hero options to test

| Option | Headline | Supporting line |
| --- | --- | --- |
| Outcome-led | Prove every transaction was checked. | Real-time AML monitoring and screening for CBN-regulated fintechs. One call before money moves. |
| Mandate-led | Meet the CBN Baseline Standards before your deadline. | Automated monitoring, screening and evidence in one API, live in days. |
| Current, tightened | The compliance brain behind your money flows. | Real-time AML decisions for Nigerian fintechs, with the evidence regulators ask for. |

Any mandate wording needs your compliance review before it goes live.

## Market fit

The market is moving toward Fintegrity, but the site does not connect the product to the mandate that is creating the demand, and local rivals are already claiming that ground.

### The demand trigger is missing from the homepage

The CBN issued its Baseline Standards for Automated AML Solutions on 10 March 2026. Per [KPMG's summary](https://kpmg.com/ng/en/insights/2026/10/cbn-automated-aml-solutions-baseline-standards.html), roadmaps were due by 10 June 2026, banks must finish by 10 September 2027, and other financial institutions by 10 March 2028. Your ICP sits in the last group, which leaves about 15 months.

The homepage's "Why now" section does not mention the Standards. It cites a 2024 BVN and NIN directive, NFIU reporting thresholds and a general expectation of real-time monitoring. Your Baseline Standards post, published five days after the circular, has no deadline dates in it.

Verify the dates against the CBN circular itself before publishing them.

### The mandate is broader than the product shown

The Standards describe an integrated solution: customer due diligence, sanctions and PEP screening, risk profiling, transaction monitoring, case management and regulatory reporting. Your blog post says Fintegrity addresses six of the twelve standards and leaves four with the customer. Two, covering CDD and EDD, are discussed but not claimed.

A buyer comparing vendors will ask who covers the most with the fewest contracts. The site shows two live products. The portal has four. Showing all four, with an honest coverage map, closes much of that gap without any new build.

### What rivals claim in public

| Vendor | Public claim | Proof shown | Sources |
| --- | --- | --- | --- |
| Youverify | Fraud and AML on one platform, with a "CBN Baseline report" export | 1,400+ businesses, SOC 2 Type II and ISO 27001, a "Get Started" link into its app | [Youverify Nigeria](https://youverify.co/en/ng) |
| Smartcomply (Adhere) | Monitoring, KYC, screening and reporting built for African markets | 100+ businesses and over $1bn monitored each month | [allAfrica, May 2026](https://allafrica.com/stories/202605290013.html) |
| Regfyl | Onboarding, monitoring, fraud prevention and regulatory filing in one platform | $1.1m pre-seed; about 20 businesses in 2024, with Cowrywise, VFD Bank and PiggyVest named | [TechCabal, Sept 2024](https://techcabal.com/2024/09/17/regfyl-raises-1-1million-pre-seed/) |
| ComplyAdvantage | Global screening and monitoring, now publishing guidance on the CBN Standards | International brand and data assets | [FinTech Global](https://fintech.global/?p=239381) |

These are the vendors' own claims as reported, not verified figures.

### Where Fintegrity is different

- **Enforcement in the payment path.** Most rivals describe alerts after the fact. You return HOLD or BLOCK before settlement.
- **Evidence written at decision time.** Versioned rules, replay and an append-only record are a design choice, not a report bolted on.
- **Explainable by default.** Rivals lead with "AI-powered". The FinTech Global piece reports that the CBN does not treat AI alone as proof of compliance and expects auditable, explainable decisions. That is your position already; say it.
- **Built for small compliance teams.** One to three people, not a bank's financial-crime unit.

### ICP match

The homepage tabs match your Tier 1 segments: wallets, PSPs, remittance and lenders. The menu and Solutions page add banks, microfinance and crypto, which your plan treats as Tier 2. The monitoring page headline says "for financial institutions".

Keep a banks page for the consultant-led channel, but keep the headline promise for fintechs. A site that tries to speak to a tier-one bank and a 20-person wallet at once persuades neither.

### Price fit

Your differentiator is pricing for mid-tier fintechs, yet the pricing page shows no figure and no currency. Your working assumption is $299 to $899 a month. TechCabal reported Regfyl at ₦2 million a year plus per-use fees in 2024, roughly $1,220 at the time.

That is a 2024 figure for a different scope, so treat it as a prompt to test, not a benchmark. It does suggest the assumption needs validating with prospects before it reaches the site. With billing moving to plans, prepaid balances and per-call charging, the pricing page can show a starting price or a worked example in naira.

### Demand you are not yet capturing

A prospect has asked for identity verification as a service across several regions. The site has no verification page, and Customer Lifecycle is still marked "Soon".

## Conversion audit

The site has one conversion path, a six-field demo request, and asks for that commitment before it has shown proof, price or people.

### The path today

Every call to action ends at the same form: Book a demo, Request a quote, Talk to us, Become a design partner, Book a conversation, Join the early list and Security review request. The only alternatives are an email link and LinkedIn.

A visitor who is interested but not ready for a call has nothing to do except leave. For a considered purchase with several stakeholders, most first visits are of that kind.

### The demo page

It is the best-framed page on the site. It promises a 30-minute call with a founder or senior engineer, no slide deck, and a walkthrough on transaction shapes like the visitor's own.

Four things hold it back:

- **No scheduling step.** The visitor submits and waits. A calendar on the confirmation screen turns a request into a booked meeting.
- **No response promise.** State when they will hear back, in hours.
- **Qualifying fields are mandatory.** Role and monthly volume help you, not the visitor. Keep them, but explain that they shape the demo.
- **Lost intent.** A design-partner applicant, a pricing enquiry and a waitlist signup all arrive looking identical.

I did not submit the form, so the confirmation screen and follow-up email are untested.

### What a buyer looks for, and what the site shows

| Buyer check | On the site today |
| --- | --- |
| Who else uses this | No logos, names, counts or quotes. "A small group of Nigerian fintechs." |
| Who is behind it | No founder, team or adviser named |
| Is the company real | "Registered in Nigeria" with no RC number or street address |
| Is it live | Sandbox and active-development language only |
| Will it pass our security review | TLS, role-based access and MFA stated; no hosting region, NDPA position, sub-processor list, uptime figure or test summary |
| Where does screening data come from | Sanctions lists named; PEP and adverse-media sources not named |
| What will it cost | "Custom" on all three plans |
| Can engineering try it | Docs are public, but credentials require a call |

### Offers that would convert the not-yet-ready visitor

1. **Baseline Standards readiness checklist.** A short self-assessment against the twelve areas, with what Fintegrity covers and what stays with the institution. Gate it lightly with a work email.
2. **Sandbox access request.** Email, company and role in return for sandbox credentials and the five-minute quickstart your docs already promise.
3. **Sample evidence pack.** A downloadable example of what an examiner would receive. It is the most persuasive artefact you can show a head of compliance.
4. **Newsletter on every post.** The subscribe block is on the blog index only. Post pages have no email field.

### Order of work

1. Add founders, RC number and a production statement. These cost nothing and lift every other page.
2. Add the calendar step and response time to the demo flow.
3. Launch one secondary offer, starting with the readiness checklist.
4. Show a starting price or a worked example.
5. Carry intent from each button into the form.

### Measurement

Google Tag Manager now carries a live container ID, and analytics is consent-gated. Visitors who reject cookies will not be counted, so record form submissions on the server as well.

Track these as separate events: demo form started, demo form submitted, meeting booked, decision demo used, docs link clicked, pricing viewed and checklist downloaded. Route all bookings through one flow, or the Google Calendar link on Contact will keep bypassing the count.

I had no access to analytics, so these findings come from reading and using the site, not from visitor data.

## Growth levers

The strongest pull available is to own the Baseline Standards topic for fintechs, then give visitors something to take before they are ready to talk.

| Rank | Lever | Why it pulls | First step |
| --- | --- | --- | --- |
| 1 | Baseline Standards hub | Every regulated institution is searching this now. Youverify, Smartcomply, ComplyAdvantage and KPMG are publishing on it. | One page with the dates, the twelve areas, your coverage map and the checklist download |
| 2 | Restart publishing | Thirteen posts, none since 15 July 2026. The quiet spans five months of the compliance window. | Two posts a month with a named author and a named compliance reviewer |
| 3 | Founder-led distribution | Your plan ranks founder outreach first, and you already run a weekly LinkedIn series. | Turn each post into a founder post that links to the hub |
| 4 | Sandbox as a front door | The docs are polished and promise a first call in five minutes. Engineers cannot get in without a meeting. | A "Get sandbox access" request form beside "Book a demo" |
| 5 | Evidence pack sample | It shows the outcome a head of compliance is buying. No rival leads with it. | Publish one redacted pack and link it from the homepage |
| 6 | Segment landing pages | Six segments share one URL, so none can rank for "transaction monitoring for IMTOs" or be sent in outreach. | Give each segment its own page, starting with wallets, PSPs and remittance |
| 7 | Partner channel | You sell to banks through a consultant and are approaching an advisory firm. The partners page is a placeholder. | One page with referral terms and a co-branded readiness assessment |
| 8 | Proof loop | Design partners are the only source of logos and numbers at this stage. | One anonymised story now, with named permission written into partner terms |
| 9 | Verification page | A prospect is asking for it and the API already exposes it. | A product page with coverage by country and a waitlist for regions not yet live |

### Notes on the top three

**The hub is the centre of the site, not a blog post.** Link it from the hero badge, the "Why now" section and every product page. Your existing post is a good base. Add the dates, a one-page summary and a per-standard table of who is responsible.

**Named authors matter here.** Compliance readers judge the writer. A byline with relevant experience, plus "reviewed by" a compliance professional, does more than another thousand words.

**Comparison content is open ground.** Youverify publishes head-to-head pages against other vendors. Your build-versus-buy post is the only comparison on the site. "Decision layer versus AML suite" and "rules versus AI for an examiner" would fit your position.

### One wording risk

The monitoring page says Fintegrity "works with" Mono, Flutterwave, Paystack and NIBSS. That reads as partnership. If it means compatibility, say "sits above any rails, including" so nobody infers an endorsement.

## SEO and search visibility

The site's technical setup is mostly sound, but it is close to invisible in search. getfintegrity.com did not appear in any of six searches I ran, including a search for its own name and a `site:` search.

The search tool I used is not Google, so treat this as a strong warning sign rather than a final verdict. Google Search Console will give the real picture, and setting it up is the first task below.

The hub, segment pages and publishing rhythm in Growth levers are also the core of the SEO plan. This section covers what makes them rank.

### Where you stand today

| Search | What showed up instead | Fintegrity |
| --- | --- | --- |
| Fintegrity | A US investment adviser named Fintegrity, plus Fintegra, FIntegrate and other look-alikes | Not shown |
| site:getfintegrity.com | Unrelated pages | No pages returned |
| Fintegrity compliance Nigeria transaction monitoring | Nairametrics, KPMG, Dojah, Youverify, OPay coverage | Not shown |
| AML transaction monitoring software Nigeria fintech | Smartcomply news, ThetaRay, Dojah, Youverify, Tookitaki | Not shown |
| CBN baseline standards automated AML solutions | KPMG, BusinessDay, law-firm explainers, TechCabal | Not shown |
| transaction monitoring rules digital wallet Nigeria | CBN regulations, Youverify's mobile-money guide | Not shown, though you have a post on exactly this |

### Why the site is not ranking

1. **The name is shared.** At least five firms use a Fintegr- name, and one owns fintegrity.com. Search engines need consistent signals to know which Fintegrity is meant.
2. **Few or no other sites link to you.** The news and legal commentary on the Standards quotes Smartcomply, Dojah and Youverify. None of it mentions Fintegrity.
3. **Indexing is unconfirmed.** A new domain with no links can sit partly unindexed for months. Search Console will show this.
4. **Publishing stopped in July.** Youverify kept publishing segment-specific CBN guides, for banks, PSPs and mobile money operators, with named authors.
5. **Key pages target words nobody searches.** "Compliance decision and evidence layer" describes you well, but buyers search "AML transaction monitoring software".

### Technical health

| Check | Finding | Fix |
| --- | --- | --- |
| Case studies page | `/case-studies` is in the sitemap and indexable but not linked from the main pages. It describes "a Tier-2 Nigerian commercial bank" running in production, with no label. Your project notes describe these as anonymised illustrative examples. | Label every example as illustrative, or set the page to `noindex` and remove it from the sitemap until you have real, approved stories. Treat this as urgent. |
| Docs canonical | The docs page names `api.getfintegrity.com/docs` as its canonical address. That host could not be reached from here, and the menu links to a third address. | Serve the docs from one working host, ideally `docs.getfintegrity.com`, and point the canonical and the menu there. |
| Page titles | Transaction Monitoring and Decision API end "— Fintegrity — Fintegrity". Solutions, About, Pricing, Security and Contact use 18 to 22 character titles such as "Solutions — Fintegrity". | Fix the title template so the brand appears once, then use the rewrites below. |
| Homepage title and description | The title says "African fintechs" and contains neither "AML" nor "Nigeria". The description runs to 287 characters, so search results cut it off at around 155. | Rewrite both around the main search terms. |
| Share previews | Pricing, Payment Screening and the product pages reuse the homepage's `og:title`. Links shared on LinkedIn or WhatsApp all look the same. | Give every page its own social title and image. |
| Solutions page | The page's HTML holds 104 words. The copy for each segment loads only after a tab is clicked, all on one address. | Give each segment its own page with the copy in the HTML. |
| Structured data | Organization and WebSite markup are on the homepage, and BreadcrumbList and BlogPosting markup on posts. Product pages have none, and post authors are listed as "Fintegrity Team". | Add SoftwareApplication markup to product pages and Person authors to posts. Add RC number and founders to the Organization markup. |
| Thin pages | Demo has 139 words, Customer Lifecycle 170, Partners 35, Decision API 393 and Home 483. | Expand the product pages. Set Partners to `noindex` until it has content. |
| Sitemap dates | Every static page carries the same 20 August 2026 build timestamp. | Use real last-edited dates, so search engines recrawl what changed. |
| Old URLs | `/blog/allow-review-block-compliance-decisions` keeps the retired ALLOW/REVIEW/BLOCK terms, and `/blog/cbnaml-baseline-standards` is missing a hyphen. | Low priority. If you change them, add permanent redirects. |
| Speed | One desktop load took 7.7 seconds to show the largest element. Page speed is a ranking factor. | Measure in PageSpeed Insights and fix the hero first. |
| Working well | robots.txt allows crawling, blocks `/api/` and `/thank-you`, and lists the sitemap. All 29 sitemap pages return 200, point to themselves as canonical, carry one H1 and have meta descriptions. Unknown pages return a proper 404. | Keep it this way. |

### Keyword plan

I had no keyword tool, so these clusters come from the searches above and from what rivals target. Check monthly volumes in Google Keyword Planner and Search Console before committing.

| Cluster | Example searches | Target page | Buyer intent |
| --- | --- | --- | --- |
| Mandate | CBN baseline standards automated AML; CBN AML deadline fintechs; baseline standards checklist | Baseline Standards hub | High and time-bound |
| Category | AML transaction monitoring software Nigeria; real-time transaction monitoring API | Transaction Monitoring | High |
| Screening | sanctions screening API Nigeria; PEP screening Nigeria; Nigeria sanctions list | Payment Screening | High |
| Segment | AML compliance for PSPs Nigeria; IMTO AML compliance; wallet KYC tier limits CBN | One page per segment | Medium to high |
| How-to | how to file an STR with the NFIU; CTR threshold Nigeria | Blog, after compliance review | Early research |
| Comparison | Youverify alternative; build or buy AML monitoring | Comparison pages | High |
| Developer | transaction monitoring API documentation | Docs | Evaluation |
| Brand | Fintegrity Nigeria; Fintegrity AML | Home and About | Navigational |

### Title rewrites

| Page | Current title | Proposed title |
| --- | --- | --- |
| Home | Fintegrity — the compliance decision and evidence layer for African fintechs | Real-time AML Monitoring for Nigerian Fintechs \| Fintegrity |
| Transaction Monitoring | Transaction monitoring — Fintegrity — Fintegrity | AML Transaction Monitoring Software for Nigeria \| Fintegrity |
| Decision API | Compliance Decision API — Fintegrity — Fintegrity | Compliance Decision API: Real-time AML Checks \| Fintegrity |
| Payment Screening | Payment Screening — Fintegrity | Sanctions and PEP Payment Screening, Nigeria \| Fintegrity |
| Solutions | Solutions — Fintegrity | AML Compliance for Wallets, PSPs and IMTOs \| Fintegrity |
| Pricing | Pricing — Fintegrity | AML Monitoring Pricing for Fintechs \| Fintegrity |
| Security | Security — Fintegrity | Security and Data Protection \| Fintegrity |

Each proposed title is under 60 characters, so search results show it in full.

### Building authority off the site

- **Fix the name problem.** Use "Fintegrity Technologies" and the Lagos location the same way on LinkedIn, Crunchbase, CB Insights and review sites. Link them all from the Organization markup.
- **Get listed where buyers compare.** Claim profiles on G2 and Capterra, and join Nigerian fintech association directories.
- **Earn press on the Standards.** Nairametrics, BusinessDay and TechCabal carry vendor and expert commentary on this topic. Offer a founder op-ed or a short data piece from production decisions.
- **Co-publish with partners.** Your bank consultant and the compliance advisory firm you are approaching can co-author a readiness guide that links to you.
- **Use accelerator and event pages.** Accelerator portfolio pages and speaker pages pass trust to a young domain.

### AI answer engines

Buyers increasingly ask ChatGPT, Claude or Perplexity which vendors help with the CBN Standards. These tools favour pages that answer plainly and that other sites cite. The same work helps: clear definitions, comparison tables, a short FAQ on the hub page, and the same company facts everywhere.

### Measurement

- Verify the domain in Google Search Console and Bing Webmaster Tools, and submit the sitemap.
- Check how many of the 29 pages are indexed, and which searches already show you.
- Track 15 target searches monthly, plus impressions, clicks and referring domains.
- Tie organic visits to the demo and checklist events in the conversion section.

As a rough guide, a new domain usually needs three to six months to rank for category terms like "AML transaction monitoring software". Narrow regulatory and segment searches can move sooner.

### Order of work

1. **This week:** label or `noindex` the case studies, verify Search Console and Bing, submit the sitemap, fix the duplicate-brand title template, and fix the docs host and canonical.
2. **Weeks two to four:** apply the title and description rewrites, give each page its own social preview, add structured data, and set Partners to `noindex`.
3. **Months two and three:** launch the hub and segment pages, publish twice a month with named authors, claim directory profiles, and pitch one op-ed.
4. **Ongoing:** review Search Console monthly and expand the pages that start getting impressions.

## Action plan

Fix what is broken or inconsistent this week, rebuild the message and the conversion path over the following month, then invest in pull.

### This week: defects and credibility

- [ ] Point the Developer link at the working docs host
- [ ] Fix the mobile hero padding and horizontal overflow
- [ ] Use `HELD_FOR_REVIEW` everywhere, and match the endpoint and auth shown to the docs
- [ ] Replace the animated counter with a real production figure or a static claim
- [ ] Align the evidence reference format, kobo labels and WAT or UTC timestamps in samples
- [ ] Move "Cookie preferences" into the footer and make the sticky header opaque
- [ ] Add founder names, roles and the RC number to About and the footer
- [ ] State a response time on the demo page and add a calendar link to the confirmation
- [ ] Remove or publish the Partners page

### Weeks two to four: message and conversion

- [ ] Rewrite the hero and "Why now" around the Baseline Standards, after compliance review
- [ ] Build the Baseline Standards hub with dates, coverage map and checklist download
- [ ] Update the product menu and pages to the four products in the portal
- [ ] Add a "what we do, what stays with you" table to each product page
- [ ] Add "Get sandbox access" as the secondary CTA across the site
- [ ] Add hosting region, NDPA position, sub-processors and the status link to Security
- [ ] Show a starting price or worked example in naira on Pricing
- [ ] Carry CTA intent into the demo form and unify booking into one flow
- [ ] Put analyst portal screenshots on the homepage and monitoring page
- [ ] Set up the conversion events and server-side form counts

### Months two and three: pull

- [ ] Publish twice a month with named authors and a compliance reviewer
- [ ] Split Solutions into one page per segment
- [ ] Publish a redacted evidence pack and one design-partner story
- [ ] Launch the partner programme page
- [ ] Add a verification product page
- [ ] Run a performance pass and retest on real phones
- [ ] Write two comparison pieces that fit the decision-layer position

### Decisions needed from you

- Which regulatory dates and claims have passed compliance review and can go on the homepage?
- Is the site allowed to say "live in production", and with what figure?
- Will you publish a starting price, and in naira or dollars?
- Can sandbox credentials be issued without a call?

## Method and limits

This is an expert review of the public site on 14 December 2026, not a study of visitor behaviour.

### What was reviewed

- Fifteen pages read in full: Home, Transaction Monitoring, Decision API, Payment Screening, Customer Lifecycle, Solutions, Pricing, Demo, About, Security, Blog index, the Baseline Standards post, Contact, Partners, and the public API docs.
- Home, Solutions, Pricing, Demo, About, Decision API, Transaction Monitoring and one blog post viewed in desktop Chrome at 1512px wide.
- Home, Demo, Pricing and the mobile menu viewed in a 390px frame.
- Compared against the Fintegrity Project Document (March 2026) and current project notes.

### What was not done

- No form was submitted, so confirmation screens and follow-up emails are untested.
- No real phone, Safari or Android test. The 390px view is an emulation.
- Speed is one desktop load from one connection. Treat it as a prompt to measure properly.
- No analytics, search-console or CRM data was available.
- No accessibility audit beyond tap-target and text-size counts.
- Competitor figures are vendors' own claims as reported. Regulatory dates come from KPMG's summary, not the CBN circular.
- Legal pages were not reviewed.

### Sources

- [KPMG Nigeria: CBN Automated AML Solutions Baseline Standards](https://kpmg.com/ng/en/insights/2026/10/cbn-automated-aml-solutions-baseline-standards.html)
- [FinTech Global: How Nigerian firms can meet CBN's AML deadline](https://fintech.global/?p=239381)
- [Youverify Nigeria homepage](https://youverify.co/en/ng)
- [allAfrica: Smartcomply expands to UK with AML platform](https://allafrica.com/stories/202605290013.html)
- [TechCabal: Regfyl raises $1.1 million](https://techcabal.com/2024/09/17/regfyl-raises-1-1million-pre-seed/)
- [Fintegrity API docs](https://api.dev.getfintegrity.com/docs)
- [getfintegrity.com](https://www.getfintegrity.com)
