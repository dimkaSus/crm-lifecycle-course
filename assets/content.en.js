/* English content layer for the course.
   Keys mirror COURSE_MODULES ids. Modules without `content` here fall back to Russian
   and are marked in the UI as not translated yet. */
window.COURSE_CONTENT_EN = {
  "modules": {
    "metrics": {
      "short": "Metrics",
      "title": "Metrics and retention economics",
      "lead": "Retention, NCR, return rate, ARPU and funnel conversions are not a set of pretty numbers but a system of contracts. In this module we fix denominators, separate look-alike metrics and turn them into a manageable base economics."
    },
    "goals": {
      "short": "Goals",
      "title": "CRM goals and objectives",
      "lead": "CRM is not a mailing factory but a system for managing the customer lifecycle and base economics. Here we translate a business goal into a lifecycle strategy, programs and measurable commitments."
    },
    "stack": {
      "short": "Stack",
      "title": "Technical setup and data stack",
      "lead": "The CRM stack is a data supply chain with a feedback loop. A failure at any layer looks like a 'bad campaign', while the cause is identity, an event schema or consent."
    },
    "analytics": {
      "short": "Analytics",
      "title": "Analytics, experiments and control",
      "lead": "Reporting answers 'what happened'; an experiment answers 'what would have changed without us'. We cover A/B design, cohorts, global and local control, and the usual ways of fooling yourself."
    },
    "segments": {
      "short": "Segments",
      "title": "Audience base and segmentation",
      "lead": "A segment is not a list of IDs but a versioned business rule with an owner, latency and cost of error. We cover base health, RFM, lifecycle, predictive segments and governance."
    },
    "channels": {
      "short": "Channels",
      "title": "Channels and their constraints",
      "lead": "Email, push, WhatsApp, SMS, in-app and pop-up are different constraint systems, not interchangeable 'buttons'. Channel choice is driven by the task, consent, urgency and the cost of error.",
      "takeaways": [
        "A channel is a constraint: permission, format, cost, policy, attention decay.",
        "Email is about scale and richness; push about immediacy; WhatsApp about high response under strict policy; SMS about universality and cost; in-app about context; pop-up about capturing intent.",
        "Compare channels by revenue per eligible and incremental lift, not by open rate.",
        "A fallback chain must respect consent and must not turn into spam across three channels.",
        "Frequency and pressure are shared across all channels."
      ],
      "content": "<p class=\"lead\">Every channel has its own physics: permission, format, cost, latency, policy and type of attention. The mistake is choosing a channel out of team habit rather than by task and constraints.</p>\n\n<h2 id=\"choose\">How to choose a channel</h2>\n<p>Six criteria to evaluate before launch:</p>\n<div class=\"table-wrap\"><table>\n<thead><tr><th>Criterion</th><th>Question</th><th>What it changes</th></tr></thead>\n<tbody>\n<tr><td><b>Reach</b></td><td>How much eligible audience is actually available?</td><td>Scale and experiment power</td></tr>\n<tr><td><b>Cost</b></td><td>How much does one delivered touch cost?</td><td>Minimum lift needed to break even</td></tr>\n<tr><td><b>Latency</b></td><td>Is it needed now or can it wait until tomorrow?</td><td>Triggers, transactional, time-sensitive messages</td></tr>\n<tr><td><b>Richness</b></td><td>Do you need images, video, buttons, forms?</td><td>Creative and scenario depth</td></tr>\n<tr><td><b>Consent / policy</b></td><td>Is permission in place and does the message comply with policy?</td><td>Legal risk and deliverability</td></tr>\n<tr><td><b>Risk</b></td><td>What happens on error: complaint, block, fine?</td><td>Who approves and how we test</td></tr>\n</tbody></table></div>\n\n<h2 id=\"email\">Email</h2>\n<p><b>Strength</b>: scale, low cost, rich content, long history, personalisation and complex scenarios. <b>Constraint</b>: deliverability, inbox competition, MPP, different clients and rendering limits.</p>\n<ul>\n<li><b>Best for</b>: lifecycle scenarios, onboarding, digests, receipts, win-back, education, complex offers.</li>\n<li><b>Metrics</b>: delivered, bounce, complaint, click, CTOR, conversion per delivered, revenue per eligible, unsubscribe.</li>\n<li><b>Avoid as a goal</b>: open rate. It is distorted by prefetch and scanners.</li>\n<li><b>Risk</b>: one bad list or a complaint spike can damage domain reputation for weeks.</li>\n</ul>\n<p class=\"small\">Bulk sender requirements: <a class=\"cite\" href=\"https://support.google.com/a/answer/81126\" target=\"_blank\" rel=\"noopener noreferrer\">Gmail sender guidelines</a> · <a class=\"cite\" href=\"https://senders.yahooinc.com/best-practices/\" target=\"_blank\" rel=\"noopener noreferrer\">Yahoo sender best practices</a> · <a class=\"cite\" href=\"https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business\" target=\"_blank\" rel=\"noopener noreferrer\">CAN-SPAM Act: guide for business (FTC)</a>.</p>\n\n<h2 id=\"push\">Push (mobile and web)</h2>\n<p><b>Strength</b>: immediacy, low cost, a direct line to the device, deep links to the right screen. <b>Constraint</b>: permission, OS policies, short format, high competition for attention, fatigue.</p>\n<ul>\n<li><b>Mobile push</b>: requires opt-in; iOS can grant provisional authorisation (quiet notifications), Android uses notification channels. Permission is easy to lose forever.</li>\n<li><b>Web push</b>: runs in the browser but depends on permission and platform; often used to bring users back to the site.</li>\n<li><b>Best for</b>: time-sensitive and transactional messages, short nudges, return to the app, order status.</li>\n<li><b>Metrics</b>: send, delivered, open (with caveats), click, conversion, opt-out, per-permission rate.</li>\n<li><b>Risk</b>: one irrelevant notification and the user disables the channel forever. Segment by frequency and context.</li>\n</ul>\n\n<h2 id=\"whatsapp\">WhatsApp</h2>\n<p><b>Strength</b>: high response rate, rich media, familiar interface, two-way dialogue. <b>Constraint</b>: strict Meta policy, mandatory opt-in, templates for business-initiated messages, 24-hour window for free-form replies, quality rating, per-message/per-conversation fees.</p>\n<ul>\n<li><b>Templates</b>: category and content must be approved in advance; be careful with marketing templates, use utility templates for transactions.</li>\n<li><b>24-hour window</b>: once the customer replies you can have a free-form dialogue; outside the window only an approved template is allowed.</li>\n<li><b>Best for</b>: confirmations, delivery, service scenarios, high-value reminders, conversational win-back.</li>\n<li><b>Metrics</b>: delivered, read, reply, conversion, block rate, quality rating, cost per conversation/message.</li>\n<li><b>Risk</b>: number blocking, falling quality rating, rising costs. Do not treat it as 'email with a higher open rate'.</li>\n</ul>\n<div class=\"callout warn\"><div class=\"cl\">Policy</div><p>WhatsApp rules and pricing change. Check current Meta policy and pricing before launch (<a class=\"cite\" href=\"https://business.whatsapp.com/policy\" target=\"_blank\" rel=\"noopener noreferrer\">WhatsApp Business Policy</a>); do not carry last year's conversation-based model over automatically.</p></div>\n\n<h2 id=\"sms\">SMS</h2>\n<p><b>Strength</b>: universality, no app required, high visibility, works on any phone. <b>Constraint</b>: cost per message, 160 GSM-7 characters (fewer in Unicode), local sender ID rules, opt-out, limited creative.</p>\n<ul>\n<li><b>Best for</b>: OTP, critical notifications, urgent reminders, confirmations, fallback for high-priority scenarios.</li>\n<li><b>Metrics</b>: delivered, conversion, cost per conversion, opt-out, complaint.</li>\n<li><b>Risk</b>: high cost at scale; irritation; regulatory requirements for marketing.</li>\n</ul>\n\n<h2 id=\"inapp\">In-app</h2>\n<p><b>Strength</b>: context, rich format, no permission required, can be shown at the right moment. <b>Constraint</b>: only inside the app, competes with the interface, can get in the way of the main action.</p>\n<ul>\n<li><b>Formats</b>: modal, tooltip, banner, carousel, bottom sheet, full-screen.</li>\n<li><b>Best for</b>: onboarding, feature adoption, upgrade prompts, surveys, contextual help.</li>\n<li><b>Metrics</b>: impression, interaction, completion, conversion, dismiss, session impact.</li>\n<li><b>Risk</b>: interruption cost. Do not block the critical path and do not show the same thing more often than it helps.</li>\n</ul>\n\n<h2 id=\"popup\">Pop-up</h2>\n<p><b>Strength</b>: capturing intent on the site, email/phone capture, promotions, exit intent. <b>Constraint</b>: annoying, affects UX/SEO, requires consent, easily turns into a dark pattern.</p>\n<ul>\n<li><b>Triggers</b>: time on page, scroll depth, exit intent, click, query parameter.</li>\n<li><b>Best for</b>: lead capture with a fair exchange (discount, guide), important warnings, language/region selection.</li>\n<li><b>Metrics</b>: impression, conversion, close rate, scroll impact, unsubscribe after.</li>\n<li><b>Risk</b>: covering content, mobile UX, search engine penalties for aggressive interstitials.</li>\n</ul>\n\n<h2 id=\"orchestration\">Orchestration and fallback</h2>\n<p>Channels do not work alone. A scenario should have:</p>\n<ul>\n<li><b>Primary channel</b> matched to the task and affinity.</li>\n<li><b>Fallback</b> only when delivery or response is missing, respecting consent.</li>\n<li><b>A shared frequency cap</b> and priority for critical messages.</li>\n<li><b>A single customer_id</b> and exposure log, otherwise attribution falls apart.</li>\n<li><b>A 'stop chasing' rule</b>: once the customer buys or unsubscribes, the scenario stops.</li>\n</ul>\n<div class=\"formula\"><span class=\"fl\">Minimum lift to break even</span>Required lift = Cost per contact / (Revenue per conversion &times; Gross margin)<br><span class=\"cm\">If lift is lower, the channel/offer does not pay back even at statistical significance.</span></div>\n\n<div data-lab=\"channels\"></div>\n\n<h2 id=\"case\">Teardown: WhatsApp instead of email</h2>\n<p>The team sees a high read rate in WhatsApp and moves the entire lifecycle there. A month later: rising costs, falling quality rating, blocks, part of the base has no opt-in. The cause: WhatsApp does not scale like email and needs different frequency and content. The right split: keep email for scale and richness, WhatsApp for high-value, time-sensitive and service scenarios, SMS for critical fallback, in-app for context.</p>\n\n<h2 id=\"checklist\">Module checklist</h2>\n<ul>\n<li>The channel is chosen by task, consent, urgency and cost, not habit.</li>\n<li>Each channel has its own metrics and constraints.</li>\n<li>Fallback does not violate consent and does not duplicate touches.</li>\n<li>Frequency is shared across all channels.</li>\n<li>Provider policies are checked as of today.</li>\n<li>Channel comparison uses revenue per eligible / incremental lift.</li>\n</ul>\n",
      "caseHtml": "<h2 id=\"minicase\">Case: a fallback chain 'to make sure it arrives'</h2>\n<p>A campaign to 200,000 customers ran the chain email → push → SMS → WhatsApp. Email was opened by 20%, push went to 160,000 devices, SMS to 100,000 at ₽3.5 each, WhatsApp to 20,000 at ₽8 each. There were 1,200 purchases. A year earlier an email-only campaign brought 1,450 purchases at ₽40,000 cost. After the campaign push opt-out rose by 3.2 p.p.</p>\n<div class=\"case-q\"><b>Question.</b> Calculate the cost per purchase in both cases and name two irreversible side effects.</div>\n<details class=\"case-answer\"><summary><span class=\"case-open-txt\">Show solution</span><span class=\"case-close-txt\">Hide solution</span></summary><div class=\"case-body\">\n<p>Costs: 40,000 + 100,000 × 3.5 + 20,000 × 8 = ₽550,000. Cost per purchase 550,000 / 1,200 = ₽458. The earlier email campaign was 40,000 / 1,450 = ₽27.6 — 16.6 times cheaper. And it produced 250 more purchases.</p>\n<p>First irreversible effect: push opt-out +3.2 p.p. — those notifications are switched off and are almost impossible to win back. Second: a reputational trail in SMS and WhatsApp — complaints and number blocks that the platform remembers and scores automatically.</p>\n<p>The chain logic was broken: fallback fired not on 'not delivered' but on 'not opened'. Email was delivered to almost everyone, so SMS and WhatsApp went on top of an already delivered channel, without checking the task or the cost of the touch.</p>\n<p><b>Conclusion.</b> Choose channels by task and constraint: urgent and critical — push or SMS, complex scenarios — email, service dialogue — WhatsApp. For every fallback step compute the incremental cost per purchase and check consent; otherwise 'to make sure it arrives' becomes the most expensive channel in the mix.</p>\n</div></details>\n<p class=\"case-src\">Synthetic example: the numbers are illustrative and are not benchmarks.</p>",
      "quiz": [
        {
          "q": "Why can't WhatsApp scale the same way as email?",
          "options": [
            "Strict policy, opt-in, templates, 24-hour window, quality rating and per-message cost",
            "Because WhatsApp has no images",
            "Because links cannot be sent there",
            "Because it only works on Android"
          ],
          "answer": 0,
          "explanation": "WhatsApp is a high-value but constrained channel. Blind mass sending leads to blocks and rising costs."
        },
        {
          "q": "What is the fairer comparison between email and push?",
          "options": [
            "Revenue per eligible and incremental lift, not open rate",
            "Open rate, because both have it",
            "Email size and push length",
            "Character count"
          ],
          "answer": 0,
          "explanation": "Open rate means different things and has different distortions. Money per eligible and causal effect are the right comparison."
        },
        {
          "q": "When is SMS more appropriate than push?",
          "options": [
            "When you need universality and urgency and the user may not have the app",
            "When you need rich media",
            "When you need a long text",
            "When the budget is unlimited"
          ],
          "answer": 0,
          "explanation": "SMS needs no app and works well for critical notifications, but it costs more and is limited in format."
        },
        {
          "q": "What is wrong with an 'email → push → WhatsApp → SMS' fallback for everyone?",
          "options": [
            "It needs consent, priority and a stop rule; otherwise it is spam across four channels",
            "Too few channels",
            "You should add a pop-up",
            "Fallback should only run at night"
          ],
          "answer": 0,
          "explanation": "Fallback is not a cascade at any cost. It applies when delivery or response is missing, with consent and a shared frequency cap."
        },
        {
          "q": "What does the 24-hour window in WhatsApp mean?",
          "options": [
            "After a customer reply you can have a free-form dialogue; outside the window only an approved template",
            "A message is delivered within 24 hours",
            "A template lasts for one day",
            "You cannot send two messages within a day"
          ],
          "answer": 0,
          "explanation": "The window opens with a customer reply. Outside the window you can initiate only with an approved template under Meta policy."
        },
        {
          "q": "Why is SMS often more expensive per purchase than push?",
          "options": [
            "High cost per message with limited targeting and expensive scale",
            "Because SMS is harder to read",
            "Because push cannot be sent without consent",
            "Because SMS is delivered slower"
          ],
          "answer": 0,
          "explanation": "An SMS touch costs tens of kopecks to roubles per message; with low conversion the cost per purchase is much higher than push."
        },
        {
          "q": "What is a frequency cap?",
          "options": [
            "A limit on touches per customer over a period, weighted by channel and message type",
            "A limit on email size",
            "The maximum cost per click",
            "The number of links in an email"
          ],
          "answer": 0,
          "explanation": "A frequency cap is a shared pressure budget per customer; without it channels start overlapping and growing unsubscribes."
        },
        {
          "q": "When is push more appropriate than email?",
          "options": [
            "For a time-sensitive event: order status, a short deadline, an urgent change",
            "For an annual report",
            "For a complex scenario with tables",
            "For a legal notice"
          ],
          "answer": 0,
          "explanation": "Push wins on immediacy and short actions; complex formats and long scenarios are better carried by email."
        }
      ]
    },
    "design": {
      "short": "Design",
      "title": "Design and visual constraints",
      "lead": "CRM design is conversion infrastructure under hard constraints: email clients, dark mode, images-off, small screens and accessibility. Beauty without resilience does not work."
    },
    "offers": {
      "short": "Offers",
      "title": "Conversion optimisation and offers",
      "lead": "An offer is not a discount but a decision architecture: promise, proof, incentive, risk removal and friction reduction. We cover economics, sequences and tests."
    },
    "ml": {
      "short": "ML · NBA/NBO",
      "title": "ML, model logic, NBA and NBO",
      "lead": "A model is not a product but a component of a decision. We cover problem framing, churn/propensity/uplift, next best action and next best offer, decisioning architecture and model ops."
    },
    "future": {
      "short": "Future",
      "title": "The future of the field and careers in the AI era",
      "lead": "AI lowers the cost of producing content and tests but raises the value of judgement, data and causal measurement. We cover shifts, roles and a 90-day development plan."
    },
    "behavioral": {
      "short": "Behavioral",
      "title": "Behavioral Science: decision architecture",
      "lead": "Customers do not optimise LTV. They pick the easiest action in the moment. We look at how to design behaviour without sliding into manipulation."
    },
    "creative": {
      "short": "Creative & CRO",
      "title": "Creative & CRO: idea, message, landing",
      "lead": "CRO is not endless button A/B tests but a system for finding constraints and testing ideas. Creative is not decoration but a hypothesis about what drives the action."
    },
    "monetization": {
      "short": "Monetization",
      "title": "Offer Strategy & Subscription Monetization",
      "lead": "Monetisation is not a price but an architecture of choice: plans, trials, discounts, expansion and NRR. We cover how to make decisions rather than copy competitors' pricing."
    },
    "leadership": {
      "short": "Leadership & Capstone",
      "title": "CRM Leadership & Capstone",
      "lead": "A CRM leader is responsible not for mailings but for the system: base P&L, operating model, team, data, experiments and trust. The capstone assembles everything into a defensible plan."
    }
  }
};
