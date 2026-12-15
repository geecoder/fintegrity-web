# Episodes 1 to 10

Each episode has a LinkedIn post ready to paste into the Fintegrity page and a brief for the matching blog article. Posts are plain text with line breaks and emojis already in place: copy the whole grey block. Lines marked CONFIRM in a brief need a yes from Genesis or Daniel before publishing.

## Episode 1: The clock is running

Publishes Wednesday 6 January 2027. Teach-first; sets up the countdown and the checklist.

**LinkedIn post**

```text
⏳ 429 days.

That is what payment companies, mobile money operators, microfinance banks and other non-bank institutions have left to meet the CBN's Baseline Standards for Automated AML Solutions. Banks have 247.

We have read the Standards more times than is healthy, and three things keep catching teams out.

First, manual monitoring is finished. The expectation is real time, or close to it.

Second, this is not a single tool. The Standards cover verification, risk assessment, screening, monitoring, case management, reporting, audit and data protection, and they expect those parts to talk to each other.

Third, the date for submitting an implementation roadmap was 10 June 2026. It has gone. What remains is the build.

So for the next ten Wednesdays we are going to take one question an examiner or a sponsor bank could reasonably put to you, and work through it. We are calling the series Baseline Ready.

This week's question is the simplest. If the deadline were tomorrow, which of those eight areas could you actually demonstrate?

Tell us which one worries you most. We read every reply. 👇

The full breakdown and a free checklist are linked in the comments.

#BaselineReady #Fintegrity #AML #CBN #Compliance #RegTech #FintechNigeria
```

**Blog brief**

- Title: The CBN Baseline Standards for Automated AML: what they require, and by when
- Search phrase: CBN Baseline Standards automated AML
- Outline: what was issued and who it covers; the three dates; the eight capability areas in one line each; what to do this quarter; the self-test
- Call to action: download the Baseline Ready checklist
- Image: a countdown card reading "429 days" on deep navy with one emerald accent, no stock photos
- Status: full draft is in the Blog draft tab

## Episode 2: Does your monitoring look before the money moves?

Publishes Wednesday 13 January 2027. Teach-first, with one closing line on the product.

**LinkedIn post**

```text
A transfer between two Nigerian accounts takes a few seconds. ⚡

Ask most compliance teams when their monitoring first looks at that transfer and, if they are being candid, the answer is tomorrow morning, when the report runs.

That is the gap the CBN's Baseline Standards are aimed at. They expect monitoring in real time or near real time, and non-bank institutions have 422 days to get there.

The difference is practical. A report can only tell you about money that has already left. A check that runs before settlement can let a payment through, hold it, or stop it, and having that choice is the whole point of a control.

Try this before Friday. Take yesterday's largest outgoing transaction and find the moment your monitoring first looked at it. Was that before the money moved, or after?

If it was after, what you have is a reporting tool.

Fintegrity's transaction monitoring gives every transaction a decision before it settles. More on how in episode 2 of Baseline Ready, linked in the comments. 🔗

#BaselineReady #Fintegrity #TransactionMonitoring #AML #CBN #FintechNigeria
```

**Blog brief**

- Title: Real-time vs batch transaction monitoring: what "near real time" means in practice
- Search phrase: real-time transaction monitoring Nigeria
- Outline: how batch monitoring works and where it came from; what the Standards expect; what you can do before settlement that you cannot do after; the latency question for the customer experience; the three-step self-test
- Call to action: download the Baseline Ready checklist
- Image: one horizontal line with two markers, "money moves" and "report runs", and the gap between them shaded

## Episode 3: Is your KYC a record or a control?

Publishes Wednesday 20 January 2027. Teach-first.

**LinkedIn post**

```text
Most institutions collect KYC carefully and then never use it. 🗂️

Here is what we mean. A customer signs up. Their BVN is checked, their ID is verified, they are tagged Tier 1, and the record is filed. So far, so good.

Six months later that same customer tries to move more than Tier 1 allows. In a lot of systems, nothing happens. The tier is sitting in one database and the payment is running through another, and the two have never met.

A record tells you who the customer was on the day they joined. A control reads that record every time money moves, stops the payment when it should, and writes down why.

One question will tell you which you have. Last month, did your payment flow decline or hold a single transaction because of a customer's tier or risk rating? If you are not sure, the limit is probably living in a policy document.

In Fintegrity the two sit together. Verification runs the check, one customer at a time or in bulk. Customer lifecycle holds the risk model, the policy and the next review date for each customer, so the rating stays a live setting.

415 days to the deadline. Episode 3 is linked in the comments. 🔗

#BaselineReady #Fintegrity #KYC #AML #Compliance #FintechNigeria
```

**Blog brief**

- Title: KYC collected vs KYC enforced: wiring customer risk into every decision
- Search phrase: KYC verification Nigeria; customer risk rating AML
- Products featured: Verification, Customer lifecycle
- Call to action: download the Baseline Ready checklist
- Graphic: "Record" and "Control" side by side (on the design canvas)
- CONFIRM: a customer's risk rating feeds the monitoring rules today; quote naira tier limits only from the current CBN rules

## Episode 4: What happened to your last 100 alerts?

Publishes Wednesday 27 January 2027. Teach-first, then introduces Fintegrity's four decisions.

**LinkedIn post**

```text
Open your alert queue and count the alerts with no outcome. 🔔

It is an uncomfortable number, because an alert nobody closed is hard to defend. It shows the institution was told and did nothing.

Three figures are worth pulling this week: alerts raised last month, alerts closed with a written reason, and alerts that turned out to be nothing.

If most of them turned out to be nothing, the rules are too noisy. If far fewer were closed than raised, the team is underwater. The first problem usually causes the second.

The fix is rarely more analysts. It is thresholds set by customer type instead of one number for everyone, a clear line between "look at this later" and "stop this now", and testing a rule before it goes live.

That last one is why Simulations is part of Fintegrity's transaction monitoring. You run a new rule against past transactions, see how many alerts it would have raised, and adjust it before your analysts ever feel it. Every transaction then gets one of four answers: Clear, Flagged, Held for review or Blocked.

408 days to go. Start with the queue. Episode 4 is in the comments. 🔗

#BaselineReady #Fintegrity #AML #TransactionMonitoring #Compliance #RegTech
```

**Blog brief**

- Title: Alert fatigue is a control failure: how to measure and fix a noisy monitoring queue
- Search phrase: AML false positives transaction monitoring
- Products featured: Transaction monitoring (Alerts, Rules, Simulations)
- Call to action: download the Baseline Ready checklist
- Graphic: 100 alert dots to colour in (on the design canvas)
- CONFIRM: Simulations run a rule against past transactions; the four decision names as customers see them

## Episode 5: What does your system do when it fails?

Publishes Wednesday 3 February 2027. Product-forward: the fail-closed design rule.

**LinkedIn post**

```text
Every compliance system goes down sometimes. The useful question is what happens to payments while it is down. 🔌

There are two answers. The system can fail open, which means the check is unavailable so the payment goes through without it. Or it can fail closed, which means the payment waits.

Failing open is tempting, and it is often the default by accident. Somebody added a timeout so that transfers would not hang, and the timeout lets them through. Customers never notice. The trouble is that for the length of the outage you had no AML control, and usually no list of what passed.

We made the other choice a design rule at Fintegrity. If our decision engine cannot answer, the transaction is Held for review. It is never marked Clear.

That is the less comfortable default. It is also the one you can explain to an examiner.

Three things to ask your vendor or your engineers this week: what happens to a transaction when the monitoring service times out, whether that behaviour is written down, and who decided it. If nobody knows who decided, nobody did.

401 days to the deadline. Episode 5 is linked in the comments. 🔗

#BaselineReady #Fintegrity #AML #Compliance #RegTech #FintechNigeria
```

**Blog brief**

- Title: Fail open or fail closed: the AML design decision nobody writes down
- Search phrase: AML system outage fail closed
- Outline: the two failure modes with a plain example; what fail open costs you in evidence; why Fintegrity defaults to Held for review; how to limit customer impact while failing closed (timeouts, retries, clear messaging); the three questions
- Call to action: see how Fintegrity handles it (product page)
- Image: a fork in a payment line, one branch marked "unchecked", one marked "waiting"
- CONFIRM: fail-closed behaviour is live in production as described

## Episode 6: Who is on the other side of the payment?

Publishes Wednesday 10 February 2027. Teach-first, closing on AML screening.

**LinkedIn post**

```text
You screened the customer when they signed up. When did you last screen them since? 🔎

Sanctions and PEP lists move all the time. Someone who was clear in January can be listed by June, and a customer who was nobody in particular at onboarding can take public office a year later.

There is a second blind spot. Your customer is only one end of a payment. The person receiving the money is the other, and in many institutions a first-time payee goes through without anyone checking the name.

And a third, which is quieter. Screening throws up possible matches, most of them false. Somebody looks and clears them. Months later, can you show who cleared which match, and why?

Pick a customer you onboarded a year ago and try to answer two things: when they were last screened, and who dealt with any match. If the answers are "at onboarding" and "not sure", that is the gap.

Fintegrity's AML screening lets your team screen any name on demand. Every possible match goes into one watch-list queue and stays there until someone clears or escalates it.

394 days to go. Episode 6 is in the comments. 🔗

#BaselineReady #Fintegrity #Sanctions #AML #KYC #Compliance
```

**Blog brief**

- Title: Screening is not a one-time event: rescreening, counterparties and the decision trail
- Search phrase: AML sanctions PEP screening Nigeria
- Products featured: AML screening (New screening, Watch-list hits)
- Call to action: see how Fintegrity handles it (product page)
- Graphic: a payment line with one end screened and one end unknown (on the design canvas)
- CONFIRM: which lists are covered; whether rescreening runs automatically or on demand

## Episode 7: Can you prove it in 24 hours?

Publishes Wednesday 17 February 2027. Teach-first, with one closing line on the product.

**LinkedIn post**

```text
It is 9:14 on a Tuesday, and an email has just arrived from your sponsor bank. 📩

"Please send the full KYC and monitoring history for this customer by close of business tomorrow."

Finding the customer takes a minute. Exporting their transactions takes a few hours. Then it gets difficult, because the request also covers every alert and who reviewed it, every screening match and who cleared it, and every change to the customer's risk rating and who signed that off.

In most places those answers are spread across three systems and somebody's inbox.

The CBN's Baseline Standards expect a tamper-proof audit trail of system and user activity. Put simply, the evidence should be written when the decision is made. If you are rebuilding it from screenshots after the email arrives, it is already weaker than it should be.

Run the test this week on one customer, and time it. Under a day is strong. Two or three days means you are exposed. If the honest answer is "we would have to ask engineering", start there.

In Fintegrity, verification history, screening decisions, alerts, reviews and approvals all sit against one customer record, so the history exists before anyone asks for it. ⏱️

387 days to the deadline. Episode 7 is linked in the comments.

#BaselineReady #Fintegrity #AuditTrail #AML #Compliance #FintechNigeria
```

**Blog brief**

- Title: The 24-hour evidence test: can your AML system prove what it did?
- Search phrase: AML audit trail evidence
- Products featured: Approvals, verification History, alert and review records, NFIU reporting
- Call to action: see how Fintegrity handles it (product page)
- Graphic: the 9:14 email and a 24-hour strip (on the design canvas)
- CONFIRM: what each record holds (who, when, why); what the NFIU reporting screen produces

## Episode 8: Build, buy, or wait?

Publishes Wednesday 24 February 2027. Product-forward: the buying decision.

**LinkedIn post**

```text
Build, buy, or wait? Non-bank institutions have 380 days to decide and deliver. 🧮

Waiting is free this quarter, and the deadline will not move to meet you.

Building gives you full control. It also puts compliance tooling in the same queue as your product roadmap, competing for the same engineers, and the rules will need looking after for as long as you operate.

Buying is quicker. The risk is that you end up with one vendor for verification, another for screening and a third for monitoring, none of which share a customer record. The Standards expect those parts to work as one system.

That is why we built them as one. Fintegrity is four products in a single portal: Verification, AML screening, Transaction monitoring and Customer lifecycle.

Whoever you talk to, including us, we would ask five things:

1. Does it decide before the money moves, or report afterwards?
2. Can I see why each decision was made?
3. What happens to payments when it is down?
4. Do verification, screening and monitoring share one customer record?
5. How long does integration take, and who does the work?

We have written out our own answers in episode 8. Hold us to them. 📌

The link is in the comments.

#BaselineReady #Fintegrity #RegTech #AML #Compliance #FintechNigeria
```

**Blog brief**

- Title: Build, buy or wait: choosing an automated AML system before the CBN deadline
- Search phrase: AML software Nigeria; AML compliance platform
- Products featured: all four, as one platform
- Call to action: see how Fintegrity handles it (product page)
- Graphic: Build, Buy, Wait as three columns (on the design canvas)
- CONFIRM: customers can start with one product and add others; typical integration time; leave pricing out while billing is being rebuilt

## Episode 9: Can you follow one customer from onboarding to report?

Publishes Wednesday 3 March 2027. Product-forward: the walkthrough episode.

**LinkedIn post**

```text
Most AML stacks work like a relay race. Onboarding hands the customer to screening, screening hands them to monitoring, and somewhere in the handover the baton gets dropped. 🏃

So this week we followed a single customer through Fintegrity, start to finish.

They are verified at onboarding, either on their own or as part of a bulk upload.

Their name is screened. If there is a possible match, it waits in the watch-list queue until one of your team makes a decision.

In Customer lifecycle they are given a risk rating by a model you control, and a policy sets when they will be reviewed again.

From then on, every payment they make gets one answer from transaction monitoring: Clear, Flagged, Held for review or Blocked.

Anything sensitive goes through Approvals for a second sign-off, and regulatory reports are prepared from the same record.

One portal, one customer record and one audit trail. When someone asks about that customer, there is one place to look.

373 days to the deadline. If you would like to see this with your own flows, book a 30-minute walkthrough. The link is in the comments. 📅

#BaselineReady #Fintegrity #AML #KYC #RegTech #FintechNigeria
```

**Blog brief**

- Title: Inside Fintegrity: one customer, from onboarding to report
- Search phrase: AML compliance platform Nigeria
- Products featured: all four, plus Approvals and NFIU reporting
- Call to action: book a walkthrough
- Graphic: the five-step customer path (on the design canvas)
- CONFIRM: Approvals works as a second sign-off; reports are prepared from the same customer record

## Episode 10: One year in. Are you Baseline Ready?

Publishes Wednesday 10 March 2027, the first anniversary of the Standards. Recap and offer.

**LinkedIn post**

```text
One year ago today, the CBN issued the Baseline Standards for Automated AML Solutions. 📆

Non-bank institutions now have 366 days left. Banks have 184.

Over the past ten weeks we asked ten questions. Here they are together. Give yourself a point for each one you can answer with "yes, and I can show it".

1. Do you know which parts of the Standards you already meet?
2. Does monitoring look at a transaction before it settles?
3. Are customer limits enforced in the payment path?
4. Does every alert have an outcome?
5. Do payments wait when a check fails?
6. Are customers rescreened, and counterparties screened?
7. Can you produce one customer's full history in 24 hours?
8. Have you decided to build or buy, with a date?
9. Can you follow one customer from onboarding to report, in one place?
10. Is there a named owner and a budget for all of it?

Eight or more, and you are Baseline Ready. Five to seven means there are gaps and still time to close them. Four or fewer, and this is the quarter to start, beginning with question 10.

Tell us your score in the comments. No names needed. 👇

If you scored under eight, Fintegrity covers verification, AML screening, transaction monitoring and customer lifecycle in one portal. A 30-minute walkthrough will show where it helps and where it does not. The link is in the comments.

#BaselineReady #Fintegrity #AML #CBN #Compliance #RegTech #FintechNigeria
```

**Blog brief**

- Title: The Baseline Ready scorecard: 10 questions, 12 months to go
- Search phrase: CBN AML compliance checklist
- Outline: where the deadline stands one year in; the 10 questions, each with a link back to its episode; how to read your score; a 90-day plan for each score band; what a walkthrough covers
- Call to action: book a walkthrough
- Image: a scorecard with 10 tick boxes and the three score bands
- CONFIRM: the walkthrough offer (length, who runs it, booking link)
