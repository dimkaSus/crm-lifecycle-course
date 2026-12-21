/* English content layer for the course.
   Keys mirror COURSE_MODULES ids. Modules without `content` here fall back to Russian
   and are marked in the UI as not translated yet. */
window.COURSE_CONTENT_EN = {
  "modules": {
    "metrics": {
      "short": "Metrics",
      "title": "Metrics and retention economics",
      "lead": "Retention, NCR, return rate, ARPU and funnel conversions are not a set of pretty numbers but a system of contracts. In this module we fix denominators, separate look-alike metrics and turn them into a manageable base economics.",
      "takeaways": [
        "Any metric is a contract: question, formula, grain, denominator, window, exclusions, owner and source.",
        "NCR is decrypted differently: net churn rate and net customer retention. In some companies it means net churn rate — fix the sign and the base.",
        "Return rate is also an anagram of meanings: reactivation, refund and product return use different formulas.",
        "ARPU without a defined base and revenue type is not comparable across periods or teams.",
        "Funnel conversions are counted from eligible, not from opens: opens are distorted by Apple MPP and preview bots."
      ],
      "content": "<p class=\"lead\">A metric becomes a management tool only when two analysts computing it independently get the same number. Everything else is a decorative dashboard. We start with the contract, then cover five groups of metrics that most often break reporting.</p>\n\n<h2 id=\"contract\">The metric contract: seven mandatory fields</h2>\n<p>Before building a chart, lock down the contract. It belongs next to the definition in the BI dictionary, not in the head of the metric owner.</p>\n<div class=\"table-wrap\"><table>\n<thead><tr><th>Field</th><th>What we fix</th><th>Example: NCR</th></tr></thead>\n<tbody>\n<tr><td><b>Question</b></td><td>Which decision the metric supports</td><td>How fast we lose the paying base after refunds are netted out</td></tr>\n<tr><td><b>Formula</b></td><td>Numerator and denominator in words and symbols</td><td>(Churned − Returned) / Paid base at the start of the period</td></tr>\n<tr><td><b>Grain</b></td><td>One row = who/what/when</td><td>Student-month; churn is recorded in the month the paid period ends</td></tr>\n<tr><td><b>Window</b></td><td>Observation period and lag</td><td>Calendar month; 30-day churn threshold; data closes on day 5</td></tr>\n<tr><td><b>Exclusions</b></td><td>Who/what is not counted</td><td>Test accounts, employees, migrants with distorted refunds</td></tr>\n<tr><td><b>Source</b></td><td>Table, mart, version</td><td><code>kpi_user_month</code>, <code>status</code> field, dbt model version</td></tr>\n<tr><td><b>Owner</b></td><td>Who is accountable for the number and changes</td><td>CRM Analytics Lead; changes via PR and changelog entry</td></tr>\n</tbody></table></div>\n\n<div class=\"callout trap\"><div class=\"cl\">Trap</div><p>\"Retention grew\" without naming the type of retention is not a fact but an invitation to argue. Gross logo, net logo, gross revenue and net revenue can move in different directions in the same month.</p></div>\n\n<h2 id=\"retention\">Retention: four different numbers</h2>\n<p>The word \"retention\" describes at least four constructs. They answer different questions and are not interchangeable.</p>\n<div class=\"table-wrap\"><table>\n<thead><tr><th>Metric</th><th>Formula</th><th>Question it answers</th><th>Where it breaks</th></tr></thead>\n<tbody>\n<tr><td><b>Gross logo retention</b></td><td>(Start − Churned) / Start</td><td>How many customers stayed, ignoring returns</td><td>Returns and reactivations are invisible; the base \"ages\"</td></tr>\n<tr><td><b>Net logo retention</b></td><td>(Start − Churned + Returned) / Start</td><td>How many customers stayed including win-back</td><td>Can exceed 100%; masks retention quality</td></tr>\n<tr><td><b>GRR</b></td><td>(Starting MRR − Churn − Contraction) / Starting MRR</td><td>How much revenue was retained without expansion</td><td>Mixes downgrade and full churn</td></tr>\n<tr><td><b>NRR</b></td><td>(Starting MRR − Churn − Contraction + Expansion) / Starting MRR</td><td>How much revenue was retained with growth inside the base</td><td>NRR growth can hide high logo churn</td></tr>\n</tbody></table></div>\n<p>For a subscription business, watch the pair <b>logo retention + NRR</b>. Logos show what share of customers stayed; NRR shows how much money stayed and grew. One without the other gives an incomplete picture: you can have 105% NRR while losing 30% of customers if the remaining ones buy a lot more.</p>\n<div class=\"formula\"><span class=\"fl\">Discounted cohort value</span>LTV<sub>cohort</sub> = &sum;<sub>t=0..T</sub> [ ARPU<sub>t</sub> &times; GrossMargin<sub>t</sub> &times; Survival<sub>t</sub> / (1 + d)<sup>t</sup> ] &minus; CAC</div>\n<p>The expression <code>ARPU / churn</code> is a convenient approximation, not the truth: it assumes constant churn and an infinite horizon. For real decisions, sum across the cohort with discounting and a cut-off.</p>\n\n<h2 id=\"ncr\">NCR: agree on the sign first</h2>\n<p>In the industry NCR most often means <b>Net Customer Retention</b> — the share of customers retained after churn and returns. In the operating reporting of some companies the same acronym is used for <b>Net Churn Rate</b>: (churn − returned) / base. This is not a cosmetic difference: 6% NCR in one reporting loop means \"we lost 6%\", in another — \"we retained 94%\".</p>\n<div class=\"formula\"><span class=\"fl\">Two incompatible readings</span><b>NCR as net churn:</b> (Churned &minus; Returned) / Base<sub>start</sub><br><b>NCR as net retention:</b> (Base<sub>start</sub> &minus; Churned + Returned) / Base<sub>start</sub><br><span class=\"cm\">The two values sum to 100% when the base and window match.</span></div>\n<p>Example: base 1,000, 80 churned, 20 returned. Gross churn = 8.0%, net churn = 6.0%, gross retention = 92.0%, net retention = 94.0%. If a report says \"NCR 6.0%\" without a definition, you cannot tell whether it is good or bad news.</p>\n<div class=\"callout note\"><div class=\"cl\">Rule</div><p>Always state the direction in the metric name: <b>NCR (net churn)</b> or <b>NCR (net retention)</b>. Put the formula and the base in the dashboard comment. The sign must not depend on who opened the report.</p></div>\n\n<h2 id=\"return\">Return rate: three different phenomena</h2>\n<div class=\"table-wrap\"><table>\n<thead><tr><th>Context</th><th>What is counted</th><th>Formula</th><th>Management meaning</th></tr></thead>\n<tbody>\n<tr><td><b>Subscription / EdTech</b></td><td>Reactivation after churn</td><td>Returned / Churned (or / Base)</td><td>Quality of win-back and reason for leaving</td></tr>\n<tr><td><b>Payments</b></td><td>Refunds / chargebacks</td><td>Refunded revenue / Gross revenue</td><td>Quality of product, billing, promises</td></tr>\n<tr><td><b>E-commerce</b></td><td>Product returns</td><td>Returned orders / Delivered orders</td><td>Fit, sizing, description, logistics</td></tr>\n</tbody></table></div>\n<p>Example: 80 churned, 20 returned. Return rate = 25% of churned or 2% of a 1,000 base — different numbers, and both can be useful if the denominator is named.</p>\n<p>In subscription, return rate is useful only together with the reason and window: returning on day 3 after cancellation or after 90 days are different scenarios. Compute <b>return rate by churned cohort</b> and separately <b>return rate by win-back channel</b>, otherwise the aggregate mixes organic return with promo reactivation.</p>\n\n<h2 id=\"arpu\">ARPU: the denominator matters more than the numerator</h2>\n<div class=\"formula\"><span class=\"fl\">Basic definitions</span>ARPU = Revenue / Average paying base<br>ARPPU = Revenue / Average paying users (paying only)<br>Average base = (Base<sub>start</sub> + Base<sub>end</sub>) / 2 <span class=\"cm\">or</span> daily average</div>\n<p>Example: 1,000 customers, $30,000 revenue → ARPU $30. If only 600 are paying, ARPPU = $50. Comparing $30 and $50 is wrong — they are different metrics.</p>\n<p>Three questions without which ARPU is not comparable:</p>\n<ul>\n<li><b>Which revenue?</b> Gross, net of refunds, accrual, cash, with or without VAT, in which currency and at what rate.</li>\n<li><b>Which base?</b> All registered, active, paying, paid_end, average for the period or daily average. For subscriptions the daily average is fairer than (start + end) / 2.</li>\n<li><b>Who is excluded?</b> B2B accounts, employees, tests, free trials, migrants.</li>\n</ul>\n<div class=\"callout trap\"><div class=\"cl\">Trap</div><p>ARPU rises while the business falls: the numerator is held up by upsell, the denominator shrinks due to churn. Always look at ARPU together with absolute revenue, the number of paying customers and churn. Rising ARPU with a shrinking base is not necessarily good news.</p></div>\n\n<h2 id=\"funnel\">Funnel conversions: from eligible, not from opens</h2>\n<p>In CRM a funnel almost always starts not with \"sent\" but with <b>eligible</b> — customers we had the right and the ability to message. This is the key denominator for comparing campaigns and channels.</p>\n<div class=\"table-wrap\"><table>\n<thead><tr><th>Step</th><th>Value</th><th>Step conversion</th><th>From eligible</th></tr></thead>\n<tbody>\n<tr><td>Eligible (consent + reachable + not suppressed)</td><td>1 000 000</td><td>—</td><td>100.0%</td></tr>\n<tr><td>Delivered</td><td>970 000</td><td>97.0%</td><td>97.0%</td></tr>\n<tr><td>Opened (including MPP and bots)</td><td>310 000</td><td>32.0%</td><td>31.0%</td></tr>\n<tr><td>Clicked</td><td>24 000</td><td>7.7% of opens</td><td>2.4%</td></tr>\n<tr><td>Session / landing</td><td>7 200</td><td>30.0% of clicks</td><td>0.72%</td></tr>\n<tr><td>Purchase</td><td>1 150</td><td>16.0% of sessions</td><td>0.115%</td></tr>\n</tbody></table></div>\n<div class=\"funnel-mini\">\n  <div class=\"funnel-row\"><span>Eligible</span><div class=\"funnel-track\"><i style=\"width:100%\"></i></div><span><b>1 000 000</b> · 100%</span></div>\n  <div class=\"funnel-row\"><span>Delivered</span><div class=\"funnel-track\"><i style=\"width:97%\"></i></div><span><b>970 000</b> · 97.0%</span></div>\n  <div class=\"funnel-row\"><span>Opened</span><div class=\"funnel-track\"><i style=\"width:31%;background:var(--em-2)\"></i></div><span><b>310 000</b> · 31.0%</span></div>\n  <div class=\"funnel-row\"><span>Clicked</span><div class=\"funnel-track\"><i style=\"width:2.4%;background:var(--amber)\"></i></div><span><b>24 000</b> · 2.4%</span></div>\n  <div class=\"funnel-row\"><span>Session</span><div class=\"funnel-track\"><i style=\"width:0.72%;background:var(--blue)\"></i></div><span><b>7 200</b> · 0.72%</span></div>\n  <div class=\"funnel-row\"><span>Purchase</span><div class=\"funnel-track\"><i style=\"width:0.115%;background:var(--coral);min-width:2px\"></i></div><span><b>1 150</b> · 0.115%</span></div>\n</div>\n<p class=\"small\" style=\"margin-top:-6px\">Bar width is the share of eligible, not of the previous step. On the right — absolute number and end-to-end share.</p>\n<p>Three rules:</p>\n<ul>\n<li><b>Open rate</b> is diagnostic, not a target. Apple Mail Privacy Protection prefetches pixels, corporate scanners open emails, and some customers read previews. Compare clicks and conversions, not opens.</li>\n<li><b>CTOR</b> (click-to-open) is useful for creative, not for comparing channels: push has no \"open\", WhatsApp has read receipts, SMS has delivery.</li>\n<li><b>End-to-end conversion</b> is computed from eligible to purchase, not as a product of rounded step rates. Rounding gives false precision.</li>\n</ul>\n<div class=\"formula\"><span class=\"fl\">Decomposition example</span>Revenue = Eligible &times; DeliveredRate &times; ClickRate &times; SessionRate &times; PurchaseRate &times; AOV<br><span class=\"cm\">Each multiplier is a separate hypothesis and a separate owner.</span></div>\n\n<h2 id=\"ltv\">LTV, payback and margin</h2>\n<p>LTV must be computed in <b>contribution margin</b>, not revenue. Otherwise you compare CAC with money you never had. For subscriptions the basic formula:</p>\n<div class=\"formula\"><span class=\"fl\">Simplified LTV</span>LTV = ARPU &times; GrossMargin &times; Lifetime<br>Lifetime &asymp; 1 / MonthlyChurn <span class=\"cm\">only with constant churn</span><br>Payback (months) = CAC / (ARPU &times; GrossMargin)</div>\n<p>If churn is 5% per month, the naive lifetime is 20 months. But a real retention curve is not exponential: the first months are harsher, then a core remains. That is why cohort LTV almost always differs from the formula. For decisions use <b>cohort LTV</b> and <b>cohort payback</b>, and keep the formula for a quick estimate only.</p>\n\n<h2 id=\"tree\">Metric tree: one identity</h2>\n<pre><code>Revenue\n├── Active paying base\n│   ├── New paying\n│   ├── Retained\n│   ├── Returned (win-back)\n│   └── − Churned\n└── ARPU\n    ├── Price / plan mix\n    ├── Expansion (upsell, cross-sell)\n    ├── Contraction (downgrade)\n    └── Discounts / refunds\n\nContribution = Revenue × Gross margin − Service cost − Incentives\n</code></pre>\n<p>The tree is not for beauty but for testing hypotheses: if Revenue grew, which node exactly moved? If ARPU grew, is it price, mix or expansion? If the base grew, is it new, return or slower churn? Without decomposition, growth cannot be reproduced.</p>\n\n<h2 id=\"guardrails\">Goodhart and guardrails</h2>\n<p>Any metric that becomes a target starts to get gamed. Four typical distortions in CRM:</p>\n<ul>\n<li><b>Open rate</b> — optimising the subject line at the expense of clicks and purchases.</li>\n<li><b>Conversion per send</b> — sending only to the \"hot\" to keep the denominator clean; reach falls, incremental revenue too.</li>\n<li><b>Retention</b> — retention at any cost: discounts, pauses, free extensions; margin suffers.</li>\n<li><b>ARPU</b> — aggressive upsell that lifts revenue now and churn 60 days later.</li>\n</ul>\n<p>Add 1–2 guardrails to every primary metric: refund rate, complaint rate, unsubscribe, 60-day churn, contribution margin, frequency pressure. A guardrail must not improve at the expense of the primary metric.</p>\n\n<div data-lab=\"unit-economics\"></div>\n\n<h2 id=\"case\">Teardown: retention fell by 2 p.p.</h2>\n<p>The typical reaction is to launch a win-back. Before spending budget, check five layers:</p>\n<ol>\n<li><b>Definition.</b> Did the base, window or return accounting change? Half of \"drops\" are methodological.</li>\n<li><b>Mix.</b> Did the share of a new channel or region with objectively lower retention grow? That is composition, not degradation.</li>\n<li><b>Cohorts.</b> Is the drop in all cohorts or only one? If only one — look for a change in product, price or onboarding.</li>\n<li><b>Product.</b> Did usage, quality, schedule or support change? CRM does not compensate for a product problem.</li>\n<li><b>Seasonality.</b> Compare with the same period last year and with a control group, not only with last month.</li>\n</ol>\n<div class=\"callout practice\"><div class=\"cl\">Practice</div><p>First build a <b>waterfall</b>: how much of the drop is explained by mix, how much by within-cohort behaviour, how much by definition. Only the residual is a candidate for a CRM intervention.</p></div>\n\n<h2 id=\"checklist\">Module checklist</h2>\n<ul>\n<li>Every metric has a contract: formula, grain, base, window, exclusions, owner.</li>\n<li>NCR is decrypted: net churn or net retention; the sign is stated.</li>\n<li>Return rate is defined as reactivation, refund or product return.</li>\n<li>ARPU is computed from the correct base and revenue type; absolute revenue and churn sit next to it.</li>\n<li>Conversions are computed from eligible; open rate is not used as a target.</li>\n<li>LTV is in contribution margin; payback is by cohort.</li>\n<li>The primary metric has guardrails.</li>\n</ul>\n",
      "caseHtml": "<h2 id=\"minicase\">Case: \"ARPU grew, revenue fell\"</h2>\n<p>The course: 50,000 paying customers, ARPU ₽1,200. In a month 4,000 customers churned, 500 returned after a pause. ARPU rose to ₽1,248 (+4%). The management report says: \"ARPU +4%, retention 93% — the base is healthy.\"</p>\n<p>In fact monthly revenue fell: 50,000 × 1,200 = ₽60.0M at the start of the period vs 46,500 × 1,248 = ₽58.0M at the end.</p>\n<div class=\"case-q\"><b>Question.</b> Which metric definitions does the line \"retention 93%\" hide, and how much of the revenue drop is explained by the base rather than price?</div>\n<details class=\"case-answer\"><summary><span class=\"case-open-txt\">Show solution</span><span class=\"case-close-txt\">Hide solution</span></summary><div class=\"case-body\">\n<p>\"Retention 93%\" here is net customer retention: (50,000 − 4,000 + 500) / 50,000. The same flow computed as net churn rate gives (4,000 − 500) / 50,000 = 7.0%. The same situation reads as \"retained 93%\" or \"lost 7%\" — and the report does not say which sign or base was used.</p>\n<p>ARPU is revenue over base. The denominator shrank by 7.0%, the price rose by 4%, so ARPU rose while revenue fell: 0.93 × 1.04 = 0.967, i.e. −3.3%. ARPU cannot be a growth KPI: it rises exactly when the base shrinks faster than the price falls.</p>\n<p><b>Conclusion.</b> In the metric contract, fix NCR against the base at the start of the period, absolute revenue, and ARPU only together with base size. A report saying \"retention 93%\" without a definition is an example of one number hiding the loss of 3,500 customers.</p>\n</div></details>\n<p class=\"case-src\">Synthetic example: the numbers are illustrative and are not benchmarks.</p>",
      "quiz": [
        {
          "q": "A report states: \"NCR = 6.0%\". What should you clarify first?",
          "options": [
            "Whether it is net churn rate or net customer retention, and which base is in the denominator",
            "Which currency is used",
            "How many emails were sent",
            "Which channel drove the returns"
          ],
          "answer": 0,
          "explanation": "The same acronym can mean a 6% loss or 94% retention. Without a definition and a base the number cannot be interpreted."
        },
        {
          "q": "ARPU grew by 8%, the paying base fell by 12%, revenue fell by 4%. What is more likely?",
          "options": [
            "Rising ARPU masks a shrinking base; you need absolute revenue and churn",
            "The business became more efficient and can scale",
            "This is a data error: ARPU cannot grow while the base falls",
            "Raise prices again urgently"
          ],
          "answer": 0,
          "explanation": "ARPU is a ratio. When the denominator shrinks it can rise even as revenue falls. Decisions need a pair of metrics, not one."
        },
        {
          "q": "Why can't open rate be the main KPI of an email campaign?",
          "options": [
            "It is distorted by Apple MPP, preview bots and corporate scanners; it is not equal to reading",
            "It is always lower than click rate",
            "Mail providers do not measure it",
            "It does not affect deliverability"
          ],
          "answer": 0,
          "explanation": "Open rate is a diagnostic signal, not a measure of attention. Decisions need clicks, sessions, conversions and incremental revenue."
        },
        {
          "q": "What is fairer for LTV in a subscription business?",
          "options": [
            "Discounted contribution margin over the cohort with the real retention curve",
            "First-month revenue multiplied by 12",
            "ARPU divided by CAC",
            "Total revenue divided by all registered users"
          ],
          "answer": 0,
          "explanation": "LTV must account for margin, real retention and discounting. ARPU/churn is only a rough estimate."
        },
        {
          "q": "What does the \"grain\" of a metric mean?",
          "options": [
            "The level at which one data row corresponds to one entity: a customer, an order or a day",
            "The sample size for the calculation",
            "How often the dashboard refreshes",
            "The currency unit of the report"
          ],
          "answer": 0,
          "explanation": "The grain defines what a metric is counted over. Mixing customer grain and order grain makes sums and averages stop reconciling."
        },
        {
          "q": "Base 20,000 customers, net churn rate 4%. How many paying customers were lost over the period?",
          "options": [
            "80",
            "400",
            "800",
            "4 000"
          ],
          "answer": 1,
          "explanation": "Net churn rate is the share of net loss against the base at the start of the period: 20,000 × 0.04 = 400 customers. Returns are already netted in the rate."
        },
        {
          "q": "CAC ₽36,000, monthly contribution margin per customer ₽1,200. In how many months does the customer pay back?",
          "options": [
            "12",
            "18",
            "30",
            "36"
          ],
          "answer": 2,
          "explanation": "Payback = CAC / monthly contribution = 36,000 / 1,200 = 30 months. If the customer lives shorter, acquisition is loss-making."
        },
        {
          "q": "Why is LTV = ARPU / churn a rough estimate rather than a metric?",
          "options": [
            "The formula ignores margin, discounting and the fact that retention changes month to month",
            "Because ARPU is always overstated",
            "Because churn is counted only for email",
            "Because LTV cannot be expressed in currency"
          ],
          "answer": 0,
          "explanation": "LTV is discounted contribution margin over a cohort. The ARPU / churn formula ignores margin, discounting and the retention curve."
        }
      ]
    },
    "goals": {
      "short": "Goals",
      "title": "CRM goals and objectives",
      "lead": "CRM is not a mailing factory but a system for managing the customer lifecycle and base economics. Here we translate a business goal into a lifecycle strategy, programs and measurable commitments.",
      "takeaways": [
        "CRM has three mandates: revenue, retention and customer experience quality — plus cost-to-serve as a constraint.",
        "Lifecycle stages are defined by behaviour and economics, not by arbitrary 'days since signup'.",
        "A goal decomposes into a program, a program into an experiment, an experiment into a metric with a guardrail.",
        "Prioritisation without incremental value becomes a list of ideas, not a plan.",
        "The operating model (central vs embedded) shapes speed and quality of execution more than tools do."
      ],
      "content": "<p class=\"lead\">A CRM lead is not accountable for the \"number of campaigns\" but for how the base turns into predictable revenue and retention. This is a management role at the intersection of P&amp;L, product, data and creative. Below — how to assemble it into a system.</p>\n\n<h2 id=\"mandate\">Three mandates and one constraint</h2>\n<div class=\"grid-3\">\n<div class=\"panel\"><div class=\"k\">Mandate 1</div><h4>Revenue</h4><p>Activation, expansion, win-back, purchase frequency. CRM moves revenue through behaviour, not through \"sending\".</p></div>\n<div class=\"panel\"><div class=\"k\">Mandate 2</div><h4>Retention</h4><p>Lower churn, longer useful life, return after churning. Here not only the campaign matters but the product.</p></div>\n<div class=\"panel\"><div class=\"k\">Mandate 3</div><h4>Experience</h4><p>Relevance, frequency, transparency, consent. A bad experience is future churn and a rising complaint rate.</p></div>\n</div>\n<p>The constraint is <b>cost-to-serve and margin</b>. You can retain a customer with a 40% discount, but if contribution margin is negative, that is not a success. So every program needs not only revenue targets but also margin/refund/fatigue guardrails.</p>\n\n<h2 id=\"value\">Where CRM creates value</h2>\n<p>Five levers, each with its own maths and constraint:</p>\n<div class=\"table-wrap\"><table>\n<thead><tr><th>Lever</th><th>Mechanics</th><th>Metric</th><th>Constraint</th></tr></thead>\n<tbody>\n<tr><td><b>Acquisition support</b></td><td>Lead-to-first-purchase conversion, onboarding</td><td>Lead → paid, time-to-first-value</td><td>Does not compensate for a bad product</td></tr>\n<tr><td><b>Activation</b></td><td>Drive to the \"aha moment\" and first result</td><td>Activation rate, D7/D30</td><td>Too many steps = drop-off</td></tr>\n<tr><td><b>Retention</b></td><td>Reduce churn, build habit</td><td>Logo retention, churn, NRR</td><td>A discount retains at the cost of margin</td></tr>\n<tr><td><b>Expansion</b></td><td>Upsell, cross-sell, annual plan</td><td>ARPU, expansion MRR</td><td>Premature upsell accelerates churn</td></tr>\n<tr><td><b>Reactivation</b></td><td>Bring back churned and dormant customers</td><td>Return rate, win-back ROI</td><td>Small base, high incentive cost</td></tr>\n</tbody></table></div>\n<p>It is useful to price one percentage point. Example: 100,000 paying customers, $30 ARPU, 8% monthly churn. One point of churn is 1,000 customers and $30,000 of monthly revenue, about $360,000 of annual revenue before compounding. That helps you choose where it is even worth spending effort.</p>\n<div class=\"callout note\"><div class=\"cl\">Don't confuse</div><p>Cutting churn by 1 p.p. and raising retention by 1 p.p. are not the same if the base and returns are accounted differently. Always convert to money and incremental margin.</p></div>\n\n<h2 id=\"bridge\">Base bridge: from 100k to 106k</h2>\n<p>The base does not change by a single \"retention percentage\" but by a flow: new, churned, returned. The bridge shows which lever contributes and who owns it.</p>\n<div class=\"bridge\">\n  <div class=\"bridge-row\"><span>Start base</span><div class=\"bridge-track\"><i style=\"width:94.3%\"></i></div><b>100 000</b></div>\n  <div class=\"bridge-row\"><span>+ New</span><div class=\"bridge-track\"><i style=\"width:11.3%;background:var(--em-2)\"></i></div><b>+12 000</b></div>\n  <div class=\"bridge-row neg\"><span>− Churn</span><div class=\"bridge-track\"><i style=\"width:7.5%\"></i></div><b>−8 000</b></div>\n  <div class=\"bridge-row lime\"><span>+ Returned</span><div class=\"bridge-track\"><i style=\"width:1.9%\"></i></div><b>+2 000</b></div>\n  <div class=\"bridge-row total\"><span>= End base</span><div class=\"bridge-track\"><i style=\"width:100%\"></i></div><b>106 000</b></div>\n</div>\n<p class=\"small\" style=\"margin-top:-4px\">Bar width is proportional to absolute contribution. This is not a cumulative waterfall but a flow bridge: each element is a separate program, owner and metric.</p>\n\n<h2 id=\"charter\">CRM charter: seven questions before the first campaign</h2>\n<p>A CRM leader starts not with a mailing calendar but with an explicit contract with the business. If the mandate is vague, every prioritisation turns into politics and success into an argument about whose attribution report is right.</p>\n<div class=\"table-wrap\"><table>\n<thead><tr><th>Question</th><th>What to lock</th><th>Example</th></tr></thead>\n<tbody>\n<tr><td><b>What are we accountable for?</b></td><td>Retention, revenue, contribution, NRR or a combination</td><td>90-day retained contribution in SMB</td></tr>\n<tr><td><b>Who owns the P&amp;L?</b></td><td>Budget, incentives, cost-to-serve, headcount</td><td>CRM lead owns the program budget and vendors</td></tr>\n<tr><td><b>Where are the decision rights?</b></td><td>What can change without approval: price, channel, segment, frequency</td><td>Price — with product; channel and frequency — CRM</td></tr>\n<tr><td><b>What is the scope?</b></td><td>Products, markets, segments, channels, transactional vs marketing</td><td>Paying B2C only, no B2B accounts</td></tr>\n<tr><td><b>What data?</b></td><td>Access to marts, identity, consent, refresh speed</td><td>Daily profile, hourly events, read-only warehouse</td></tr>\n<tr><td><b>What counts as success?</b></td><td>Primary metric, guardrails, horizon, holdout</td><td>Incremental renewal, discount depth, complaint</td></tr>\n<tr><td><b>What is out of scope?</b></td><td>Explicit non-goals to avoid diluting focus</td><td>Not accountable for acquisition channels or product pricing</td></tr>\n</tbody></table></div>\n<div class=\"callout practice\"><div class=\"cl\">Practice</div><p>Agree the charter on one page and revisit it quarterly. If the success metric changes every week, that is not strategy, it is reacting to noise.</p></div>\n\n<h2 id=\"lifecycle\">Lifecycle stages without cargo cult</h2>\n<p>Stages exist to route messages and budget, not to draw a pretty diagram. Define them by behaviour and economics, with explicit transition rules and priority.</p>\n<div class=\"table-wrap\"><table>\n<thead><tr><th>Stage</th><th>Working definition</th><th>Goal</th><th>Exit metric</th></tr></thead>\n<tbody>\n<tr><td><b>New</b></td><td>Registration/first contact, no value yet</td><td>First result</td><td>Activation event</td></tr>\n<tr><td><b>Activated</b></td><td>Has performed the key action N times</td><td>Habit</td><td>2nd and 3rd purchase / regular use</td></tr>\n<tr><td><b>Habit</b></td><td>Regular use or repeat purchases</td><td>Retention and expansion</td><td>Renewal / upgrade</td></tr>\n<tr><td><b>At-risk</b></td><td>Signal of declining activity or approaching period end</td><td>Prevent churn</td><td>Renewal / activity restored</td></tr>\n<tr><td><b>Churned</b></td><td>No payment/activity beyond threshold</td><td>Understand why, win back</td><td>Reactivation</td></tr>\n<tr><td><b>Win-back</b></td><td>Churned but still reachable and consented</td><td>Return with a relevant offer</td><td>Repeat purchase</td></tr>\n</tbody></table></div>\n<div class=\"flow\">\n  <div class=\"flow-step\"><div class=\"n\">01</div><b>New</b><small>first value</small></div><div class=\"flow-arrow\">→</div>\n  <div class=\"flow-step\"><div class=\"n\">02</div><b>Activated</b><small>aha / 1st result</small></div><div class=\"flow-arrow\">→</div>\n  <div class=\"flow-step\"><div class=\"n\">03</div><b>Habit</b><small>repeat / usage</small></div><div class=\"flow-arrow\">→</div>\n  <div class=\"flow-step gate\"><div class=\"n\">04</div><b>At-risk</b><small>signal / renewal</small></div><div class=\"flow-arrow\">→</div>\n  <div class=\"flow-step\"><div class=\"n\">05</div><b>Churned</b><small>no payment</small></div><div class=\"flow-arrow\">→</div>\n  <div class=\"flow-step\"><div class=\"n\">06</div><b>Win-back</b><small>if reachable</small></div>\n</div>\n<p><b>Stage priority</b> is mandatory: a customer must not receive onboarding, win-back and upsell at the same time. Build a waterfall: at-risk → churn prevention → win-back → expansion → nurture. Exceptions only by business rules.</p>\n<div class=\"callout trap\"><div class=\"cl\">Trap</div><p>\"Day 7\" is not a stage. If a customer activated on day 1, they do not need a \"how did it go\" email on day 7. A stage is a state, not a timer.</p></div>\n\n<h2 id=\"okr\">From goal to program: four levels</h2>\n<pre><code>Business goal:   +$2.4M contribution over 12 months\nLifecycle goal:  cut 90-day churn from 18% to 15% in the SMB segment\nProgram:         'Early warning + human assist' for at-risk SMB\nCampaign:        trigger 14 days before the period ends + renewal offer\nExperiment:      holdout 10%, primary metric = 90-day renewal, guardrail = discount depth\n</code></pre>\n<div class=\"goal-map\">\n  <div class=\"gm-top\"><div class=\"k\">Business goal</div><b>+$2.4M contribution</b><span>12 months · guardrail: average discount ≤8%</span></div>\n  <div class=\"gm-branches\">\n    <div class=\"gm-branch\"><div class=\"gm-node\"><b>Retention</b><small>churn 18% → 15%</small></div><div class=\"gm-leaves\"><span>At-risk assist</span><span>Onboarding</span><span>Pause plan</span></div></div>\n    <div class=\"gm-branch\"><div class=\"gm-node\"><b>Expansion</b><small>NRR 102% → 108%</small></div><div class=\"gm-leaves\"><span>Annual plan</span><span>Bundle</span><span>Seats</span></div></div>\n    <div class=\"gm-branch\"><div class=\"gm-node\"><b>Reactivation</b><small>return +2 p.p.</small></div><div class=\"gm-leaves\"><span>Win-back</span><span>New start</span><span>Sunset</span></div></div>\n  </div>\n</div>\n<p>A good goal answers four questions: <b>who</b> (segment), <b>what</b> (behaviour), <b>by how much</b> (effect), <b>when</b> (horizon). \"Improve retention\" is not a goal. \"Cut 90-day churn by 3 p.p. in SMB with ARPU above $200 without raising the average discount above 8%\" is a goal.</p>\n\n<h2 id=\"prioritize\">Prioritisation: count incremental value</h2>\n<div class=\"formula\"><span class=\"fl\">Expected value of an initiative</span>EV = Reach &times; IncrementalLift &times; ValuePerConversion &minus; ProgramCost &minus; FatigueCost<br><span class=\"cm\">Reach is eligible, not the whole base. Lift comes from an experiment or a conservative estimate.</span></div>\n<p>Impact / Confidence / Effort is useful as a quick filter but does not replace the calculation. If lift is unknown, start from the inverse question: what minimum lift makes the initiative pay back? If that is unrealistic, do not launch.</p>\n<div class=\"table-wrap\"><table>\n<thead><tr><th>Initiative</th><th>Reach</th><th>Lift hypothesis</th><th>Value</th><th>Confidence</th><th>Priority</th></tr></thead>\n<tbody>\n<tr><td>Onboarding redesign</td><td>12,000/mo</td><td>+6 p.p. activation</td><td>High</td><td>Medium</td><td>P1</td></tr>\n<tr><td>Win-back with 30% discount</td><td>8,000</td><td>+2 p.p. return</td><td>Medium</td><td>Low</td><td>P3</td></tr>\n<tr><td>At-risk human assist</td><td>1,200</td><td>+8 p.p. renewal</td><td>High</td><td>High</td><td>P1</td></tr>\n<tr><td>New WhatsApp channel</td><td>40,000</td><td>+1 p.p. CTOR</td><td>Medium</td><td>Medium</td><td>P2</td></tr>\n</tbody></table></div>\n\n<div data-lab=\"priority-matrix\"></div>\n\n<h2 id=\"portfolio\">Portfolio: 70/20/10 and a WIP limit</h2>\n<p>One successful scenario does not replace a portfolio. Manage three horizons and cap the number of concurrent initiatives: a team running 12 projects usually gets none of them to a statistically significant result.</p>\n<div class=\"table-wrap\"><table>\n<thead><tr><th>Horizon</th><th>Example</th><th>Share of capacity</th><th>Metric</th><th>Risk</th></tr></thead>\n<tbody>\n<tr><td><b>H1 · Improve</b></td><td>Onboarding, frequency, subject/CTA, suppression</td><td>~70%</td><td>Conversion, cost per eligible</td><td>Local maximum</td></tr>\n<tr><td><b>H2 · New</b></td><td>New channel, segment, offer, win-back</td><td>~20%</td><td>Incremental revenue, payback</td><td>Low power, novelty</td></tr>\n<tr><td><b>H3 · Infrastructure</b></td><td>Identity, event contract, CDP, uplift, AI</td><td>~10%</td><td>Match rate, latency, model quality</td><td>Long payback</td></tr>\n</tbody></table></div>\n<p>The shares are an example, not dogma. More important is to explicitly reserve capacity for H2/H3: if 100% of the team is busy with current campaigns, strategy will never start. WIP limit for experiments: 2–4 at a time, otherwise QA, measurement and attention get diluted.</p>\n\n<h2 id=\"operating\">Operating model</h2>\n<p>Three typical models, each with different speed and quality:</p>\n<ul>\n<li><b>Central team.</b> CRM lead, analyst, designer, CRM manager, engineer. Plus: standards, reuse, frequency control. Minus: queueing and distance from the product.</li>\n<li><b>Embedded pods.</b> A CRM specialist inside a product team. Plus: context and speed. Minus: duplication, conflicting communications, uneven maturity.</li>\n<li><b>Hub-and-spoke.</b> The hub sets data, tools, policy and measurement; spokes run campaigns. Plus: balance. Minus: requires strong governance.</li>\n</ul>\n<div class=\"op-model\">\n  <div class=\"op-card\"><div class=\"k\">Central</div><h4>One centre</h4><div class=\"op-mini\"><span class=\"op-node hub\">CRM hub</span><span class=\"op-lines\">→</span><span class=\"op-node\">Product A</span><span class=\"op-node\">Product B</span></div><p>Standards and reuse. Fast for a small team, slow across many products.</p></div>\n  <div class=\"op-card\"><div class=\"k\">Embedded</div><h4>Specialists in pods</h4><div class=\"op-mini\"><span class=\"op-node spoke\">Pod A</span><span class=\"op-node spoke\">Pod B</span><span class=\"op-node spoke\">Pod C</span></div><p>Context and speed. Risk: duplication, conflicting touches and uneven quality.</p></div>\n  <div class=\"op-card\"><div class=\"k\">Hub-and-spoke</div><h4>Hub + spokes</h4><div class=\"op-mini\"><span class=\"op-node hub\">Hub</span><span class=\"op-lines\">↔</span><span class=\"op-node spoke\">Spoke 1</span><span class=\"op-node spoke\">Spoke 2</span></div><p>Balance: the hub sets data, policy and measurement; spokes launch. Needs strong governance.</p></div>\n</div>\n<p>Regardless of the model, fix the RACI: who owns data, who owns the communication calendar, who owns experiments, who owns incidents. Without it, when something breaks everyone looks for a culprit, not a cause.</p>\n\n<h2 id=\"business-case\">How to defend the budget</h2>\n<p>A CRM business case is not \"we need a new tool\" but \"what outcome, what alternative, what does it cost, how we measure it and what happens if we do nothing\". Financial language improves the odds of being heard.</p>\n<div class=\"table-wrap\"><table>\n<thead><tr><th>Block</th><th>Question</th><th>Evidence</th></tr></thead>\n<tbody>\n<tr><td><b>Problem</b></td><td>Where is value lost and what does it cost?</td><td>Base size, churn, ARPU, contribution at risk</td></tr>\n<tr><td><b>Alternatives</b></td><td>What happens if we do nothing? What is cheaper?</td><td>Do nothing, fix product, discount, human assist</td></tr>\n<tr><td><b>Effect</b></td><td>What incremental effect, on which base?</td><td>Holdout, pilot, conservative lift, CI</td></tr>\n<tr><td><b>Cost</b></td><td>People, vendors, incentives, opportunity cost</td><td>TCO, payback, sensitivity</td></tr>\n<tr><td><b>Risk</b></td><td>What can go wrong and how do we limit it?</td><td>Guardrails, stages, kill switch</td></tr>\n<tr><td><b>Decision</b></td><td>What are we asking for and when do we revisit?</td><td>Budget, owner, decision date</td></tr>\n</tbody></table></div>\n<div class=\"callout note\"><div class=\"cl\">Language</div><p>\"The campaign lifted conversion by +12%\" is weaker than \"the program delivered $180k incremental contribution, 2.4-month payback, 10% holdout, guardrails in range\".</p></div>\n\n<h2 id=\"antipatterns\">Anti-patterns</h2>\n<ul>\n<li><b>Campaign-first.</b> Channel and creative are chosen first, then the goal and segment.</li>\n<li><b>Batch-and-blast.</b> The same message to the whole base because \"it is simpler\".</li>\n<li><b>Discount as default.</b> A discount replaces understanding why customers churn and destroys margin.</li>\n<li><b>No holdout.</b> Everyone got the campaign, there is nothing to compare with, the incremental effect is unknown.</li>\n<li><b>Local maxima.</b> Optimising open rate while purchases fall.</li>\n<li><b>Data debt.</b> Segments are built on dirty events and campaigns on stale profiles.</li>\n<li><b>Channel silos.</b> Email, push and in-app compete for the customer's attention with no shared frequency cap.</li>\n</ul>\n\n<div data-lab=\"lifecycle\"></div>\n\n<h2 id=\"case\">Teardown: discount as the only lever</h2>\n<p>The team sees 10% churn and launches a win-back with a 30% discount. Return rate rises, but a quarter later contribution margin falls and churn comes back. What happened: the discount attracted price-sensitive customers who will leave again and taught the base to wait for a discount. The right move is to split the causes: product, price, service, situational. Each has its own lever: onboarding, pause plan, human assist, downgrade; and a discount only where the economics can carry it.</p>\n\n<h2 id=\"checklist\">Module checklist</h2>\n<ul>\n<li>The goal is stated through segment, behaviour, effect and horizon.</li>\n<li>Every program has an incremental value and a guardrail.</li>\n<li>Lifecycle stages are defined by behaviour, have transition rules and priority.</li>\n<li>There is a shared calendar and frequency cap across channels.</li>\n<li>The operating model and RACI are fixed.</li>\n<li>A discount is neither the only nor the default lever.</li>\n</ul>\n",
      "caseHtml": "<h2 id=\"minicase\">Case: a win-back that hit the target and lost money</h2>\n<p>4,800 customers churned in a month. The team launched a win-back with a 30% discount and the goal \"bring back 25% of churned\". Result: 1,200 returns, goal met. The 10% holdout of the base (480 customers) got no discount — 18% returned. The plan costs ₽2,500, margin before the discount is 65%, after the discount 35%.</p>\n<div class=\"case-q\"><b>Question.</b> The program hit its goal. Calculate the effect on contribution margin and decide whether to scale or stop it.</div>\n<details class=\"case-answer\"><summary><span class=\"case-open-txt\">Show solution</span><span class=\"case-close-txt\">Hide solution</span></summary><div class=\"case-body\">\n<p>In the campaign group 4,800 × 0.90 × 0.25 = 1,080 customers returned. Contribution per customer: 2,500 × 0.35 = ₽875, total ₽945,000. In the holdout 4,800 × 0.18 = 864 customers would have returned without a discount: 2,500 × 0.65 = ₽1,625 each, total ₽1,404,000.</p>\n<p>The discount added 216 returns but destroyed margin on all 1,080, including the 864 who would have returned without it. Total: ₽945,000 vs ₽1,404,000 — minus ₽459,000 on the same churned flow.</p>\n<p><b>Conclusion.</b> The goal was framed as activity (\"bring back 25%\"), with no segment, horizon or contribution guardrail. The correct contract: bring back churned customers in segment X within 90 days, measure the lift against holdout, guardrail — contribution per churned customer not below baseline. Under that contract the program would have been stopped before launch or rebuilt: no discount, a personalised offer for those who respond to price.</p>\n</div></details>\n<p class=\"case-src\">Synthetic example: the numbers are illustrative and are not benchmarks.</p>",
      "quiz": [
        {
          "q": "Which set best describes the goal of a CRM program?",
          "options": [
            "Segment, target behaviour, expected effect, horizon and guardrail",
            "Channel, creative and launch date",
            "Number of emails and open rate",
            "A list of ideas for the quarter"
          ],
          "answer": 0,
          "explanation": "A goal must be testable and tied to a segment, behaviour, effect and a constraint. Channel and creative follow from it."
        },
        {
          "q": "Why is \"day 7 after registration\" a poor definition of a lifecycle stage?",
          "options": [
            "A stage is a behavioural state; a timer ignores activation and context",
            "Because day 7 is too early",
            "Because day 7 cannot be computed in SQL",
            "Because lifecycle stages are not needed"
          ],
          "answer": 0,
          "explanation": "The same time since signup means different states for different customers. A stage must be defined by actions and economics."
        },
        {
          "q": "What should you do before launching a win-back with a 30% discount?",
          "options": [
            "Estimate incremental margin, cannibalisation risk and the reason for churn",
            "Check that the discount is bigger than competitors'",
            "Send to the whole base to collect data faster",
            "Increase frequency to three emails a week"
          ],
          "answer": 0,
          "explanation": "A discount is an expensive lever. Start with economics, the reason for churn and a control group, otherwise you buy returns at the cost of margin."
        },
        {
          "q": "What typically breaks without a shared frequency cap across channels?",
          "options": [
            "The customer gets several touches in one day; unsubscribe and complaint rate rise",
            "Sending cost falls",
            "LTV increases",
            "Attribution improves"
          ],
          "answer": 0,
          "explanation": "Channels compete for the same attention. Without a shared touch budget you get fatigue and a broken experience."
        },
        {
          "q": "What does the CRM charter fix before the first campaign?",
          "options": [
            "Mandate, P&L accountability, decision rights, scope and success metrics",
            "The mailing calendar for the quarter",
            "A list of banned words in emails",
            "An onboarding email template"
          ],
          "answer": 0,
          "explanation": "The charter is a contract with the business: what we are accountable for, who owns the budget, what we decide ourselves, what is out of scope and how success is measured."
        },
        {
          "q": "The goal \"raise retention by 5 p.p.\" with no further detail. What is missing to make it testable?",
          "options": [
            "Segment, horizon and guardrail",
            "The channel name",
            "The button colour in the email",
            "The number of emails in the scenario"
          ],
          "answer": 0,
          "explanation": "A goal without a segment, a deadline and a guardrail cannot be tested: it is unclear for whom we count, when, and what counts as failure."
        },
        {
          "q": "Three mandates of the CRM function: revenue, retention and what else?",
          "options": [
            "Customer experience",
            "SEO",
            "Brand design",
            "Legal reporting"
          ],
          "answer": 0,
          "explanation": "CRM is accountable for revenue through behaviour, for retention and for experience: relevance, frequency, transparency and consent."
        },
        {
          "q": "Why write a guardrail for a program goal in advance?",
          "options": [
            "So growth is not bought at the cost of complaints, refunds and margin, and there is a stop criterion",
            "So the report looks fuller",
            "So the baseline is not counted",
            "So the holdout can be skipped"
          ],
          "answer": 0,
          "explanation": "A guardrail caps the price of victory: if complaint rate or refunds rise above the threshold, the goal is not considered met."
        }
      ]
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
