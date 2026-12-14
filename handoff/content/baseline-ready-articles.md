# Blog articles 1 to 10

Full articles for all 10 episodes, in publishing order, each written to go live once the regulatory facts and product lines are confirmed. Every article follows the same pattern: the question, the gap, what good looks like, how Fintegrity handles it, a self-test.

**Page title:** The CBN Baseline Standards for Automated AML: what they require, and by when

**Meta description:** The CBN's Baseline Standards make automated AML monitoring the minimum for every regulated institution. Here are the dates, the eight required capabilities and a self-test.

**URL:** getfintegrity.com/blog/cbn-baseline-standards-automated-aml

---

## The CBN Baseline Standards for Automated AML: what they require, and by when

*Baseline Ready, episode 1 of 10. Published 6 January 2027.*

On 10 March 2026 the Central Bank of Nigeria issued its Baseline Standards for Automated Anti-Money Laundering Solutions. They set a floor: every institution the CBN regulates is expected to run an automated AML system, and the Standards describe what that system must be able to do.

As of today, non-bank institutions have 429 days left to comply. Banks have 247.

This article covers who is affected, the dates, the eight capabilities the Standards name, and what to do this quarter. It is the first of 10 weekly pieces, each built around one question an examiner or sponsor bank could ask you.

### Who is covered

The Standards apply to banks and other financial institutions under the CBN's supervision. That includes payment service providers, mobile money operators, international money transfer operators and microfinance banks, not only commercial banks.

The expected depth scales with the institution. A payment company with a small team is not asked to run the system a tier-one bank runs. It is asked to run an automated one that fits its size, risk profile and transaction volume.

### The three dates

| Date | What it means |
| --- | --- |
| 10 June 2026 | Implementation roadmaps were due to the CBN. This date has passed. |
| 10 September 2027 | Full compliance for deposit money banks, 18 months after issue. |
| 10 March 2028 | Full compliance for other financial institutions, 24 months after issue. |

The second and third dates are for a working system: deployed, integrated and tested. Procurement, integration and rule tuning all have to finish before them, which is why the real decision point for most institutions is the first half of 2027.

### Eight things the system must do

The Standards define an AML solution by its capabilities. In plain terms:

1. **Customer identification and verification.** Know who the customer is, with checks that run as they onboard.
2. **Risk assessment.** Rate customers and business lines by risk, and reflect those ratings in how the system is configured.
3. **Sanctions screening.** Screen against sanctions lists, politically exposed person databases and adverse media.
4. **Transaction and fraud monitoring.** Watch transactions across every channel, in real time or near real time.
5. **Case management.** Create, assign, prioritise and track cases automatically, with a record of each step.
6. **Reporting.** Produce suspicious transaction and currency transaction reports in the formats regulators require.
7. **Audit and governance.** Keep a tamper-proof trail of system and user activity, under a documented governance framework.
8. **Data protection.** Handle all of it in line with the Nigeria Data Protection Act.

Few institutions will buy all eight from one place. What matters is that the parts connect: a customer's risk rating should shape how their transactions are monitored, and a monitoring alert should open a case that ends in a recorded decision.

### What changes in practice

Three shifts stand out in our reading of the Standards.

**From periodic to continuous.** A report that runs overnight tells you what already happened. Real-time or near-real-time monitoring means the system looks at a transaction while something can still be done about it.

**From policy to proof.** Having a policy is the starting point. The Standards ask for an audit trail that shows the policy was applied, transaction by transaction.

**From institutional to personal.** Non-compliance can bring remedial directives, administrative sanctions and penalties, and these can reach accountable individuals as well as the institution.

### What to do this quarter

1. **Map what you have against the eight areas.** Mark each one automated, manual or missing.
2. **Find the largest gap by volume.** For most payment companies that is transaction monitoring, because it touches every transaction every day.
3. **Decide whether to build or buy, and put a date on it.** Episode 8 covers how to choose.
4. **Name an owner and a budget.** A deadline nobody owns is a deadline that gets missed.

### This week's self-test

If the deadline were tomorrow, which of the eight areas could you demonstrate today, with evidence, to someone outside your team?

Write the number down. We will come back to it in episode 10.

**Download the Baseline Ready checklist:** all 10 questions on one page, to work through with your team. [Get the checklist](https://www.getfintegrity.com/baseline-ready)

*Next week: does your monitoring look before the money moves?*

---

*Fintegrity brings verification, AML screening, transaction monitoring and customer lifecycle management into one portal for CBN-regulated institutions. Fintegrity provides technology, not legal or compliance advice. This article summarises public commentary on the Standards; refer to the official CBN publication for the full text and your obligations.*

### Sources for review

- [BusinessDay: key highlights of the Baseline Standards](https://businessday.ng/news/legal-business/article/key-highlights-of-the-central-bank-of-nigerias-baseline-standards-for-automated-anti-money-laundering-solution/): dates, the eight capabilities, audit trail, sanctions
- [KPMG Nigeria: CBN Automated AML Solutions Baseline Standards](https://kpmg.com/ng/en/insights/2026/10/cbn-automated-aml-solutions-baseline-standards.html): roadmap and deployment deadlines

---

## Real-time vs batch transaction monitoring: what "near real time" means in practice

*Baseline Ready, episode 2 of 10. Publishes 13 January 2027. URL: /blog/real-time-vs-batch-transaction-monitoring*

A transfer between two Nigerian accounts completes in seconds. In many institutions, the first time any monitoring system looks at that transfer is the following morning, when an overnight report runs.

That gap is the subject of this article. The CBN Baseline Standards expect automated monitoring in real time or near real time, and 422 days remain for non-bank institutions to get there.

### How batch monitoring works

Batch monitoring was designed for a slower system. Transactions are collected through the day, loaded into a monitoring tool overnight, and checked against rules. Analysts arrive to a list of alerts about yesterday.

Nothing is wrong with the rules. The problem is the order of events: the money has gone before the question is asked.

### What changes when the check comes first

When monitoring sits in the payment path, the system has options a report never has. It can let the payment through. It can let it through and mark it for review. It can pause it until a person decides. It can stop it.

Fintegrity's transaction monitoring returns exactly those four answers on every transaction: Clear, Flagged, Held for review or Blocked. The first two let money move. The last two do not.

### The latency question

The usual objection is speed. Customers expect instant transfers, and nobody wants a compliance check to slow them down.

It is a fair concern with a practical answer. Most transactions are routine and should clear without a person ever seeing them. A real-time system earns its place on the small share that are not routine, and on those a short pause is the point.

### Near real time is not a loophole

"Near real time" allows for checks that complete moments after a transaction, where checking before is not technically possible. It does not describe a report that runs the next day. If the delay is measured in hours, the system is a batch system.

### This week's self-test

1. Pick yesterday's largest outgoing transaction.
2. Find the moment your monitoring first looked at it.
3. Was that before or after the money moved?

If it was after, you have a reporting tool, not a control.

**Download the Baseline Ready checklist** to work through all 10 questions with your team.

*Next week: is your KYC a record or a control?*

---

## KYC collected vs KYC enforced: wiring customer risk into every decision

*Baseline Ready, episode 3 of 10. Publishes 20 January 2027. URL: /blog/kyc-collected-vs-enforced*

Almost every regulated institution collects KYC. Far fewer can show that what they collected changes what a customer is allowed to do.

That difference, between a record and a control, is where many AML programmes are weakest.

### A record

A customer signs up. Their BVN is checked, their ID is verified, and they are tagged with a tier and perhaps a risk rating. The result is stored. Onboarding is complete.

This is necessary. It is also where the process often ends. The tier sits in one system, the payment flow runs in another, and nothing connects them.

### A control

The same customer later tries to move more than their tier allows. A control reads the tier at that moment, compares it with the transaction, and stops or holds the payment. It records why.

The information is identical. What differs is whether anything acts on it.

### Three places enforcement breaks

**Limits kept outside the payment path.** If tier limits live in a policy document or a spreadsheet, the payment system cannot read them.

**Ratings that never change.** A customer rated low risk at onboarding stays low risk for years, whatever their behaviour, because nothing prompts a review.

**Upgrades with no evidence.** A customer is moved to a higher tier, but nobody can show what was checked or who approved it.

### How Fintegrity joins the two

Fintegrity treats onboarding and ongoing risk as one flow.

**Verification** runs the identity check, for a single customer or for a file of customers uploaded in bulk, and keeps a history of every check.

**Customer lifecycle** holds each customer as an entity with a risk model behind their rating, a policy that sets how they are treated, and a schedule of reviews so that ratings are revisited.

The aim is that a risk rating is a live setting your controls use, not a note in a file.

### This week's self-test

Did your payment flow decline or hold a single transaction last month because of a customer's tier or risk rating?

If the answer is "not sure" or "no", the limit lives in a document, not in the payment path.

**Download the Baseline Ready checklist** to work through all 10 questions with your team.

*Next week: what happened to your last 100 alerts?*

---

## Alert fatigue is a control failure: how to measure and fix a noisy monitoring queue

*Baseline Ready, episode 4 of 10. Publishes 27 January 2027. URL: /blog/alert-fatigue-aml-monitoring*

Open your monitoring queue and count the alerts with no recorded outcome.

An alert that nobody closed is not evidence of monitoring. It is a dated list of things the institution was told about and did not act on. In a review, that is worse than having no alert at all.

### Three numbers to pull

1. **Alerts raised** last month.
2. **Alerts closed with a documented reason.**
3. **Alerts that turned out to be nothing.**

If the third number is most of the first, the rules are too noisy. If the second is far below the first, the team cannot keep up. Most queues have both problems, and the first causes the second.

### Why queues get noisy

Rules are usually written once, with one threshold for every customer. A threshold that is sensible for a salaried individual is constantly breached by a market trader or a payroll account. The rule fires, the analyst learns to ignore it, and real cases hide in the noise.

### Three fixes

**Tune by segment.** Set thresholds by customer type, not one for everyone.

**Separate later from now.** Some activity deserves a second look after the fact. Some should not proceed until a person has looked. Putting both in one undifferentiated queue guarantees the urgent ones wait.

**Test before you ship.** Changing a rule in production and waiting to see what happens is how queues fill up overnight.

### How Fintegrity handles it

Fintegrity's transaction monitoring gives each transaction one of four answers. **Flagged** lets the money move and queues a review. **Held for review** pauses it until a person decides. Analysts start with what cannot wait.

**Simulations** let your team run a new or changed rule against past transactions before it goes live, so you can see how many alerts it would have raised and adjust it first.

**Rules** and **Lists and controls** are managed in the portal by the compliance team, alongside the alert queue they feed.

### This week's self-test

Pull the three numbers. If you cannot produce the second one, alerts closed with a documented reason, that is the finding.

**Download the Baseline Ready checklist** to work through all 10 questions with your team.

*Next week: what does your system do when it fails?*

---

## Fail open or fail closed: the AML design decision nobody writes down

*Baseline Ready, episode 5 of 10. Publishes 3 February 2027. URL: /blog/fail-open-or-fail-closed*

Every system goes down sometimes. A network link drops, a service times out, a deployment goes wrong. The question for a compliance system is not whether it fails. It is which way.

### Two ways to fail

**Fail open.** The check is unavailable, so the payment proceeds without it. Customers notice nothing.

**Fail closed.** The check is unavailable, so the payment waits until the check can run or a person decides.

Fail open is the comfortable default, and in many systems it is the default by accident. Nobody chose it. An engineer added a timeout so that payments would not hang, and the timeout lets the transaction through.

### What fail open costs

For as long as the outage lasts, the institution has no AML control. Every transaction in that window passed unchecked, and there is usually no record of which ones they were.

That matters twice. Anyone who knows the pattern can wait for an outage. And when someone later asks what was checked during that hour, the honest answer is nothing.

### Why Fintegrity fails closed

We made this a design rule. If Fintegrity's decision engine cannot return an answer for a transaction, the default is **Held for review**. It is never **Clear**.

Held transactions are recorded, so when service returns the team can see exactly what waited and release it in order.

### Failing closed without hurting customers

Failing closed does not have to mean a frozen app. Three things soften it:

- **Short, honest messaging.** "Your transfer is being reviewed" is better than a spinner or a silent failure.
- **Automatic retry.** Many outages last seconds. A held payment that is rechecked and released a moment later is invisible to the customer.
- **Clear ownership.** Someone is alerted the moment transactions begin to queue, and knows what to do.

### This week's self-test

Ask your vendor, or your own engineers:

1. When the monitoring service times out, what happens to the transaction?
2. Is that behaviour written down?
3. Who decided it?

If nobody can answer the third question, the decision was made by accident.

**See how Fintegrity handles it:** [getfintegrity.com](https://www.getfintegrity.com)

*Next week: who is on the other side of the payment?*

---

## Screening is not a one-time event: rescreening, counterparties and the decision trail

*Baseline Ready, episode 6 of 10. Publishes 10 February 2027. URL: /blog/aml-screening-not-one-time*

Most institutions screen customers against sanctions and politically exposed person lists when they sign up. Many never screen them again.

The CBN Baseline Standards list screening against sanctions lists, PEP databases and adverse media among the capabilities an automated AML solution must have. Done once at onboarding, screening is a snapshot of a list that keeps changing.

### Gap one: one-time screening

Lists are updated constantly. A person who was not listed in January may be listed in June. A customer who was not politically exposed at signup may take public office a year later. If screening only happens at onboarding, none of that is ever seen.

### Gap two: the other side of the payment

A payment has two ends. Institutions screen their own customer and often know nothing about the person or business receiving the money. A first-time payee is exactly where an unscreened risk enters.

### Gap three: no decision trail

Screening produces possible matches, and most are false: a shared name, a similar date of birth. Someone has to look and decide. The gap is not that matches are cleared. It is that nobody can later show who cleared them, when, or why.

### What good looks like

- Customers are rescreened on a schedule and when lists change.
- Counterparties are screened, at least for first-time and higher-risk payments.
- Every possible match ends in a recorded decision by a named person.

### How Fintegrity handles it

Fintegrity's **AML screening** lets your team screen any individual or business on demand from the portal. Every possible match goes into a single **watch-list hits** queue, where it stays until someone clears or escalates it.

Because screening sits beside verification and customer lifecycle in the same portal, a screening result belongs to the customer's record instead of living in a separate tool.

### This week's self-test

Pick a customer you onboarded a year ago. When were they last screened? If there was a possible match, who cleared it?

If the answers are "at onboarding" and "not sure", you have found your gap.

**See how Fintegrity handles it:** [getfintegrity.com](https://www.getfintegrity.com)

*Next week: can you prove it in 24 hours?*

---

## The 24-hour evidence test: can your AML system prove what it did?

*Baseline Ready, episode 7 of 10. Publishes 17 February 2027. URL: /blog/24-hour-evidence-test*

It is 9:14 on a Tuesday. An email arrives from your sponsor bank's compliance team.

They want the full KYC and monitoring history for one customer by close of business tomorrow.

Could your team do it?

### What a full history contains

1. The identity checks run at onboarding, and their results.
2. Every screening, and what was decided about each possible match.
3. The customer's risk rating, and each time it changed.
4. Their transactions.
5. Every alert those transactions raised.
6. Who reviewed each alert, and what they decided.
7. Every approval given along the way, and by whom.

Most teams can produce items one and four. The rest live in different systems, in inboxes, or in the memory of someone who has since left.

### Rebuilt evidence is weak evidence

When a history has to be assembled from screenshots and exports after the request arrives, two things go wrong. It takes days. And it cannot show that a decision was made at the time, only that someone can describe it now.

The Baseline Standards expect a tamper-proof audit trail of system and user activity. In practice that means the record is written at the moment of the decision, by the system, and cannot be edited afterwards.

### How Fintegrity handles it

In Fintegrity, verification history, screening decisions, alerts, reviews and **approvals** all sit against one customer record. Nothing has to be gathered, because it was never scattered.

Regulatory reporting starts from the same record, so what is reported and what is on file are the same thing.

### This week's self-test

Run the Tuesday test on one customer, and time it.

- **Under a day:** strong.
- **Two to three days:** exposed.
- **"We would need to ask engineering":** start here.

The request you eventually receive will not be for one customer. It will be for a sample, on a deadline.

**See how Fintegrity handles it:** [getfintegrity.com](https://www.getfintegrity.com)

*Next week: build, buy, or wait?*

---

## Build, buy or wait: choosing an automated AML system before the CBN deadline

*Baseline Ready, episode 8 of 10. Publishes 24 February 2027. URL: /blog/build-buy-or-wait-aml*

With 380 days left for non-bank institutions, every compliance and technology lead faces the same three options. Each has a real cost.

### Wait

Waiting costs nothing this quarter. But the deadline is fixed, and the work in front of it is not small: choosing an approach, integrating it, tuning rules, training the team and running it long enough to trust it. Institutions that start in late 2027 will be doing all of that at once, alongside everyone else.

### Build

Building gives full control, and some institutions have the engineers to do it. The honest scope is larger than a rules engine. It includes identity verification, screening, risk rating, monitoring, case handling, reporting and an audit trail that cannot be altered. All of it then has to be maintained for as long as the institution operates, by the same engineers who are supposed to be building the product.

### Buy

Buying is faster. The risk is fragmentation: one vendor for verification, another for screening, a third for monitoring, and a spreadsheet holding them together. The Standards expect these capabilities to work as one system, and four tools that do not share a customer record do not.

### Five questions for any vendor

Ask these of anyone you evaluate. Here are Fintegrity's own answers.

**1. Does it decide before the money moves, or report after?** Before. Every transaction gets one of four answers: Clear, Flagged, Held for review or Blocked.

**2. Can I see why each decision was made?**\
Yes. Decisions are recorded against the customer along with the alerts and reviews they lead to.

**3. What happens to payments when it is down?**\
They are held for review. Fintegrity fails closed by design.

**4. Do verification, screening and monitoring share one customer record?** Yes. Verification, AML screening, transaction monitoring and customer lifecycle are four products in one portal, built on one record.

**5. How long does integration take, and who does the work?** \[CONFIRM: typical integration time, and what Fintegrity's team does versus the customer's engineers.\]

### How to decide this quarter

Write down which of the eight capability areas you already have, which you will build, and which you will buy. Put a date beside each. If the plan does not fit before your deadline with three months to spare for testing, it is not yet a plan.

**See how Fintegrity handles it:** [getfintegrity.com](https://www.getfintegrity.com)

*Next week: can you follow one customer from onboarding to report?*

---

## Inside Fintegrity: one customer, from onboarding to report

*Baseline Ready, episode 9 of 10. Publishes 3 March 2027. URL: /blog/inside-fintegrity-one-customer*

Most AML stacks work like a relay race. Onboarding hands the customer to screening, screening hands them to monitoring, and somewhere between the handovers the context is lost.

This article follows one customer through Fintegrity to show what it looks like when there are no handovers.

### Step 1: Verification

The customer is verified at onboarding. Your team can run a single check from the portal or upload a file to verify many customers at once. Every check is kept in a searchable history.

### Step 2: AML screening

The customer's name is screened. If there is a possible match, it appears in the watch-list hits queue and waits there until someone on your team clears or escalates it.

### Step 3: Customer lifecycle

The customer becomes an entity with a risk rating, produced by a risk model your team controls. A policy determines how customers at that level are treated, and a review is scheduled so the rating is revisited instead of left to age.

### Step 4: Transaction monitoring

Every transaction the customer makes is checked against your rules and gets one answer:

- **Clear:** proceed.
- **Flagged:** proceed, and queue for review.
- **Held for review:** pause until a person decides.
- **Blocked:** stop.

Alerts land in one queue. Rules can be tested as simulations against past transactions before they go live.

### Step 5: Approvals and reporting

Sensitive actions go through approvals, so a second person signs off. When a report to the regulator is needed, it starts from the same customer record as everything above.

### What this adds up to

One portal. One customer record. One audit trail. When a sponsor bank or examiner asks about a customer, the answer is in one place because the work was done in one place.

### This week's self-test

Pick one customer. Can you follow them from the day they were verified to their most recent transaction without opening a second system?

**Book a 30-minute walkthrough** and see this path with your own flows: [getfintegrity.com](https://www.getfintegrity.com)

*Next week: the Baseline Ready scorecard.*

---

## The Baseline Ready scorecard: 10 questions, 12 months to go

*Baseline Ready, episode 10 of 10. Publishes 10 March 2027. URL: /blog/baseline-ready-scorecard*

One year ago today, the CBN issued the Baseline Standards for Automated AML Solutions. Non-bank institutions now have 366 days left to comply. Banks have 184.

Over the past 10 weeks this series asked 10 questions. Here they are in one place. Score one point for every question you can answer with "yes, and I can show it".

### The 10 questions

1. Do you know which parts of the Standards you already meet?
2. Does monitoring look at a transaction before it settles?
3. Are customer limits enforced in the payment path?
4. Does every alert have an outcome?
5. Do payments wait when a check fails?
6. Are customers rescreened, and counterparties screened?
7. Can you produce one customer's full history in 24 hours?
8. Have you decided to build or buy, with a date?
9. Can you follow one customer from onboarding to report, in one place?
10. Is there a named owner and a budget for all of the above?

### Reading your score

**8 to 10: Baseline Ready.** Use the next 12 months to test, not to build. Run the 24-hour evidence test quarterly and keep the results.

**5 to 7: gaps, with time to close them.** Rank your "no" answers by how many transactions they touch. Close the top two this quarter.

**0 to 4: start this quarter.** Begin with question 10. Without an owner and a budget, none of the other nine will move.

### A 90-day plan

- **Days 1 to 30:** map your current tools against the eight capability areas and name an owner.
- **Days 31 to 60:** decide build or buy for each gap, and shortlist.
- **Days 61 to 90:** begin integration on the highest-volume gap, usually monitoring.

### Where Fintegrity fits

Fintegrity covers verification, AML screening, transaction monitoring and customer lifecycle in one portal, with approvals and reporting built in. If you scored under 8, a 30-minute walkthrough will show where it closes your gaps and where it does not.

**Book a walkthrough:** [getfintegrity.com](https://www.getfintegrity.com)

*Fintegrity provides technology, not legal or compliance advice. Refer to the official CBN publication for the full text of the Standards and your obligations. This line closes every article in the series.*
