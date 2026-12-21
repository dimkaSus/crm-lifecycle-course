/* English content layer for the course: modules, glossary, exam bank, templates and practice builder.
   Modules without `content` here fall back to Russian and are marked as not translated yet. */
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
      "lead": "The CRM stack is a data supply chain with a feedback loop. A failure at any layer looks like a 'bad campaign', while the cause is identity, an event schema or consent.",
      "takeaways": [
        "CRM architecture is a data supply chain: sources → ingestion → identity → profile → decisioning → orchestration → channels → measurement.",
        "An event without a contract (name, version, mandatory fields, idempotency) is future garbage in segments.",
        "Identity resolution is the main source of duplicates and 'four emails to one customer'.",
        "Deliverability is authentication, reputation, hygiene and complaints; one campaign can ruin a domain.",
        "Consent and suppression must be technically enforced rules, not a 'checkbox in the brief'."
      ],
      "content": "<p class=\"lead\">The technical layer of CRM is usually invisible in reports until it breaks. Then it turns out the segment was built on a stale event, push goes out without consent, and one customer exists in four profiles. Let's walk through the architecture and control points.</p>\n\n<h2 id=\"architecture\">Reference architecture</h2>\n<p>Nine layers that should be explicitly designed. Not every business needs a separate product on each layer, but the function must exist.</p>\n<pre><code>Sources            web / app / backend / CRM / support / offline\n   ↓\nIngestion          SDK, API, webhooks, batch, CDC, streaming\n   ↓\nIdentity           deterministic + probabilistic graph, merge rules\n   ↓\nProfile            customer 360, consents, subscriptions, scores\n   ↓\nDecisioning        segments, eligibility, NBA/NBO, arbitration\n   ↓\nOrchestration      journeys, triggers, waits, frequency caps\n   ↓\nChannels           email, push, WhatsApp, SMS, in-app, pop-up\n   ↓\nMeasurement        events, exposure, holdouts, attribution, experiments\n   ↓\nGovernance         schema, PII, access, retention, QA, observability</code></pre>\n<p>The key principle: <b>exposure</b> (the fact of an impression or send) must return to the warehouse with the same identifier as the conversion. Otherwise you can neither attribute, nor build a holdout, nor train a model.</p>\n\n<div class=\"arch-map\">\n  <div class=\"arch-band\"><div class=\"arch-label\">Data plane</div><div class=\"arch-boxes\">\n    <div class=\"arch-box\"><b>Sources</b><span>web / app / billing / support</span></div><div class=\"arch-arrow\">→</div>\n    <div class=\"arch-box\"><b>Ingestion</b><span>SDK / API / CDC / batch</span></div><div class=\"arch-arrow\">→</div>\n    <div class=\"arch-box\"><b>Identity</b><span>graph / merge / unmerge</span></div><div class=\"arch-arrow\">→</div>\n    <div class=\"arch-box\"><b>Profile</b><span>360 / consent / scores</span></div>\n  </div></div>\n  <div class=\"arch-band\"><div class=\"arch-label\">Decision plane</div><div class=\"arch-boxes\">\n    <div class=\"arch-box decision\"><b>Segments</b><span>eligible / suppression</span></div><div class=\"arch-arrow\">→</div>\n    <div class=\"arch-box decision\"><b>Eligibility</b><span>consent / frequency</span></div><div class=\"arch-arrow\">→</div>\n    <div class=\"arch-box decision\"><b>NBA / NBO</b><span>action / offer</span></div><div class=\"arch-arrow\">→</div>\n    <div class=\"arch-box decision\"><b>Arbitration</b><span>priority / pressure</span></div>\n  </div></div>\n  <div class=\"arch-band\"><div class=\"arch-label\">Activation</div><div class=\"arch-boxes\">\n    <div class=\"arch-box activation\"><b>Orchestration</b><span>journeys / waits / triggers</span></div><div class=\"arch-arrow\">→</div>\n    <div class=\"arch-box activation\"><b>Channels</b><span>email / push / WA / SMS / in-app</span></div>\n  </div></div>\n  <div class=\"arch-band\"><div class=\"arch-label\">Feedback</div><div class=\"arch-boxes\">\n    <div class=\"arch-box feedback\"><b>Exposure</b><span>campaign / variant / eligible</span></div><div class=\"arch-arrow\">→</div>\n    <div class=\"arch-box feedback\"><b>Measurement</b><span>conversion / holdout</span></div><div class=\"arch-arrow\">→</div>\n    <div class=\"arch-box feedback\"><b>Experiments</b><span>SRM / lift / decision</span></div>\n  </div></div>\n  <div class=\"arch-cross\"><b>Cross-cutting:</b> schema &amp; data contracts · consent &amp; PII · access &amp; retention · QA &amp; release · observability &amp; incident response</div>\n</div>\n<p class=\"small\" style=\"margin-top:-6px\">The layers are not necessarily separate vendors. What matters is the function and the contract between layers: what is passed, with what delay, who owns quality.</p>\n\n<div data-lab=\"stack\"></div>\n\n<h2 id=\"contracts\">Data contracts: who guarantees quality</h2>\n<p>A contract is not a document for the sake of a document. It is an agreement between producer and consumer: which fields are mandatory, with what delay data arrives, what happens on a violation and who responds.</p>\n<div class=\"table-wrap\"><table>\n<thead><tr><th>Producer</th><th>Event</th><th>Guarantee</th><th>Owner</th><th>Alert</th></tr></thead>\n<tbody>\n<tr><td>Billing</td><td><code>subscription_renewed</code></td><td>UTC, revenue, currency, plan_id; lag &lt; 5 min</td><td>Billing team</td><td>Volume −30% or lag &gt; 15 min</td></tr>\n<tr><td>Web</td><td><code>checkout_started</code></td><td>event_id, customer_id, step; lag &lt; 2 min</td><td>Web team</td><td>Share of events without customer_id &gt; 3%</td></tr>\n<tr><td>App</td><td><code>push_delivered</code></td><td>campaign_id, variant, platform; at-least-once</td><td>Mobile team</td><td>Delivery rate drops &gt; 10%</td></tr>\n<tr><td>Support</td><td><code>ticket_created</code></td><td>PII masking, category, SLA</td><td>Support ops</td><td>Category spike</td></tr>\n</tbody></table></div>\n<div class=\"callout note\"><div class=\"cl\">Principle</div><p>If an event has no owner and SLA, sooner or later it becomes \"data we don't trust\". A contract matters more than a dashboard: a dashboard shows the symptom, a contract prevents the disease.</p></div>\n\n<h2 id=\"events\">Event taxonomy: a contract instead of a zoo</h2>\n<p>A bad event schema is when <code>purchase</code>, <code>Purchase</code>, <code>order_paid</code> and <code>payment_success</code> mean the same thing in different teams. A good schema has:</p>\n<ul>\n<li><b>One naming pattern</b>: <code>object_action</code> in snake_case, schema version, owner.</li>\n<li><b>Mandatory fields</b>: <code>event_id</code>, <code>customer_id</code>, <code>occurred_at</code> (UTC), <code>received_at</code>, <code>source</code>, <code>schema_version</code>, <code>consent</code>, <code>currency</code>.</li>\n<li><b>Idempotency</b>: repeated delivery must not double a purchase. The key is <code>event_id</code> + source.</li>\n<li><b>Validation on ingest</b>: mandatory fields, allowed values, types; bad events go to dead-letter, not to the mart.</li>\n<li><b>Versioning</b>: a schema change does not break old dashboards; the migration is documented.</li>\n</ul>\n<pre><code>{\n  \"event_id\": \"evt_01J8...\",\n  \"type\": \"subscription_renewed\",\n  \"schema_version\": \"2.1\",\n  \"customer_id\": \"cus_1842\",\n  \"occurred_at\": \"2026-11-03T09:14:22Z\",\n  \"received_at\": \"2026-11-03T09:14:25Z\",\n  \"source\": \"billing\",\n  \"properties\": {\n    \"plan_id\": \"pro_annual\",\n    \"revenue\": 348.00,\n    \"currency\": \"USD\",\n    \"payment_method\": \"card\"\n  },\n  \"consent\": { \"email\": true, \"push\": false }\n}</code></pre>\n<div class=\"callout trap\"><div class=\"cl\">Trap</div><p>A <code>purchase</code> event without <code>currency</code> and <code>revenue_type</code> (gross/net/refund) turns into unreconcilable revenue a month later. Currency and amount type are mandatory fields, not a \"wish\".</p></div>\n\n<div class=\"flow\">\n  <div class=\"flow-step\"><div class=\"n\">01</div><b>Producer</b><small>web / app / billing</small></div><div class=\"flow-arrow\">→</div>\n  <div class=\"flow-step\"><div class=\"n\">02</div><b>SDK / API</b><small>event_id, timestamp</small></div><div class=\"flow-arrow\">→</div>\n  <div class=\"flow-step gate\"><div class=\"n\">03</div><b>Validation</b><small>schema / required / dedupe</small></div><div class=\"flow-arrow\">→</div>\n  <div class=\"flow-step\"><div class=\"n\">04</div><b>Warehouse</b><small>raw → modeled → mart</small></div><div class=\"flow-arrow\">→</div>\n  <div class=\"flow-step\"><div class=\"n\">05</div><b>Activation</b><small>segment / trigger / model</small></div>\n</div>\n<p class=\"small\" style=\"margin-top:-6px\">Validation is not a nice-to-have. A bad event must land in a dead-letter queue with a reason, not in the mart where it quietly distorts the segment.</p>\n\n<h2 id=\"identity\">Identity resolution</h2>\n<p>In B2C there are usually several identifiers: cookie, device_id, email, phone, user_id, external billing_id. The task is to stitch them into one profile without merging different people and without splitting one person.</p>\n<div class=\"table-wrap\"><table>\n<thead><tr><th>Approach</th><th>When it works</th><th>Risk</th></tr></thead>\n<tbody>\n<tr><td><b>Deterministic</b></td><td>There is an explicit key: login, email, phone, billing_id</td><td>One email shared by different people; phone number changes</td></tr>\n<tr><td><b>Probabilistic</b></td><td>No explicit key, matching needed by a combination of attributes</td><td>False positive → mixed PII and communications</td></tr>\n<tr><td><b>Household / account</b></td><td>B2B or a family subscription</td><td>One payer — several users</td></tr>\n</tbody></table></div>\n<p>Merge rules must be versioned: what to do when emails conflict, which profile is primary, whether profiles can be split. <b>Unmerge</b> and an audit log are mandatory. The B2B hierarchy (account → contact → user) is designed separately: a campaign to an account and a campaign to a user are different units.</p>\n<div class=\"callout practice\"><div class=\"cl\">Practice</div><p>Build a report: \"one customer — how many profiles and how many touches in 7 days\". If the distribution has a long tail, the problem is not creative but identity and orchestration.</p></div>\n\n<div class=\"identity-map\">\n  <div class=\"id-col\"><div class=\"k\">Identifiers</div><div class=\"id-chips\"><span class=\"id-chip\">cookie</span><span class=\"id-chip\">device_id</span><span class=\"id-chip\">email</span><span class=\"id-chip\">phone</span><span class=\"id-chip\">billing_id</span></div></div>\n  <div class=\"id-arrow\">→</div>\n  <div class=\"id-col\"><div class=\"k\">Match rules</div><h4>Deterministic + probabilistic</h4><p>Explicit keys take priority; probabilistic matching only with a threshold and audit.</p></div>\n  <div class=\"id-arrow\">→</div>\n  <div class=\"id-col dark\"><div class=\"k\">Profile</div><h4>Customer 360</h4><div class=\"id-chips\"><span class=\"id-chip\">consent</span><span class=\"id-chip\">subscription</span><span class=\"id-chip\">scores</span><span class=\"id-chip\">events</span></div><p style=\"margin-top:5px\">Merge / unmerge, primary id, history.</p></div>\n</div>\n\n<h2 id=\"model\">Data model and grain</h2>\n<p>Five core entities that must have stable keys and history:</p>\n<ul>\n<li><b>Customer</b>: identifiers, attributes, status, consent, timezone, locale.</li>\n<li><b>Event</b>: action, time, properties, source, schema_version.</li>\n<li><b>Subscription / order</b>: plan, period, amount, status, reason for ending.</li>\n<li><b>Exposure</b>: campaign_id, variant, channel, timestamp, eligible, delivered.</li>\n<li><b>Consent / suppression</b>: channel, status, source, date, proof.</li>\n</ul>\n<p>A typical mistake is calling a customer \"active\" by their last event without separating <b>event time</b> from <b>processing time</b>. A 6-hour ingestion lag changes the \"not seen for 7 days\" segment and the \"abandoned cart\" trigger. Fix which time the rule is built on.</p>\n\n<h2 id=\"integrations\">Integrations: latency vs cost</h2>\n<div class=\"table-wrap\"><table>\n<thead><tr><th>Pattern</th><th>Latency</th><th>When to use</th><th>Control</th></tr></thead>\n<tbody>\n<tr><td>Batch / SFTP</td><td>Hours–days</td><td>Reference data, historical loads, reports</td><td>Schedule, checksum, idempotency</td></tr>\n<tr><td>API / request-response</td><td>Seconds</td><td>Profile, segment, send</td><td>Rate limit, timeouts, retry</td></tr>\n<tr><td>Webhook / event</td><td>Seconds–minutes</td><td>Triggers, payments, delivery statuses</td><td>Signature, retry, DLQ, ordering</td></tr>\n<tr><td>Streaming</td><td>ms–seconds</td><td>Real-time decisioning, anti-fraud</td><td>Exactly-once/at-least-once, backpressure</td></tr>\n</tbody></table></div>\n<p>Any integration must have a <b>dead-letter queue</b>, <b>retry with backoff</b> and an <b>alert on error growth</b>. \"Quietly lost 2% of events\" is the worst kind of failure: the numbers look plausible.</p>\n\n<h2 id=\"buildbuy\">Build vs buy: TCO, not the licence price</h2>\n<p>The decision to \"buy a CDP\" or \"build on the warehouse\" is not a religious argument. Count the total cost: licence, integration, people, support, speed of change, lock-in and cost of exit.</p>\n<div class=\"table-wrap\"><table>\n<thead><tr><th>Criterion</th><th>Buy / SaaS</th><th>Build / composable</th></tr></thead>\n<tbody>\n<tr><td>Time-to-value</td><td>Fast if the process is standard</td><td>Longer, but closer to the process</td></tr>\n<tr><td>Integration</td><td>Ready connectors, limited customisation</td><td>Full control, higher engineering load</td></tr>\n<tr><td>Data ownership</td><td>Depends on the vendor and contract</td><td>Stays with you</td></tr>\n<tr><td>Cost</td><td>Predictable subscription + overage</td><td>People, infrastructure, support</td></tr>\n<tr><td>Lock-in</td><td>Export, API, termination</td><td>Low, but your own tech debt grows</td></tr>\n</tbody></table></div>\n\n<h2 id=\"realtime\">Batch, micro-batch or streaming</h2>\n<p>Real-time is not a goal, it is a cost. Choose by business trigger: if an \"abandoned cart\" tolerates 15 minutes, micro-batch is cheaper and more reliable than streaming.</p>\n<div class=\"table-wrap\"><table>\n<thead><tr><th>Pattern</th><th>Latency</th><th>Complexity</th><th>When</th></tr></thead>\n<tbody>\n<tr><td>Batch</td><td>Hours</td><td>Low</td><td>Digests, reports, historical cohorts</td></tr>\n<tr><td>Micro-batch</td><td>5–30 min</td><td>Medium</td><td>Triggers, segments, most CRM scenarios</td></tr>\n<tr><td>Streaming</td><td>Seconds</td><td>High</td><td>Real-time decisioning, anti-fraud, in-session</td></tr>\n</tbody></table></div>\n\n<h2 id=\"deliverability\">Deliverability: reputation as an asset</h2>\n<p>Deliverability is not an \"ESP setting\" but the combination of authentication, reputation, hygiene and recipient behaviour. The baseline minimum:</p>\n<ul>\n<li><b>SPF, DKIM, DMARC</b> for the domain; DMARC policy and reports; domain alignment.</li>\n<li><b>A separate sending domain/subdomain</b> for marketing and transactional so an incident does not kill critical emails.</li>\n<li><b>Warm-up</b> of a new IP/domain: gradual volume growth, engaged segments first.</li>\n<li><b>Hygiene</b>: hard bounce suppression, validation, double opt-in where appropriate, sunset for inactive.</li>\n<li><b>Complaints</b>: keep complaint rate well below provider thresholds; Gmail/Yahoo require one-click unsubscribe for bulk senders and monitor spam rate (<a class=\"cite\" href=\"https://support.google.com/a/answer/81126\" target=\"_blank\" rel=\"noopener noreferrer\">Gmail sender guidelines</a> · <a class=\"cite\" href=\"https://senders.yahooinc.com/best-practices/\" target=\"_blank\" rel=\"noopener noreferrer\">Yahoo sender best practices</a>).</li>\n<li><b>Content</b>: do not promise what does not exist; links to transparent pages; a clear sender name.</li>\n</ul>\n<div class=\"callout warn\"><div class=\"cl\">Policies change</div><p>Requirements from Gmail, Yahoo, Apple and Meta change. Before launch, check the providers' current official documentation, not last year's checklist.</p></div>\n<p><b>Apple Mail Privacy Protection</b> distorts open rate but not clicks or purchases. Build diagnostics on clicks, delivery, complaints and conversions. For push and WhatsApp rely on your platform metrics, not email analogues. How prefetch works: <a class=\"cite\" href=\"https://support.apple.com/guide/mail/mail-privacy-protection-mlhlp1205/mac\" target=\"_blank\" rel=\"noopener noreferrer\">Apple Mail Privacy Protection</a>.</p>\n\n<div class=\"flow\">\n  <div class=\"flow-step\"><div class=\"n\">01</div><b>Authenticate</b><small>SPF / DKIM / DMARC</small></div><div class=\"flow-arrow\">→</div>\n  <div class=\"flow-step\"><div class=\"n\">02</div><b>Warm-up</b><small>volume + engaged first</small></div><div class=\"flow-arrow\">→</div>\n  <div class=\"flow-step\"><div class=\"n\">03</div><b>Send</b><small>throttle / quiet hours</small></div><div class=\"flow-arrow\">→</div>\n  <div class=\"flow-step\"><div class=\"n\">04</div><b>Observe</b><small>bounce / complaint / inbox</small></div><div class=\"flow-arrow\">→</div>\n  <div class=\"flow-step\"><div class=\"n\">05</div><b>Suppress</b><small>hard bounce / complaint / sunset</small></div><div class=\"flow-arrow\">→</div>\n  <div class=\"flow-step\"><div class=\"n\">06</div><b>Reputation</b><small>domain / IP / sender</small></div>\n</div>\n<p class=\"small\" style=\"margin-top:-6px\">This is a loop, not a one-off setup: reputation is a shared domain asset, and an incident in one stream affects all the others.</p>\n\n<h2 id=\"consent\">Consent, privacy and suppression</h2>\n<p>Consent is not just a legal document. It is a technical rule that must be enforced <b>before</b> sending, at the segment, orchestrator and channel level.</p>\n<ul>\n<li><b>Per-channel</b>: consent to email does not mean consent to WhatsApp or SMS.</li>\n<li><b>Proof</b>: store the source, date, wording and policy version.</li>\n<li><b>Preference centre</b>: the customer can reduce frequency or choose channels without unsubscribing entirely.</li>\n<li><b>Suppression</b>: global and local lists, reason, expiry, who lifted it.</li>\n<li><b>Retention</b>: do not store PII longer than necessary; deletion must reach all systems.</li>\n</ul>\n<p>For GDPR/CCPA what matters is lawful basis, minimisation, the right of access/erasure and processing by vendors. For WhatsApp — Meta's separate policy and templates; for SMS — local sender ID and opt-out rules. Sources: <a class=\"cite\" href=\"https://eur-lex.europa.eu/eli/reg/2016/679/oj\" target=\"_blank\" rel=\"noopener noreferrer\">GDPR, Regulation 2016/679</a> · <a class=\"cite\" href=\"https://oag.ca.gov/privacy/ccpa\" target=\"_blank\" rel=\"noopener noreferrer\">CCPA</a> · <a class=\"cite\" href=\"https://business.whatsapp.com/policy\" target=\"_blank\" rel=\"noopener noreferrer\">WhatsApp Business Policy</a>.</p>\n\n<div class=\"flow\">\n  <div class=\"flow-step\"><div class=\"n\">01</div><b>Collect</b><small>channel / purpose / proof</small></div><div class=\"flow-arrow\">→</div>\n  <div class=\"flow-step\"><div class=\"n\">02</div><b>Store</b><small>source / date / version</small></div><div class=\"flow-arrow\">→</div>\n  <div class=\"flow-step gate\"><div class=\"n\">03</div><b>Eligibility gate</b><small>consent + suppression</small></div><div class=\"flow-arrow\">→</div>\n  <div class=\"flow-step\"><div class=\"n\">04</div><b>Send</b><small>only if gate passed</small></div><div class=\"flow-arrow\">→</div>\n  <div class=\"flow-step\"><div class=\"n\">05</div><b>Audit</b><small>log / DSAR / deletion</small></div>\n</div>\n<div class=\"callout trap\"><div class=\"cl\">Incident</div><p>If a message went out without consent, it is not a \"minor bug\" but an incident with legal and reputational risk. You need a stop, an audit of those affected, notification and a systemic fix.</p></div>\n\n<h2 id=\"qa\">QA and the release process</h2>\n<p>A campaign is a release. It needs a test environment, seed list, rendering check, links, UTM, dynamic fallbacks, throttling, quiet hours and a kill switch.</p>\n<div class=\"table-wrap\"><table>\n<thead><tr><th>Check</th><th>Minimum</th></tr></thead>\n<tbody>\n<tr><td>Audience</td><td>Size, overlaps, suppression, consent, test accounts</td></tr>\n<tr><td>Content</td><td>Dynamic fields with fallbacks, links, alt, dark mode, images-off</td></tr>\n<tr><td>Delivery</td><td>Seed lists, domain, IP, throttling, timezone, quiet hours</td></tr>\n<tr><td>Data</td><td>UTM, campaign_id, variant, exposure, conversion event</td></tr>\n<tr><td>Rollback</td><td>Kill switch, pause, relaunch, who decides</td></tr>\n</tbody></table></div>\n\n<div class=\"pipeline\">\n  <div class=\"flow-step\"><div class=\"n\">01</div><b>Brief</b><small>goal / segment / guardrails</small></div>\n  <div class=\"flow-step\"><div class=\"n\">02</div><b>Build</b><small>template / logic / UTM</small></div>\n  <div class=\"flow-step\"><div class=\"n\">03</div><b>QA</b><small>seed / links / consent</small></div>\n  <div class=\"flow-step\"><div class=\"n\">04</div><b>Throttle</b><small>volume / timezone</small></div>\n  <div class=\"flow-step\"><div class=\"n\">05</div><b>Send</b><small>monitor first hour</small></div>\n  <div class=\"flow-step\"><div class=\"n\">06</div><b>Monitor</b><small>delivery / complaint / lag</small></div>\n  <div class=\"flow-step gate\"><div class=\"n\">07</div><b>Rollback</b><small>kill switch / owner</small></div>\n</div>\n\n<h2 id=\"observability\">Observability: what to monitor</h2>\n<ul>\n<li><b>Event volume and lag</b>: a 30% drop in the stream is a signal, not a \"quiet day\".</li>\n<li><b>Identity match rate</b>: share of events tied to a profile; growth in unmatched is an SDK problem.</li>\n<li><b>Send / deliver / bounce / complaint</b> by channel and domain.</li>\n<li><b>Pipeline freshness</b>: age of the last successful load; a segment must not be built on yesterday's data if real-time was promised.</li>\n<li><b>Suppression violations</b>: zero is the norm; any case is an incident.</li>\n<li><b>Experiment integrity</b>: SRM, share of exposure without a variant, assignment mismatch.</li>\n</ul>\n<div class=\"health-grid\">\n  <div class=\"health-card\"><div class=\"k\">Event lag</div><b>4 min</b><span>OK · threshold 15</span></div>\n  <div class=\"health-card warn\"><div class=\"k\">Identity match</div><b>92%</b><span>watch · target 95</span></div>\n  <div class=\"health-card\"><div class=\"k\">Complaint</div><b>0.08%</b><span>OK · threshold 0.3</span></div>\n  <div class=\"health-card\"><div class=\"k\">Suppression violations</div><b>0</b><span>OK · incident at 1</span></div>\n</div>\n<div class=\"health-bars\" aria-hidden=\"true\"><i style=\"height:38%\"></i><i style=\"height:52%\"></i><i style=\"height:47%\"></i><i style=\"height:61%\"></i><i style=\"height:74%\"></i><i style=\"height:68%\"></i><i style=\"height:81%\"></i><i style=\"height:66%\"></i><i style=\"height:72%\"></i><i style=\"height:88%\"></i><i style=\"height:91%\"></i><i style=\"height:84%\"></i><i style=\"height:76%\"></i><i style=\"height:69%\"></i><i style=\"height:58%\"></i><i style=\"height:64%\"></i><i style=\"height:71%\"></i><i style=\"height:79%\"></i><i style=\"height:86%\"></i><i style=\"height:93%\"></i><i style=\"height:89%\"></i><i style=\"height:82%\"></i><i style=\"height:75%\"></i><i style=\"height:68%\"></i></div>\n<p class=\"small\" style=\"margin-top:4px\">Example panel: every signal has a threshold, an owner and an action. A dashboard without a runbook is just pretty numbers.</p>\n<p>Set up <b>data contracts</b> between teams: who produces the event, which fields are guaranteed, with what delay, what happens on failure. A contract matters more than a dashboard.</p>\n\n<h2 id=\"security\">Security</h2>\n<p>Minimise PII, access by least privilege, secrets in a vault, logs without sensitive fields. Separately vet vendors: where data is stored, who has access, how it is deleted, whether there are sub-processors. Models and segments must not become a back channel for leaks.</p>\n\n<h2 id=\"runbook\">Incident runbook: what to do when something breaks</h2>\n<p>Every incident type needs a short scenario: symptom → first check → action → owner. Without a runbook the team spends the first 30 minutes figuring out who is to blame.</p>\n<div class=\"table-wrap\"><table>\n<thead><tr><th>Symptom</th><th>First check</th><th>Action</th><th>Owner</th></tr></thead>\n<tbody>\n<tr><td>Event stream dropped</td><td>Volume, lag, DLQ, SDK errors</td><td>Stop sends on dirty data, switch on fallback</td><td>Data / CRM ops</td></tr>\n<tr><td>Customer receives duplicates</td><td>Identity, journey state, frequency cap</td><td>Pause journey, merge, suppress duplicate</td><td>CRM ops</td></tr>\n<tr><td>Complaint spike</td><td>Domain, IP, segment, content</td><td>Reduce volume, stop the campaign, check consent</td><td>Deliverability</td></tr>\n<tr><td>Message without consent</td><td>Suppression, consent store, version</td><td>Stop, audit affected, notify legal</td><td>CRM lead / legal</td></tr>\n</tbody></table></div>\n\n<h2 id=\"case\">Teardown: \"a customer got four emails in a day\"</h2>\n<p>The cause is almost never one bug but a combination: two profiles (email and device), three journeys (onboarding, win-back, promo), no shared frequency cap and a suppression delay. The cure: identity merge, a single customer_id in exposure, a global pressure budget, stage priority and an anomaly alert on touches.</p>\n\n<h2 id=\"checklist\">Module checklist</h2>\n<ul>\n<li>Event schema is versioned, mandatory fields and idempotency are in place.</li>\n<li>Identity merge/unmerge are documented and audited.</li>\n<li>Exposure and conversion use the same identifier.</li>\n<li>SPF/DKIM/DMARC are set up; warm-up and suppression exist.</li>\n<li>Consent is enforced technically before sending, per channel.</li>\n<li>There is a QA process, a kill switch and observability.</li>\n<li>Data contracts and layer owners are fixed.</li>\n</ul>\n",
      "caseHtml": "<h2 id=\"minicase\">Case: 45,000 emails to suppressed addresses</h2>\n<p>On the night of 14 November the segment \"not seen for 7 days\" was built from yesterday's snapshot and 500,000 emails were sent. The post-incident check showed: 45,000 addresses had been on the suppression list for 30 days due to hard bounces and complaints, but the filter never made it into the query. Delivered 455,000 emails, 4,000 complaints. Previous month: complaint rate 0.08%, bounce 1.2%.</p>\n<div class=\"case-q\"><b>Question.</b> Which layers of the stack failed and what must be done in the first 24 hours?</div>\n<details class=\"case-answer\"><summary><span class=\"case-open-txt\">Show solution</span><span class=\"case-close-txt\">Hide solution</span></summary><div class=\"case-body\">\n<p>Bounce rate 45,000 / 500,000 = 9.0% against the usual 1.2% — that is not a \"great segment\" but a broken eligibility gate. Complaint rate 4,000 / 455,000 = 0.88% against the Gmail and Yahoo threshold of 0.3% — almost three times higher.</p>\n<p>Three layers failed at once: the segment snapshot was a day stale; the suppression list was not applied to the query; the eligibility gate checked only consent, not suppression. Another layer — no dry run: a test send to 1,000 addresses would have shown 9% bounce before the blast.</p>\n<p><b>Conclusion.</b> In the first 24 hours: stop the remaining queues, add suppression and validation to the runtime gate before sending rather than to an SQL report; recalculate the complaint rate by domain and check it in Postmaster tools; for the next two weeks send only to engaged segments to rebuild reputation. In the data contract, fix: suppression is checked at send time, the segment snapshot is no older than 1 hour.</p>\n</div></details>\n<p class=\"case-src\">Synthetic example: the numbers are illustrative and are not benchmarks.</p>",
      "quiz": [
        {
          "q": "Why must exposure be stored with the same customer_id as the conversion?",
          "options": [
            "Otherwise incrementality cannot be measured correctly and the campaign cannot be tied to a purchase",
            "To reduce storage size",
            "To speed up email sending",
            "This is a push-only requirement"
          ],
          "answer": 0,
          "explanation": "Without a shared key exposure and outcome diverge, holdout and attribution break, and the model learns on incomplete data."
        },
        {
          "q": "Which of the following is NOT a reliable deliverability protection layer?",
          "options": [
            "Buying a ready-made list with high open rates",
            "SPF/DKIM/DMARC and domain warm-up",
            "Suppressing hard bounces and complaints",
            "Engagement-based segmentation and a sunset policy"
          ],
          "answer": 0,
          "explanation": "A bought list is a direct path to complaints and blocks. Reputation is built on consent, hygiene and predictable behaviour."
        },
        {
          "q": "Where does the \"not seen for 7 days\" segment most often lose correctness?",
          "options": [
            "Event time and processing time get mixed, along with ingestion lag",
            "The chart colour is too pretty",
            "The segment is built in SQL rather than UI",
            "The segment has too few customers"
          ],
          "answer": 0,
          "explanation": "Load lag and different time zones shift the window boundary. The rule must state explicitly which time it is computed on."
        },
        {
          "q": "What should happen when identifiers conflict (two emails on one profile)?",
          "options": [
            "A versioned merge rule fires with an audit log and the ability to unmerge",
            "Automatically pick the first email",
            "Delete both profiles",
            "Send an email to both addresses"
          ],
          "answer": 0,
          "explanation": "Merge without rules and audit mixes PII and sends wrong communications. A deterministic policy and a rollback path are required."
        },
        {
          "q": "What is an event contract?",
          "options": [
            "The event schema: fields, types, owner, delivery SLA and version",
            "An agreement with the ESP to send emails",
            "A list of customer consents",
            "An incident response regulation"
          ],
          "answer": 0,
          "explanation": "An event contract is a data contract: without it events from one product arrive with different fields and break segments."
        },
        {
          "q": "Why store occurred_at and received_at separately in an event?",
          "options": [
            "Their difference shows delivery lag; late events distort windows and segments",
            "To make logs pretty",
            "To double storage cost",
            "received_at replaces consent"
          ],
          "answer": 0,
          "explanation": "occurred_at is when the action happened for the customer, received_at is when the event reached the warehouse. Their difference reveals delays and late events."
        },
        {
          "q": "Emails went out to the suppression list. Where must the suppression filter work so the incident does not repeat?",
          "options": [
            "In the runtime eligibility gate before sending, not only in the SQL segment export",
            "In the report after sending",
            "In the ESP default settings",
            "In the legal contract with the vendor"
          ],
          "answer": 0,
          "explanation": "Suppression, consent and frequency are checked at send time in the gate. A report or a one-off export does not protect."
        },
        {
          "q": "What does unmerge mean in identity management?",
          "options": [
            "The ability to split wrongly merged profiles with an audit and without losing history",
            "Delete a customer from the database forever",
            "Merge two emails into one profile",
            "Unsubscribe a customer from all channels"
          ],
          "answer": 0,
          "explanation": "A false-positive merge stitches two different people together: PII and communications get mixed. A reversible unmerge with a log is required."
        }
      ]
    },
    "analytics": {
      "short": "Analytics",
      "title": "Analytics, experiments and control",
      "lead": "Reporting answers 'what happened'; an experiment answers 'what would have changed without us'. We cover A/B design, cohorts, global and local control, and the usual ways of fooling yourself.",
      "takeaways": [
        "A/B answers 'which variant is better'; a holdout answers 'did the channel/program produce any incremental effect at all'.",
        "Before launch you fix the randomisation unit, primary metric, MDE, power, guardrails and stopping rule.",
        "A p-value is not the probability that the hypothesis is true; the decision rests on effect, CI and economics.",
        "Cohort analysis separates age from calendar period; without it a trend is easily explained by mix.",
        "Attribution is a hypothesis about contribution; incrementality is measurement. Hierarchy of trust: experiment → holdout → MTA → last click."
      ],
      "content": "<p class=\"lead\">In CRM it is easy to get a beautiful conversion lift that disappears under an honest control. The reason is selection, contamination and the wrong randomisation unit. Analytics here is needed not for a report but for a decision: launch, scale, stop or re-check.</p>\n\n<h2 id=\"layers\">Three layers of reporting</h2>\n<div class=\"table-wrap\"><table>\n<thead><tr><th>Layer</th><th>Question</th><th>Cadence</th><th>Example</th></tr></thead>\n<tbody>\n<tr><td><b>Operational</b></td><td>Is everything delivered and correct?</td><td>Daily / real-time</td><td>Send, deliver, bounce, complaint, lag, suppression violations</td></tr>\n<tr><td><b>Tactical</b></td><td>Which campaign/segment/channel works?</td><td>Weekly</td><td>CTR, conversion, revenue per eligible, unsubscribe, holdout lift</td></tr>\n<tr><td><b>Strategic</b></td><td>Are we changing the economics of the base?</td><td>Monthly / quarterly</td><td>Retention, NRR, LTV/CAC, contribution margin, incremental revenue</td></tr>\n</tbody></table></div>\n<p>Mixing layers in one dashboard is a common mistake: operational noise starts competing with strategic signal. Each layer has its own owner and its own rhythm.</p>\n\n<h2 id=\"metric-tree\">Diagnosis through the metric tree</h2>\n<p>A revenue drop is decomposed into components rather than discussed as a whole:</p>\n<pre><code>Revenue = Eligible × Delivered × Click × Session × Purchase × AOV\n             ↑          ↑        ↑        ↑          ↑\n         consent    reputation  creative  landing   offer/price\n         segment    domain      relevance friction  trust\n</code></pre>\n<p>Each multiplier has its own set of hypotheses and its own type of intervention. If delivered fell — go to deliverability, not to creative. If click fell — go to relevance and subject/preheader. If click rose but purchase fell — go to landing and offer. It is banal, but 80% of \"analytics\" ends at a general chart without decomposition.</p>\n\n<h2 id=\"design\">A/B: design before launch</h2>\n<p>An experiment starts with a decision, not with a \"launch\" button. Fix in advance:</p>\n<ul>\n<li><b>Hypothesis</b>: \"If we replace X with Y for segment Z, then metric M will grow by δ, because the mechanism is…\".</li>\n<li><b>Randomisation unit</b>: customer, account, device, session, region, time. For CRM it is almost always the customer, otherwise one person ends up in both variants.</li>\n<li><b>Variants</b>: control and treatment; for A/B/n — a multiple-comparison correction.</li>\n<li><b>Primary metric</b>: one, chosen in advance; the rest are secondary and guardrails.</li>\n<li><b>MDE</b>: the minimum effect that changes the decision, not \"any pretty one\".</li>\n<li><b>Power</b>: usually 80%, alpha 5%, but higher for risky decisions.</li>\n<li><b>Stopping rule</b>: a fixed horizon or a sequential approach; you must not stop \"when it became significant\".</li>\n<li><b>Guardrails</b>: refund, complaint, unsubscribe, margin, 60-day churn, support load.</li>\n</ul>\n<div class=\"formula\"><span class=\"fl\">Sample size per variant (two proportions)</span>n = (z<sub>1&minus;&alpha;/2</sub> + z<sub>1&minus;&beta;</sub>)<sup>2</sup> &times; [p<sub>1</sub>(1&minus;p<sub>1</sub>) + p<sub>2</sub>(1&minus;p<sub>2</sub>)] / (p<sub>2</sub> &minus; p<sub>1</sub>)<sup>2</sup><br><span class=\"cm\">p<sub>2</sub> = p<sub>1</sub> &times; (1 + relative MDE)</span></div>\n<p>For small bases and rare events power is often insufficient. Then the options are: extend the horizon, pool segments, use CUPED to reduce variance, move to a sequential design, or decide with a Bayesian model with explicit priors. Do not \"tweak\" the p-value.</p>\n<div class=\"callout note\"><div class=\"cl\">CUPED</div><p>If you have a pre-period metric correlated with the outcome, CUPED can noticeably reduce variance and the required sample. It is not free: you need a correct covariate available before randomisation and a check that it is not affected by the experiment.</p></div>\n\n<h2 id=\"read\">How to read the result</h2>\n<p>Three numbers matter more than the p-value: <b>absolute effect</b>, <b>confidence interval</b> and <b>economic meaning</b>. An effect of +0.8 p.p. with CI [−0.2; +1.8] gives no reason to scale. An effect of +0.3 p.p. with CI [+0.1; +0.5] may be significant but not pay back the cost.</p>\n<ul>\n<li><b>Practical significance</b>: does the lower bound of the CI exceed the break-even point.</li>\n<li><b>Novelty / primacy</b>: the effect may be temporary; look at the weekly dynamics.</li>\n<li><b>Interference</b>: treatment affects control (shared budget, supply, social proof). Then you need cluster/switchback.</li>\n<li><b>SRM</b>: sample ratio mismatch (planned 50/50, got 52/48) is a signal of a bug, not of luck.</li>\n<li><b>Multiplicity</b>: the more metrics and cuts, the higher the chance of finding something \"significant\" by accident.</li>\n</ul>\n<div class=\"callout trap\"><div class=\"cl\">Trap</div><p>\"p = 0.04, so the hypothesis is true with 96% probability\" is wrong. A p-value is the probability of seeing this or a more extreme result under the true null hypothesis. The probability of a hypothesis requires a Bayesian approach and priors.</p></div>\n\n<h2 id=\"control\">Global and local control</h2>\n<p>These are different tools with different questions.</p>\n<div class=\"table-wrap\"><table>\n<thead><tr><th>Type</th><th>What it measures</th><th>How it works</th><th>When to use</th><th>Limitation</th></tr></thead>\n<tbody>\n<tr><td><b>Campaign A/B</b></td><td>Which campaign variant is better</td><td>Randomisation within eligible into variant A/B</td><td>Creative, offer, channel, frequency</td><td>Does not answer \"is the campaign needed at all\"</td></tr>\n<tr><td><b>Local holdout</b></td><td>Incremental effect of a specific program</td><td>5–20% of eligible get no program, the rest are treatment</td><td>Launching a new program, ROI estimate</td><td>Control may receive other touches; contamination</td></tr>\n<tr><td><b>Global holdout</b></td><td>Combined effect of CRM communications</td><td>Random 2–10% of the base excluded from all CRM touches for a period</td><td>Strategic valuation of CRM, budget</td><td>Expensive; cannot be used for tactical decisions; needs discipline</td></tr>\n<tr><td><b>Matched control</b></td><td>Effect when randomisation is impossible</td><td>Matching similar customers/regions on pre-period</td><td>Geo launches, regulatory constraints</td><td>Hidden differences; needs a balance check</td></tr>\n<tr><td><b>Switchback</b></td><td>Effect under interference</td><td>Alternating treatment/control over time in a region</td><td>Marketplaces, supply constraints</td><td>Needs a stable time pattern; low power</td></tr>\n</tbody></table></div>\n<div class=\"grid-3\">\n  <div class=\"panel\"><div class=\"k\">Campaign A/B</div><div class=\"pop-strip\"><i class=\"t\"></i><i class=\"c\"></i><i class=\"t\"></i><i class=\"c\"></i><i class=\"t\"></i><i class=\"c\"></i><i class=\"t\"></i><i class=\"c\"></i><i class=\"t\"></i><i class=\"c\"></i><i class=\"t\"></i><i class=\"c\"></i><i class=\"t\"></i><i class=\"c\"></i><i class=\"t\"></i><i class=\"c\"></i><i class=\"t\"></i><i class=\"c\"></i><i class=\"t\"></i><i class=\"c\"></i></div><p>Randomisation within eligible. Answers: which variant is better. Does not answer: is the campaign needed at all.</p></div>\n  <div class=\"panel\"><div class=\"k\">Local holdout</div><div class=\"pop-strip\"><i class=\"t\"></i><i class=\"t\"></i><i class=\"t\"></i><i class=\"t\"></i><i class=\"t\"></i><i class=\"t\"></i><i class=\"t\"></i><i class=\"t\"></i><i class=\"c\"></i><i class=\"c\"></i><i class=\"t\"></i><i class=\"t\"></i><i class=\"t\"></i><i class=\"t\"></i><i class=\"t\"></i><i class=\"c\"></i><i class=\"t\"></i><i class=\"t\"></i><i class=\"t\"></i><i class=\"c\"></i></div><p>5–20% of eligible get no program. Answers: the incremental effect of a specific program.</p></div>\n  <div class=\"panel\"><div class=\"k\">Global holdout</div><div class=\"pop-strip\"><i class=\"t\"></i><i class=\"t\"></i><i class=\"t\"></i><i class=\"t\"></i><i class=\"t\"></i><i class=\"t\"></i><i class=\"t\"></i><i class=\"t\"></i><i class=\"h\"></i><i class=\"t\"></i><i class=\"t\"></i><i class=\"t\"></i><i class=\"t\"></i><i class=\"t\"></i><i class=\"t\"></i><i class=\"t\"></i><i class=\"t\"></i><i class=\"t\"></i><i class=\"t\"></i><i class=\"h\"></i></div><p>2–10% of the base outside all CRM touches. Answers: the combined effect of CRM, not of a single campaign.</p></div>\n</div>\n<div class=\"pop-legend\"><span><i style=\"background:var(--em)\"></i> treatment</span><span><i style=\"background:var(--coral)\"></i> control / local holdout</span><span><i style=\"background:var(--muted-2);opacity:.45\"></i> global holdout</span></div>\n\n<p>The key discipline: <b>a global holdout must not receive a single CRM communication</b>, including transactional ones unless critical. Otherwise the effect is diluted. A local holdout, by contrast, excludes only the specific program; the customer may receive other touches — that is fine, but then the effect must be stated as \"the program's contribution in the presence of the rest of CRM\".</p>\n<div class=\"formula\"><span class=\"fl\">Incremental lift</span>Lift = (Conversion<sub>treatment</sub> &minus; Conversion<sub>control</sub>) / Conversion<sub>control</sub><br>Incremental revenue = (Revenue per eligible<sub>treatment</sub> &minus; Revenue per eligible<sub>control</sub>) &times; Eligible<sub>total</sub></div>\n<p>Count <b>on eligible</b>, not on openers or clickers. Otherwise you measure the effect among those who were already engaged and overstate scalability.</p>\n\n<h2 id=\"cohorts\">Cohort analysis</h2>\n<p>A cohort is a group sharing a start event (first purchase, registration, first order). Within a cohort look at retention by age (M0, M1, …), not by calendar. This separates age from period.</p>\n<div class=\"table-wrap\"><table>\n<thead><tr><th>Cohort</th><th>M0</th><th>M1</th><th>M2</th><th>M3</th><th>M4</th></tr></thead>\n<tbody>\n<tr><td>January</td><td>100%</td><td>72%</td><td>61%</td><td>54%</td><td>49%</td></tr>\n<tr><td>February</td><td>100%</td><td>70%</td><td>59%</td><td>52%</td><td>—</td></tr>\n<tr><td>March</td><td>100%</td><td>74%</td><td>63%</td><td>—</td><td>—</td></tr>\n<tr><td>April</td><td>100%</td><td>69%</td><td>—</td><td>—</td><td>—</td></tr>\n</tbody></table></div>\n<p>Three reading directions:</p>\n<ul>\n<li><b>Horizontally</b> — the retention curve by age; comparing cohort shapes.</li>\n<li><b>Vertically</b> — the calendar-period effect (e.g. all cohorts dipped in March).</li>\n<li><b>Diagonally</b> — the same calendar month for different ages; helps separate seasonality.</li>\n</ul>\n<p>For revenue build not only retention % but also a <b>revenue cohort</b>: how much money a cohort brings in at M1, M2, M3. High retention with low ARPU and vice versa are different businesses.</p>\n<div class=\"callout trap\"><div class=\"cl\">Trap</div><p>Comparing \"retention for January\" and \"retention for February\" by calendar without accounting for cohort age is a classic mistake. January has many old cohorts, February has new ones; average retention falls because of mix, not because of the product.</p></div>\n\n<h2 id=\"attribution\">Attribution vs incrementality</h2>\n<p>Attribution distributes credit; incrementality measures causal contribution. These are different questions.</p>\n<div class=\"table-wrap\"><table>\n<thead><tr><th>Method</th><th>What it gives</th><th>Weakness</th></tr></thead>\n<tbody>\n<tr><td>Last click</td><td>Simple touch attribution</td><td>Underestimates the top of the funnel, overestimates \"hot\" touches</td></tr>\n<tr><td>Multi-touch</td><td>Distribution across several touches</td><td>Allocation rules are arbitrary; not causal</td></tr>\n<tr><td>MTA (multi-touch attribution)</td><td>Contribution model at user level</td><td>Cookies, identity, collinearity, selection</td></tr>\n<tr><td>MMM (marketing mix modeling)</td><td>Aggregated elasticity by channel</td><td>Little data, confounding, slow</td></tr>\n<tr><td>Holdout / geo test</td><td>Causal incremental lift</td><td>Expensive, limited horizon, external validity</td></tr>\n</tbody></table></div>\n<p>Hierarchy of trust: <b>randomised experiment → holdout/geo → MTA/MMM as explanation → last click as an operational counter</b>. Last click can stay in the report but must not be the sole basis for budget.</p>\n\n<h2 id=\"dashboard\">A dashboard that helps decide</h2>\n<p>A good CRM dashboard is not \"all metrics\" but one screen answering \"what to do\". The minimum:</p>\n<ul>\n<li><b>The main takeaway</b> in text: what grew or fell and by how much.</li>\n<li><b>A funnel from eligible</b> with a breakdown by channel and segment.</li>\n<li><b>Incremental lift</b> and holdout status, not just CTR.</li>\n<li><b>Guardrails</b>: complaint, unsubscribe, refund, margin, fatigue.</li>\n<li><b>A cohort cut</b> by age and channel.</li>\n<li><b>An owner and next action</b> for every anomaly.</li>\n</ul>\n\n<div data-lab=\"experiments\"></div>\n<div data-lab=\"cohorts\"></div>\n\n<h2 id=\"case\">Teardown: \"+18% conversion, incremental — zero\"</h2>\n<p>The campaign was sent to a segment that was already going to buy: high intent, recent activity, end of trial. The control was \"everyone else\", not randomised eligible. As a result, what was measured was not the campaign effect but the difference between hot and cold. The cure: randomisation within eligible, holdout, primary metric \"revenue per eligible\", SRM check and pre-period balance. If the effect disappears, that is not an analyst's failure but a saved budget.</p>\n\n<h2 id=\"checklist\">Module checklist</h2>\n<ul>\n<li>The experiment has a hypothesis, unit, primary metric, MDE, power, guardrails and a stopping rule.</li>\n<li>SRM and balance are checked before reading the result.</li>\n<li>The decision is made on effect, CI and economics, not on the p-value.</li>\n<li>Global and local holdouts are not mixed; each has its own question.</li>\n<li>Cohorts are read horizontally, vertically and diagonally.</li>\n<li>Attribution is not passed off as incrementality.</li>\n<li>The dashboard ends with an action and an owner.</li>\n</ul>\n",
      "caseHtml": "<h2 id=\"minicase\">Case: the test was stopped on day six</h2>\n<p>An A/B test with 12,000 users per variant checked 12 metrics. On day six CTR was 8.9% vs 8.1%, p = 0.04 — the test was stopped and treatment declared the winner. By day 14 CTR had levelled off: 8.5% vs 8.4%, while revenue per delivered email in treatment was 2% lower. Guardrail metrics (unsubscribes, refunds) were never looked at.</p>\n<div class=\"case-q\"><b>Question.</b> What is the probability of seeing at least one \"significant\" metric out of 12 by chance at α = 0.05, and which three design errors were made here?</div>\n<details class=\"case-answer\"><summary><span class=\"case-open-txt\">Show solution</span><span class=\"case-close-txt\">Hide solution</span></summary><div class=\"case-body\">\n<p>Probability of a false finding on at least one of 12 independent metrics: 1 − 0.95¹² ≈ 46%. Almost every second such test produces a \"winner\" with no effect at all. That is multiplicity: without a correction (Holm, Benjamini–Hochberg) or one pre-selected primary metric the result cannot be read.</p>\n<p>The second error is stopping on day six at p = 0.04. With a fixed horizon and repeated peeking, the false-positive rate rises from 5% to 20–30%; you need a sequential design with valid boundaries or a pre-set end date.</p>\n<p>The third is goal substitution: CTR was chosen as the primary metric, while the decision was about revenue, and guardrails were not checked. By day 14 the effect was gone and revenue was 2% lower.</p>\n<p><b>Conclusion.</b> One primary metric before launch, a fixed horizon or a sequential approach, a multiplicity correction, guardrails in the report. A victory that cannot be reproduced on day 14 is noise.</p>\n</div></details>\n<p class=\"case-src\">Synthetic example: the numbers are illustrative and are not benchmarks.</p>",
      "quiz": [
        {
          "q": "How does local holdout fundamentally differ from campaign A/B?",
          "options": [
            "Local holdout measures the effect of a program vs no exposure; A/B measures the difference between variants",
            "Local holdout is always cheaper",
            "A/B does not require randomisation",
            "Local holdout is used only for email"
          ],
          "answer": 0,
          "explanation": "A/B compares variants within a campaign; a holdout answers whether the campaign had any effect at all compared with no exposure."
        },
        {
          "q": "What does a p-value of 0.03 mean?",
          "options": [
            "Under the true null hypothesis, the probability of such or a more extreme result is 3%",
            "The probability that the hypothesis is true is 97%",
            "The effect is necessarily greater than zero",
            "The campaign will pay back with 97% probability"
          ],
          "answer": 0,
          "explanation": "A p-value is the probability of the data under H0, not the probability of H0. Decisions need effect, CI and economics."
        },
        {
          "q": "Why must you not stop an A/B test the moment p < 0.05?",
          "options": [
            "It inflates the false positive rate; you need a pre-set horizon or a sequential design",
            "Because a p-value cannot be computed daily",
            "Because the control starts receiving treatment",
            "Because the sample is always too small"
          ],
          "answer": 0,
          "explanation": "Repeated checking and stopping on significance raise the chance of a false positive. A valid sequential approach is needed."
        },
        {
          "q": "What is SRM in an experiment?",
          "options": [
            "A mismatch between the actual and expected variant split — a signal of a bug",
            "A retention metric",
            "A type of attribution",
            "A way to speed up sending"
          ],
          "answer": 0,
          "explanation": "Sample ratio mismatch points to a randomisation or logging problem; such a test result cannot be read as valid."
        },
        {
          "q": "Why is a global holdout more expensive than a local holdout?",
          "options": [
            "It excludes part of the base from all CRM touches for a long period, losing potential revenue",
            "It requires more designers",
            "It works only in WhatsApp",
            "It does not require randomisation"
          ],
          "answer": 0,
          "explanation": "A global holdout is a strategic tool: it measures the combined effect of CRM, but the price is forgone revenue and limited tactical usability."
        },
        {
          "q": "What is MDE in experiment design?",
          "options": [
            "The minimum effect the test can reliably detect and that changes the decision",
            "The maximum test duration",
            "The number of metrics in the report",
            "The share of traffic in control"
          ],
          "answer": 0,
          "explanation": "MDE sets sensitivity: an effect smaller than MDE cannot be told apart from noise and is pointless to test."
        },
        {
          "q": "A 95% confidence interval for the effect is [−0.2; +1.8] p.p. What does that say?",
          "options": [
            "The interval includes zero and is too wide: there is no basis to scale",
            "The effect is proven, roll it out",
            "The test must be stopped and declared a failure",
            "The data is broken"
          ],
          "answer": 0,
          "explanation": "The CI includes zero, so a zero effect is not ruled out; the width indicates low power or high variance."
        },
        {
          "q": "Why randomise a CRM campaign by customer rather than by email?",
          "options": [
            "So one person does not end up in both variants and outcomes do not leak between groups",
            "To reduce the sample size",
            "To avoid computing SRM",
            "Because emails are more expensive than customers"
          ],
          "answer": 0,
          "explanation": "With email-level randomisation one customer can receive both variants; the randomisation unit must match the analysis unit."
        }
      ]
    },
    "segments": {
      "short": "Segments",
      "title": "Audience base and segmentation",
      "lead": "A segment is not a list of IDs but a versioned business rule with an owner, latency and cost of error. We cover base health, RFM, lifecycle, predictive segments and governance.",
      "takeaways": [
        "First count the addressable base: consent, reachability, validity, suppression. 'The whole base' is almost always a fiction.",
        "RFM is a useful heuristic but not a causal model; combine it with lifecycle, margin and predictive signals.",
        "A segment without an owner, version and refresh policy degrades within a few weeks.",
        "Check segment size for sufficient power before an experiment, not after.",
        "Contact pressure is a shared attention budget, not the sum of each channel's optimisations."
      ],
      "content": "<p class=\"lead\">The base is not \"contacts\". It is an asset with quality, consents, history and cost to serve. Segmentation turns the asset into decisions, but only if the rules are reproducible and do not conflict across teams.</p>\n\n<h2 id=\"health\">Base health: from total to addressable</h2>\n<p>Start not with \"how many customers we have\" but with a suitability funnel:</p>\n<div class=\"table-wrap\"><table>\n<thead><tr><th>Layer</th><th>Definition</th><th>Typical loss</th></tr></thead>\n<tbody>\n<tr><td><b>Total base</b></td><td>All profiles in the system</td><td>Duplicates, tests, deleted</td></tr>\n<tr><td><b>Valid</b></td><td>Valid email/phone/device, not hard bounce</td><td>5–20%</td></tr>\n<tr><td><b>Consented</b></td><td>Consent exists for a specific channel</td><td>10–40% depending on region</td></tr>\n<tr><td><b>Reachable</b></td><td>The channel is technically available (push token, WhatsApp opt-in)</td><td>5–30%</td></tr>\n<tr><td><b>Addressable</b></td><td>Valid + consented + reachable + not suppressed</td><td>Often 40–70% of total</td></tr>\n<tr><td><b>Engaged</b></td><td>Was active/clicked/purchased within a window</td><td>Depends on the business</td></tr>\n</tbody></table></div>\n<p>For campaign planning use <b>addressable</b>, for market sizing use total, for an experiment use eligible with enough power. Mixing these bases is a source of inflated expectations.</p>\n\n<h2 id=\"quality\">Data quality: six dimensions</h2>\n<div class=\"grid-3\">\n<div class=\"panel\"><div class=\"k\">Completeness</div><h4>Completeness</h4><p>Share of mandatory fields filled; separately for critical attributes (consent, timezone, plan).</p></div>\n<div class=\"panel\"><div class=\"k\">Validity</div><h4>Validity</h4><p>Format of email/phone, allowed values, ranges, currencies.</p></div>\n<div class=\"panel\"><div class=\"k\">Uniqueness</div><h4>Uniqueness</h4><p>Duplicates by identity; one customer — one profile (or an explainable exception).</p></div>\n<div class=\"panel\"><div class=\"k\">Timeliness</div><h4>Timeliness</h4><p>Lag from event to profile; a segment is not older than the promised window.</p></div>\n<div class=\"panel\"><div class=\"k\">Consistency</div><h4>Consistency</h4><p>The same definitions in BI, CRM and channels; no two \"active\" definitions.</p></div>\n<div class=\"panel\"><div class=\"k\">Lineage</div><h4>Lineage</h4><p>Where the field comes from, who writes it, which transformations, which version.</p></div>\n</div>\n<p>A good test: take 100 random customers and manually check 10 attributes in the source and in CRM. A discrepancy &gt; 2–3% is a pipeline problem, not a \"data quirk\".</p>\n\n<h2 id=\"types\">Segmentation types</h2>\n<div class=\"table-wrap\"><table>\n<thead><tr><th>Type</th><th>Example</th><th>Strength</th><th>Limitation</th></tr></thead>\n<tbody>\n<tr><td><b>Demographic / firmographic</b></td><td>Region, age, industry, company size</td><td>Simple, stable, understandable</td><td>Weakly predicts behaviour</td></tr>\n<tr><td><b>Behavioural</b></td><td>Activation, frequency, recency, channel</td><td>Closer to action</td><td>Can be noisy and short-term</td></tr>\n<tr><td><b>Transactional</b></td><td>Average order value, category, periodicity</td><td>Directly tied to economics</td><td>Does not see motivation</td></tr>\n<tr><td><b>Lifecycle</b></td><td>New, habit, at-risk, churned</td><td>Routing communications</td><td>Needs clear transition rules</td></tr>\n<tr><td><b>Value / RFM</b></td><td>Champions, at-risk high value</td><td>Quick prioritisation by money</td><td>Heuristic, not causal</td></tr>\n<tr><td><b>Predictive</b></td><td>Churn score, propensity, uplift</td><td>Uses many signals</td><td>Calibration, drift, leakage</td></tr>\n<tr><td><b>Contextual</b></td><td>In session now, geo, device</td><td>Relevance in the moment</td><td>Hard to scale and measure</td></tr>\n</tbody></table></div>\n<p>Strong practice is to <b>combine</b>: lifecycle sets the stage, RFM/value sets priority, a predictive score sets timing and probability, context sets channel and creative. Weak practice is building 40 segments that overlap and conflict.</p>\n\n<h2 id=\"rfm\">RFM: how to use it and where it breaks</h2>\n<p>RFM assigns scores for Recency, Frequency, Monetary. Usually 1–5 by quintiles within the base. Then segments: Champions, Loyal, Potential, New, At-risk, Can't Lose, Hibernating, Lost.</p>\n<ul>\n<li><b>Recency</b> is usually the strongest predictor of repeat purchase, but not always causal.</li>\n<li><b>Frequency</b> depends on the business model: renewals for a subscription, orders for e-commerce.</li>\n<li><b>Monetary</b> is better counted on contribution margin, not revenue; otherwise you retain loss-making \"big\" customers.</li>\n<li><b>Quintiles</b> are sensitive to base size and seasonality; recompute regularly and pin the version.</li>\n<li><b>Crossings</b>: a customer can be R5 F1 M5 — \"new but big\"; one axis does not describe them.</li>\n</ul>\n<div class=\"callout trap\"><div class=\"cl\">Trap</div><p>RFM does not answer \"what will change if we intervene\". It describes the past. A causal decision needs uplift/experiment, not just a high RFM score.</p></div>\n\n<h2 id=\"predictive\">Predictive segments</h2>\n<p>Three different scores that are often confused:</p>\n<ul>\n<li><b>Churn score</b> — probability of leaving within horizon H. Define the label, observation window and censoring.</li>\n<li><b>Propensity</b> — probability of performing the target action (purchase, upgrade, reply).</li>\n<li><b>Uplift</b> — the change in the probability of the action <i>because of</i> the treatment. It is uplift, not propensity, that answers \"whom to send to\".</li>\n</ul>\n<p>Choose the threshold by economics: contact cost, margin, fatigue risk. A high churn score does not always mean \"save\": some customers will leave regardless, and a contact only speeds up the decision. You need a <b>\"risk × uplift\" matrix</b>, where uplift is the change in probability, not the probability itself.</p>\n<div class=\"formula\"><span class=\"fl\">Intervention priority</span>Priority = &Delta;P(save | contact) &times; Value at risk &minus; Incentive cost &minus; Contact cost<br><span class=\"cm\">&Delta;P is incremental uplift, not P(churn) and not propensity.</span></div>\n\n<h2 id=\"governance\">Segment governance</h2>\n<p>Every segment must have a passport:</p>\n<ul>\n<li><b>Name and ID</b> by convention; no \"segment_final_v2\".</li>\n<li><b>Owner</b> and business question.</li>\n<li><b>Definition</b>: rules, window, event time, exclusions.</li>\n<li><b>Refresh</b>: frequency, lag, source.</li>\n<li><b>QA</b>: expected size, control examples, anomalies.</li>\n<li><b>Usage</b>: campaigns, exclusions, holdout.</li>\n<li><b>Version</b> and changelog.</li>\n</ul>\n<p>Without a passport a segment turns within a month into \"that list someone sent us\". Versioning is especially important for predictive segments: the model retrained — the definition changed.</p>\n\n<h2 id=\"activation\">Activation: from segment to touch</h2>\n<p>A segment is useless if it does not reach the channel in time and with consent respected. Check:</p>\n<ul>\n<li><b>Match key</b>: email/phone/device_id; match rate and losses.</li>\n<li><b>Latency</b>: a 24-hour batch or real-time; does it fit the scenario.</li>\n<li><b>Suppression</b>: global and local lists, reason and expiry.</li>\n<li><b>Consent</b>: channel-specific, with proof.</li>\n<li><b>Size</b>: enough for power and payback.</li>\n<li><b>Overlap</b>: does it overlap with other active campaigns.</li>\n</ul>\n\n<h2 id=\"pressure\">Contact strategy and pressure on the base</h2>\n<p>Frequency is not the sum of channel optimisations. Introduce a <b>pressure budget</b>: the maximum touches per week per customer with weights by channel and message type. For example, email = 1, push = 2, WhatsApp = 3, human call = 5. The budget is shared; critical and transactional messages take priority.</p>\n<p>Watch the <b>pressure index</b> (touches per active customer), <b>fatigue rate</b> (growth in unsubscribe/complaint after a touch) and <b>channel affinity</b> (where the customer actually responds). A preference centre must let the customer reduce frequency, not only unsubscribe.</p>\n\n<div data-lab=\"rfm\"></div>\n\n<h2 id=\"case\">Teardown: a segment of 2M, the campaign did not pay back</h2>\n<p>Causes in order of checking: (1) invalid and unconfirmed contacts got into the segment; (2) a high share of recently contacted customers, cannibalisation; (3) low intent, the offer does not match the stage; (4) the measurement window is too short; (5) incentive cost ate the margin. The cure is not \"even more sends\" but addressable base, exclusion logic, stage-offer fit and holdout.</p>\n\n<h2 id=\"checklist\">Module checklist</h2>\n<ul>\n<li>Addressable base is counted separately from total.</li>\n<li>Segments have an owner, version, refresh and QA.</li>\n<li>RFM is combined with lifecycle and margin, not used alone.</li>\n<li>Predictive thresholds are chosen by economics, not by the beauty of AUC.</li>\n<li>Consent and suppression are applied before sending.</li>\n<li>There is a shared pressure budget and a preference centre.</li>\n</ul>\n",
      "caseHtml": "<h2 id=\"minicase\">Case: \"sent to the whole base\", and 104 thousand got it</h2>\n<p>The CRM has 250,000 contacts. After reconciliation: 148,000 have email consent, 121,000 have a valid address, 17,000 are in suppression (complaints and hard bounces). The campaign was planned for the whole base and actually sent to the addressable segment. Clicks 3,100, purchases 486. The report calculated conversion from 250,000 contacts.</p>\n<div class=\"case-q\"><b>Question.</b> Calculate the addressable base, CTR and conversion per eligible. What error does the \"whole base\" denominator produce?</div>\n<details class=\"case-answer\"><summary><span class=\"case-open-txt\">Show solution</span><span class=\"case-close-txt\">Hide solution</span></summary><div class=\"case-body\">\n<p>Addressable = valid and consented, minus suppressed: 121,000 − 17,000 = 104,000 (41.6% of 250,000). The other 146,000 contacts cannot receive the email at all: no consent, invalid address or suppression.</p>\n<p>CTR = 3,100 / 104,000 = 2.98%. Conversion per eligible = 486 / 104,000 = 0.47%. Dividing by 250,000 gives 0.19% — 2.4 times lower. Such a report understates the campaign result and at the same time overstates the base potential: it looks like \"we can grow 2.4 times just by mailing those we did not mail\".</p>\n<p><b>Conclusion.</b> The denominator is chosen by the question: campaign effectiveness — from eligible, growth potential — from the addressable base, not from total. Set up a segment passport with the numbers total, consented, reachable, suppressed and addressable — then the conversation about \"the whole base\" ends in a minute.</p>\n</div></details>\n<p class=\"case-src\">Synthetic example: the numbers are illustrative and are not benchmarks.</p>",
      "quiz": [
        {
          "q": "Why can the addressable base be half of total?",
          "options": [
            "Part of the base has no valid contacts, consent, reachability or is suppressed",
            "Because half of the customers are always deleted",
            "Because of a BI error",
            "Because push is available only on iOS"
          ],
          "answer": 0,
          "explanation": "Addressable is the intersection of valid, consented, reachable and not suppressed. Planning reach from total inflates expectations."
        },
        {
          "q": "How does uplift differ from propensity?",
          "options": [
            "Uplift measures the change in probability due to the treatment; propensity is the probability of the action itself",
            "Uplift applies only to email",
            "Propensity is always causal",
            "They are the same thing"
          ],
          "answer": 0,
          "explanation": "High propensity may mean the customer would buy without you. Uplift shows whom the contact actually changes the outcome for."
        },
        {
          "q": "What is wrong with an RFM segment \"Champions\" built on revenue?",
          "options": [
            "Revenue is not margin; you may retain loss-making customers",
            "Champions are always loss-making",
            "RFM cannot be computed in SQL",
            "You must use frequency only"
          ],
          "answer": 0,
          "explanation": "Monetary is better counted on contribution margin. Otherwise priority goes to customers who bring revenue but not profit."
        },
        {
          "q": "Why does a segment need a passport with a version and an owner?",
          "options": [
            "So that the definition is reproducible and does not degrade when data changes",
            "So the segment looks prettier in the UI",
            "To increase the segment size",
            "To skip QA"
          ],
          "answer": 0,
          "explanation": "Without a version and an owner a segment becomes \"that list\" that nobody can explain or reproduce."
        },
        {
          "q": "What is the addressable base equal to?",
          "options": [
            "Valid ∩ consented ∩ reachable minus suppression",
            "The whole base minus unsubscribes",
            "The number of contacts with an email",
            "The number of customers who purchased in a year"
          ],
          "answer": 0,
          "explanation": "Addressable is the intersection of valid, consented and reachable contacts minus suppressed ones; it is the maximum real reach."
        },
        {
          "q": "What is needed to compute an uplift segment honestly?",
          "options": [
            "An experiment with a control group or a causal model trained on one",
            "Only an RFM table",
            "Only propensity scoring",
            "A customer survey"
          ],
          "answer": 0,
          "explanation": "Uplift is a causal effect: you need a treatment vs control comparison. Propensity ranks risk but does not measure the change in the outcome."
        },
        {
          "q": "What usually happens to a segment without a refresh policy?",
          "options": [
            "It degrades: churned, unsubscribed and changed-behaviour customers accumulate in it",
            "It becomes more precise over time",
            "Nothing, if the segment is saved in CRM",
            "It is cleaned automatically by consent"
          ],
          "answer": 0,
          "explanation": "Without an owner, a version and a refresh cadence a segment goes stale within weeks: mailings go to those who have already left or unsubscribed."
        },
        {
          "q": "An RFM segment \"Champions\" is built on revenue. What is the risk?",
          "options": [
            "One-off large purchases without loyalty get in, and the retention offer misfires",
            "It is always too small",
            "RFM does not work for repeat purchases",
            "It contains no high-frequency customers"
          ],
          "answer": 0,
          "explanation": "High monetary does not equal loyalty: a one-off corporate order lands in Champions and gets the wrong scenario."
        }
      ]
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
      "lead": "CRM design is conversion infrastructure under hard constraints: email clients, dark mode, images-off, small screens and accessibility. Beauty without resilience does not work.",
      "takeaways": [
        "One message — one task; hierarchy matters more than decoration.",
        "An email must survive dark mode, images off and Outlook.",
        "Contrast, alt, semantics and tap targets are not nice-to-have but a condition for accessibility and deliverability.",
        "A design system lowers production cost and error count but requires governance.",
        "The QA matrix must include clients, devices, dynamic fields, links and UTM."
      ],
      "content": "<p class=\"lead\">In CRM, design is almost always constrained: 600 px, inline CSS, images may not load, dark theme inverts colours, and the user looks for 3 seconds. Good design is not \"beautiful\" but resilient and clear under these conditions.</p>\n\n<h2 id=\"principles\">Principles that matter more than trends</h2>\n<ul>\n<li><b>One task.</b> If an email has three equal CTAs, the user will choose none.</li>\n<li><b>Hierarchy.</b> First — why I opened it, then — what to do, then — details. Not the other way round.</li>\n<li><b>Scannability.</b> Headline, subheadline, 2–3 short paragraphs, one primary CTA.</li>\n<li><b>Mobile-first.</b> Most opens are mobile; 600 px and single-column layout.</li>\n<li><b>Accessibility.</b> Contrast, font size, alt, keyboard, reduced motion.</li>\n<li><b>Brand.</b> Recognition matters more than decoration; colour and typography must work in dark mode.</li>\n</ul>\n\n<h2 id=\"anatomy\">Email anatomy</h2>\n<p>An order of elements that survives the constraints:</p>\n<ol>\n<li><b>Sender name</b> — clear, not \"no-reply\".</li>\n<li><b>Preheader</b> — continues the subject, does not duplicate it.</li>\n<li><b>Header / logo</b> — compact; does not take half the screen.</li>\n<li><b>Hero</b> — one visual accent, not required for meaning.</li>\n<li><b>Headline</b> — benefit or task, not a word game.</li>\n<li><b>Body</b> — 2–4 short blocks; links and buttons.</li>\n<li><b>Primary CTA</b> — one, contrasting, with a verb.</li>\n<li><b>Proof</b> — a number, a quote, a logo, a guarantee.</li>\n<li><b>Footer</b> — unsubscribe, address, preference centre, legal.</li>\n</ol>\n<div data-lab=\"email-anatomy\"></div>\n\n<h2 id=\"constraints\">Technical constraints</h2>\n<div class=\"table-wrap\"><table>\n<thead><tr><th>Constraint</th><th>What to do</th><th>What to check</th></tr></thead>\n<tbody>\n<tr><td>Email clients</td><td>Table or hybrid layout, inline CSS, fallback fonts</td><td>Outlook, Gmail, Apple Mail, mobile</td></tr>\n<tr><td>Images off</td><td>Meaning in text, alt, a readable button without an image</td><td>Images-off mode</td></tr>\n<tr><td>Dark mode</td><td>Transparent PNG, contrasting colours, inversion test</td><td>Logo, buttons, text, backgrounds</td></tr>\n<tr><td>Small screen</td><td>One column, 14–16 px, tap target 44 px</td><td>320–390 px width</td></tr>\n<tr><td>Fonts</td><td>System fallback, do not rely on a web font</td><td>Sizes and line breaks</td></tr>\n<tr><td>Links</td><td>UTM, deep link, web fallback</td><td>All links, redirects</td></tr>\n</tbody></table></div>\n<div class=\"devices\">\n  <div class=\"device\"><div class=\"screen\"><i></i><i class=\"short\"></i><i style=\"height:22px\"></i><i></i><i class=\"cta\"></i></div><div class=\"device-label\">320–390 px · mobile</div></div>\n  <div class=\"device\"><div class=\"screen\"><i></i><i></i><i class=\"short\"></i><i style=\"height:36px\"></i><i></i><i class=\"cta\"></i><i class=\"short\"></i></div><div class=\"device-label\">600 px · tablet / desktop email</div></div>\n  <div class=\"device\"><div class=\"screen\"><i></i><i class=\"short\"></i><i style=\"height:28px\"></i><i></i><i></i><i class=\"cta\"></i></div><div class=\"device-label\">Outlook · desktop client</div></div>\n</div>\n<p class=\"small\" style=\"margin-top:-6px\">One content — three contexts. Check not the \"mockup\" but how meaning and the CTA survive in each of them.</p>\n<div class=\"callout trap\"><div class=\"cl\">Trap</div><p>\"Looks good in the mockup\" does not mean \"works in Outlook\". The most common cause of a bad release is not design but the lack of QA on real clients.</p></div>\n\n<h2 id=\"hierarchy\">Hierarchy and copy</h2>\n<p>The user does not read, they scan. Work with three levels:</p>\n<ul>\n<li><b>Why I opened it</b> — subject and preheader; a concrete promise, no clickbait.</li>\n<li><b>What to do</b> — one CTA, a verb, a clear result: \"Renew for a year\", \"Claim the bonus\", \"See the schedule\".</li>\n<li><b>Why to believe</b> — proof: a number, a quote, a guarantee, transparent terms.</li>\n</ul>\n<p>Avoid: passive constructions, \"we are pleased to announce\", several equal buttons, hidden conditions, false urgency. Good CRM copy is short, concrete, respectful.</p>\n<h3>One meaning — different formats</h3>\n<div class=\"table-wrap\"><table>\n<thead><tr><th>Format</th><th>Main question</th><th>Constraint</th><th>What to check</th></tr></thead>\n<tbody>\n<tr><td><b>Email</b></td><td>Why did I open it and what to do?</td><td>Clients, dark mode, images-off</td><td>Subject, preheader, CTA, weight</td></tr>\n<tr><td><b>Push</b></td><td>Why now?</td><td>2 lines, permission, deep link</td><td>Clarity, timing, opt-out</td></tr>\n<tr><td><b>In-app</b></td><td>Does it interfere with the main action?</td><td>Screen context, frequency</td><td>Dismiss, completion, session impact</td></tr>\n<tr><td><b>Landing</b></td><td>Does it continue the promise?</td><td>Mobile, payment, proof</td><td>Message match, friction, conversion</td></tr>\n</tbody></table></div>\n\n<h2 id=\"system\">Design system</h2>\n<p>A design system for CRM is not a UI kit for beauty but a way to produce many campaigns without growing errors.</p>\n<ul>\n<li><b>Tokens</b>: colours, typography, spacing, radii, shadows; version and owner.</li>\n<li><b>Blocks</b>: header, hero, text, CTA, proof, footer; each with constraints and a fallback.</li>\n<li><b>Templates</b>: welcome, nurture, offer, win-back, transactional; with fields for dynamic content.</li>\n<li><b>Governance</b>: who changes, how it is tested, how it is deprecated.</li>\n<li><b>Localisation</b>: string length, RTL, currency, dates, legal requirements.</li>\n</ul>\n<div class=\"flow\">\n  <div class=\"flow-step\"><div class=\"n\">01</div><b>Tokens</b><small>color / type / spacing</small></div><div class=\"flow-arrow\">→</div>\n  <div class=\"flow-step\"><div class=\"n\">02</div><b>Components</b><small>header / CTA / proof</small></div><div class=\"flow-arrow\">→</div>\n  <div class=\"flow-step\"><div class=\"n\">03</div><b>Templates</b><small>welcome / offer / win-back</small></div><div class=\"flow-arrow\">→</div>\n  <div class=\"flow-step\"><div class=\"n\">04</div><b>Governance</b><small>version / QA / deprecation</small></div>\n</div>\n\n<h2 id=\"typography\">Typography and colour: system decisions</h2>\n<p>In CRM typography solves not \"beauty\" but readability in 3 seconds. Use a limited scale: 1–2 headline sizes, 1–2 text sizes, one accent colour and a neutral base. The more variations, the higher the risk that something breaks in dark mode or on a small screen.</p>\n<div class=\"grid-2\">\n  <div class=\"panel\"><div class=\"k\">Typography</div><h4>Scale and rhythm</h4><p>Headline 24–32 px, subheadline 16–18, body 14–16, line-height 1.4–1.6. Use no more than two typefaces; fallback fonts are mandatory.</p></div>\n  <div class=\"panel\"><div class=\"k\">Colour</div><h4>One accent</h4><p>Accent — for CTAs and key meaning, not for decoration. Check contrast on light, dark and coloured backgrounds; do not encode meaning with colour alone.</p></div>\n</div>\n\n<h2 id=\"a11y\">Dark mode, accessibility, images-off</h2>\n<p><b>Contrast</b>: minimum 4.5:1 for body text and 3:1 for large text. <b>Alt</b>: describes meaning, not \"image1.png\". <b>Semantics</b>: headings in order, lists, buttons — not divs. <b>Keyboard</b>: all interactive elements reachable with Tab. <b>Reduced motion</b>: no auto-scroll or aggressive animations. Criteria: <a class=\"cite\" href=\"https://www.w3.org/TR/WCAG22/\" target=\"_blank\" rel=\"noopener noreferrer\">WCAG 2.2</a> · <a class=\"cite\" href=\"https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html\" target=\"_blank\" rel=\"noopener noreferrer\">Understanding contrast minimum</a>.</p>\n<p>In dark mode check: the logo on a dark background, white card backgrounds, button colour, grey text, transparent PNGs. In images-off: does meaning remain, is the CTA visible, does the grid hold together.</p>\n<div class=\"contrast-grid\">\n  <div class=\"contrast-cell\" style=\"background:#10201B;color:#F2EFE7\"><b>#10201B / #F2EFE7</b><span>AAA · body text</span></div>\n  <div class=\"contrast-cell\" style=\"background:#0B6B53;color:#FFFFFF\"><b>#0B6B53 / #FFFFFF</b><span>AA · CTA</span></div>\n  <div class=\"contrast-cell\" style=\"background:#D9F26B;color:#10201B\"><b>#D9F26B / #10201B</b><span>AAA · accent</span></div>\n  <div class=\"contrast-cell\" style=\"background:#F2EFE7;color:#33453D\"><b>#F2EFE7 / #9AA198</b><span style=\"color:#7A3B2E\">fail · decoration only</span><i class=\"cc-sample\" aria-hidden=\"true\" style=\"background:#F2EFE7;color:#9AA198\">Aa</i></div>\n</div>\n<p class=\"small\" style=\"margin-top:-6px\">Contrast is checked for a specific pair of colours, not \"by eye\". For body text — minimum 4.5:1, for large text — 3:1.</p>\n\n<h2 id=\"localization\">Localisation, RTL and string length</h2>\n<p>Localisation breaks design more often than it seems: German text is 30–40% longer than English, Arabic needs RTL, and Asian languages need different line breaking. Design components with headroom and check real strings, not lorem ipsum.</p>\n<div class=\"table-wrap\"><table>\n<thead><tr><th>Risk</th><th>What to check</th><th>Solution</th></tr></thead>\n<tbody>\n<tr><td>Long headline</td><td>Wrapping, truncation, CTA</td><td>Flexible height, max 2 lines, fallback</td></tr>\n<tr><td>RTL</td><td>Icons, alignment, arrows</td><td>Logical properties, mirroring, QA</td></tr>\n<tr><td>Currency and dates</td><td>Format, separators, locale</td><td>Localised formats, no hardcoding</td></tr>\n<tr><td>Legal text</td><td>Length, links, version</td><td>Separate block, versioning</td></tr>\n</tbody></table></div>\n<p>A <b>performance budget</b> is also part of design: heavy images and video increase load time, and in email — the risk of clipping. Limit weight, use compression and text versions of the meaning.</p>\n\n<h2 id=\"qa\">QA matrix</h2>\n<div class=\"table-wrap\"><table>\n<thead><tr><th>Area</th><th>Minimum</th></tr></thead>\n<tbody>\n<tr><td>Clients</td><td>Outlook desktop, Gmail web/iOS, Apple Mail, Android mobile</td></tr>\n<tr><td>Modes</td><td>Dark mode, images-off, narrow screen, enlarged font</td></tr>\n<tr><td>Content</td><td>Fallback for merge fields, empty values, long names</td></tr>\n<tr><td>Links</td><td>All clickable, UTM correct, deep link goes to the right screen</td></tr>\n<tr><td>Data</td><td>campaign_id, variant, exposure, test accounts excluded</td></tr>\n<tr><td>Delivery</td><td>Seed lists, spam score, size, throttling</td></tr>\n</tbody></table></div>\n<h3>QA scorecard: what counts as \"done\"</h3>\n<div class=\"table-wrap\"><table>\n<thead><tr><th>Criterion</th><th>0 — blocker</th><th>1 — acceptable</th><th>2 — ready</th></tr></thead>\n<tbody>\n<tr><td>Meaning without images</td><td>Empty block</td><td>Partially readable</td><td>Fully clear</td></tr>\n<tr><td>One CTA</td><td>3+ equal</td><td>2 competing</td><td>One primary</td></tr>\n<tr><td>Dark mode</td><td>Logo disappeared</td><td>Contrast artefacts</td><td>Everything readable</td></tr>\n<tr><td>Mobile</td><td>Horizontal scroll</td><td>Small text</td><td>14–16 px, tap 44</td></tr>\n<tr><td>Dynamic content</td><td>Empty merge field</td><td>Fallback without meaning</td><td>Clear fallback</td></tr>\n<tr><td>Links / UTM</td><td>Broken</td><td>Work, but no campaign_id</td><td>All + exposure</td></tr>\n<tr><td>Accessibility</td><td>No alt / contrast</td><td>Partial</td><td>Alt, semantics, contrast</td></tr>\n</tbody></table></div>\n\n<h2 id=\"case\">Teardown: \"a beautiful email with one image\"</h2>\n<p>In Gmail images-off the user sees an empty block, the CTA is unreadable, meaning is lost. In dark mode the white logo disappears. The cure: a text version of the meaning, alt, a contrasting button, a transparent logo with a backing plate, QA in three modes. A design that does not survive the constraints is not design but a mockup.</p>\n\n<h2 id=\"checklist\">Module checklist</h2>\n<ul>\n<li>One task and one primary CTA.</li>\n<li>Meaning is readable without images.</li>\n<li>Dark mode and contrast are checked.</li>\n<li>Mobile-first, tap targets, fonts.</li>\n<li>Design system and templates are versioned.</li>\n<li>QA passed across clients, links, dynamic content and UTM.</li>\n</ul>\n",
      "caseHtml": "<h2 id=\"minicase\">Case: a 160 KB email and a CTR that dropped</h2>\n<p>A mailing to 300,000 contacts: delivered 292,000, clicks 4,240, CTR 1.45%. In the previous campaign CTR was 2.3%. The email weighed 160 KB, the only button sat at the bottom of a long creative. 54% of recipients are on Gmail: there clicks are 0.9%, elsewhere 2.1%. Only light mode and images-on were tested.</p>\n<div class=\"case-q\"><b>Question.</b> Why did conversion drop, and what CTR can be expected if the Gmail issue is fixed to the level of the rest?</div>\n<details class=\"case-answer\"><summary><span class=\"case-open-txt\">Show solution</span><span class=\"case-close-txt\">Hide solution</span></summary><div class=\"case-body\">\n<p>Gmail clips emails longer than about 102 KB and shows a \"View entire message\" link. Everything below the threshold — including the only button — is in the clipped part. Check: 54% of delivered is 157,680 people with 0.9% clicks; the remaining 134,320 give 2.1%. The weighted CTR matches the report: (157,680 × 0.009 + 134,320 × 0.021) / 292,000 ≈ 1.45%.</p>\n<p>If Gmail is brought to 2.1%, clicks become 157,680 × 0.021 + 2,821 ≈ 6,132, CTR ≈ 2.1% — at the level of the previous campaign. The problem was not the offer but the layout: weight, CTA position and lack of a preheader.</p>\n<p>Plus two mandatory modes were not tested: dark theme (the button may blend into the background) and viewing with images off (does meaning remain and is the CTA visible through alt text).</p>\n<p><b>Conclusion.</b> Before launch: email weight under 102 KB, CTA above the fold and duplicated in text, a check in dark mode and images-off, client QA at least in Gmail, Apple Mail and Outlook. A \"weight and CTA position\" gate in the checklist costs less than a lost million clicks.</p>\n</div></details>\n<p class=\"case-src\">Synthetic example: the numbers are illustrative and are not benchmarks.</p>",
      "quiz": [
        {
          "q": "Why must an email stay understandable with images turned off?",
          "options": [
            "Many clients and corporate filters do not load images; meaning and the CTA must not depend on them",
            "Because images increase email weight",
            "Because Gmail bans images",
            "Because Outlook requires it"
          ],
          "answer": 0,
          "explanation": "Images-off is a real viewing mode. If the meaning lives only in the image, the email becomes empty."
        },
        {
          "q": "What matters more for a CTA in a CRM email?",
          "options": [
            "One contrasting CTA with a clear verb and result",
            "Three equal CTAs so the user can choose",
            "A small grey link at the bottom",
            "An image instead of a button"
          ],
          "answer": 0,
          "explanation": "One task — one CTA. Competing actions lower conversion and raise cognitive load."
        },
        {
          "q": "What must be checked in dark mode?",
          "options": [
            "Logo, card backgrounds, contrast of text and buttons",
            "Only font size",
            "Only load speed",
            "Only UTM tags"
          ],
          "answer": 0,
          "explanation": "Colour inversion breaks transparent PNGs, white backgrounds and grey text. A separate visual test is needed."
        },
        {
          "q": "Why does a design system need governance?",
          "options": [
            "Otherwise templates diverge, duplicates and errors appear, and quality depends on the author",
            "To ban all changes",
            "To reduce the number of campaigns",
            "To skip QA"
          ],
          "answer": 0,
          "explanation": "Without an owner and versioning the system degrades into a set of unrelated mockups."
        },
        {
          "q": "Why is an email heavier than 102 KB a risk for Gmail?",
          "options": [
            "Gmail clips the email, and part of the content together with the CTA may stay hidden",
            "Gmail does not render images",
            "Gmail changes the colours of the email",
            "Gmail does not accept such emails"
          ],
          "answer": 0,
          "explanation": "Gmail collapses emails longer than ~102 KB and shows a \"View entire message\" link; a CTA below the threshold loses clicks."
        },
        {
          "q": "What should the alt of an image with an offer contain?",
          "options": [
            "The meaning and benefit: \"20% off until 5 December\", not the file name",
            "The file name",
            "An empty string",
            "The image number"
          ],
          "answer": 0,
          "explanation": "Alt is read with images off and by screen readers; it must convey the meaning, otherwise the email loses the offer."
        },
        {
          "q": "Why use inline CSS in HTML emails?",
          "options": [
            "Email clients handle styles differently; inline CSS makes rendering more predictable",
            "To make the email lighter",
            "To make a script work",
            "To disable dark mode"
          ],
          "answer": 0,
          "explanation": "Some clients (notably Outlook) ignore some external styles; inline styles give predictable layout."
        },
        {
          "q": "What should you test in images-off mode?",
          "options": [
            "Does the meaning stay clear, is the CTA visible and does the grid hold together",
            "Only file sizes",
            "Only load speed",
            "Nothing, images should be on"
          ],
          "answer": 0,
          "explanation": "Some clients do not load images by default; the email must stay readable and actionable without them."
        }
      ]
    },
    "offers": {
      "short": "Offers",
      "title": "Conversion optimisation and offers",
      "lead": "An offer is not a discount but a decision architecture: promise, proof, incentive, risk removal and friction reduction. We cover economics, sequences and tests.",
      "takeaways": [
        "A discount is one lever, not a strategy; its price is margin and teaching the base to wait for promos.",
        "Offer strength = perceived value / (time + effort + risk), not the depth of the discount.",
        "Stage-offer fit matters more than creative: the same offer works differently in onboarding and win-back.",
        "The minimum payback lift is calculated before launch; otherwise a campaign success can be a loss.",
        "Test one element at a time and watch guardrails: refund, churn, margin, unsubscribe."
      ],
      "content": "<p class=\"lead\">Conversion is a function of relevance, clarity and friction. An offer can be strong without a discount and weak with one. The task is to assemble a proposition the customer understands, believes and can accept easily.</p>\n\n<h2 id=\"value\">An offer is not a discount</h2>\n<p>The basic perceived-value model:</p>\n<div class=\"formula\"><span class=\"fl\">Value equation</span>Perceived value = (Dream outcome &times; Perceived likelihood) / (Time delay &times; Effort &times; Risk)</div>\n<p>A discount affects only one part of the equation — price. But you can strengthen the offer through:</p>\n<ul>\n<li><b>Dream outcome</b>: a concrete result, not \"become better\".</li>\n<li><b>Likelihood</b>: proof, a case, a guarantee, a trial period.</li>\n<li><b>Time</b>: a fast first result, a clear timeframe.</li>\n<li><b>Effort</b>: fewer steps, prefill, one-click.</li>\n<li><b>Risk</b>: refund, pause, cancel anytime, transparent terms.</li>\n</ul>\n<div class=\"callout note\"><div class=\"cl\">Principle</div><p>If an offer needs more than 10 seconds to explain, the problem is not the discount but clarity. Simplify first, incentivise second.</p></div>\n\n<h2 id=\"anatomy\">Offer anatomy</h2>\n<div class=\"table-wrap\"><table>\n<thead><tr><th>Element</th><th>Customer question</th><th>Example</th></tr></thead>\n<tbody>\n<tr><td><b>Promise</b></td><td>What will I get?</td><td>\"Pass the exam on the first try\"</td></tr>\n<tr><td><b>Proof</b></td><td>Why should I believe it?</td><td>A number, a review, a case, a certificate</td></tr>\n<tr><td><b>Incentive</b></td><td>Why now?</td><td>Bonus, discount, extended trial</td></tr>\n<tr><td><b>Risk reversal</b></td><td>What if it doesn't work?</td><td>Guarantee, refund, pause</td></tr>\n<tr><td><b>Urgency</b></td><td>Why not postpone?</td><td>A real deadline, limited seats</td></tr>\n<tr><td><b>CTA</b></td><td>What to click?</td><td>One verb, one result</td></tr>\n<tr><td><b>Friction</b></td><td>How much effort?</td><td>One step, prefill, no call</td></tr>\n</tbody></table></div>\n\n<h3>Pricing psychology without deception</h3>\n<div class=\"table-wrap\"><table>\n<thead><tr><th>Technique</th><th>How it works</th><th>Ethical use</th></tr></thead>\n<tbody>\n<tr><td><b>Anchoring</b></td><td>The first number sets the scale</td><td>Show premium next to the target plan without hiding the price</td></tr>\n<tr><td><b>Framing</b></td><td>The same price at another scale</td><td>\"$1 a day\" instead of $30 a month, if true</td></tr>\n<tr><td><b>Decoy</b></td><td>Comparison with a less attractive option</td><td>Help choose, not confuse</td></tr>\n<tr><td><b>Charm pricing</b></td><td>$29 feels lower than $30</td><td>Do not use for hidden fees</td></tr>\n<tr><td><b>Payment framing</b></td><td>Annual = monthly equivalent</td><td>Show the full amount and terms</td></tr>\n</tbody></table></div>\n<h3>Offer teardown: six questions</h3>\n<div class=\"table-wrap\"><table>\n<thead><tr><th>Question</th><th>If the answer is \"no\"</th></tr></thead>\n<tbody>\n<tr><td>Is the result clear in 5 seconds?</td><td>Simplify the promise, remove decoration</td></tr>\n<tr><td>Are price and terms visible before the CTA?</td><td>Add a transparent terms block</td></tr>\n<tr><td>Is there proof next to the doubt?</td><td>Add proof, a case, a guarantee</td></tr>\n<tr><td>Is the risk of error removed?</td><td>Add a trial, refund, pause</td></tr>\n<tr><td>Is there one CTA?</td><td>Remove competing actions</td></tr>\n<tr><td>Is there a stop rule and guardrails?</td><td>Add before launch, not after</td></tr>\n</tbody></table></div>\n\n<h2 id=\"fit\">Stage-offer fit</h2>\n<div class=\"table-wrap\"><table>\n<thead><tr><th>Stage</th><th>Task</th><th>Offer</th><th>Bad choice</th></tr></thead>\n<tbody>\n<tr><td><b>New</b></td><td>First result</td><td>Onboarding, a quick win, help</td><td>Annual discount</td></tr>\n<tr><td><b>Activated</b></td><td>Habit</td><td>Plan, streak, reminder</td><td>Aggressive upsell</td></tr>\n<tr><td><b>Habit</b></td><td>Expansion</td><td>Upgrade, bundle, annual</td><td>Discount on the base plan</td></tr>\n<tr><td><b>At-risk</b></td><td>Prevent churn</td><td>Pause, downgrade, human assist</td><td>One more promo blast</td></tr>\n<tr><td><b>Churned</b></td><td>Win back</td><td>Reactivation, a new start, the reason</td><td>A discount without a product change</td></tr>\n</tbody></table></div>\n\n<h2 id=\"economics\">The economics of a discount</h2>\n<p>A discount reduces contribution margin. To stay profitable, conversion must grow enough to compensate for the margin loss.</p>\n<div class=\"formula\"><span class=\"fl\">Discount break-even</span>Required conversion growth = Margin<sub>before</sub> / (Margin<sub>before</sub> &minus; Discount) &minus; 1<br><span class=\"cm\">Example: margin 70%, discount 10% → 0.70 / 0.60 − 1 = 16.7%</span></div>\n<p>If the discount is 10% at a 70% margin, conversion must grow by at least 16.7% not to lose contribution. If the real lift is 5%, the campaign is \"successful\" on conversion but loss-making on margin.</p>\n<div class=\"mini-chart\">\n  <div class=\"bar\" style=\"height:4%\"><span>0%</span></div>\n  <div class=\"bar\" style=\"height:17%\"><span>10%</span></div>\n  <div class=\"bar\" style=\"height:40%\"><span>20%</span></div>\n  <div class=\"bar hot\" style=\"height:75%\"><span>30%</span></div>\n  <div class=\"bar bad\" style=\"height:100%\"><span>40%+</span></div>\n</div>\n<p class=\"small\" style=\"margin-top:-4px\">Illustration at a 70% margin: the deeper the discount, the more disproportionate the required conversion growth. At a 40% discount the margin falls to 30% and the required conversion growth is 133%; that is why the bar is clipped.</p>\n<div class=\"callout trap\"><div class=\"cl\">Trap</div><p>A discount teaches the base to wait for a promo. After a few cycles customers stop buying at full price, and you get rising return rate with falling LTV. Count not only current conversion but also the 90/180-day effect.</p></div>\n\n<h2 id=\"sequence\">Offer sequence</h2>\n<p>An offer rarely works in a single touch. A typical sequence:</p>\n<ol>\n<li><b>Nudge</b> — a reminder of value, no incentive.</li>\n<li><b>Proof</b> — a case/result, removing doubt.</li>\n<li><b>Incentive</b> — a limited incentive, if the economics hold.</li>\n<li><b>Last chance</b> — a real deadline, no false urgency.</li>\n<li><b>Stop</b> — touches stop; the customer is not obliged to convert.</li>\n</ol>\n<p>Every step must have a <b>stop rule</b>: purchase, unsubscribe, support ticket, stage change. Without a stop rule you chase a customer who has already decided.</p>\n<div class=\"timeline\" style=\"grid-template-columns:repeat(5,1fr)\">\n  <div class=\"tl-step\"><div class=\"k\">01 · value</div><b>Nudge</b><p>Remind of the value, no incentive.</p></div>\n  <div class=\"tl-step\"><div class=\"k\">02 · trust</div><b>Proof</b><p>A case or result, remove doubt.</p></div>\n  <div class=\"tl-step\"><div class=\"k\">03 · incentive</div><b>Offer</b><p>An incentive, if the economics hold.</p></div>\n  <div class=\"tl-step\"><div class=\"k\">04 · urgency</div><b>Last chance</b><p>A real deadline, no pressure.</p></div>\n  <div class=\"tl-step\"><div class=\"k\">05 · respect</div><b>Stop</b><p>Stop touches; the customer is not obliged.</p></div>\n</div>\n\n<h2 id=\"continuity\">Landing and continuity</h2>\n<p>Conversion drops not in the email but after the click. Check:</p>\n<ul>\n<li><b>Message match</b>: the landing headline repeats the email promise.</li>\n<li><b>One step</b>: no extra registration if it can be prefilled.</li>\n<li><b>Price and terms</b>: visible before payment; no hidden fees.</li>\n<li><b>Mobile</b>: payment and data entry work on a phone.</li>\n<li><b>Errors</b>: clear, with recovery, not \"something went wrong\".</li>\n</ul>\n\n<h2 id=\"testing\">What and how to test</h2>\n<div class=\"table-wrap\"><table>\n<thead><tr><th>Hypothesis</th><th>What we change</th><th>Metric</th><th>Guardrail</th></tr></thead>\n<tbody>\n<tr><td>Clarity of the promise</td><td>Headline / first screen</td><td>Click → purchase</td><td>Refund, unsubscribe</td></tr>\n<tr><td>Value of the incentive</td><td>Size/format of the discount</td><td>Contribution per eligible</td><td>Margin, 90-day repeat</td></tr>\n<tr><td>Risk removal</td><td>Guarantee / pause</td><td>Conversion</td><td>Refund, support load</td></tr>\n<tr><td>Friction reduction</td><td>Steps / prefill</td><td>Completion rate</td><td>Payment errors</td></tr>\n<tr><td>Urgency</td><td>A real deadline</td><td>Conversion before deadline</td><td>Complaint, trust</td></tr>\n</tbody></table></div>\n<p>Test one element at a time if effects do not interact. If they do — factorial design, but watch power and multiple comparisons.</p>\n<div class=\"table-wrap\"><table>\n<thead><tr><th>Test type</th><th>What it checks</th><th>Metric</th><th>Risk</th></tr></thead>\n<tbody>\n<tr><td>Concept</td><td>Offer idea/angle</td><td>Click → purchase</td><td>Low power on a small base</td></tr>\n<tr><td>Offer economics</td><td>Depth/format of the incentive</td><td>Contribution per eligible</td><td>Cannibalisation, margin</td></tr>\n<tr><td>Landing</td><td>Match, proof, friction</td><td>Conversion</td><td>Novelty, traffic</td></tr>\n<tr><td>Sequence</td><td>Number and order of touches</td><td>Incremental conversion</td><td>Fatigue, unsubscribe</td></tr>\n</tbody></table></div>\n\n<h3>B2B offer: different rules</h3>\n<p>In B2B the decision is made not by one person but by a committee. The offer must answer procurement, security, integration and ROI questions, not only \"like / don't like\".</p>\n<div class=\"table-wrap\"><table>\n<thead><tr><th>Element</th><th>B2C</th><th>B2B</th></tr></thead>\n<tbody>\n<tr><td>Decision unit</td><td>Individual</td><td>Committee: champion, budget owner, security, legal</td></tr>\n<tr><td>Proof</td><td>Review, number</td><td>Case, pilot, SLA, security review</td></tr>\n<tr><td>Incentive</td><td>Discount, bonus</td><td>Pilot, extended terms, onboarding support</td></tr>\n<tr><td>CTA</td><td>Buy / try</td><td>Demo / pilot / ROI calculation</td></tr>\n<tr><td>Cycle</td><td>Minutes–days</td><td>Weeks–months</td></tr>\n</tbody></table></div>\n\n<div data-lab=\"offer\"></div>\n\n<h2 id=\"ethics\">Ethics and sustainability</h2>\n<p>False urgency, hidden terms, \"unsubscribe\" via support, dark patterns are short-term growth and long-term loss of trust. For regulated markets there is also legal risk. A sustainable offer survives the question: \"Will the customer regret this decision in a month?\"</p>\n\n<h2 id=\"case\">Teardown: a 30% discount raised return rate but not LTV</h2>\n<p>A win-back with a discount brought back 12% of churned customers, but most of those who returned left again after the first period, and average margin fell. The reason: the discount did not remove the cause of leaving (product complexity, an inconvenient schedule) and attracted price-sensitive customers. The cure: cause first, then offer; for part of the segment — pause/downgrade/human assist instead of a discount; measure 90/180-day retained contribution, not just return rate.</p>\n\n<h2 id=\"checklist\">Module checklist</h2>\n<ul>\n<li>The offer is framed through value, proof and risk removal, not only price.</li>\n<li>Stage-offer fit is checked.</li>\n<li>The discount break-even is calculated before launch.</li>\n<li>Stop rules and a frequency cap exist.</li>\n<li>Landing and payment are checked on mobile.</li>\n<li>Guardrails: refund, margin, 90-day churn, unsubscribe.</li>\n</ul>\n",
      "caseHtml": "<h2 id=\"minicase\">Case: a 25% discount at a 40% margin</h2>\n<p>Base 100,000 eligible. The base offer without a discount: conversion 2.0%, average order ₽3,000, margin 40%. A 25% discount was launched: conversion rose to 2.36% (+18% relative), the order value did not change, margin after the discount is 15%.</p>\n<div class=\"case-q\"><b>Question.</b> Calculate the required and actual lift and contribution before and after. Was it worth launching the discount?</div>\n<details class=\"case-answer\"><summary><span class=\"case-open-txt\">Show solution</span><span class=\"case-close-txt\">Hide solution</span></summary><div class=\"case-body\">\n<p>Required conversion growth: Margin / (Margin − Discount) − 1 = 0.40 / 0.15 − 1 = 166.7%. Actual lift: 2.36 / 2.00 − 1 = 18%. The discount had to almost triple conversion just to not lose contribution.</p>\n<p>Base without discount: 100,000 × 2.0% = 2,000 orders × 3,000 × 0.40 = ₽2,400,000 contribution. With the discount: 2,360 orders × 3,000 × 0.15 = ₽1,062,000. Loss of ₽1,338,000, or 55.7%.</p>\n<p>The reason is the geometry of the discount: it reduces margin per unit and moves conversion only slightly. The lower the margin, the more expensive each percentage point of discount: at a 40% margin a 25% discount takes 62.5% of the margin from every order.</p>\n<p><b>Conclusion.</b> Launch only with a confirmed lift above break-even and a stop rule: if by date X the lift is below the threshold, the discount is switched off. Cheaper levers are offer packaging (bundle, guarantee, term), channel and segment tests: a discount is appropriate where it really changes the decision, not for everyone.</p>\n</div></details>\n<p class=\"case-src\">Synthetic example: the numbers are illustrative and are not benchmarks.</p>",
      "quiz": [
        {
          "q": "At a 60% margin and a 15% discount, what minimum conversion growth is needed to preserve contribution?",
          "options": [
            "About 33%",
            "Exactly 15%",
            "5%",
            "None, a discount always increases revenue"
          ],
          "answer": 0,
          "explanation": "0.60 / (0.60 − 0.15) − 1 = 0.60 / 0.45 − 1 = 33.3%. Without such growth the discount eats the margin."
        },
        {
          "q": "What matters most to check after the click on an offer?",
          "options": [
            "Message match, number of steps, price/terms and mobile payment",
            "The button colour in the email",
            "The length of the email subject",
            "The number of images"
          ],
          "answer": 0,
          "explanation": "Conversion is often lost on the landing page and payment, not in the email. Matching the promise and friction are key."
        },
        {
          "q": "Why can a discount lower LTV even if it raises return rate?",
          "options": [
            "It attracts price-sensitive customers and teaches the base to wait for promos, lowering margin and repeat purchases at full price",
            "Because a discount is always loss-making",
            "Because return rate is not linked to LTV",
            "Because customers dislike discounts"
          ],
          "answer": 0,
          "explanation": "Return rate is an intermediate metric. Count retained contribution and long-term behaviour, not just returns."
        },
        {
          "q": "What is a stop rule in an offer sequence?",
          "options": [
            "A condition to stop touches: purchase, unsubscribe, ticket, stage change",
            "A rule to raise the discount to the maximum",
            "A ban on testing",
            "A limit to one channel"
          ],
          "answer": 0,
          "explanation": "Without a stop rule you keep chasing a customer who has already decided and destroy the experience."
        },
        {
          "q": "What is the formula for the discount break-even?",
          "options": [
            "Margin / (Margin − Discount) − 1",
            "Discount / Margin",
            "Margin × Discount",
            "(Margin + Discount) / Margin"
          ],
          "answer": 0,
          "explanation": "Required conversion growth = Margin/(Margin−Discount)−1. At a 50% margin and a 20% discount that is 0.5/0.3−1 ≈ 66.7%."
        },
        {
          "q": "What can replace a discount if the goal is conversion growth without losing margin?",
          "options": [
            "Value packaging: a guarantee, a bundle, a term, proof of the result",
            "More emails",
            "Lower frequency",
            "Removing the CTA"
          ],
          "answer": 0,
          "explanation": "A discount reduces margin per unit. A guarantee, a bundle and proof remove the barrier without zeroing contribution."
        },
        {
          "q": "Why does a discount on renewal teach customers to wait for a promo?",
          "options": [
            "Customers get used to the discount and move the renewal decision to the next sale",
            "Because the discount is always bigger than the margin",
            "Because emails land in spam",
            "Because renewal cannot be measured"
          ],
          "answer": 0,
          "explanation": "A recurring discount becomes the expected price: the customer learns not to pay full price and to wait for a sale."
        },
        {
          "q": "What does contribution per eligible show?",
          "options": [
            "The economic result across the whole addressable base, not only those who got or clicked",
            "The campaign open rate",
            "The number of delivered emails",
            "The email CTR"
          ],
          "answer": 0,
          "explanation": "Eligible is the honest denominator: it includes everyone who could have been sent to and does not overstate the campaign effect."
        }
      ]
    },
    "ml": {
      "short": "ML · NBA/NBO",
      "title": "ML, model logic, NBA and NBO",
      "lead": "A model is not a product but a component of a decision. We cover problem framing, churn/propensity/uplift, next best action and next best offer, decisioning architecture and model ops.",
      "takeaways": [
        "Decision and action first, model second. Most failures are in problem framing, not in the algorithm.",
        "Propensity answers 'who will do it', uplift answers 'for whom does contact change the outcome'. Targeting needs uplift.",
        "NBA chooses the action (including 'do nothing'), NBO chooses the offer within the action. These are different layers.",
        "Expected value of an action = probability of success × incremental margin − cost − fatigue, with hard constraints.",
        "A model without monitoring, calibration and holdout degrades quietly; a model card and audit log are mandatory."
      ],
      "content": "<p class=\"lead\">ML in CRM is useful where there are too many decisions for rules: whom, when, with what action and offer. But a model does not replace strategy — it executes it at scale. Start with framing, then move to NBA/NBO and operations.</p>\n\n<h2 id=\"where\">Where ML is genuinely useful</h2>\n<div class=\"table-wrap\"><table>\n<thead><tr><th>Task</th><th>What it predicts</th><th>Action</th><th>Quality metric</th></tr></thead>\n<tbody>\n<tr><td><b>Churn</b></td><td>Probability of leaving within horizon H</td><td>Retention, pause, human assist</td><td>Calibration, recall at threshold, value saved</td></tr>\n<tr><td><b>Propensity</b></td><td>Probability of purchase/upgrade</td><td>Nurture, upsell</td><td>AUC, lift@decile, calibration</td></tr>\n<tr><td><b>Uplift</b></td><td>Change in probability due to contact</td><td>Campaign targeting</td><td>Qini, uplift@decile, policy value</td></tr>\n<tr><td><b>Recommendation</b></td><td>Which product/plan/content</td><td>NBO, cross-sell</td><td>Precision@k, revenue, diversity</td></tr>\n<tr><td><b>Timing</b></td><td>When is the best time to contact</td><td>Send-time optimization</td><td>Incremental conversion, fatigue</td></tr>\n</tbody></table></div>\n\n<h2 id=\"framing\">Problem framing: six questions</h2>\n<ol>\n<li><b>What is the decision?</b> Whom to include, what to offer, when, via which channel, when to stop.</li>\n<li><b>What action is available?</b> Not \"predict churn\" but \"save by offering X\".</li>\n<li><b>What is the outcome and horizon?</b> Renewal in 30 days, purchase in 14, return in 90.</li>\n<li><b>Who is the population?</b> Whom we score and whom we exclude (already bought, suppressed, tests).</li>\n<li><b>What are the constraints?</b> Consent, frequency, budget, policy, margin.</li>\n<li><b>How will we measure?</b> Holdout, uplift, calibration, business metric.</li>\n</ol>\n<p>If these questions have no answer, the model will be accurate and useless.</p>\n\n<h2 id=\"churn\">Churn: label, window, censoring</h2>\n<p>A churn model starts with a definition. Is \"churned\" no payment, no activity, subscription cancellation or period expiry? Each has its own label and window.</p>\n<ul>\n<li><b>Observation window</b>: the period over which we collect features.</li>\n<li><b>Outcome window</b>: the horizon in which churn is recorded.</li>\n<li><b>Censoring</b>: customers whose horizon has not yet arrived must not be counted as \"retained\" without adjustment.</li>\n<li><b>Class imbalance</b>: churn is rare; accuracy is useless, look at calibration, recall at threshold, value saved.</li>\n<li><b>Time-based validation</b>: a random split by customer can leak the future; validate by time.</li>\n<li><b>Leakage</b>: features that become known after the event must not be used.</li>\n</ul>\n<div class=\"timeline\" style=\"grid-template-columns:repeat(3,1fr)\">\n  <div class=\"tl-step\"><div class=\"k\">−90…0 days</div><b>Observation window</b><p>Collect features: usage, recency, support, plan, payment.</p></div>\n  <div class=\"tl-step\"><div class=\"k\">0…+30 days</div><b>Outcome window</b><p>Record churn/renewal. The horizon must match the action.</p></div>\n  <div class=\"tl-step\"><div class=\"k\">+30…+90</div><b>Censoring / validation</b><p>Customers without a full window are not counted as \"retained\" without adjustment.</p></div>\n</div>\n<div class=\"callout trap\"><div class=\"cl\">Trap</div><p>An AUC of 0.9 on churn often means leakage: the model sees a future cancellation, ticket or refund. Check that every feature is available at scoring time.</p></div>\n\n<h2 id=\"uplift\">Propensity vs uplift</h2>\n<p>These are different questions, and confusing them is expensive.</p>\n<div class=\"table-wrap\"><table>\n<thead><tr><th>Segment</th><th>High propensity</th><th>High uplift</th><th>What to do</th></tr></thead>\n<tbody>\n<tr><td><b>Sure things</b></td><td>Yes</td><td>No</td><td>Do not spend incentive; at most a reminder</td></tr>\n<tr><td><b>Persuadables</b></td><td>Medium</td><td>Yes</td><td>Targeted treatment; main focus</td></tr>\n<tr><td><b>Lost causes</b></td><td>No</td><td>No</td><td>Do not contact or minimal nurture</td></tr>\n<tr><td><b>Sleeping dogs</b></td><td>Low</td><td>Negative</td><td>Avoid contact; a campaign can hurt</td></tr>\n</tbody></table></div>\n<div class=\"matrix2\">\n  <div class=\"m2q q1\"><div class=\"k\">High propensity · high uplift</div><b>Persuadables</b><p>Main focus: the contact changes the outcome. Incentive and personalisation pay off here.</p><span class=\"tag em\">Target</span></div>\n  <div class=\"m2q q2\"><div class=\"k\">High propensity · low uplift</div><b>Sure things</b><p>They will buy without you. At most a reminder; an incentive eats the margin.</p><span class=\"tag\">Don't spend</span></div>\n  <div class=\"m2q q3\"><div class=\"k\">Low propensity · high uplift</div><b>Hidden persuadables</b><p>Easy to miss: a propensity model undervalues them, but contact works.</p><span class=\"tag em\">Look for</span></div>\n  <div class=\"m2q q4\"><div class=\"k\">Low propensity · negative uplift</div><b>Sleeping dogs</b><p>Contact lowers the probability of action. The best action is not to disturb.</p><span class=\"tag coral\">Suppress</span></div>\n</div>\n<p>Uplift models (T-learner, S-learner, causal forest) estimate heterogeneous effects. The Qini curve shows how well a model ranks by incremental effect rather than by base probability. For a decision, compare <b>policy value</b>: how much incremental margin targeting by the model gives versus the alternatives.</p>\n<div class=\"qini\">\n  <svg viewBox=\"0 0 520 190\" role=\"img\" aria-label=\"Illustrative Qini curve\">\n    <line x1=\"42\" y1=\"158\" x2=\"500\" y2=\"158\" stroke=\"#D9D3C5\" stroke-width=\"1\"></line>\n    <line x1=\"42\" y1=\"158\" x2=\"42\" y2=\"18\" stroke=\"#D9D3C5\" stroke-width=\"1\"></line>\n    <line x1=\"42\" y1=\"158\" x2=\"500\" y2=\"30\" stroke=\"#9AA198\" stroke-width=\"1\" stroke-dasharray=\"4 4\"></line>\n    <path d=\"M42 158 C110 96 170 62 240 50 C330 36 420 30 500 24\" fill=\"none\" stroke=\"#0B6B53\" stroke-width=\"2.6\"></path>\n    <line x1=\"210\" y1=\"18\" x2=\"210\" y2=\"158\" stroke=\"#C34F3B\" stroke-width=\"1\" stroke-dasharray=\"3 3\"></line>\n    <text x=\"42\" y=\"178\" fill=\"#5E6862\" font-size=\"10\">0%</text>\n    <text x=\"460\" y=\"178\" fill=\"#5E6862\" font-size=\"10\">100%</text>\n    <text x=\"214\" y=\"28\" fill=\"#B0452F\" font-size=\"10\">target 30%</text>\n    <text x=\"350\" y=\"48\" fill=\"#0B6B53\" font-size=\"10\">model</text>\n    <text x=\"405\" y=\"70\" fill=\"#5E6862\" font-size=\"10\">random</text>\n    <text x=\"12\" y=\"92\" fill=\"#5E6862\" font-size=\"10\" transform=\"rotate(-90 12 92)\">incremental gain</text>\n  </svg>\n  <p class=\"small\" style=\"margin-top:2px\">Illustrative Qini curve: the model is above the diagonal on the chosen percentage of the base. Look not only at the area but at the <b>policy value</b> of the chosen threshold: sometimes 30% of the base gives most of the effect, and the rest is noise and fatigue.</p>\n</div>\n\n<h2 id=\"recs\">Recommendations and bandits</h2>\n<p>Recommender systems answer \"what to offer\", not \"should we disturb\". Main approaches:</p>\n<ul>\n<li><b>Collaborative filtering</b> — \"similar customers bought\"; good with dense data, bad with cold start.</li>\n<li><b>Content-based</b> — by product/content attributes; better for new items.</li>\n<li><b>Hybrid</b> — a combination; usually more practical.</li>\n<li><b>Contextual bandits</b> — balance exploration/exploitation; useful for creatives, offers, send-time, but need guardrails and non-stationarity control.</li>\n</ul>\n<p>Do not optimise CTR in a vacuum: a recommendation can raise clicks and lower margin/retention. The reward must include value, not just a click.</p>\n\n<h2 id=\"features\">Features: where the model most often errs</h2>\n<div class=\"table-wrap\"><table>\n<thead><tr><th>Group</th><th>Examples</th><th>Risk</th></tr></thead>\n<tbody>\n<tr><td><b>Recency / frequency</b></td><td>Days since last event, number of sessions</td><td>Noise, bots, shared device</td></tr>\n<tr><td><b>Monetary</b></td><td>ARPU, discount, refund, payment method</td><td>Mixing gross/net/refund</td></tr>\n<tr><td><b>Usage</b></td><td>Activation, depth, key actions</td><td>Event not sent / changed</td></tr>\n<tr><td><b>Support</b></td><td>Tickets, tone, reason for contact</td><td>PII, selection bias</td></tr>\n<tr><td><b>Lifecycle</b></td><td>Stage, tenure, plan, renewal date</td><td>Stale stage</td></tr>\n<tr><td><b>Context</b></td><td>Channel, device, time, geo</td><td>Proxy for sensitive features</td></tr>\n</tbody></table></div>\n<p>Check <b>feature availability at scoring time</b>: if a feature appears only after the decision, it is leakage. For every feature fix the source, freshness and owner.</p>\n\n<h2 id=\"llm\">LLMs in CRM: where they help and where they are dangerous</h2>\n<p>LLMs are useful for summarisation, intent classification, drafting, search and agent assist. They do not replace causal measurement and must not decide on their own whom to send a sensitive message to.</p>\n<div class=\"table-wrap\"><table>\n<thead><tr><th>Scenario</th><th>Benefit</th><th>Control</th></tr></thead>\n<tbody>\n<tr><td>Ticket summarisation</td><td>Faster triage and churn reasons</td><td>PII, hallucination, human review</td></tr>\n<tr><td>Creative drafts</td><td>More variants, faster tests</td><td>Brand, claims, legal, evals</td></tr>\n<tr><td>Intent classification</td><td>Segments and routing</td><td>Label quality, drift</td></tr>\n<tr><td>Support agent</td><td>Response speed</td><td>Human-in-the-loop, escalation</td></tr>\n</tbody></table></div>\n\n<h2 id=\"nba\">NBA vs NBO: two layers of decision</h2>\n<p><b>Next Best Action (NBA)</b> is which action to take: educate, nudge, retain, upgrade, win back, do not disturb. <b>Next Best Offer (NBO)</b> is which offer/plan/creative to propose <i>inside</i> the chosen action. They are not synonyms.</p>\n<pre><code>Action layer (NBA):   educate | nudge | retain | upsell | cross-sell | win-back | suppress\nOffer layer (NBO):    plan | discount | bundle | trial | content | human call | pause\nChannel layer:        email | push | WhatsApp | SMS | in-app | call\nTiming layer:         now | next session | next billing cycle | quiet hours\nCreative layer:       variant | proof | CTA | format</code></pre>\n<p>A good NBA system can choose <b>\"do nothing\"</b>. That is often the optimal action: a contact costs money, attention and risk. If the expected value is negative — do not contact.</p>\n<div class=\"formula\"><span class=\"fl\">Expected value of an action</span>EV(a) = P(success | a, x) &times; IncrementalMargin(a, x) &minus; Cost(a) &minus; FatiguePenalty(a, x)<br><span class=\"cm\">subject to constraints: consent, frequency cap, budget, policy, brand</span></div>\n<p>Important: <code>P(success)</code> must be <b>incremental</b>, not just propensity. Otherwise you claim purchases that would have happened without contact.</p>\n<div class=\"table-wrap\"><table>\n<thead><tr><th>Action (NBA)</th><th>Offer options (NBO)</th><th>When to choose</th><th>Constraint</th></tr></thead>\n<tbody>\n<tr><td><b>Onboard</b></td><td>Checklist, demo, first project, human assist</td><td>No first result yet</td><td>Do not sell before value</td></tr>\n<tr><td><b>Nurture</b></td><td>Case, benchmark, content, community invitation</td><td>Low intent, long cycle</td><td>Do not disguise a sale</td></tr>\n<tr><td><b>Retain</b></td><td>Pause, downgrade, personalised terms, renewal</td><td>Churn risk and value exist</td><td>Discount is the last lever</td></tr>\n<tr><td><b>Win-back</b></td><td>New start, changed schedule, reactivation bonus</td><td>The churn reason is fixable</td><td>Sunset after N attempts</td></tr>\n<tr><td><b>Upsell</b></td><td>Annual, bundle, premium tier, extra seats</td><td>Value confirmed, usage exists</td><td>Do not accelerate churn</td></tr>\n<tr><td><b>Cross-sell</b></td><td>Complementary product for the job</td><td>Proven need</td><td>Do not dilute focus</td></tr>\n<tr><td><b>Suppress</b></td><td>—</td><td>EV ≤ 0, fatigue, no consent</td><td>Respect the customer's decision</td></tr>\n</tbody></table></div>\n<p>NBO is chosen not by \"maximum discount\" but by incremental margin, fit to the reason and constraints. The same offer can be best for one segment and worst for another — so an NBO without a segment and churn reason quickly turns into a promo generator.</p>\n\n<h2 id=\"architecture\">Decisioning architecture</h2>\n<ol>\n<li><b>Feature store</b>: online/offline features, freshness, version, no leakage.</li>\n<li><b>Scoring</b>: batch/real-time, latency budget, fallback when the model is unavailable.</li>\n<li><b>Rules</b>: consent, suppression, frequency, eligibility, legal.</li>\n<li><b>Arbitration</b>: campaign conflicts, priority, pressure budget.</li>\n<li><b>Experiment assignment</b>: holdout, variant, exposure.</li>\n<li><b>Audit log</b>: why the action was chosen, which features, model version.</li>\n</ol>\n<div class=\"arch-map\">\n  <div class=\"arch-band\"><div class=\"arch-label\">Features</div><div class=\"arch-boxes\"><div class=\"arch-box\"><b>Event / profile</b><span>usage, tenure, plan</span></div><div class=\"arch-arrow\">→</div><div class=\"arch-box\"><b>Aggregates</b><span>RFM, support, value</span></div><div class=\"arch-arrow\">→</div><div class=\"arch-box\"><b>Feature store</b><span>freshness / version</span></div></div></div>\n  <div class=\"arch-band\"><div class=\"arch-label\">Scoring</div><div class=\"arch-boxes\"><div class=\"arch-box decision\"><b>Churn</b><span>risk</span></div><div class=\"arch-arrow\">→</div><div class=\"arch-box decision\"><b>Uplift</b><span>incremental effect</span></div><div class=\"arch-arrow\">→</div><div class=\"arch-box decision\"><b>Value</b><span>margin / LTV</span></div></div></div>\n  <div class=\"arch-band\"><div class=\"arch-label\">Rules</div><div class=\"arch-boxes\"><div class=\"arch-box\"><b>Consent</b><span>channel / purpose</span></div><div class=\"arch-arrow\">→</div><div class=\"arch-box\"><b>Frequency</b><span>pressure budget</span></div><div class=\"arch-arrow\">→</div><div class=\"arch-box\"><b>Eligibility</b><span>suppression / policy</span></div></div></div>\n  <div class=\"arch-band\"><div class=\"arch-label\">Action</div><div class=\"arch-boxes\"><div class=\"arch-box activation\"><b>NBA</b><span>act / wait / suppress</span></div><div class=\"arch-arrow\">→</div><div class=\"arch-box activation\"><b>NBO</b><span>offer / creative</span></div><div class=\"arch-arrow\">→</div><div class=\"arch-box activation\"><b>Channel</b><span>send / call / in-app</span></div></div></div>\n  <div class=\"arch-cross\"><b>Feedback:</b> exposure → outcome → holdout → retraining · <b>audit:</b> why this action, which features, which model version</div>\n</div>\n<p>Rules must take priority over the model. The model cannot \"allow\" sending a message without consent or exceeding the frequency cap.</p>\n\n<h2 id=\"ops\">Model ops and monitoring</h2>\n<div class=\"table-wrap\"><table>\n<thead><tr><th>What to monitor</th><th>Signal</th><th>Action</th></tr></thead>\n<tbody>\n<tr><td>Data drift</td><td>PSI (population stability index) on key features</td><td>Check the source, retrain</td></tr>\n<tr><td>Calibration</td><td>Brier, reliability curve</td><td>Platt/isotonic, revisit the label</td></tr>\n<tr><td>Ranking</td><td>Qini/AUC/lift@decile</td><td>Compare with champion</td></tr>\n<tr><td>Business outcome</td><td>Incremental revenue, churn, margin</td><td>Champion/challenger, holdout</td></tr>\n<tr><td>Fairness / compliance</td><td>Differences across groups, consent violations</td><td>Audit, constraints, rollback</td></tr>\n<tr><td>Latency / errors</td><td>p95, fallback rate</td><td>Degradation, alert</td></tr>\n</tbody></table></div>\n<p>A model card records: purpose, population, label, horizon, features, metrics, limitations, known bias, owner, date, version. Without it a model cannot be safely reused.</p>\n\n<div data-lab=\"nba\"></div>\n\n<h2 id=\"case\">Teardown: AUC 0.9 and the campaign does not work</h2>\n<p>The model predicted churn excellently, but the campaign produced no incremental effect. Reasons: (1) the label contained future tickets — leakage; (2) targeting by propensity, not uplift, selected the \"sure things\"; (3) the offer did not match the churn reason; (4) there was no holdout, and the whole effect was explained by seasonality. The cure: time-based validation, uplift, stage-offer fit, holdout. AUC is not a business result.</p>\n\n<h2 id=\"checklist\">Module checklist</h2>\n<ul>\n<li>The decision, action, outcome, horizon, population and constraints are defined.</li>\n<li>The label and window are defined; leakage is checked.</li>\n<li>Targeting uses uplift, not only propensity.</li>\n<li>NBA and NBO are separated; \"do nothing\" is available.</li>\n<li>Consent/frequency rules take priority over the model.</li>\n<li>There is a model card, audit log, monitoring and holdout.</li>\n</ul>\n",
      "caseHtml": "<h2 id=\"minicase\">Case: a propensity model vs uplift</h2>\n<p>A propensity model with AUC 0.91 selected the top 10% of the base (8,000 customers) for retention. Inside the segment a 50/50 randomisation: retention 58.0% in control vs 60.0% in the campaign. The next 10% of the base was selected by an uplift model, also 8,000, 50/50 randomisation: 44.0% vs 55.0%.</p>\n<div class=\"case-q\"><b>Question.</b> Which segment to choose if the cost per contact is the same, and why is AUC 0.91 not an argument?</div>\n<details class=\"case-answer\"><summary><span class=\"case-open-txt\">Show solution</span><span class=\"case-close-txt\">Hide solution</span></summary><div class=\"case-body\">\n<p>In the propensity segment the campaign added 2 p.p. of retention: 8,000 × 0.02 = 160 saved customers. In the uplift segment — 11 p.p.: 8,000 × 0.11 = 880 customers. Same cost per contact, 5.5 times more incremental effect.</p>\n<p>Propensity predicts the probability of churn, not the change in probability from contact. The top 10% by propensity are customers with a high probability of leaving; among them are many \"sure things\" who will leave in any scenario and those whom contact will not change. High AUC only says the risk ranking is good, not that the intervention helps.</p>\n<p>Separately: AUC 0.91 on a churn task is a reason to check for leakage, not to be proud. A random split by customer with features from the future easily gives unrealistically high quality that disappears under time-based validation.</p>\n<p><b>Conclusion.</b> For campaign targeting — uplift (or causal models), for risk estimation and service prioritisation — propensity. In a model report look at calibration and incremental effect on holdout, not just AUC.</p>\n</div></details>\n<p class=\"case-src\">Synthetic example: the numbers are illustrative and are not benchmarks.</p>",
      "quiz": [
        {
          "q": "How does NBA differ from NBO?",
          "options": [
            "NBA chooses the action (including inaction), NBO chooses the offer within the chosen action",
            "NBA is email, NBO is push",
            "NBO chooses the channel, NBA the creative",
            "They are the same thing"
          ],
          "answer": 0,
          "explanation": "First it is decided what to do (educate, retain, upgrade, not disturb), then which offer to propose."
        },
        {
          "q": "Why can propensity targeting be worse than uplift?",
          "options": [
            "Propensity selects those who would buy anyway; uplift selects those for whom contact changes the outcome",
            "Propensity is always inaccurate",
            "Uplift requires no data",
            "Propensity cannot be computed"
          ],
          "answer": 0,
          "explanation": "A high probability of action does not mean the action is caused by the campaign. An incentive on sure things is lost margin."
        },
        {
          "q": "What must take priority over the model's decision?",
          "options": [
            "Consent, suppression, frequency cap and legal constraints",
            "The beauty of the creative",
            "The size of the model",
            "The number of features"
          ],
          "answer": 0,
          "explanation": "The model cannot allow a consent violation or exceeding frequency. Rules are hard constraints."
        },
        {
          "q": "Which signal most often indicates leakage in a churn model?",
          "options": [
            "A suspiciously high AUC and features available only after the event",
            "Low AUC",
            "Many features",
            "Using time-based validation"
          ],
          "answer": 0,
          "explanation": "Leakage gives unrealistic accuracy. Check the availability of every feature at scoring time."
        },
        {
          "q": "What is uplift?",
          "options": [
            "The incremental effect of an intervention relative to a control group",
            "The probability of a customer churning",
            "The average model score",
            "The number of features in the model"
          ],
          "answer": 0,
          "explanation": "Uplift measures the difference in outcomes between treatment and control; it answers 'will contact change the decision', not 'who will leave'."
        },
        {
          "q": "Why does a model need calibration?",
          "options": [
            "So that the predicted probability matches the observed frequency",
            "To speed up training",
            "To increase the number of features",
            "To compute AUC"
          ],
          "answer": 0,
          "explanation": "If a model says 0.7, about 70% of such customers should churn. Confidence without calibration misleads at thresholds."
        },
        {
          "q": "What is NBA in decisioning?",
          "options": [
            "Next Best Action — choosing the next action for a customer",
            "Next Best Offer — a discount",
            "A new attribution model",
            "A data quality metric"
          ],
          "answer": 0,
          "explanation": "NBA chooses the action (write, call, leave alone), NBO the offer within the action. These are different decision layers."
        },
        {
          "q": "A churn model has AUC 0.95. What should be checked first?",
          "options": [
            "Leakage and time-based validation: abnormally predictive columns may have got into the features",
            "The number of leaves in the tree",
            "Inference speed",
            "Dataset size"
          ],
          "answer": 0,
          "explanation": "A too-high AUC on churn is almost always leakage of future features or a random split instead of time-based validation."
        }
      ]
    },
    "future": {
      "short": "Future",
      "title": "The future of the field and careers in the AI era",
      "lead": "AI lowers the cost of producing content and tests but raises the value of judgement, data and causal measurement. We cover shifts, roles and a 90-day development plan.",
      "takeaways": [
        "AI commoditizes creative production and routine analytics, but not strategy, taste and trust.",
        "Bottlenecks shift to attention, data quality, consent and measurement.",
        "The CRM lead's role strengthens: more experiments, more automation, higher cost of error.",
        "Hybrids are in demand: lifecycle strategist with data, MarTech architect, experimentation lead, AI ops.",
        "A portfolio must prove incremental impact, not list campaigns."
      ],
      "content": "<p class=\"lead\">AI does not abolish CRM marketing — it changes the economics of production and the speed of learning. When creative and code get cheaper, the scarce resources become attention, trust, data quality and the ability to prove a causal effect.</p>\n\n<h2 id=\"shifts\">What is changing</h2>\n<div class=\"table-wrap\"><table>\n<thead><tr><th>Shift</th><th>What gets cheaper</th><th>What gets more expensive</th></tr></thead>\n<tbody>\n<tr><td><b>Generative creative</b></td><td>Variants of text, images, localisation</td><td>Taste, brand consistency, legal review</td></tr>\n<tr><td><b>Agents</b></td><td>Routine operations, scenario assembly, QA drafts</td><td>Orchestration, guardrails, audit, accountability</td></tr>\n<tr><td><b>Real-time decisioning</b></td><td>Cost of scoring and personalisation</td><td>Data quality, latency, privacy</td></tr>\n<tr><td><b>Measurement</b></td><td>Automatic reports</td><td>Causality, holdout, trust in numbers</td></tr>\n<tr><td><b>Channels</b></td><td>Launching a new channel</td><td>Consent, deliverability, fragmentation of attention</td></tr>\n</tbody></table></div>\n<p>The paradox: the easier it is to launch campaigns, the higher the risk of saturation and the more valuable the <b>brake</b> — frequency cap, prioritisation, \"do not disturb\". An AI orchestrator without governance quickly turns into a spam generator.</p>\n<div class=\"matrix2\">\n  <div class=\"m2q q1\"><div class=\"k\">Low judgement · high volume</div><b>Automate</b><p>Drafts, variants, summarisation, QA checks, routine reporting. A human checks selectively.</p><span class=\"tag em\">Delegate</span></div>\n  <div class=\"m2q q2\"><div class=\"k\">High judgement · high volume</div><b>Augment</b><p>Strategy, prioritisation, experiment design. AI speeds up, but the decision and responsibility stay with a human.</p><span class=\"tag\">Augment</span></div>\n  <div class=\"m2q q3\"><div class=\"k\">Low judgement · low volume</div><b>Eliminate / delegate</b><p>Superfluous reports, duplicates, manual reconciliations. If it does not affect a decision — do not do it.</p><span class=\"tag\">Eliminate</span></div>\n  <div class=\"m2q q4\"><div class=\"k\">High judgement · low volume</div><b>Keep for yourself</b><p>Trust, ethics, key bets, stakeholder relations. This is not delegated to a model.</p><span class=\"tag coral\">Own</span></div>\n</div>\n\n<h2 id=\"unchanged\">What does not change</h2>\n<ul>\n<li><b>Economics</b>: contribution margin, payback, LTV/CAC, incremental value.</li>\n<li><b>Trust</b>: promises, product quality, transparent terms.</li>\n<li><b>Data</b>: identity, consent, freshness, quality.</li>\n<li><b>Causality</b>: without a holdout you measure correlation and claim someone else's result.</li>\n<li><b>Taste</b>: relevance, clarity, respect for attention.</li>\n</ul>\n\n<h2 id=\"governance\">AI governance: six controls</h2>\n<div class=\"table-wrap\"><table>\n<thead><tr><th>Control</th><th>Question</th><th>Artefact</th></tr></thead>\n<tbody>\n<tr><td><b>Scope</b></td><td>Which decisions can an agent make on its own?</td><td>Policy, allowlist, human-in-the-loop</td></tr>\n<tr><td><b>Data</b></td><td>Which data does the model see and where is it stored?</td><td>Retention, PII mapping, DPA</td></tr>\n<tr><td><b>Evals</b></td><td>How do we measure quality and harm?</td><td>Eval set, red team, regression</td></tr>\n<tr><td><b>Audit</b></td><td>Can we explain the decision?</td><td>Decision log, model/version, prompt</td></tr>\n<tr><td><b>Escalation</b></td><td>When is a human mandatory?</td><td>Rules, SLA, incident runbook</td></tr>\n<tr><td><b>Brand</b></td><td>Does it violate tone, claims, legal?</td><td>Brand guide, approval, spot checks</td></tr>\n</tbody></table></div>\n<h3>Portfolio of AI initiatives</h3>\n<div class=\"table-wrap\"><table>\n<thead><tr><th>Use case</th><th>Value</th><th>Risk</th><th>Readiness</th><th>Next step</th></tr></thead>\n<tbody>\n<tr><td>Ticket summarisation</td><td>Triage speed</td><td>PII, hallucination</td><td>High</td><td>Pilot + eval set</td></tr>\n<tr><td>Creative drafts</td><td>More variants</td><td>Brand, claims</td><td>High</td><td>Brand guardrails + spot check</td></tr>\n<tr><td>Intent classification</td><td>Routing</td><td>Drift, label quality</td><td>Medium</td><td>Label audit</td></tr>\n<tr><td>Support agent</td><td>Response speed</td><td>Accountability</td><td>Medium</td><td>Human-in-the-loop + SLA</td></tr>\n<tr><td>Autonomous decisioning</td><td>Scale</td><td>Model risk, brand</td><td>Low</td><td>Policy engine + shadow mode</td></tr>\n</tbody></table></div>\n\n<h2 id=\"scenarios\">Scenarios 2027–2030: what to plan for</h2>\n<p>Do not try to predict a single trajectory. Build scenarios and check which decisions are robust in each.</p>\n<div class=\"table-wrap\"><table>\n<thead><tr><th>Scenario</th><th>What changes</th><th>What to do now</th></tr></thead>\n<tbody>\n<tr><td><b>Agent-assisted</b></td><td>Agents assemble drafts and routine, a human approves</td><td>Evals, guardrails, audit log, skills in prompting</td></tr>\n<tr><td><b>Composable real-time</b></td><td>CDP + warehouse + decisioning in real time</td><td>Identity, event contracts, latency budget, cost</td></tr>\n<tr><td><b>Privacy-first</b></td><td>Less third-party data, higher price of consent</td><td>Zero-party, preference centre, clean rooms, measurement</td></tr>\n<tr><td><b>Autonomous lifecycle</b></td><td>The system chooses the action itself within policy</td><td>Policy engine, human-in-the-loop, model risk, brand</td></tr>\n</tbody></table></div>\n\n<h2 id=\"roles\">Professions and roles</h2>\n<div class=\"table-wrap\"><table>\n<thead><tr><th>Role</th><th>Mission</th><th>Key skills</th><th>Proof of work</th></tr></thead>\n<tbody>\n<tr><td><b>CRM / Lifecycle Lead</b></td><td>P&amp;L of the base, strategy, team</td><td>Economics, segmentation, experiments, leadership</td><td>Growth of retained contribution, holdout effect</td></tr>\n<tr><td><b>Lifecycle Strategist</b></td><td>Scenarios by stage and segment</td><td>JTBD, offers, journey mapping, copywriting</td><td>Conversion and retention in scenarios</td></tr>\n<tr><td><b>Marketing Data Scientist</b></td><td>Models, uplift, measurement</td><td>Python/SQL, causal inference, ML, calibration</td><td>Incremental lift, Qini, model card</td></tr>\n<tr><td><b>MarTech / CRM Architect</b></td><td>Stack, data, integrations</td><td>CDP, API, identity, security, cost</td><td>Reliability, latency, cost of ownership</td></tr>\n<tr><td><b>Experimentation Lead</b></td><td>Culture and quality of tests</td><td>Design, power, sequential, guardrails</td><td>Portfolio of valid experiments</td></tr>\n<tr><td><b>AI Ops / Agent Orchestrator</b></td><td>Automation with control</td><td>LLM, evals, guardrails, observability</td><td>Speed + absence of incidents</td></tr>\n<tr><td><b>Conversation Designer</b></td><td>Dialogues and scenarios in messengers</td><td>UX writing, policy, branching, tone</td><td>Resolution rate, CSAT, opt-out</td></tr>\n</tbody></table></div>\n<p>Role boundaries blur, but the value of a <b>T-shaped</b> specialist grows: deep expertise in one area plus enough literacy in data, product and AI not to delegate judgement.</p>\n<div class=\"flow\">\n  <div class=\"flow-step\"><div class=\"n\">2020</div><b>Operator</b><small>campaigns, mailings</small></div><div class=\"flow-arrow\">→</div>\n  <div class=\"flow-step\"><div class=\"n\">2023</div><b>Analyst</b><small>segments, attribution</small></div><div class=\"flow-arrow\">→</div>\n  <div class=\"flow-step\"><div class=\"n\">2026</div><b>Strategist</b><small>lifecycle, economics</small></div><div class=\"flow-arrow\">→</div>\n  <div class=\"flow-step\"><div class=\"n\">2027+</div><b>Systems owner</b><small>agents, governance, P&amp;L</small></div>\n</div>\n\n<h2 id=\"skills\">Skills map</h2>\n<div class=\"grid-3\">\n<div class=\"panel\"><div class=\"k\">Strategy</div><h4>Economics and priorities</h4><p>P&amp;L of the base, unit economics, lifecycle, opportunity sizing, guardrails.</p></div>\n<div class=\"panel\"><div class=\"k\">Data</div><h4>SQL and causality</h4><p>Cohorts, experiments, uplift, calibration, data quality.</p></div>\n<div class=\"panel\"><div class=\"k\">Technology</div><h4>Stack and integrations</h4><p>CDP, API, identity, consent, observability, cost.</p></div>\n<div class=\"panel\"><div class=\"k\">Creative</div><h4>Offer and design</h4><p>Value proposition, copywriting, email/push UX, accessibility.</p></div>\n<div class=\"panel\"><div class=\"k\">AI</div><h4>Agents and evals</h4><p>Prompting, RAG, guardrails, evaluation, human-in-the-loop.</p></div>\n<div class=\"panel\"><div class=\"k\">Leadership</div><h4>People and system</h4><p>RACI, operating model, stakeholders, incidents, development.</p></div>\n</div>\n<div class=\"table-wrap\"><table>\n<thead><tr><th>Skill</th><th>Baseline</th><th>Advantage 2027+</th><th>How to prove</th></tr></thead>\n<tbody>\n<tr><td>Causal measurement</td><td>Reads A/B</td><td>Designs holdout and uplift</td><td>Case with incremental effect and CI</td></tr>\n<tr><td>Data contracts</td><td>Writes SQL</td><td>Owns quality and lineage</td><td>Reduction of unmatched / lag</td></tr>\n<tr><td>AI evals</td><td>Prompts</td><td>Builds eval set and guardrails</td><td>Speed + absence of incidents</td></tr>\n<tr><td>Economics</td><td>Calculates ARPU</td><td>Connects action to P&amp;L</td><td>Retained contribution</td></tr>\n<tr><td>Leadership</td><td>Runs campaigns</td><td>Builds operating model</td><td>RACI, hiring, roadmap</td></tr>\n</tbody></table></div>\n\n<h2 id=\"plan\">90-day development plan</h2>\n<div class=\"timeline\" style=\"grid-template-columns:repeat(3,1fr)\">\n  <div class=\"tl-step\"><div class=\"k\">01–30</div><b>Audit</b><p>Metrics, contracts, top-5 losses, one quick win with holdout.</p></div>\n  <div class=\"tl-step\"><div class=\"k\">31–60</div><b>System</b><p>Experiment, exposure, guardrails, dashboard, decision log.</p></div>\n  <div class=\"tl-step\"><div class=\"k\">61–90</div><b>Scale</b><p>Playbook, training, automation, portfolio case.</p></div>\n</div>\n<ol>\n<li><b>Days 1–30: audit.</b> Collect metrics, contracts, channel map, top-5 losses and 3 hypotheses with EV estimate. Find one quick win with holdout.</li>\n<li><b>Days 31–60: system.</b> Launch an experiment, set up exposure/guardrails, build a dashboard, describe the decision log. Show incremental, not CTR.</li>\n<li><b>Days 61–90: scale.</b> Write a playbook, train the team, automate routine, record model/segment cards. Prepare a portfolio case.</li>\n</ol>\n\n<h2 id=\"portfolio\">A portfolio that stands out</h2>\n<ul>\n<li><b>A case with incremental effect</b>: hypothesis, design, holdout, result, limitations, decision.</li>\n<li><b>Economics</b>: how a metric change turned into contribution margin.</li>\n<li><b>System</b>: segments, channels, governance, not one creative.</li>\n<li><b>AI automation</b>: what is delegated, which guardrails, which evals, what effect.</li>\n<li><b>Failure</b>: what did not work and why — proof of maturity.</li>\n</ul>\n<h3>Three narratives for positioning</h3>\n<div class=\"grid-3\">\n  <div class=\"panel\"><div class=\"k\">Economics</div><h4>\"I am accountable for retained contribution\"</h4><p>P&amp;L of the base, holdout, unit economics. Fits lead/head roles and consulting.</p></div>\n  <div class=\"panel\"><div class=\"k\">System</div><h4>\"I build the lifecycle system\"</h4><p>Data, decisioning, operating model, governance. Fits MarTech/CRM architect and lead.</p></div>\n  <div class=\"panel\"><div class=\"k\">AI</div><h4>\"I scale decisions with control\"</h4><p>Evals, guardrails, agents, human-in-the-loop. Fits AI Ops and product roles.</p></div>\n</div>\n\n<div data-lab=\"career\"></div>\n\n<h2 id=\"case\">Teardown: \"AI will replace the CRM marketer\"</h2>\n<p>AI already replaces individual operations: drafts, variants, routine segmentation, reports. But it does not take responsibility for economics, trust and causality. Companies that win will use AI for speed and humans for judgement, prioritisation and governance. The role of \"mailing operator\" shrinks; the role of \"lifecycle economics owner\" grows.</p>\n\n<h2 id=\"checklist\">Module checklist</h2>\n<ul>\n<li>You understand which operations AI makes cheaper and which risks it raises.</li>\n<li>You have a case with incremental effect and economics.</li>\n<li>You can design a holdout and read uplift.</li>\n<li>You can describe governance for AI agents.</li>\n<li>You have a 90-day plan and a portfolio of 3 projects.</li>\n</ul>\n",
      "caseHtml": "<h2 id=\"minicase\">Case: an AI orchestrator sped up frequency</h2>\n<p>The team connected an AI orchestrator: pace rose from 6 to 40 launches per week, 2.1M touches in a month. Average frequency rose from 2.1 to 4.6 touches per week. Unsubscribes +64%, complaint rate 0.52% vs 0.18% a month earlier. Purchase conversion changed by +0.1 p.p. with a confidence interval of ±0.4 p.p.</p>\n<div class=\"case-q\"><b>Question.</b> Where is the value of AI here and what should have been limited before scaling?</div>\n<details class=\"case-answer\"><summary><span class=\"case-open-txt\">Show solution</span><span class=\"case-close-txt\">Hide solution</span></summary><div class=\"case-body\">\n<p>The value of AI is visible in speed: 6.7 times more launches and creative variants with the same staff. But there is no effect: +0.1 p.p. with CI ±0.4 is zero inside the confidence interval. The harm is measurable: complaint rate rose 2.9 times (0.52 vs 0.18), unsubscribes +64%.</p>\n<p>The reason is the lack of brakes. Touch volume grew 2.2 times per customer because frequency cap, prioritisation and holdout were not built into the orchestrator. The cheaper the launch, the more valuable the limiter: a frequency limit, a \"do not disturb\" rule, an explicit topic owner.</p>\n<p>What to limit before scaling: a frequency cap per customer per week by channel; a mandatory holdout for every program; evals and human review of creative before sending; a limit on concurrent tests to avoid interference.</p>\n<p><b>Conclusion.</b> AI made campaign production cheaper, but judgement, causal measurement and governance remained scarce. An orchestrator without guardrails is a noise generator; an orchestrator with limiters and holdout is an accelerator of proven decisions.</p>\n</div></details>\n<p class=\"case-src\">Synthetic example: the numbers are illustrative and are not benchmarks.</p>",
      "quiz": [
        {
          "q": "What becomes scarce when AI makes creative production cheaper?",
          "options": [
            "Attention, trust, data quality and the ability to prove a causal effect",
            "The number of email templates",
            "The number of channels",
            "Sending speed"
          ],
          "answer": 0,
          "explanation": "When production gets cheaper, bottlenecks shift to attention, trust and measurement."
        },
        {
          "q": "Which role benefits from AI first?",
          "options": [
            "The lifecycle economics owner who uses AI for speed and keeps judgement",
            "The mailing operator whose job is only sending",
            "The designer who draws one mockup",
            "The copywriter who writes one text"
          ],
          "answer": 0,
          "explanation": "AI automates operations but strengthens whoever is accountable for strategy, data and results."
        },
        {
          "q": "What is mandatory for an AI orchestrator in CRM?",
          "options": [
            "Guardrails, evals, audit log and human-in-the-loop",
            "Maximum autonomy without control",
            "Only text generation",
            "Giving up holdout"
          ],
          "answer": 0,
          "explanation": "Automation without control scales errors. Limits, quality assessment and audit are needed."
        },
        {
          "q": "Which case distinguishes a senior specialist most?",
          "options": [
            "A case with holdout, incremental effect and conversion into contribution margin",
            "A list of 100 sent campaigns",
            "Beautiful email design",
            "The number of subscribers"
          ],
          "answer": 0,
          "explanation": "Proven incremental impact and economics distinguish a manager from a doer."
        },
        {
          "q": "What gets cheaper first with generative AI in CRM?",
          "options": [
            "Variants of text, images and localisation of creative",
            "Customer trust",
            "Data quality",
            "Platform speed"
          ],
          "answer": 0,
          "explanation": "AI lowers the cost of producing creative; as a result, the bottleneck becomes judgement, brand consistency and review."
        },
        {
          "q": "What gets more expensive as content production gets cheaper?",
          "options": [
            "Customer attention, trust and relevance",
            "Development cost",
            "The number of channels",
            "Database size"
          ],
          "answer": 0,
          "explanation": "When there is a lot of content, attention becomes scarce; value shifts to targeting, frequency and offer quality."
        },
        {
          "q": "What are evals for AI tools?",
          "options": [
            "A set of quality and regression checks of output before use in campaigns",
            "A model training method",
            "A type of attribution",
            "A dashboard format"
          ],
          "answer": 0,
          "explanation": "Evals fix criteria and a set of test examples to check quality and avoid regressions in production."
        },
        {
          "q": "Which case distinguishes a senior specialist most in the age of AI?",
          "options": [
            "A proven causal effect with holdout, CI and economics",
            "A beautiful presentation",
            "The number of generated creatives",
            "A list of mastered tools"
          ],
          "answer": 0,
          "explanation": "AI makes production available to everyone; the difference is in the ability to prove effect and decide with its price in mind."
        }
      ]
    },
    "behavioral": {
      "short": "Behavioral",
      "title": "Behavioral Science: decision architecture",
      "lead": "Customers do not optimise LTV. They pick the easiest action in the moment. We look at how to design behaviour without sliding into manipulation.",
      "takeaways": [
        "The gap between intention and action is normal; knowing is not doing.",
        "B=MAP and COM-B are more useful than a 'list of biases': barrier first, lever second.",
        "Friction is a design variable: remove it on the path to value, but do not turn cancellation into a quest.",
        "Biases work only in context; transferring a technique from one market to another without a test is not allowed.",
        "Ethical test: transparent, reversible, does not contradict the customer's interests."
      ],
      "content": "<p class=\"lead\">Behavioral science in CRM is not a collection of \"triggers\" but a way to understand why a person does not do what they declare. Usually the barrier is not motivation but ability and a timely prompt.</p>\n\n<h2 id=\"gap\">Why a customer does not do what they say</h2>\n<p>In research, customers overstate their willingness to buy, exercise, renew a subscription and use new features. This is not a lie: intention is formed in one context, action in another. In CRM it shows up as \"said it matters but did not open the email\" and \"clicked but did not complete payment\".</p>\n<div class=\"callout note\"><div class=\"cl\">Rule</div><p>Look at <b>revealed preference</b> — what people actually do, not only what they choose in a survey. A survey explains the reason, behaviour shows the constraint.</p></div>\n\n<h2 id=\"models\">Three models more useful than a list of biases</h2>\n<div class=\"table-wrap\"><table>\n<thead><tr><th>Model</th><th>Formula / idea</th><th>What it gives CRM</th><th>Limitation</th></tr></thead>\n<tbody>\n<tr><td><b>Fogg B=MAP</b></td><td>Behavior = Motivation &times; Ability &times; Prompt</td><td>If the behaviour does not happen, check all three components, not only motivation</td><td>Does not explain social and structural barriers</td></tr>\n<tr><td><b>COM-B</b></td><td>Capability, Opportunity, Motivation → Behavior</td><td>Helps find barriers: knowledge, access, environment, habit</td><td>Requires qualitative data, not only analytics</td></tr>\n<tr><td><b>EAST</b></td><td>Easy, Attractive, Social, Timely</td><td>A quick checklist for communication and forms</td><td>Can turn into superficial \"improvements\"</td></tr>\n</tbody></table></div>\n<p>Start from the <b>barrier</b>, not from the technique. \"Let's add social proof\" is not a hypothesis until it is clear what exactly stops the customer: distrust, unclear price, fear of error or simply no time.</p>\n<div class=\"table-wrap\"><table>\n<thead><tr><th>Symptom</th><th>Likely barrier</th><th>What to check</th><th>Intervention</th></tr></thead>\n<tbody>\n<tr><td>Agrees but does not buy</td><td>Ability or Prompt</td><td>How many steps, when the reminder</td><td>Simplify the path, give a trigger at the moment of decision</td></tr>\n<tr><td>Opens but does not click</td><td>Clarity or Trust</td><td>Is the next step clear, is there proof</td><td>Message match, proof next to the CTA</td></tr>\n<tr><td>Starts a form and abandons</td><td>Friction</td><td>Fields, errors, speed, mobile input</td><td>Cut, prefill, fix errors</td></tr>\n<tr><td>Renews but does not use</td><td>Value / Habit</td><td>Did they reach the first result</td><td>Onboarding, habit, reminder of value</td></tr>\n<tr><td>Cancels at the end of the period</td><td>Price / Value / Alternative</td><td>Reason, alternative, usage</td><td>Pause, downgrade, human assist, not only a discount</td></tr>\n</tbody></table></div>\n\n<h2 id=\"biases\">Biases as levers — with an ethical boundary</h2>\n<div class=\"table-wrap\"><table>\n<thead><tr><th>Principle</th><th>How it shows</th><th>Example in CRM</th><th>Ethical boundary</th></tr></thead>\n<tbody>\n<tr><td><b>Default effect</b></td><td>People tend to keep the preset option</td><td>Pre-selected annual plan, auto-renewal, notification channel</td><td>The default must benefit the customer and be easy to reverse</td></tr>\n<tr><td><b>Loss aversion</b></td><td>Loss feels stronger than an equivalent gain</td><td>\"You will lose your saved progress\", \"2 days left\"</td><td>Only a real loss, not an invented deadline</td></tr>\n<tr><td><b>Social proof</b></td><td>Others' decisions reduce uncertainty</td><td>\"12,000 customers renewed\", reviews next to the CTA</td><td>Data must be true and verifiable</td></tr>\n<tr><td><b>Anchoring</b></td><td>The first number sets the scale</td><td>Showing annual next to monthly, premium next to basic</td><td>The anchor must not hide the real price</td></tr>\n<tr><td><b>Scarcity</b></td><td>Limited availability raises value</td><td>\"3 seats left\", bonus limit</td><td>The scarcity must be real</td></tr>\n<tr><td><b>Reciprocity</b></td><td>Having received value, a person wants to give back</td><td>A free guide, a useful report, a demo</td><td>No hidden obligation</td></tr>\n<tr><td><b>Commitment</b></td><td>A small action raises the chance of the next</td><td>A micro-step in onboarding, choosing a goal</td><td>Do not turn it into a coercion funnel</td></tr>\n<tr><td><b>Choice overload</b></td><td>Too many options increase refusal</td><td>Three plans instead of seven, one CTA</td><td>Do not hide important alternatives</td></tr>\n</tbody></table></div>\n<div class=\"callout trap\"><div class=\"cl\">Trap</div><p>A bias is not a \"lift conversion\" button. The same technique can work in one segment and irritate in another. Without a segment, context and guardrails this is not behavioral science but random growth.</p></div>\n\n<h2 id=\"friction\">Friction: where to speed up, where to slow down</h2>\n<p>Friction is any effort a person has to make: steps, fields, waiting, uncertainty, switching channels. On the path to value it should be removed. For risky actions — for example, deleting an account, a large purchase, cancelling a subscription — a transparent confirmation is appropriate, but it must not turn into an obstacle.</p>\n<ul>\n<li><b>Purchase:</b> fewer steps, prefill, clear price, one CTA, working payment.</li>\n<li><b>Onboarding:</b> one first result, not a tour of all features.</li>\n<li><b>Cancellation:</b> easy to find, understand the consequences, choose an alternative (pause/downgrade), but not get \"stuck\".</li>\n<li><b>Channel switch:</b> do not force a phone call if it can be solved in two clicks.</li>\n</ul>\n\n<h3>Friction × Pressure: where you are</h3>\n<p>Horizontal — how much effort the path requires; vertical — how much pressure you add. Good design aims for the bottom-left corner: easy, transparent, no pressure.</p>\n<div class=\"matrix2\">\n  <div class=\"m2q q1\"><div class=\"k\">Low friction · low pressure</div><b>Help</b><p>Clear, easy, no coercion. The customer makes a decision they will not regret.</p><span class=\"tag em\">Goal</span></div>\n  <div class=\"m2q q2\"><div class=\"k\">Low friction · high pressure</div><b>Manipulation</b><p>Easy to click, but the choice is imposed: preselected options, hidden terms, false urgency.</p><span class=\"tag coral\">Risk</span></div>\n  <div class=\"m2q q3\"><div class=\"k\">High friction · low pressure</div><b>Hard</b><p>Good intentions, bad UX: a long form, unclear price, complicated cancellation.</p><span class=\"tag\">Loss</span></div>\n  <div class=\"m2q q4\"><div class=\"k\">High friction · high pressure</div><b>Dark pattern</b><p>The customer is held against their interests. Short-term growth, long-term damage.</p><span class=\"tag coral\">Stop</span></div>\n</div>\n\n<h2 id=\"choice\">Choice architecture without dark patterns</h2>\n<p>Good choice architecture helps the customer make a decision they will not regret. Bad pushes them toward a decision that benefits only the business.</p>\n<div class=\"table-wrap\"><table>\n<thead><tr><th>Technique</th><th>Good version</th><th>Dark version</th></tr></thead>\n<tbody>\n<tr><td>Default</td><td>A useful annual plan with clear savings</td><td>Hidden auto-renewal with no reminder</td></tr>\n<tr><td>Urgency</td><td>A real deadline with a clear reason</td><td>A timer that restarts</td></tr>\n<tr><td>Social proof</td><td>Verifiable reviews and numbers</td><td>Invented \"customers\" and ratings</td></tr>\n<tr><td>Bundle</td><td>Savings through shared context</td><td>Unnecessary options you cannot remove</td></tr>\n<tr><td>Cancel flow</td><td>Pause/downgrade as an alternative</td><td>\"Call us\" to unsubscribe</td></tr>\n</tbody></table></div>\n\n<h2 id=\"audit\">Behavioral journey audit</h2>\n<p>Run an audit across six stages and three lenses:</p>\n<ol>\n<li><b>Motivation</b>: does the customer understand why they need this? Is the value concrete?</li>\n<li><b>Ability</b>: can they do it without a call, extra fields and waiting?</li>\n<li><b>Prompt</b>: is the reminder at the moment when the action is possible?</li>\n</ol>\n<p>For each stage — onboarding, habit, renewal, at-risk, win-back, cancel — record the barrier, intervention, metric and ethical risk. Do not start with creative until the barrier is named.</p>\n<div class=\"flow\">\n  <div class=\"flow-step\"><div class=\"n\">01</div><b>Observe</b><small>funnel / replay / tickets</small></div><div class=\"flow-arrow\">→</div>\n  <div class=\"flow-step\"><div class=\"n\">02</div><b>Diagnose</b><small>B=MAP / COM-B</small></div><div class=\"flow-arrow\">→</div>\n  <div class=\"flow-step\"><div class=\"n\">03</div><b>Design</b><small>intervention + ethics</small></div><div class=\"flow-arrow\">→</div>\n  <div class=\"flow-step\"><div class=\"n\">04</div><b>Test</b><small>holdout / MDE</small></div><div class=\"flow-arrow\">→</div>\n  <div class=\"flow-step gate\"><div class=\"n\">05</div><b>Guardrail</b><small>complaint / refund / churn</small></div>\n</div>\n<div class=\"table-wrap\"><table>\n<thead><tr><th>Hypothesis</th><th>Intervention</th><th>Primary</th><th>Guardrail</th></tr></thead>\n<tbody>\n<tr><td>The customer does not understand what they will get</td><td>One outcome + an example of the result</td><td>Activation</td><td>Support load</td></tr>\n<tr><td>Afraid of being charged</td><td>Transparent terms + cancellation in two clicks</td><td>Trial → paid</td><td>Refund</td></tr>\n<tr><td>Postpones renewal</td><td>A reminder 14 days before + a plan</td><td>Renewal</td><td>Unsubscribe</td></tr>\n<tr><td>Sees no reason to return</td><td>Personal progress + a new result</td><td>D30 retention</td><td>Complaint</td></tr>\n</tbody></table></div>\n\n<div data-lab=\"behavioral-audit\"></div>\n\n<h2 id=\"ethics\">Ethics and the price of error</h2>\n<p>Dark patterns give short-term growth and long-term debt: complaints, chargebacks, unsubscribes, regulatory risk and loss of trust. Regulatory context: <a class=\"cite\" href=\"https://www.ftc.gov/reports/bringing-dark-patterns-light\" target=\"_blank\" rel=\"noopener noreferrer\">FTC, Bringing Dark Patterns to Light</a> · <a class=\"cite\" href=\"https://eur-lex.europa.eu/eli/dir/2005/29/oj\" target=\"_blank\" rel=\"noopener noreferrer\">EU Directive 2005/29/EC on unfair commercial practices</a>. Test an intervention with three questions:</p>\n<ul>\n<li><b>Transparent?</b> Does the customer understand what is happening and on what terms.</li>\n<li><b>Reversible?</b> Can they easily cancel, return, change the decision.</li>\n<li><b>In their interest?</b> Would you agree to the same decision for yourself?</li>\n</ul>\n<div class=\"callout practice\"><div class=\"cl\">Practice</div><p>Add guardrails to the experiment: complaint rate, refund, unsubscribe, support contacts, 60-day churn. If conversion growth is achieved at the expense of these metrics — that is not a success but moving the problem into the future.</p></div>\n\n<h2 id=\"segments\">Segments and culture: one technique does not work for everyone</h2>\n<p>Behavioral science is context-sensitive. What reduces friction for a young B2C audience can be perceived as pressure in B2B or a regulated market. Check three differences:</p>\n<div class=\"grid-3\">\n  <div class=\"panel\"><div class=\"k\">B2C, low ticket</div><h4>Speed and simplicity</h4><p>Few steps, clear price, instant benefit. Social proof and default work, but false urgency quickly causes complaints.</p></div>\n  <div class=\"panel\"><div class=\"k\">B2B / high-ticket</div><h4>Trust and risk</h4><p>Proof, cases, security, human contact. Default and pressure are inappropriate: a committee decides, the cost of error is high.</p></div>\n  <div class=\"panel\"><div class=\"k\">Regulated market</div><h4>Transparency</h4><p>Consent, terms, cancellation, accessibility. Any \"growth\" through hidden terms is a legal and reputational risk.</p></div>\n</div>\n<p>Cultural differences matter too: direct urgency, humour, status appeals and social proof read differently in different countries. Localise not only the text but the strength of the technique; test on a local audience instead of transferring a result from another market.</p>\n\n<h2 id=\"case\">Teardown: \"a complicated cancellation lowered churn\"</h2>\n<p>The team added three screens and a support call to cancel. Churn dropped in the moment, but complaints, chargebacks and support load rose; some customers left angry and did not return. That is not retention but postponement. The right way is to understand the reason, offer pause/downgrade, make cancellation simple and keep trust.</p>\n\n<h2 id=\"checklist\">Module checklist</h2>\n<ul>\n<li>The barrier is named before choosing a technique.</li>\n<li>Motivation, ability, prompt are checked.</li>\n<li>Friction is removed on the path to value; cancellation stays simple.</li>\n<li>A bias is used transparently and reversibly.</li>\n<li>There are guardrails on trust and complaints.</li>\n<li>The effect is measured on behaviour, not on declarations.</li>\n</ul>\n",
      "caseHtml": "<h2 id=\"minicase\">Case: a preselected checkbox</h2>\n<p>A service moved its trial to auto-renewal: the consent checkbox was preselected, cancellation only through support. On 20,000 trials, conversion to paid rose from 12.0% to 14.2%. Refunds among new paid customers rose from 2.1% to 11.2%. Email complaints: 18 per 10,000 delivered before, 310 after the change.</p>\n<div class=\"case-q\"><b>Question.</b> Was the conversion growth a success? Calculate net paid after refunds and name the principle that was violated.</div>\n<details class=\"case-answer\"><summary><span class=\"case-open-txt\">Show solution</span><span class=\"case-close-txt\">Hide solution</span></summary><div class=\"case-body\">\n<p>Before: 20,000 × 12.0% = 2,400 paid, refunds 2.1% — 50 people, net 2,350. After: 20,000 × 14.2% = 2,840 paid, refunds 11.2% — 318, net 2,522. Net growth only +172, or +7.3%, although conversion \"grew\" by 18%.</p>\n<p>Worse: 310 complaints per 10,000 vs 18 — a 17-fold increase. That is a direct hit to domain reputation and deliverability that will show up in later campaigns.</p>\n<p>Two principles of behavioural architecture were violated at once: transparency (renewal terms are not obvious) and reversibility (cancellation via support is deliberate friction). A preselected checkbox and complicated cancellation is a classic dark pattern: it buys conversion in the moment at the expense of trust.</p>\n<p><b>Conclusion.</b> Count net paid after refunds and watch guardrails: refunds, complaints, unsubscribes, chargebacks. A correct version of the same technique: auto-renewal is on by default, but it is clearly shown how to turn it off in one click. Conversion may be below 14.2%, but net paid and reputation will not sag.</p>\n</div></details>\n<p class=\"case-src\">Synthetic example: the numbers are illustrative and are not benchmarks.</p>",
      "quiz": [
        {
          "q": "A customer says they want to renew but does not renew. What to check first by B=MAP?",
          "options": [
            "Motivation, ability and timely prompt, not only \"willingness\"",
            "Only price",
            "Only the email creative",
            "Only the age segment"
          ],
          "answer": 0,
          "explanation": "Behaviour requires motivation, ability and a trigger to coincide. A declared intention does not guarantee action."
        },
        {
          "q": "Which use of the default effect is ethical?",
          "options": [
            "Preselect an annual plan that benefits the customer with clear savings and the option to change",
            "Silently enable auto-renewal with no reminder",
            "Preselect all additional paid options",
            "Hide unsubscribing"
          ],
          "answer": 0,
          "explanation": "A default is acceptable if it is transparent, benefits the customer and is easily reversible. Hidden options are a dark pattern."
        },
        {
          "q": "Where can friction be appropriate?",
          "options": [
            "In a transparent confirmation of a risky action, but not in an obstacle to cancellation",
            "In payment to test intent",
            "In subscription cancellation to retain the customer",
            "In onboarding to increase engagement"
          ],
          "answer": 0,
          "explanation": "Friction on the path to value hurts. In risky actions a confirmation is appropriate, but cancellation must stay simple."
        },
        {
          "q": "What matters more when evaluating a behavioral intervention?",
          "options": [
            "Behaviour and guardrails: complaints, refund, unsubscribe, 60-day churn",
            "Only click-through rate",
            "Only a pre-launch survey result",
            "The beauty of the creative"
          ],
          "answer": 0,
          "explanation": "A short-term click may hide worsening trust and churn. Behavioural outcomes and guardrails are needed."
        },
        {
          "q": "In the B=MAP model, what does \"A\" mean?",
          "options": [
            "Ability — simplicity of the action",
            "Attention",
            "Audience",
            "Attribution"
          ],
          "answer": 0,
          "explanation": "Behaviour happens when Motivation, Ability and Prompt coincide in the moment. Ability is how easy the step is for the customer."
        },
        {
          "q": "Why are dark patterns dangerous for a business beyond ethics?",
          "options": [
            "They give short-term growth and long-term debt: complaints, refunds, chargebacks and lost trust",
            "They never work",
            "They slow down shipping",
            "They are banned only in B2B"
          ],
          "answer": 0,
          "explanation": "Hidden terms and complicated cancellation turn into refunds, complaints and regulatory risk; trust and deliverability are expensive to rebuild."
        },
        {
          "q": "When is friction in the interface appropriate?",
          "options": [
            "Before an irreversible or risky action: deleting an account, cancelling a subscription without a refund",
            "Always, so people click less",
            "On the first screen of onboarding",
            "In the login form"
          ],
          "answer": 0,
          "explanation": "Deliberate friction protects against mistakes when the action is hard to undo; it must be transparent and explainable."
        },
        {
          "q": "How do you verify that a behavioral intervention works?",
          "options": [
            "Compare with a control group or holdout, not just before/after",
            "Ask the team",
            "Compare two consecutive months",
            "Estimate by the mailing size"
          ],
          "answer": 0,
          "explanation": "Before/after dynamics include seasonality and other changes. Only a comparison with control gives a causal answer."
        }
      ]
    },
    "creative": {
      "short": "Creative & CRO",
      "title": "Creative & CRO: idea, message, landing",
      "lead": "CRO is not endless button A/B tests but a system for finding constraints and testing ideas. Creative is not decoration but a hypothesis about what drives the action.",
      "takeaways": [
        "Conversion is a function of motivation, clarity, trust and friction; start with diagnosis, not a button.",
        "One idea per asset; the message must continue the promise, not start a new one.",
        "Strong concepts matter more than micro-variations: test the idea, then the execution.",
        "CRO prioritisation without impact/confidence/effort turns into a wish list.",
        "Guardrails: refund, unsubscribe, complaint, 60-day retention — otherwise local growth kills the economics."
      ],
      "content": "<p class=\"lead\">CRO is often reduced to button colour. But if the offer is unclear or the landing does not match the promise, colour will not save it. The task is to find the constraint and test a hypothesis about the cause, not collect \"best practices\".</p>\n\n<h2 id=\"diagnose\">CRO as diagnosis</h2>\n<p>A useful decomposition:</p>\n<div class=\"formula\"><span class=\"fl\">Simplified conversion model</span>Conversion &asymp; Motivation &times; Clarity &times; Trust / Friction</div>\n<ul>\n<li><b>Motivation</b>: the customer understands why they need this and why now.</li>\n<li><b>Clarity</b>: promise, price, next step are read in seconds.</li>\n<li><b>Trust</b>: proof, transparency, risk removal.</li>\n<li><b>Friction</b>: steps, fields, waiting, errors, uncertainty.</li>\n</ul>\n<p>If click-to-purchase falls, the cause may be motivation (wrong segment), clarity (unclear what I'm buying), trust (afraid of being charged) or friction (payment fails). These are four different projects, not one A/B.</p>\n<div class=\"funnel-mini\">\n  <div class=\"funnel-row\"><span>Impression</span><div class=\"funnel-track\"><i style=\"width:100%\"></i></div><span><b>100%</b> · reach</span></div>\n  <div class=\"funnel-row\"><span>Click</span><div class=\"funnel-track\"><i style=\"width:2.4%;background:var(--em-2)\"></i></div><span><b>2.4%</b> · message</span></div>\n  <div class=\"funnel-row\"><span>Landing</span><div class=\"funnel-track\"><i style=\"width:1.7%;background:var(--amber)\"></i></div><span><b>70%</b> of click</span></div>\n  <div class=\"funnel-row\"><span>Add to cart</span><div class=\"funnel-track\"><i style=\"width:0.3%;background:var(--blue);min-width:3px\"></i></div><span><b>18%</b> · offer</span></div>\n  <div class=\"funnel-row\"><span>Purchase</span><div class=\"funnel-track\"><i style=\"width:0.13%;background:var(--coral);min-width:3px\"></i></div><span><b>40%</b> · trust</span></div>\n</div>\n<p class=\"small\" style=\"margin-top:-4px\">Illustrative funnel: each step has its own hypothesis. A drop at click — message/angle; at landing — match and proof; at purchase — trust, price, payment.</p>\n\n<h2 id=\"idea\">One idea per asset</h2>\n<p>A strong message is built as a hierarchy:</p>\n<ol>\n<li><b>Insight</b> — what we know about the customer and their barrier.</li>\n<li><b>Promise</b> — what result they will get.</li>\n<li><b>Mechanism</b> — why it will work.</li>\n<li><b>Proof</b> — why we can be trusted.</li>\n<li><b>CTA</b> — what to do now.</li>\n</ol>\n<div class=\"flow\">\n  <div class=\"flow-step\"><div class=\"n\">01</div><b>Insight</b><small>barrier / motive</small></div><div class=\"flow-arrow\">→</div>\n  <div class=\"flow-step\"><div class=\"n\">02</div><b>Promise</b><small>result</small></div><div class=\"flow-arrow\">→</div>\n  <div class=\"flow-step\"><div class=\"n\">03</div><b>Mechanism</b><small>why it works</small></div><div class=\"flow-arrow\">→</div>\n  <div class=\"flow-step\"><div class=\"n\">04</div><b>Proof</b><small>why to believe</small></div><div class=\"flow-arrow\">→</div>\n  <div class=\"flow-step\"><div class=\"n\">05</div><b>CTA</b><small>one step</small></div>\n</div>\n<p>If an email has three equal ideas, the customer will remember none. One asset — one task: activate, renew, win back, upgrade.</p>\n\n<h2 id=\"angles\">Hook/angle matrix</h2>\n<p>Do not \"come up with creative\" — combine:</p>\n<div class=\"table-wrap\"><table>\n<thead><tr><th>Audience / barrier</th><th>Angle</th><th>Proof</th><th>CTA</th></tr></thead>\n<tbody>\n<tr><td>New customer, does not see the value</td><td>Fast first result</td><td>Case in 7 days</td><td>Start with one step</td></tr>\n<tr><td>Pays but does not use</td><td>Missed value</td><td>Personal progress</td><td>Return to the goal</td></tr>\n<tr><td>Doubts the price</td><td>Cost of inaction</td><td>Savings calculation</td><td>Compare plans</td></tr>\n<tr><td>Afraid of being charged</td><td>Transparency and control</td><td>Terms, cancellation in two clicks</td><td>Try safely</td></tr>\n</tbody></table></div>\n<p>An angle is not a headline. It is the reason for the customer to reconsider the decision. A headline is one of its formulations.</p>\n<h3>Creative brief: eight fields</h3>\n<div class=\"table-wrap\"><table>\n<thead><tr><th>Field</th><th>Question</th><th>Example</th></tr></thead>\n<tbody>\n<tr><td><b>Audience</b></td><td>Who and at what stage?</td><td>New customer, day 3 of trial</td></tr>\n<tr><td><b>Barrier</b></td><td>What stops the action?</td><td>Does not understand what the plan includes</td></tr>\n<tr><td><b>Insight</b></td><td>What do we know about the cause?</td><td>Afraid of hidden charges</td></tr>\n<tr><td><b>Promise</b></td><td>What result?</td><td>Clear price and cancellation in two clicks</td></tr>\n<tr><td><b>Proof</b></td><td>Why believe?</td><td>Terms, review, example</td></tr>\n<tr><td><b>CTA</b></td><td>One step?</td><td>See the plan</td></tr>\n<tr><td><b>Guardrail</b></td><td>What must not get worse?</td><td>Refund, complaint</td></tr>\n<tr><td><b>Measurement</b></td><td>How will we know it worked?</td><td>Revenue per eligible, holdout</td></tr>\n</tbody></table></div>\n\n<h2 id=\"landing\">Landing: continuing the promise</h2>\n<p>A landing does not start from scratch. It continues what the customer has already read.</p>\n<ul>\n<li><b>Above the fold</b>: clear what it is, for whom, what result and what to click.</li>\n<li><b>Message match</b>: the headline repeats the email/ad promise, not changes the topic.</li>\n<li><b>Proof</b>: numbers, reviews, logos, certificates — next to the point of doubt.</li>\n<li><b>Objections</b>: price, terms, security, \"what if it doesn't fit\".</li>\n<li><b>Risk reversal</b>: guarantee, trial, pause, cancellation.</li>\n<li><b>One CTA</b>: no competing actions.</li>\n<li><b>Form</b>: only necessary fields; clear errors; mobile payment works.</li>\n</ul>\n<div class=\"wireframe\">\n  <div class=\"wf-canvas\">\n    <div class=\"wf-block\"><b>1. Header</b>logo, navigation, sign in</div>\n    <div class=\"wf-block hero\"><b>2. Hero</b>one outcome + for whom + CTA<br><span style=\"color:var(--em)\">\"Pass the exam on the first try\"</span></div>\n    <div class=\"wf-block proof\"><b>3. Proof</b>number / review / logos</div>\n    <div class=\"wf-block\"><b>4. Objections</b>price, terms, security, \"what if it doesn't fit\"</div>\n    <div class=\"wf-block cta\">5. Primary CTA · one step</div>\n    <div class=\"wf-block\"><b>6. Risk reversal</b>guarantee, trial, pause, cancellation</div>\n    <div class=\"wf-block\"><b>7. Footer</b>legal, consent, contacts</div>\n  </div>\n  <div class=\"wf-notes\">\n    <div class=\"wf-note\"><b>1–2.</b> Check message match: the headline continues the promise, not changes the topic.</div>\n    <div class=\"wf-note\"><b>3–4.</b> Proof and objections must sit next to the point of doubt, not in the footer.</div>\n    <div class=\"wf-note\"><b>5.</b> One CTA. Secondary actions must not compete with the primary one.</div>\n    <div class=\"wf-note\"><b>6–7.</b> Risk removal and legal transparency are part of conversion, not a \"formality\".</div>\n  </div>\n</div>\n\n<h2 id=\"research\">Research stack</h2>\n<div class=\"table-wrap\"><table>\n<thead><tr><th>Source</th><th>What it gives</th><th>Limitation</th></tr></thead>\n<tbody>\n<tr><td>Funnel analytics</td><td>Where users drop off</td><td>Does not explain why</td></tr>\n<tr><td>Session replay</td><td>Behaviour and errors</td><td>Privacy, selection</td></tr>\n<tr><td>Heatmaps</td><td>Attention and clicks</td><td>Does not show intent</td></tr>\n<tr><td>On-site survey</td><td>Reason for refusal</td><td>Small sample, bias</td></tr>\n<tr><td>Customer interviews</td><td>Language and barriers</td><td>Does not scale, self-report</td></tr>\n<tr><td>Support tickets</td><td>Real friction</td><td>Only those who reached support</td></tr>\n</tbody></table></div>\n<p>Triangulate: analytics shows <i>where</i>, qualitative methods — <i>why</i>, an experiment — <i>what will change</i>.</p>\n\n<h3>B2C and B2B: different constraints</h3>\n<div class=\"table-wrap\"><table>\n<thead><tr><th>Aspect</th><th>B2C / low-ticket</th><th>B2B / high-ticket</th></tr></thead>\n<tbody>\n<tr><td>Decision</td><td>Fast, emotional, individual</td><td>Committee, risk, budget, integration</td></tr>\n<tr><td>Main barrier</td><td>Clarity and friction</td><td>Trust, security, ROI, internal approvals</td></tr>\n<tr><td>Proof</td><td>Reviews, numbers, simplicity</td><td>Cases, pilots, SLA, security, references</td></tr>\n<tr><td>CTA</td><td>Buy / try</td><td>Demo / pilot / ROI calculation</td></tr>\n<tr><td>Test cycle</td><td>Days</td><td>Weeks–months</td></tr>\n</tbody></table></div>\n\n<h2 id=\"prioritize\">CRO prioritisation</h2>\n<p>ICE (Impact, Confidence, Effort) is useful if you honestly assess confidence. The mistake is giving high impact to hypotheses that do not change the constraint.</p>\n<div class=\"formula\"><span class=\"fl\">ICE</span>ICE = Impact &times; Confidence / Effort<br><span class=\"cm\">Impact is on the target metric, not on \"engagement\".</span></div>\n<p>Separate <b>big bets</b> (new offer, pricing, onboarding) and <b>quick wins</b> (clarity, proof, form). Big bets need power and time; quick wins can be tested faster, but they rarely save a bad offer.</p>\n\n<h2 id=\"testing\">Creative testing</h2>\n<ul>\n<li><b>Concept vs execution</b>: first test the idea (angle), then the wording/design.</li>\n<li><b>One element</b> at a time if effects do not interact; otherwise factorial with sufficient power.</li>\n<li><b>Do not test 10 variants on a small base</b> without a multiplicity correction.</li>\n<li><b>Look at the long term</b>: novelty can give a short-term lift that disappears.</li>\n<li><b>Guardrails</b>: refund, unsubscribe, complaint, 60-day retention.</li>\n</ul>\n<div class=\"callout trap\"><div class=\"cl\">Trap</div><p>\"The button gave +0.2%\" may be noise. If you did not calculate MDE and fix a horizon, that is not a result but randomness.</p></div>\n\n<h2 id=\"ai\">AI and creative</h2>\n<p>AI lowers the cost of variants but increases the risk of uniform \"average\" content. The winners are those with:</p>\n<ul>\n<li>strong insight and positioning;</li>\n<li>a brand system and taste;</li>\n<li>a process for evaluating variants (evals, brand safety, legal);</li>\n<li>hypotheses, not just text generation.</li>\n</ul>\n\n<div data-lab=\"cro-prioritization\"></div>\n\n<h2 id=\"case\">Teardown: \"the button gave +0.2%, the problem was the offer\"</h2>\n<p>The team spent a month testing CTA colour and text. Conversion did not grow. Interviews showed: customers did not understand what the plan includes and whether they could cancel. The solution — a comparison table, transparent terms and a new trial, not a button. CRO began with diagnosis, not design.</p>\n\n<h2 id=\"checklist\">Module checklist</h2>\n<ul>\n<li>The constraint is named: motivation, clarity, trust or friction.</li>\n<li>One idea per asset; the message matches the landing.</li>\n<li>Proof sits next to the doubt.</li>\n<li>Hypotheses are prioritised by impact/confidence/effort.</li>\n<li>There is MDE, a horizon and guardrails.</li>\n<li>AI creative passes brand/legal/quality review.</li>\n</ul>\n",
      "caseHtml": "<h2 id=\"minicase\">Case: a button with ICE 26 and an effect that lasted six weeks</h2>\n<p>The CRO team collected 40 hypotheses and scored them by ICE. The leader was \"a new button with different text\": Impact 9, Confidence 9, Ease 8, total 26. A test on 8,000 users per variant: conversion 3.2% → 3.5%, relative lift 9.4%, 95% CI for the difference [0.05; 0.55] p.p. Six weeks after rollout conversion levelled off: 3.22% vs 3.25%.</p>\n<div class=\"case-q\"><b>Question.</b> Why was the ICE score misleading and what did the team miss in the test design?</div>\n<details class=\"case-answer\"><summary><span class=\"case-open-txt\">Show solution</span><span class=\"case-close-txt\">Hide solution</span></summary><div class=\"case-body\">\n<p>Confidence 9 was backed by nothing: before the test there was no data that button text affects conversion at all. In reality confidence in such a hypothesis is 2–3 out of 10. ICE does not forbid high scores, but with honest confidence the \"button\" idea would get about 9×3×8 = 18 and would not beat conceptual landing and offer hypotheses.</p>\n<p>Second: the test checked execution, not concept. A new button did not change the reason for refusal, so the effect turned out to be short-term novelty: by week six it was gone. Statistical significance at a CI boundary of 0.05 p.p. was marginal — the sample barely captured an effect, not a durable mechanism.</p>\n<p>Third: horizon. For six weeks nobody looked at the cohort after rollout, although the novelty effect is a known risk in CRM.</p>\n<p><b>Conclusion.</b> Test conceptual hypotheses on qualitative metrics before launch (concept test), keep execution tests longer than the novelty horizon and look at the effect on repeated cohorts. ICE is useful as a filter when confidence is honest and Ease does not eat the risk.</p>\n</div></details>\n<p class=\"case-src\">Synthetic example: the numbers are illustrative and are not benchmarks.</p>",
      "quiz": [
        {
          "q": "What does \"one idea per asset\" mean?",
          "options": [
            "The message has one task and one main meaning, not three equal promises",
            "An email must have one image",
            "You can use only one channel",
            "You should test only one button"
          ],
          "answer": 0,
          "explanation": "Competing ideas dilute attention. One asset — one task and one primary CTA."
        },
        {
          "q": "Where is conversion most often lost after the click?",
          "options": [
            "Message match, clarity of terms, trust and payment friction",
            "Only in button colour",
            "Only in email length",
            "In the size of the CRM team"
          ],
          "answer": 0,
          "explanation": "Landing and payment are frequent loss points. The promise must continue, terms be clear, payment work."
        },
        {
          "q": "How does a concept test differ from an execution test?",
          "options": [
            "Concept tests the idea/angle, execution — the wording, design or CTA",
            "Concept is always cheaper",
            "Execution needs no sample",
            "They are the same"
          ],
          "answer": 0,
          "explanation": "First test whether the cause/idea works, then how best to execute it."
        },
        {
          "q": "Why is ICE dangerous without honest confidence?",
          "options": [
            "It promotes ideas with high impact but low probability of effect",
            "It ignores effort",
            "It applies only to email",
            "It always underestimates impact"
          ],
          "answer": 0,
          "explanation": "Confidence is calibration. Without it priority goes to pretty but unrealistic hypotheses."
        },
        {
          "q": "What is message hierarchy in CRM creative?",
          "options": [
            "Order: one main message, then proof and CTA",
            "Font hierarchy of headlines",
            "A list of all product benefits",
            "A schedule for sending a series of emails"
          ],
          "answer": 0,
          "explanation": "Message hierarchy sets what the customer understands first; when the main thing is one, the next step becomes obvious."
        },
        {
          "q": "What parts make a strong value proposition?",
          "options": [
            "A promise of the result, the difference from alternatives and proof",
            "A slogan, emojis and a QR code",
            "A discount, timer and deadline",
            "The company name and its mission"
          ],
          "answer": 0,
          "explanation": "The customer must understand what they get, why it is better and why to believe; without any part the proposition sags."
        },
        {
          "q": "What should be checked after rolling out a CRO test winner?",
          "options": [
            "Guardrails and persistence of the effect over several weeks to catch novelty",
            "Only the test p-value",
            "Only support reviews",
            "Nothing, the test is over"
          ],
          "answer": 0,
          "explanation": "A short-term lift may be novelty. Check guardrails, long-term metrics and repeated cohorts."
        },
        {
          "q": "Two hypotheses got the same ICE. How to choose the first one?",
          "options": [
            "By expected effect on the primary metric with less traffic and time to result",
            "Alphabetically",
            "By description length",
            "By the opinion of the most senior employee"
          ],
          "answer": 0,
          "explanation": "ICE is a rough filter; on a tie, expected value, probability of a false conclusion and cost of the test decide."
        }
      ]
    },
    "monetization": {
      "short": "Monetization",
      "title": "Offer Strategy & Subscription Monetization",
      "lead": "Monetisation is not a price but an architecture of choice: plans, trials, discounts, expansion and NRR. We cover how to make decisions rather than copy competitors' pricing.",
      "takeaways": [
        "Price without packaging and trial is half a decision; the customer does not buy 'access' but a way to close a job.",
        "An annual plan is not only a discount: it is cash flow, churn and commitment; count all three effects.",
        "A discount must have a term, a reason and a sunset; otherwise it becomes the new price.",
        "NRR is not one metric but a bridge: retention + expansion − contraction − churn.",
        "Price increases and trial changes are verified on cohorts, not on a general chart."
      ],
      "content": "<p class=\"lead\">Monetization in CRM begins not with the \"buy\" button but with the question: what the customer pays for, why they choose this plan and what will make them pay more or longer. Price is only one of the variables.</p>\n\n<h2 id=\"system\">Monetization as a system</h2>\n<div class=\"table-wrap\"><table>\n<thead><tr><th>Element</th><th>Question</th><th>Metric</th></tr></thead>\n<tbody>\n<tr><td><b>Price</b></td><td>How much and for what?</td><td>ARPU, ARPPU, willingness to pay</td></tr>\n<tr><td><b>Packaging</b></td><td>How are features and limits split?</td><td>Plan mix, upgrade rate</td></tr>\n<tr><td><b>Trial</b></td><td>How does the customer try the value?</td><td>Trial → paid, time-to-value</td></tr>\n<tr><td><b>Discount</b></td><td>When and to whom do we give an incentive?</td><td>Contribution, refund, repeat</td></tr>\n<tr><td><b>Expansion</b></td><td>How does value and check grow?</td><td>NRR, expansion MRR</td></tr>\n<tr><td><b>Churn</b></td><td>Why do they leave?</td><td>Logo/revenue churn, save rate</td></tr>\n</tbody></table></div>\n\n<h2 id=\"packaging\">Packaging: plans and boundaries</h2>\n<p>Good packaging helps the customer choose, not confuses. Three typical axes:</p>\n<ul>\n<li><b>Good / better / best</b> — segments by need and willingness to pay.</li>\n<li><b>Usage / seats / limits</b> — price grows with value; a clear threshold is needed.</li>\n<li><b>Feature gating</b> — premium features that the segment really needs, not a random set.</li>\n</ul>\n<div class=\"pricing\">\n  <div class=\"plan\"><div class=\"k\">Starter</div><h4>Core result</h4><div class=\"price\">$19<small>/mo</small></div><ul><li>1 project</li><li>Basic analytics</li><li>Email support</li></ul></div>\n  <div class=\"plan featured\"><span class=\"badge\">most chosen</span><div class=\"k\">Growth</div><h4>For a growing team</h4><div class=\"price\">$49<small>/mo</small></div><ul><li>5 projects</li><li>Segments and automation</li><li>Priority support</li></ul></div>\n  <div class=\"plan\"><div class=\"k\">Scale</div><h4>For several teams</h4><div class=\"price\">$99<small>/mo</small></div><ul><li>Unlimited projects</li><li>SSO and roles</li><li>Dedicated manager</li></ul></div>\n</div>\n<p class=\"small\" style=\"margin-top:-4px\">Illustrative packaging: price grows with value, and the middle plan is the anchor. Test not \"do they like it\" but choice and retention on real cohorts.</p>\n<h3>Willingness to pay: what can and cannot be learned</h3>\n<div class=\"table-wrap\"><table>\n<thead><tr><th>Method</th><th>What it gives</th><th>Limitation</th></tr></thead>\n<tbody>\n<tr><td>Van Westendorp</td><td>Acceptable price range</td><td>Hypothetical choice, not a purchase</td></tr>\n<tr><td>Interviews</td><td>Language of value and barriers</td><td>Small sample, self-report</td></tr>\n<tr><td>Pricing A/B</td><td>Reaction to price in a real flow</td><td>Long, cannibalisation risk</td></tr>\n<tr><td>Cohort analysis</td><td>How price relates to retention</td><td>Correlation, not cause</td></tr>\n</tbody></table></div>\n<p>Van Westendorp and direct price questions are useful as hypotheses, not as proof: customers are poor at predicting purchase. Verify on real cohorts and experiments.</p>\n<div class=\"callout note\"><div class=\"cl\">Principle</div><p>If the customer does not understand what they pay for, they will compare only the price. Clear packaging reduces price pressure.</p></div>\n\n<h2 id=\"trial\">Trial, freemium and reverse trial</h2>\n<div class=\"table-wrap\"><table>\n<thead><tr><th>Model</th><th>Strength</th><th>Risk</th><th>When it fits</th></tr></thead>\n<tbody>\n<tr><td><b>Free trial</b></td><td>Fast access to full value</td><td>Low conversion if there is no aha</td><td>Product with a fast result</td></tr>\n<tr><td><b>Freemium</b></td><td>Wide funnel, network effects</td><td>Free users eat cost-to-serve</td><td>Product with virality/network effect</td></tr>\n<tr><td><b>Reverse trial</b></td><td>Premium value first, then rollback</td><td>Rollback feels like a loss</td><td>Product where premium is obvious</td></tr>\n<tr><td><b>Paid pilot</b></td><td>Tests willingness to pay</td><td>Longer and more expensive</td><td>B2B / high-ticket</td></tr>\n</tbody></table></div>\n<p>The main trial question is not \"how many days\" but \"does the customer manage to reach the aha moment\". 7 days with strong onboarding can give more than 30 days without it.</p>\n<div class=\"funnel-mini\">\n  <div class=\"funnel-row\"><span>Trial starts</span><div class=\"funnel-track\"><i style=\"width:100%\"></i></div><span><b>100%</b></span></div>\n  <div class=\"funnel-row\"><span>Activated</span><div class=\"funnel-track\"><i style=\"width:55%;background:var(--em-2)\"></i></div><span><b>55%</b></span></div>\n  <div class=\"funnel-row\"><span>Paid</span><div class=\"funnel-track\"><i style=\"width:30%;background:var(--amber)\"></i></div><span><b>30%</b></span></div>\n  <div class=\"funnel-row\"><span>Retained M3</span><div class=\"funnel-track\"><i style=\"width:20%;background:var(--blue)\"></i></div><span><b>20%</b></span></div>\n</div>\n<p class=\"small\" style=\"margin-top:-4px\">Illustrative trial funnel: the main gap is often between \"started\" and \"reached value\", not between \"trial\" and \"paid\".</p>\n\n<h2 id=\"annual\">Monthly vs annual</h2>\n<p>An annual plan gives the business cash upfront and lowers churn; the customer gets a discount and predictability. But the discount reduces revenue, and the commitment can worsen the experience if the product did not fit.</p>\n<div class=\"formula\"><span class=\"fl\">12-month comparison</span>Monthly revenue<sub>12</sub> = &sum; p &times; retention<sub>m</sub><br>Annual revenue<sub>12</sub> = 12p &times; (1 &minus; discount)<br><span class=\"cm\">Annual wins on cash but not always on contribution.</span></div>\n<p>Count three effects: <b>cash</b> (money now), <b>retention</b> (annual customers leave less often), <b>margin</b> (discount). If the annual discount is 20% and monthly churn is 8%, annual can pay off; if churn is 2%, the discount may be more expensive than the retention gain.</p>\n\n<h2 id=\"discount\">Discount policy</h2>\n<p>A discount is not a strategy but a tool with conditions:</p>\n<ul>\n<li><b>Who</b>: only the segment with a proven barrier, not the whole base.</li>\n<li><b>How much</b>: a depth at which contribution stays positive.</li>\n<li><b>How long</b>: the first period, not indefinitely.</li>\n<li><b>What after</b>: a clear sunset and a return to price.</li>\n<li><b>Why</b>: a reason (win-back, annual prepay, bundle), not a \"promo\".</li>\n</ul>\n<div class=\"formula\"><span class=\"fl\">Discount break-even</span>Required conversion growth = Margin / (Margin &minus; Discount) &minus; 1</div>\n<div class=\"matrix2\">\n  <div class=\"m2q q1\"><div class=\"k\">Low depth · short term</div><b>Test</b><p>A safe experiment on a segment. Good for testing a hypothesis, but not for retention.</p></div>\n  <div class=\"m2q q2\"><div class=\"k\">Low depth · long term</div><b>New price</b><p>Customers get used to it; a return to full price feels like an increase.</p></div>\n  <div class=\"m2q q3\"><div class=\"k\">High depth · short term</div><b>Incentive</b><p>A strong push, but with cannibalisation risk and teaching customers to wait for promos.</p></div>\n  <div class=\"m2q q4\"><div class=\"k\">High depth · long term</div><b>Destruction</b><p>Margin and brand value fall; you compete on price alone.</p></div>\n</div>\n\n<h2 id=\"expansion\">Expansion and contraction</h2>\n<p>NRR decomposes into a bridge:</p>\n<pre><code>Starting MRR\n+ Expansion (upgrade, seats, usage, add-ons)\n− Contraction (downgrade, lower usage)\n− Churn\n= Ending MRR\nNRR = Ending / Starting</code></pre>\n<p>Expansion must not be accidental. Design paths: when the customer hits a limit, sees a new task, adds a team. But do not sell an upgrade before confirmed value — it accelerates churn.</p>\n<div class=\"bridge\">\n  <div class=\"bridge-row\"><span>Starting MRR</span><div class=\"bridge-track\"><i style=\"width:90.9%\"></i></div><b>1 000 000</b></div>\n  <div class=\"bridge-row lime\"><span>+ Expansion</span><div class=\"bridge-track\"><i style=\"width:10.9%\"></i></div><b>+120 000</b></div>\n  <div class=\"bridge-row neg\"><span>− Contraction</span><div class=\"bridge-track\"><i style=\"width:3.6%\"></i></div><b>−40 000</b></div>\n  <div class=\"bridge-row neg\"><span>− Churn</span><div class=\"bridge-track\"><i style=\"width:8.2%\"></i></div><b>−90 000</b></div>\n  <div class=\"bridge-row total\"><span>= Ending MRR</span><div class=\"bridge-track\"><i style=\"width:90%\"></i></div><b>990 000</b></div>\n</div>\n<p class=\"small\" style=\"margin-top:-4px\">NRR = 99%. The bridge shows that expansion almost offset churn but did not hold revenue. Growth needs either more expansion or less churn.</p>\n<h3>Expansion triggers</h3>\n<div class=\"table-wrap\"><table>\n<thead><tr><th>Trigger</th><th>Offer</th><th>Metric</th><th>Guardrail</th></tr></thead>\n<tbody>\n<tr><td>Hit a limit</td><td>Next plan / add-on</td><td>Upgrade rate</td><td>Downgrade, refund</td></tr>\n<tr><td>Added a team</td><td>Seats / roles</td><td>Seat expansion</td><td>Admin friction</td></tr>\n<tr><td>New task</td><td>Bundle / cross-sell</td><td>Attach rate</td><td>Support load</td></tr>\n<tr><td>Annual cycle</td><td>Annual / multi-year</td><td>Annual mix</td><td>Margin, cash</td></tr>\n<tr><td>Proven value</td><td>Premium tier</td><td>ARPU</td><td>30-day churn</td></tr>\n</tbody></table></div>\n\n<h2 id=\"price\">Price increases</h2>\n<p>A price increase is a communication and product operation, not a line in billing. Think through:</p>\n<ul>\n<li>who is affected, which cohorts and contracts;</li>\n<li>grandfathering and timelines;</li>\n<li>what the customer gets in return;</li>\n<li>channels and FAQ;</li>\n<li>guardrails: churn, downgrade, support load, refund.</li>\n</ul>\n<div class=\"table-wrap\"><table>\n<thead><tr><th>Phase</th><th>Action</th><th>Metric</th></tr></thead>\n<tbody>\n<tr><td>60 days before</td><td>Cohorts, contracts, segments, communication scenarios</td><td>Affected base, revenue at risk</td></tr>\n<tr><td>30 days before</td><td>FAQ, emails, in-app, support, sales brief</td><td>Open/read, tickets</td></tr>\n<tr><td>Day X</td><td>New price, grandfathering, clear explanation</td><td>Conversion, downgrade</td></tr>\n<tr><td>+30 days</td><td>Review, save scenarios, guardrails</td><td>Churn, refund, NPS</td></tr>\n</tbody></table></div>\n\n<h2 id=\"portfolio\">Offer portfolio by lifecycle</h2>\n<div class=\"table-wrap\"><table>\n<thead><tr><th>Stage</th><th>Offer</th><th>Goal</th><th>Metric</th></tr></thead>\n<tbody>\n<tr><td>New</td><td>Trial / first result</td><td>Activation</td><td>Trial → paid, time-to-value</td></tr>\n<tr><td>Habit</td><td>Monthly / annual choice</td><td>Predictability</td><td>Annual mix, renewal</td></tr>\n<tr><td>Expansion</td><td>Upgrade, seats, bundle</td><td>ARPU growth</td><td>Expansion MRR, NRR</td></tr>\n<tr><td>At-risk</td><td>Pause, downgrade, human assist</td><td>Keep the value</td><td>Save rate, revenue saved</td></tr>\n<tr><td>Churned</td><td>Win-back with new terms</td><td>Return</td><td>Return rate, 90-day contribution</td></tr>\n</tbody></table></div>\n\n<div data-lab=\"monetization\"></div>\n\n<h2 id=\"case\">Teardown: annual with a 30% discount</h2>\n<p>The company offered annual with a 30% discount to the whole base. Cash grew, but contribution margin fell, and some customers who would have stayed anyway got a discount with no incremental effect. The cure: targeting segments with high churn risk, a 15–20% discount, a holdout, break-even calculation and no discount for loyal customers. Annual is not always \"better\"; it is a trade-off.</p>\n\n<h2 id=\"checklist\">Module checklist</h2>\n<ul>\n<li>Packaging is clear without a call to sales.</li>\n<li>Trial leads to aha, not just \"14 days\".</li>\n<li>The annual discount is calculated across cash, retention and margin.</li>\n<li>A discount has a segment, term, reason and sunset.</li>\n<li>NRR is decomposed into expansion/contraction/churn.</li>\n<li>A price increase has a communication plan and guardrails.</li>\n</ul>\n",
      "caseHtml": "<h2 id=\"minicase\">Case: annual with a 20% discount — higher revenue, lower margin</h2>\n<p>1,000 new subscribers, plan ₽1,000 per month, monthly churn 5%. The team proposes annual with a 20% discount: the customer pays ₽9,600 upfront, annual churn in this variant is 18%. Cost to serve is ₽400 per customer per month, margin before the discount is 60%. Forecast for 12 months.</p>\n<div class=\"case-q\"><b>Question.</b> Compare the variants for the year by revenue, cash and contribution. What do you need to know about the second year to decide?</div>\n<details class=\"case-answer\"><summary><span class=\"case-open-txt\">Show solution</span><span class=\"case-close-txt\">Hide solution</span></summary><div class=\"case-body\">\n<p>Monthly: sum of survivors = 1,000 × (1 − 0.95¹²) / 0.05 ≈ 9,193 customer-months, revenue ₽9.19M, contribution at 60% margin — ₽5.52M. Annual: 1,000 × 9,600 = ₽9.60M revenue at once, cost 1,000 × 4,800 = ₽4.80M, contribution — ₽4.80M.</p>\n<p>Year total: annual brings ₽0.41M more revenue and ₽9.6M cash now, but ₽0.72M less contribution: a 20% discount eats margin faster than 5% monthly churn eats customers.</p>\n<p>The decision depends on two things. First — the cost of money and reinvestment: ₽9.6M today at a 15% rate is worth about ₽10.9M in a year, which may cover the margin loss. Second — the second year: annual with 18% churn renews 82% of the base and saves CAC on reacquisition; the monthly cohort loses 46% by year end and requires new traffic spend.</p>\n<p><b>Conclusion.</b> Evaluate annual simultaneously by cash, retention and margin, not \"by the discount\". Compute the discount through the price of money and CAC, check the renewal scenario and set a guardrail on contribution per customer.</p>\n</div></details>\n<p class=\"case-src\">Synthetic example: the numbers are illustrative and are not benchmarks.</p>",
      "quiz": [
        {
          "q": "What is important to calculate before launching an annual plan with a discount?",
          "options": [
            "Cash upfront, impact on retention and lost contribution margin",
            "Only the discount percentage",
            "Only the number of downloads",
            "Only NPS"
          ],
          "answer": 0,
          "explanation": "Annual is a trade-off: money now, retention and margin. The discount may cost more than the churn gain."
        },
        {
          "q": "Why is a 30-day trial not always better than 7 days?",
          "options": [
            "The moment of reaching the aha value matters, not the length of the term",
            "Because 30 days is more expensive",
            "Because trial does not affect conversion",
            "Because 7 days always gives more revenue"
          ],
          "answer": 0,
          "explanation": "If the customer did not reach value, extra time does not help. Onboarding matters more than trial length."
        },
        {
          "q": "What does expansion mean in NRR?",
          "options": [
            "Revenue growth from upgrades, seats, usage and add-ons inside the base",
            "New customers only",
            "Only a price increase",
            "Return of churned customers"
          ],
          "answer": 0,
          "explanation": "Expansion is growth of existing customers. It is not acquisition and does not replace retention."
        },
        {
          "q": "Which discount policy is the most sustainable?",
          "options": [
            "A segment, reason, term, sunset and break-even calculation",
            "A discount to the whole base forever",
            "A discount without a term so as not to pressure",
            "Maximum discount for all new customers"
          ],
          "answer": 0,
          "explanation": "A perpetual discount becomes the new price and teaches the base to wait for promos. Boundaries and economics are needed."
        },
        {
          "q": "What is NRR?",
          "options": [
            "Revenue of the existing base including expansion, contraction and churn relative to the base at the start of the period",
            "Number of new customers per month",
            "Average order value across all orders",
            "Share of customers who renewed"
          ],
          "answer": 0,
          "explanation": "Net Revenue Retention shows growth or contraction of revenue within the existing base; new customers are not included."
        },
        {
          "q": "What does contraction mean in NRR?",
          "options": [
            "A decrease in an existing customer's revenue: downgrade, fewer seats, a discount",
            "Customer churn",
            "Acquiring a new customer",
            "A plan price increase without a product change"
          ],
          "answer": 0,
          "explanation": "Contraction is a negative component inside the base: the customer stayed but pays less than in the previous period."
        },
        {
          "q": "Which guardrail to set when launching a renewal discount?",
          "options": [
            "A cap on discount depth and a threshold on refund and contribution",
            "The number of emails in the series",
            "The number of segments",
            "The time of sending"
          ],
          "answer": 0,
          "explanation": "A guardrail limits the price at which renewal is bought: discount depth, refunds, margin per customer."
        },
        {
          "q": "Why can't an annual plan be evaluated by the discount size alone?",
          "options": [
            "It changes cash upfront, retention and contribution margin at the same time",
            "Because a discount cannot be measured",
            "Because annual is banned in B2C",
            "Because customers do not read terms"
          ],
          "answer": 0,
          "explanation": "Annual is an exchange: money upfront and higher retention against lost margin. Without all three components the decision is random."
        }
      ]
    },
    "leadership": {
      "short": "Leadership & Capstone",
      "title": "CRM Leadership & Capstone",
      "lead": "A CRM leader is responsible not for mailings but for the system: base P&L, operating model, team, data, experiments and trust. The capstone assembles everything into a defensible plan.",
      "takeaways": [
        "The leader's mandate is the economics of the base and the decision system, not the number of campaigns.",
        "The operating model determines speed more than tools: central, embedded or hub-and-spoke.",
        "The program portfolio is prioritised by incremental value, capacity and risk, not by the loudness of requests.",
        "A leader manages not only metrics but governance: consent, frequency, brand, experiments, AI.",
        "The capstone is defended against a rubric: problem, segment, mechanics, economics, measurement, ethics."
      ],
      "content": "<p class=\"lead\">At the senior level a CRM lead stops being \"the person who launches campaigns\" and becomes the owner of a system: how data turns into decisions, how the team executes, how the business sees the contribution and how mistakes do not scale.</p>\n\n<h2 id=\"mandate\">Leader vs manager</h2>\n<div class=\"table-wrap\"><table>\n<thead><tr><th>Manager</th><th>Leader</th></tr></thead>\n<tbody>\n<tr><td>Runs campaigns</td><td>Accountable for the portfolio and the economics of the base</td></tr>\n<tr><td>Optimises a channel</td><td>Manages channel conflict and frequency</td></tr>\n<tr><td>Builds a report</td><td>Builds a measurement system and trust in numbers</td></tr>\n<tr><td>Reacts to requests</td><td>Shapes the roadmap and priorities</td></tr>\n<tr><td>Hires doers</td><td>Builds a skills matrix and career tracks</td></tr>\n</tbody></table></div>\n<p>The mandate must be explicit: what are you accountable for — retention, revenue, contribution margin, NRR? Without it any prioritisation turns into politics.</p>\n<div class=\"goal-map\">\n  <div class=\"gm-top\"><div class=\"k\">Owned outcome</div><b>Contribution margin of the base</b><span>not \"number of campaigns\" and not open rate</span></div>\n  <div class=\"gm-branches\">\n    <div class=\"gm-branch\"><div class=\"gm-node\"><b>Revenue</b><small>base × ARPU</small></div><div class=\"gm-leaves\"><span>New</span><span>Retained</span><span>Expansion</span><span>Returned</span></div></div>\n    <div class=\"gm-branch\"><div class=\"gm-node\"><b>Cost-to-serve</b><small>support / channels / tools</small></div><div class=\"gm-leaves\"><span>Contacts</span><span>Vendors</span><span>Incentives</span></div></div>\n    <div class=\"gm-branch\"><div class=\"gm-node\"><b>Risk &amp; trust</b><small>refund / complaint / churn</small></div><div class=\"gm-leaves\"><span>Consent</span><span>Frequency</span><span>Brand</span></div></div>\n  </div>\n</div>\n\n<h2 id=\"operating\">Operating model</h2>\n<div class=\"grid-3\">\n<div class=\"panel\"><div class=\"k\">Central</div><h4>Central team</h4><p>Standards, reuse, frequency control. Minus — queueing and distance from the product.</p></div>\n<div class=\"panel\"><div class=\"k\">Embedded</div><h4>In product teams</h4><p>Context and speed. Minus — duplication, conflicting communications, uneven level.</p></div>\n<div class=\"panel\"><div class=\"k\">Hub-and-spoke</div><h4>Hub + spokes</h4><p>Balance: the hub sets data, tools, policy, measurement; spokes launch.</p></div>\n</div>\n<p>Regardless of the model, fix the RACI: data, calendar, experiment, incident, budget, vendor. Without it, when something breaks everyone looks for a culprit.</p>\n\n<h2 id=\"portfolio\">Strategy and portfolio</h2>\n<p>Three horizons:</p>\n<ul>\n<li><b>H1</b> — improving current programs: fast effect, low risk.</li>\n<li><b>H2</b> — new scenarios, channels, segments: medium term, power needed.</li>\n<li><b>H3</b> — infrastructure, data, AI, operating model: long effect, high leverage.</li>\n</ul>\n<div class=\"formula\"><span class=\"fl\">Portfolio priority</span>Priority = Incremental value &times; Confidence / (Cost + Risk)<br><span class=\"cm\">with constraints on capacity, data and policy</span></div>\n<p>Do not launch more than the team can measure well. 10 campaigns without a holdout are worse than 3 programs with a causal effect.</p>\n<div class=\"op-model\">\n  <div class=\"op-card\"><div class=\"k\">H1 · Run</div><h4>~70% capacity</h4><div class=\"bridge-track\" style=\"height:8px;margin:7px 0\"><i style=\"width:70%\"></i></div><p>Current programs, frequency, QA, quick improvements. Low risk, short cycle.</p></div>\n  <div class=\"op-card\"><div class=\"k\">H2 · Build</div><h4>~20% capacity</h4><div class=\"bridge-track\" style=\"height:8px;margin:7px 0\"><i style=\"width:20%;background:var(--em-2)\"></i></div><p>New scenarios, channels, segments. Need power and protection from BAU.</p></div>\n  <div class=\"op-card\"><div class=\"k\">H3 · Transform</div><h4>~10% capacity</h4><div class=\"bridge-track\" style=\"height:8px;margin:7px 0\"><i style=\"width:10%;background:var(--amber)\"></i></div><p>Identity, data contracts, uplift, AI, operating model. Long payback, high leverage.</p></div>\n</div>\n\n<h2 id=\"team\">Team and rhythms</h2>\n<p>Skills matrix: strategy, data, tech, creative, experimentation, AI, leadership. Not everyone must be an expert in everything, but the team must not have blind spots.</p>\n<ul>\n<li><b>Weekly</b> — operational review, anomalies, incidents.</li>\n<li><b>Monthly</b> — portfolio, experiments, guardrails.</li>\n<li><b>Quarterly</b> — strategy, roadmap, budget, skills.</li>\n<li><b>Postmortem</b> — without blame, with a systemic fix recorded.</li>\n</ul>\n<p>Career track: analyst → senior analyst → lead; CRM manager → lifecycle strategist → lead; architect; experimentation lead. People grow through ownership, not through the number of tasks.</p>\n<h3>Hiring plan</h3>\n<div class=\"table-wrap\"><table>\n<thead><tr><th>Role</th><th>When to hire</th><th>Signal</th><th>Risk</th></tr></thead>\n<tbody>\n<tr><td>CRM analyst</td><td>When reports are manual</td><td>Metrics disagree, no trust</td><td>Analyst without influence on decisions</td></tr>\n<tr><td>Lifecycle strategist</td><td>When there are campaigns but no system</td><td>Lots of tactics, no scenarios</td><td>Duplication with product marketing</td></tr>\n<tr><td>Experimentation lead</td><td>When tests became regular</td><td>SRM, false wins</td><td>Test bureaucracy</td></tr>\n<tr><td>MarTech architect</td><td>When the stack is fragmented</td><td>Identity, latency, cost</td><td>Architect without a mandate</td></tr>\n<tr><td>AI Ops</td><td>When there are agents/LLMs</td><td>Incidents, no evals</td><td>Automation without guardrails</td></tr>\n</tbody></table></div>\n\n<h2 id=\"stakeholders\">Stakeholders and the business case</h2>\n<p>You need allies in product, finance, data, support and legal. Speak their language:</p>\n<ul>\n<li><b>Finance</b> — contribution, payback, forecast, sensitivity.</li>\n<li><b>Product</b> — activation, retention, usage, churn reasons.</li>\n<li><b>Data</b> — quality, identity, latency, contracts.</li>\n<li><b>Support</b> — contact drivers, refund, trust.</li>\n<li><b>Legal</b> — consent, dark patterns, retention, AI.</li>\n</ul>\n<p>A business case is not \"we need a tool\" but \"what outcome, what alternative, what does it cost, how we measure it, what happens if we do nothing\".</p>\n<div class=\"matrix2\">\n  <div class=\"m2q q1\"><div class=\"k\">High influence · high interest</div><b>Partners</b><p>Product, finance, data. Involve early in decisions, agree metrics and decision rights.</p></div>\n  <div class=\"m2q q2\"><div class=\"k\">High influence · low interest</div><b>Keep satisfied</b><p>Legal, security, exec. Short updates, no surprises, early risks.</p></div>\n  <div class=\"m2q q3\"><div class=\"k\">Low influence · high interest</div><b>Inform</b><p>Support, sales, local teams. They need an FAQ, a calendar and clear rules.</p></div>\n  <div class=\"m2q q4\"><div class=\"k\">Low influence · low interest</div><b>Monitor</b><p>Neighbouring teams and vendors. Do not spend political capital unnecessarily.</p></div>\n</div>\n\n<h2 id=\"budget\">Budget and vendors</h2>\n<p>Build vs buy is decided by TCO: licences, integration, people, support, lock-in, speed of change. A cheap tool with an expensive integration may cost more. The contract must include data processing, SLA, export, termination, roadmap.</p>\n<div class=\"table-wrap\"><table>\n<thead><tr><th>TCO item</th><th>Buy / SaaS</th><th>Build / composable</th></tr></thead>\n<tbody>\n<tr><td>Licence</td><td>Subscription, overage, seats</td><td>Infrastructure, storage, compute</td></tr>\n<tr><td>Integration</td><td>Connectors, limited customisation</td><td>Engineering, API, support</td></tr>\n<tr><td>People</td><td>Administration, training</td><td>Data/ML/platform team</td></tr>\n<tr><td>Risk</td><td>Vendor lock-in, SLA, privacy</td><td>Own tech debt, bus factor</td></tr>\n<tr><td>Exit</td><td>Export, termination, migration</td><td>Data control, but cost of transition</td></tr>\n</tbody></table></div>\n\n<h2 id=\"governance\">Governance</h2>\n<ul>\n<li><b>Consent</b> — by channel and purpose, with proof and suppression.</li>\n<li><b>Frequency</b> — shared pressure budget, priority for critical messages.</li>\n<li><b>Brand</b> — tone, claims, legal, accessibility.</li>\n<li><b>Experiments</b> — policy, holdout, SRM, publication of results.</li>\n<li><b>AI</b> — evals, human-in-the-loop, audit log, prohibited scenarios.</li>\n</ul>\n<p>Governance is not bureaucracy but a way to scale decisions without catastrophes.</p>\n\n<h2 id=\"capstone\">Capstone: what is defended</h2>\n<p>A capstone is not a \"campaign presentation\" but a 90-day lifecycle economics management plan. Structure:</p>\n<ol>\n<li><b>Context and problem</b>: business model, base, metrics, constraints.</li>\n<li><b>Diagnosis</b>: where value is lost, what barriers, what the data says.</li>\n<li><b>Strategy</b>: segments, stages, offers, channels, sequence.</li>\n<li><b>Economics</b>: incremental value, cost, margin, payback, sensitivity.</li>\n<li><b>Measurement</b>: primary, guardrails, holdout, MDE, stop rules.</li>\n<li><b>Ethics and governance</b>: consent, frequency, dark patterns, AI.</li>\n<li><b>Execution plan</b>: 30/60/90, roles, risks, scaling decision.</li>\n</ol>\n<div class=\"callout practice\"><div class=\"cl\">Rubric</div><p>Score by 7 criteria: problem, segment, mechanics, economics, measurement, ethics, execution. A strong capstone withstands the question \"what will you do if the effect is not confirmed?\"</p><p style=\"margin-top:8px\">Draft your program in the <a href=\"#/practice\" data-link>Practice</a> and check it against this rubric.</p></div>\n<div class=\"table-wrap\"><table>\n<thead><tr><th>Criterion</th><th>Weight</th><th>Strong evidence</th><th>Red flag</th></tr></thead>\n<tbody>\n<tr><td>Problem and context</td><td>10%</td><td>Size of loss, metrics, constraints</td><td>\"Need more campaigns\"</td></tr>\n<tr><td>Segment and barrier</td><td>15%</td><td>Addressable base, cause, data</td><td>Segment = the whole base</td></tr>\n<tr><td>Mechanics and offer</td><td>15%</td><td>Stage-offer fit, alternatives</td><td>Discount as the only lever</td></tr>\n<tr><td>Economics</td><td>20%</td><td>Incremental value, margin, payback</td><td>Only revenue without cost</td></tr>\n<tr><td>Measurement</td><td>20%</td><td>Primary, guardrails, holdout, MDE</td><td>\"We'll compare with last month\"</td></tr>\n<tr><td>Ethics and governance</td><td>10%</td><td>Consent, frequency, dark patterns, AI</td><td>Pressure at any cost</td></tr>\n<tr><td>Execution</td><td>10%</td><td>30/60/90, roles, risks, stop rules</td><td>Plan without an owner</td></tr>\n</tbody></table></div>\n\n<div data-lab=\"leadership\"></div>\n\n<h2 id=\"case\">Teardown: a CRM lead without P&amp;L</h2>\n<p>The lead was told to \"own retention\" but got no budget, no data access and no right to change the product. The team launched campaigns but could not influence the reason for churn. The cure is to renegotiate the mandate: which metrics, which resources, which decision rights, what is out of scope. Without it, leadership turns into accountability without authority.</p>\n\n<h2 id=\"plan90\">90-day plan</h2>\n<div class=\"timeline\" style=\"grid-template-columns:repeat(3,1fr)\">\n  <div class=\"tl-step\"><div class=\"k\">0–30</div><b>Audit</b><p>Metrics, data, channels, top-5 losses, stakeholder map, quick win with holdout.</p></div>\n  <div class=\"tl-step\"><div class=\"k\">31–60</div><b>System</b><p>Portfolio, experiment policy, dashboard, RACI, hiring/skills gap.</p></div>\n  <div class=\"tl-step\"><div class=\"k\">61–90</div><b>Scale</b><p>Scale what is proven, governance, budget, capstone/playbook.</p></div>\n</div>\n<ol>\n<li><b>0–30</b>: audit of metrics, data, channels, top-5 losses; stakeholder map; one quick win with holdout.</li>\n<li><b>31–60</b>: portfolio of 3 initiatives; experiment policy; dashboard; RACI; hiring/skills gap.</li>\n<li><b>61–90</b>: scaling what is proven; governance; budget; capstone/playbook; next quarter plan.</li>\n</ol>\n\n<h2 id=\"checklist\">Module checklist</h2>\n<ul>\n<li>Mandate and P&amp;L accountability are fixed.</li>\n<li>Operating model and RACI are chosen consciously.</li>\n<li>The portfolio is balanced across H1/H2/H3 and capacity.</li>\n<li>There is a skills matrix and a hiring/development plan.</li>\n<li>Governance covers consent, frequency, brand, experiments, AI.</li>\n<li>The capstone contains economics, measurement, ethics and a 90-day plan.</li>\n</ul>\n",
      "caseHtml": "<h2 id=\"minicase\">Case: three people for seven markets</h2>\n<p>A central CRM team of three served 7 markets. Median time from request to campaign launch was 34 days; local marketers waited weeks for prioritisation. The company moved to hub-and-spoke: the hub kept data, policy and measurement, local teams assembled campaigns themselves. Two quarters later: launch — 11 days, holdout coverage — from 40% to 85%, complaints did not grow, contribution rose by 6% in 4 of 7 markets.</p>\n<div class=\"case-q\"><b>Question.</b> Which three metrics prove the new model works, and what would you keep in the hub?</div>\n<details class=\"case-answer\"><summary><span class=\"case-open-txt\">Show solution</span><span class=\"case-close-txt\">Hide solution</span></summary><div class=\"case-body\">\n<p>Three metrics cover three questions. Speed (leading): time-to-launch fell 3.1 times — 34 → 11 days. Decision quality (lagging): holdout coverage rose from 40% to 85%, meaning the effect can now be measured, not argued about. Guardrail: complaints and consent violations did not grow — scale was not bought at the expense of customer experience.</p>\n<p>Contribution +6% in 4 of 7 markets is a signal, not proof: three markets show no growth, and the first question is data maturity or base size, not \"bad spokes\".</p>\n<p>Things that benefit from standardisation stay in the hub: metric and data contracts, policy (consent, frequency), measurement and holdout, platform tools and audit. Spokes get prioritisation, creative, calendar, knowledge of the local customer and the right to err within guardrails.</p>\n<p><b>Conclusion.</b> Hub-and-spoke works when the hub has a mandate for data, policy and measurement, spokes have the right to decide fast, and the model has speed, incrementality and guardrail metrics that make it visible.</p>\n</div></details>\n<p class=\"case-src\">Synthetic example: the numbers are illustrative and are not benchmarks.</p>",
      "quiz": [
        {
          "q": "What distinguishes a CRM leader from a campaign manager?",
          "options": [
            "Accountability for the portfolio, the economics of the base and the measurement system",
            "The number of emails sent",
            "Skill at setting up a mailing faster than anyone",
            "Team size"
          ],
          "answer": 0,
          "explanation": "A leader manages the system and economics, not only the execution of individual campaigns."
        },
        {
          "q": "Why is hub-and-spoke often better than pure central?",
          "options": [
            "It balances standards and speed while keeping the context of product teams",
            "It is always cheaper",
            "It needs no governance",
            "It removes the need for analytics"
          ],
          "answer": 0,
          "explanation": "The hub sets data, policy and measurement, spokes give context and speed. Strong governance is needed."
        },
        {
          "q": "What must be in a capstone first of all?",
          "options": [
            "Diagnosis, segments, mechanics, economics, measurement, ethics and a 90-day plan",
            "Beautiful creative",
            "A list of all possible channels",
            "Only a revenue forecast"
          ],
          "answer": 0,
          "explanation": "A capstone is a defensible management plan, not a presentation of one campaign."
        },
        {
          "q": "Why does a leader need governance for AI?",
          "options": [
            "So automation does not scale errors, leaks and consent violations",
            "To ban all AI tools",
            "To increase the number of campaigns",
            "To replace the team"
          ],
          "answer": 0,
          "explanation": "AI speeds up operations but requires evals, human-in-the-loop, audit and limits."
        },
        {
          "q": "What are decision rights in an operating model?",
          "options": [
            "The right to decide without approval: discount, channel, frequency, segment",
            "GDPR data rights",
            "Access to the ad budget",
            "A reporting schedule"
          ],
          "answer": 0,
          "explanation": "Decision rights distribute between the hub and local teams who decides what on their own; without them every question escalates."
        },
        {
          "q": "What belongs to guardrails at the portfolio level?",
          "options": [
            "Complaint rate, consent violations, touch frequency, margin",
            "Only the number of emails sent",
            "Only NPS",
            "Only team size"
          ],
          "answer": 0,
          "explanation": "Portfolio guardrails cap the aggregate risk of programs: complaints, consent, pressure on the customer and margin."
        },
        {
          "q": "Why is a quarterly portfolio review needed?",
          "options": [
            "To reallocate budget between programs by their incremental contribution",
            "To list all campaigns of the quarter",
            "To approve creative",
            "To count the team's tasks"
          ],
          "answer": 0,
          "explanation": "The quarterly portfolio review is where proven programs are scaled and unproven ones are closed; otherwise budget is allocated by inertia."
        },
        {
          "q": "What does \"a capstone is defended against a rubric\" mean?",
          "options": [
            "Evaluation follows pre-set criteria: problem, segment, mechanics, economics, measurement, ethics, plan",
            "Evaluation depends on the beauty of the presentation",
            "Evaluation is by vote",
            "Evaluation does not matter, participation is what counts"
          ],
          "answer": 0,
          "explanation": "A rubric makes the defence reproducible: criteria are known in advance, and a failure on any of them is visible without argument."
        }
      ]
    }
  },
  "glossary": [
    {
      "term": "Retention",
      "cat": "Metrics",
      "def": "Share of customers still active/paying after a given time. Always clarify: logo or revenue, gross or net, cohort or period."
    },
    {
      "term": "NCR",
      "cat": "Metrics",
      "def": "Homonym: Net Churn Rate — (churn − returned) / base; Net Customer Retention — (base − churn + returned) / base. In some companies' reporting it means net churn rate. Fix the sign and the base."
    },
    {
      "term": "NRR",
      "cat": "Metrics",
      "def": "Net Revenue Retention: (starting MRR − churn − contraction + expansion) / starting MRR. Shows how much revenue was retained and grew inside the base."
    },
    {
      "term": "GRR",
      "cat": "Metrics",
      "def": "Gross Revenue Retention: revenue retention without expansion. Ceiling — 100%; sensitive to downgrade and churn."
    },
    {
      "term": "ARPU",
      "cat": "Metrics",
      "def": "Average Revenue Per User: revenue / average base. Requires definitions of revenue, base, currency and exclusions."
    },
    {
      "term": "ARPPU",
      "cat": "Metrics",
      "def": "Average Revenue Per Paying User: revenue / paying users only. Usually higher than ARPU; compare only with ARPPU."
    },
    {
      "term": "Churn",
      "cat": "Metrics",
      "def": "Share of customers who stopped paying/using within a window. The definition depends on the product: cancellation, no renewal, no activity."
    },
    {
      "term": "Return rate",
      "cat": "Metrics",
      "def": "Homonym: reactivation after churn, money refund or product return. Formula and denominator depend on context."
    },
    {
      "term": "LTV",
      "cat": "Metrics",
      "def": "Discounted contribution margin over the customer's lifetime. Not revenue and not ARPU/churn when churn is not constant."
    },
    {
      "term": "CAC",
      "cat": "Metrics",
      "def": "Customer acquisition cost: all acquisition spend / number of new customers. Compared with LTV and payback."
    },
    {
      "term": "Payback",
      "cat": "Metrics",
      "def": "Time to recover CAC from contribution margin. Faster is better, all else equal — but not at the cost of base quality."
    },
    {
      "term": "Contribution margin",
      "cat": "Metrics",
      "def": "Revenue minus variable costs (including incentives, payments, support). The basis for LTV, payback and discount decisions."
    },
    {
      "term": "Incremental lift",
      "cat": "Analytics",
      "def": "Difference in outcome between treatment and control divided by control. Shows the causal effect, not attribution."
    },
    {
      "term": "Holdout",
      "cat": "Analytics",
      "def": "Group excluded from exposure to measure the incremental effect. Can be local (a campaign) or global (all CRM touches)."
    },
    {
      "term": "Global holdout",
      "cat": "Analytics",
      "def": "A random share of the base receiving no CRM communications for a period. Measures the combined effect of CRM; an expensive strategic tool."
    },
    {
      "term": "Local holdout",
      "cat": "Analytics",
      "def": "Part of eligible excluded from a specific program. Measures the program's contribution in the presence of other communications."
    },
    {
      "term": "A/B test",
      "cat": "Analytics",
      "def": "Randomised comparison of variants. Requires unit randomisation, primary metric, MDE, power, guardrails and a stopping rule."
    },
    {
      "term": "MDE",
      "cat": "Analytics",
      "def": "Minimum Detectable Effect — the smallest effect a test can reliably detect at given alpha, power and sample size."
    },
    {
      "term": "Power",
      "cat": "Analytics",
      "def": "Probability of detecting a real effect of a given size. Usually 80%; lower means a high risk of a false negative."
    },
    {
      "term": "p-value",
      "cat": "Analytics",
      "def": "Probability of seeing such or a more extreme result under the true null hypothesis. Not the probability that the hypothesis is true."
    },
    {
      "term": "Confidence interval",
      "cat": "Analytics",
      "def": "Range in which the true effect lies with a given probability. For decisions it matters more than a point estimate."
    },
    {
      "term": "SRM",
      "cat": "Analytics",
      "def": "Sample Ratio Mismatch: the actual split across variants does not match the expected one. A signal of a randomisation/logging bug."
    },
    {
      "term": "CUPED",
      "cat": "Analytics",
      "def": "Variance reduction using a pre-period covariate. Reduces the required sample if the covariate is correct and unaffected by the experiment."
    },
    {
      "term": "Cohort",
      "cat": "Analytics",
      "def": "A group with a shared start event (first purchase, registration). Lets you separate age from calendar period."
    },
    {
      "term": "Attribution",
      "cat": "Analytics",
      "def": "Distributing credit across touches. Not the same as incrementality; last click is an operational counter, not causal proof."
    },
    {
      "term": "RFM",
      "cat": "Segmentation",
      "def": "Recency, Frequency, Monetary — a heuristic segmentation by past behaviour. Not a causal model; combine with lifecycle and margin."
    },
    {
      "term": "Lifecycle stage",
      "cat": "Segmentation",
      "def": "A behavioural state of the customer (new, activated, habit, at-risk, churned). Defined by rules, not an arbitrary timer."
    },
    {
      "term": "Segment",
      "cat": "Segmentation",
      "def": "A versioned selection rule with an owner, refresh policy, QA and purpose. Not just a list of IDs."
    },
    {
      "term": "Uplift",
      "cat": "ML",
      "def": "Heterogeneous causal effect of an intervention: how much contact changes the outcome probability for a given customer. The basis for targeting."
    },
    {
      "term": "Propensity",
      "cat": "ML",
      "def": "Probability of the target action without causal interpretation. High propensity may mean the customer would act without contact."
    },
    {
      "term": "Churn score",
      "cat": "ML",
      "def": "Estimated probability of leaving within horizon H. Requires a label definition, window, censoring and leakage checks."
    },
    {
      "term": "NBA",
      "cat": "ML",
      "def": "Next Best Action — choosing the action: educate, nudge, retain, upgrade, win back or do not disturb."
    },
    {
      "term": "NBO",
      "cat": "ML",
      "def": "Next Best Offer — choosing the offer/plan/creative within the chosen action. A separate decision layer."
    },
    {
      "term": "Qini",
      "cat": "ML",
      "def": "Quality curve of an uplift model: shows cumulative incremental effect under ranking. An alternative to AUC for uplift."
    },
    {
      "term": "Calibration",
      "cat": "ML",
      "def": "Agreement between predicted probabilities and observed frequencies. Matters when scores drive economic decisions, not just ranking."
    },
    {
      "term": "Data drift",
      "cat": "ML",
      "def": "Change in feature distribution or relation to the target over time. Requires monitoring (PSI), retraining and source checks."
    },
    {
      "term": "Leakage",
      "cat": "ML",
      "def": "Using features unavailable at decision time or information from the future. Gives unrealistically high metrics."
    },
    {
      "term": "Model card",
      "cat": "ML",
      "def": "Model document: purpose, population, label, features, metrics, limitations, bias, owner, version, date."
    },
    {
      "term": "Feature store",
      "cat": "ML",
      "def": "Layer for storing and serving features for training and scoring with freshness, version and leakage control."
    },
    {
      "term": "Bandit",
      "cat": "ML",
      "def": "Exploration/exploitation algorithm for choosing variants. Requires guardrails, non-stationarity control and risk limits."
    },
    {
      "term": "Sleeping dogs",
      "cat": "ML",
      "def": "Customers with negative uplift: contact lowers the probability of the desired action. Better left undisturbed."
    },
    {
      "term": "Identity resolution",
      "cat": "Data",
      "def": "Linking identifiers (cookie, email, phone, user_id) into one profile. Requires merge/unmerge rules and audit."
    },
    {
      "term": "CDP",
      "cat": "Data",
      "def": "Customer Data Platform: collecting, unifying and activating profiles. Does not replace a warehouse and does not fix data quality by itself."
    },
    {
      "term": "ESP",
      "cat": "Data",
      "def": "Email Service Provider: sending, deliverability, templates, analytics. Often part of a broader CRM stack."
    },
    {
      "term": "Event taxonomy",
      "cat": "Data",
      "def": "Agreed schema of event names, fields, versions and owners. Without it segments and attribution degrade."
    },
    {
      "term": "Consent",
      "cat": "Legal",
      "def": "Consent to processing/communication, specific to channel and purpose. Must be enforced technically before sending."
    },
    {
      "term": "Suppression",
      "cat": "Legal",
      "def": "Exclusion list (unsubscribes, complaints, erasure, legal). Must be global and auditable."
    },
    {
      "term": "Deliverability",
      "cat": "Channels",
      "def": "Ability to reach the inbox: authentication, reputation, hygiene, complaints, content. Not just an 'ESP setting'."
    },
    {
      "term": "SPF / DKIM / DMARC",
      "cat": "Channels",
      "def": "Email authentication mechanisms. DMARC ties SPF/DKIM to the domain and sets policy; mandatory for bulk senders."
    },
    {
      "term": "Frequency cap",
      "cat": "Channels",
      "def": "Limit on touches per customer per period. Must be shared across channels, not local."
    },
    {
      "term": "Pressure budget",
      "cat": "Channels",
      "def": "Shared attention budget of the customer with weights by channel and message type. Helps avoid imbalance and fatigue."
    },
    {
      "term": "Deep link",
      "cat": "Channels",
      "def": "A link opening a specific app screen. Critical for push/WhatsApp/in-app; needs a web fallback."
    },
    {
      "term": "Template message",
      "cat": "Channels",
      "def": "Pre-approved WhatsApp message for initiating contact. Outside the 24-hour window only a template is allowed."
    },
    {
      "term": "Dark mode",
      "cat": "Design",
      "def": "Dark theme of the client/OS. Inverts colours; requires checking logo, backgrounds, contrast and transparent images."
    },
    {
      "term": "Accessibility",
      "cat": "Design",
      "def": "Accessibility for people with different abilities: contrast, alt, semantics, keyboard, reduced motion."
    },
    {
      "term": "Preheader",
      "cat": "Design",
      "def": "Short text after the subject in the inbox. Continues the promise, does not duplicate the subject."
    },
    {
      "term": "Design system",
      "cat": "Design",
      "def": "Tokens, components, templates and governance for scalable communication production."
    },
    {
      "term": "Value equation",
      "cat": "Offers",
      "def": "Perceived value = (desired outcome × belief in success) / (time × effort × risk). A discount is only one lever."
    },
    {
      "term": "Discount break-even",
      "cat": "Offers",
      "def": "Minimum conversion growth that offsets the margin loss: margin / (margin − discount) − 1."
    },
    {
      "term": "Cannibalization",
      "cat": "Offers",
      "def": "When a campaign takes a purchase that would have happened without it. Measured by holdout/incrementality."
    },
    {
      "term": "Loss aversion",
      "cat": "Behaviour",
      "def": "Loss feels subjectively stronger than an equivalent gain. In CRM works only with a real, not invented, loss."
    },
    {
      "term": "Default effect",
      "cat": "Behaviour",
      "def": "People tend to keep the preset option. An ethical default benefits the customer and is easily reversible."
    },
    {
      "term": "Choice architecture",
      "cat": "Behaviour",
      "def": "Organising the choice: order, defaults, framing, number of options. Helps make a decision, not pushes toward a bad one."
    },
    {
      "term": "Friction",
      "cat": "Behaviour",
      "def": "Any effort on the path to action: steps, fields, waiting, uncertainty. Remove it on the path to value, but do not turn cancellation into a quest."
    },
    {
      "term": "Dark pattern",
      "cat": "Behaviour",
      "def": "An interface that pushes the customer toward a decision against their interest: hidden terms, false urgency, complicated cancellation."
    },
    {
      "term": "CRO",
      "cat": "CRO",
      "def": "Conversion Rate Optimization — a system of diagnosis and experiments to grow conversion, not just button tests."
    },
    {
      "term": "Message match",
      "cat": "CRO",
      "def": "Consistency between the promise in the ad/email and the first screen of the landing. A gap reduces trust and conversion."
    },
    {
      "term": "Above the fold",
      "cat": "CRO",
      "def": "The first screen area without scrolling: what it is, for whom, what result and what to click."
    },
    {
      "term": "ICE",
      "cat": "CRO",
      "def": "Impact × Confidence / Effort — a quick way to prioritise hypotheses. Confidence needs calibration, otherwise the ranking misleads."
    },
    {
      "term": "Packaging",
      "cat": "Monetisation",
      "def": "Splitting the product into plans, limits and features. Affects customer choice and ARPU more than the price itself."
    },
    {
      "term": "Trial",
      "cat": "Monetisation",
      "def": "Time-limited access. The main question is whether the customer reaches the aha moment, not the length of the term."
    },
    {
      "term": "Reverse trial",
      "cat": "Monetisation",
      "def": "Premium value first, then rollback to the base plan. Risk — rollback feels like a loss."
    },
    {
      "term": "Annual plan",
      "cat": "Monetisation",
      "def": "Paying for a year upfront, usually with a discount. Trade-off: cash upfront, retention and lost contribution margin."
    },
    {
      "term": "NRR bridge",
      "cat": "Monetisation",
      "def": "Decomposing NRR: starting MRR + expansion − contraction − churn = ending MRR. Shows where base revenue grows or falls."
    },
    {
      "term": "Grandfathering",
      "cat": "Monetisation",
      "def": "Keeping the old price/terms for existing customers during a price increase. Reduces churn but complicates economics."
    },
    {
      "term": "Operating model",
      "cat": "Leadership",
      "def": "How the work is organised: central, embedded or hub-and-spoke, with roles, rhythms and decision rights."
    },
    {
      "term": "RACI",
      "cat": "Leadership",
      "def": "Responsible, Accountable, Consulted, Informed — accountability matrix for data, calendar, experiment, incident."
    },
    {
      "term": "Capability map",
      "cat": "Leadership",
      "def": "Team skills map: strategy, data, tech, creative, experimentation, AI, leadership. Shows blind spots."
    },
    {
      "term": "Governance",
      "cat": "Leadership",
      "def": "Rules for consent, frequency, brand, experiments and AI. A way to scale decisions without catastrophes."
    },
    {
      "term": "Capstone",
      "cat": "Leadership",
      "def": "A defensible 90-day lifecycle economics management plan: problem, segment, mechanics, economics, measurement, ethics, execution."
    }
  ],
  "exam": {
    "ex-01": {
      "q": "A report says \"NCR 6.0%\". Which clarification is critical?",
      "options": [
        "Net churn or net retention, and which base",
        "Report currency",
        "Number of channels",
        "Email length"
      ],
      "explanation": "One acronym can mean a 6% loss or 94% retention. Without a definition the number cannot be interpreted."
    },
    "ex-02": {
      "q": "ARPU grew, revenue fell. What is more likely?",
      "options": [
        "Base contraction masked by a rising ratio",
        "A data error",
        "LTV growth",
        "CAC decline"
      ],
      "explanation": "ARPU is a ratio; when the denominator shrinks it can rise. Look at absolute revenue and churn."
    },
    "ex-03": {
      "q": "How does NRR differ from logo retention?",
      "options": [
        "NRR accounts for revenue expansion/contraction, logo — the number of customers",
        "They are the same",
        "NRR is calculated only for email",
        "Logo retention includes returns"
      ],
      "explanation": "Logo retention is about customers, NRR is about revenue inside the base. One without the other gives an incomplete picture."
    },
    "ex-04": {
      "q": "Why are funnel conversions counted from eligible?",
      "options": [
        "So the denominator reflects those who could have been sent to and does not overstate the effect",
        "Because it is simpler",
        "To increase open rate",
        "Because delivered is always 100%"
      ],
      "explanation": "Eligible is the correct base for comparing channels and campaigns. Otherwise you measure only those already engaged."
    },
    "ex-05": {
      "q": "What is fairer for LTV?",
      "options": [
        "Discounted contribution margin over the cohort",
        "First-month revenue × 12",
        "ARPU / CAC",
        "Total revenue / all signups"
      ],
      "explanation": "LTV must account for margin, real retention and discounting."
    },
    "ex-06": {
      "q": "How does a lifecycle stage differ from a timer?",
      "options": [
        "It is defined by behaviour and economics, not by the number of days",
        "A timer is more accurate",
        "A stage is not needed",
        "A stage always equals day 7"
      ],
      "explanation": "The same time since signup means different states for different customers. A stage is a state."
    },
    "ex-07": {
      "q": "What must be in the goal of a CRM program?",
      "options": [
        "Segment, behaviour, effect, horizon, guardrail",
        "Channel and creative",
        "Number of emails",
        "A list of ideas"
      ],
      "explanation": "The goal must be testable and tied to economics, not activity."
    },
    "ex-08": {
      "q": "Why does identity merge require unmerge?",
      "options": [
        "A wrong merge mixes PII and communications; a rollback is needed",
        "For beauty",
        "To speed up sending",
        "Because the ESP requires it"
      ],
      "explanation": "A false positive merge is a privacy and wrong-touch risk. Audit and the ability to split are needed."
    },
    "ex-09": {
      "q": "Which of the following is NOT email authentication?",
      "options": [
        "An A/B test of the subject line",
        "SPF",
        "DKIM",
        "DMARC"
      ],
      "explanation": "SPF/DKIM/DMARC are technical authentication mechanisms. The subject line is not one of them."
    },
    "ex-10": {
      "q": "How should consent be enforced?",
      "options": [
        "Technically before sending, by channel and purpose",
        "Only in a legal document",
        "After sending",
        "Only for email"
      ],
      "explanation": "Consent is an enforcement rule, not a declaration. It must block sending."
    },
    "ex-11": {
      "q": "Which randomisation unit is usually correct for a CRM campaign?",
      "options": [
        "Customer",
        "Email",
        "Open",
        "Click"
      ],
      "explanation": "Customer-level randomisation prevents one person being in both variants. Clicks/opens are post-treatment outcomes."
    },
    "ex-12": {
      "q": "How does a global holdout differ from a local one?",
      "options": [
        "Global excludes from all CRM touches, local from a specific program",
        "Global is cheaper",
        "Local needs no randomisation",
        "Global is used only for push"
      ],
      "explanation": "Different questions: the combined effect of CRM vs the program's contribution."
    },
    "ex-13": {
      "q": "How do you read a cohort table to separate age from period?",
      "options": [
        "Horizontally — age, vertically — period, diagonally — calendar",
        "Only by the last row",
        "Only by the average",
        "By the sum of all cells"
      ],
      "explanation": "Three directions give different effects: the retention curve, period and seasonality."
    },
    "ex-14": {
      "q": "SRM in an experiment is:",
      "options": [
        "A mismatch of variant split vs expected",
        "A retention metric",
        "A type of attribution",
        "A way to speed up sending"
      ],
      "explanation": "Sample Ratio Mismatch is a signal of a bug. The result of such a test cannot be read as valid."
    },
    "ex-15": {
      "q": "The main limitation of RFM:",
      "options": [
        "It is a heuristic on the past, not a causal model",
        "Too hard to compute",
        "Requires ML",
        "Works only for B2B"
      ],
      "explanation": "RFM describes past behaviour and does not answer what will change with an intervention."
    },
    "ex-16": {
      "q": "Why is propensity insufficient for targeting?",
      "options": [
        "It does not show whether contact changes the outcome",
        "It is always overstated",
        "It cannot be computed in SQL",
        "It applies only to churn"
      ],
      "explanation": "High propensity may mean a 'sure thing'. Targeting needs uplift."
    },
    "ex-17": {
      "q": "NBA and NBO are:",
      "options": [
        "An action and an offer within the action",
        "Two channels",
        "Two types of email",
        "The same thing"
      ],
      "explanation": "First the action is chosen, then the offer. These are different decision layers."
    },
    "ex-18": {
      "q": "What most often causes an unrealistically high AUC of a churn model?",
      "options": [
        "Leakage — features from the future",
        "Too few features",
        "Time-based validation",
        "Calibration"
      ],
      "explanation": "Leakage gives the model information unavailable at decision time."
    },
    "ex-19": {
      "q": "At a 50% margin and a 20% discount, the minimum conversion growth to preserve contribution:",
      "options": [
        "67%",
        "20%",
        "10%",
        "0%"
      ],
      "explanation": "0.50 / (0.50 − 0.20) − 1 = 0.50/0.30 − 1 = 66.7%."
    },
    "ex-20": {
      "q": "What becomes a key advantage of a CRM lead in the AI era?",
      "options": [
        "Judgement, causal measurement, economics and governance",
        "Speed of text generation",
        "Number of templates",
        "Number of channels"
      ],
      "explanation": "AI makes production cheaper but raises the value of judgement, data and accountability for results."
    },
    "ex-21": {
      "q": "By B=MAP a customer is motivated and able to act, but nothing happens. What is missing?",
      "options": [
        "A timely prompt",
        "Another discount",
        "A longer email",
        "A new channel"
      ],
      "explanation": "Behaviour requires Motivation, Ability and Prompt. If the first two are there, check the trigger and the moment."
    },
    "ex-22": {
      "q": "Which technique is a dark pattern?",
      "options": [
        "Hidden auto-renewal with no reminder",
        "A transparent annual plan with the option to cancel",
        "A real deadline with an explanation",
        "A verifiable review next to the CTA"
      ],
      "explanation": "Hidden renewal and complicated cancellation are classic dark patterns that destroy trust."
    },
    "ex-23": {
      "q": "Why does \"one idea per asset\" raise conversion?",
      "options": [
        "It reduces message competition and makes the next step obvious",
        "It reduces file size",
        "It removes the need to test",
        "It guarantees open rate growth"
      ],
      "explanation": "One task and one primary CTA reduce cognitive load and the chance of refusal."
    },
    "ex-24": {
      "q": "What does high Impact with low Confidence in ICE mean?",
      "options": [
        "It is a big bet, not a quick win; the hypothesis needs testing",
        "It is guaranteed growth",
        "It is the cheapest test",
        "It is a calculation error"
      ],
      "explanation": "Impact without confidence is risk. Such ideas need a pilot, not scaling."
    },
    "ex-25": {
      "q": "What must be considered when launching an annual plan with a discount?",
      "options": [
        "Cash upfront, retention and lost contribution margin",
        "Only the discount size",
        "Only the number of downloads",
        "Only NPS"
      ],
      "explanation": "Annual is a trade-off. The discount may cost more than the retention gain."
    },
    "ex-26": {
      "q": "What is expansion in NRR?",
      "options": [
        "Revenue growth from upgrades, seats, usage and add-ons inside the base",
        "New customers only",
        "Only a price increase",
        "Return of churned customers"
      ],
      "explanation": "Expansion is growth of existing customers. It does not replace acquisition and retention."
    },
    "ex-27": {
      "q": "When is hub-and-spoke usually better than a centralised model?",
      "options": [
        "When there are several markets/products and a balance of standards and speed is needed",
        "When the team is one person",
        "When there is no data",
        "When governance is not needed"
      ],
      "explanation": "The hub sets data, policy and measurement; spokes keep context and speed."
    },
    "ex-28": {
      "q": "What must be in a capstone first of all?",
      "options": [
        "Problem, segment, mechanics, economics, measurement, ethics and a 90-day plan",
        "Beautiful creative",
        "A list of all channels",
        "Only a revenue forecast"
      ],
      "explanation": "A capstone is a defensible management plan, not a presentation of one campaign."
    },
    "ex-29": {
      "q": "Base 20,000 customers; 1,500 churned in a month, 300 returned. What is the net churn rate?",
      "options": [
        "7.5%",
        "6.0%",
        "1.5%",
        "9.0%"
      ],
      "explanation": "NCR = (churn − returned) / base at the start of the period = (1,500 − 300) / 20,000 = 6.0%. Without netting returns it would be 7.5%."
    },
    "ex-30": {
      "q": "CAC ₽36,000, monthly contribution margin per customer ₽1,200. What is the payback?",
      "options": [
        "18 months",
        "24 months",
        "30 months",
        "36 months"
      ],
      "explanation": "Payback = CAC / monthly contribution = 36,000 / 1,200 = 30 months. If the customer lives shorter, acquisition is loss-making."
    },
    "ex-31": {
      "q": "What does the CRM charter fix before the first campaign?",
      "options": [
        "Mandate, P&L accountability, decision rights, scope and success metrics",
        "The mailing calendar for the quarter",
        "A list of banned words in emails",
        "An onboarding email template"
      ],
      "explanation": "The charter is an explicit contract with the business. Without it prioritisation turns into politics and success into an attribution argument."
    },
    "ex-32": {
      "q": "What does the DMARC policy p=none mean?",
      "options": [
        "A policy without enforcement: emails are not rejected, reports are collected",
        "A complete ban of emails from the domain",
        "Mandatory email encryption",
        "Automatic DKIM signing"
      ],
      "explanation": "p=none is monitoring mode: emails with authentication errors are delivered, but reports reveal the problem before moving to quarantine/reject."
    },
    "ex-33": {
      "q": "Why must suppression be checked at runtime before sending?",
      "options": [
        "Otherwise a report and a one-off export do not protect from sending to suppressed addresses",
        "To speed up the SQL query",
        "To avoid storing consent",
        "To reduce the base size"
      ],
      "explanation": "Suppression, consent and frequency are enforcement rules at send time. A segment export goes stale in a day, and suppression changes continuously."
    },
    "ex-34": {
      "q": "Baseline conversion 3%, relative MDE 10%. What expected treatment conversion is used in the calculation?",
      "options": [
        "3.3%",
        "3.03%",
        "9%",
        "4.0%"
      ],
      "explanation": "Relative MDE: p2 = p1 × (1 + 10%) = 3% × 1.1 = 3.3%. The absolute lift is 0.3 p.p."
    },
    "ex-35": {
      "q": "A segment has not been refreshed for three months. What risk will the campaign face?",
      "options": [
        "Stale statuses: churned, unsubscribed and behaviour-changed customers will get the mailing",
        "The segment became too small for an experiment",
        "CRM access was lost",
        "Attribution will break"
      ],
      "explanation": "Without an owner, a version and a refresh policy a segment degrades in weeks: consent and behaviour change faster than a report is built."
    },
    "ex-36": {
      "q": "What does quality rating mean in WhatsApp?",
      "options": [
        "The platform's assessment of conversation quality; a low rating leads to limits and higher cost",
        "A rating of mobile internet speed",
        "The number of template opens",
        "A brand rating in a catalogue"
      ],
      "explanation": "Quality rating reflects recipient reactions to templates. With a low rating the platform restricts: blocks, limits and higher price."
    },
    "ex-37": {
      "q": "A message must be sent outside the 24-hour window and only as an approved template. Which channel is this?",
      "options": [
        "WhatsApp",
        "Email",
        "Push",
        "In-app"
      ],
      "explanation": "In WhatsApp, outside the window after the customer's reply, only pre-approved templates are allowed; email, push and in-app have no such template gate."
    },
    "ex-38": {
      "q": "By B=MAP motivation is there and the prompt is present, but the action does not happen. What to check first?",
      "options": [
        "Ability: how simple the step was",
        "The discount size",
        "The communication channel",
        "The button colour"
      ],
      "explanation": "Behaviour happens when M, A and P coincide. If motivation and trigger are there, the barrier is almost always the difficulty of the action."
    },
    "ex-39": {
      "q": "After rolling out a CRO test winner the effect disappeared in six weeks. What does this most likely mean?",
      "options": [
        "Novelty effect: short-term novelty, not a durable mechanism",
        "SRM in the test",
        "An attribution error",
        "CAC growth"
      ],
      "explanation": "Novelty gives a temporary lift. Durability is checked over several weeks and on repeated cohorts."
    },
    "ex-40": {
      "q": "An email weighs 160 KB and the only CTA is at the bottom of a long creative. The main risk?",
      "options": [
        "Gmail will clip the email and the CTA will be hidden",
        "The email will fail DMARC",
        "The email will not open in Outlook",
        "Unsubscribe rate will grow"
      ],
      "explanation": "Gmail collapses emails longer than ~102 KB. Everything below the threshold, including the button, is hidden until 'View entire message'."
    },
    "ex-41": {
      "q": "Margin 50%, discount 20%. What minimum relative conversion growth preserves contribution?",
      "options": [
        "66.7%",
        "20%",
        "40%",
        "33.3%"
      ],
      "explanation": "Margin / (Margin − Discount) − 1 = 0.50 / 0.30 − 1 = 66.7%. A smaller conversion growth reduces contribution."
    },
    "ex-42": {
      "q": "NRR 108% means:",
      "options": [
        "Revenue of the existing base grew by 8%, including expansion, contraction and churn",
        "The number of customers grew by 8%",
        "Revenue grew by 8% due to new customers",
        "Average order value grew by 8%"
      ],
      "explanation": "Net Revenue Retention is computed on the existing base: expansion minus contraction and churn relative to the base at the start of the period. New customers are not included."
    },
    "ex-43": {
      "q": "AUC of a churn model is 0.95. What to check first?",
      "options": [
        "Leakage and time-based validation",
        "Add features",
        "Reduce the sample",
        "Disable calibration"
      ],
      "explanation": "A too-high AUC on churn almost always means future features or a random split; the model must be checked before use."
    },
    "ex-44": {
      "q": "What do decision rights mean in an operating model?",
      "options": [
        "Who decides without approval: discount, channel, frequency, segment",
        "Who owns the ad budget",
        "Who is responsible for GDPR",
        "Who runs the weekly meeting"
      ],
      "explanation": "Decision rights distribute decisions between the hub and local teams. Without them any question escalates and speed drops."
    }
  },
  "templates": [
    {
      "title": "Metric contract",
      "hint": "1 page",
      "body": "METRIC: [name]\nQUESTION IT ANSWERS:\nOWNER:\nVERSION / DATE:\n\nFORMULA:\nNumerator:\nDenominator:\n\nGRAIN (1 row =):\nWINDOW / HORIZON:\nEVENT TIME or PROCESSING TIME:\nEXCLUSIONS:\nCURRENCY / REVENUE TYPE:\nSOURCE / MART:\nREFRESH / LAG:\nGUARDRAILS:\nKNOWN LIMITATIONS:\nCHANGELOG:"
    },
    {
      "title": "Experiment brief",
      "hint": "before launch",
      "body": "NAME:\nHYPOTHESIS (if… then… because…):\nDECISION THAT DEPENDS ON THE RESULT:\n\nPOPULATION / ELIGIBLE:\nRANDOMISATION UNIT:\nVARIANTS (A / B / ...):\nPRIMARY METRIC:\nSECONDARY METRICS:\nGUARDRAILS:\nMDE:\nALPHA / POWER:\nCALCULATED SAMPLE SIZE:\nDURATION:\nSTOPPING RULE:\nSRM / BALANCE CHECK:\nRISKS (novelty, interference, contamination):\nLAUNCH OWNER:\nSTART / FINISH DATE:"
    },
    {
      "title": "CRM QA checklist",
      "hint": "before sending",
      "body": "[ ] Audience: size, eligible, overlaps, suppression\n[ ] Consent confirmed per channel\n[ ] Test accounts excluded\n[ ] Dynamic fields: fallback for empty values\n[ ] All links clickable, UTM correct\n[ ] Deep link opens the right screen + web fallback\n[ ] Dark mode checked\n[ ] Images-off: meaning and CTA readable\n[ ] Mobile view 320–390 px\n[ ] Outlook / Gmail / Apple Mail checked\n[ ] Preheader and subject do not duplicate\n[ ] Unsubscribe and preference centre work\n[ ] campaign_id / variant / exposure logged\n[ ] Throttling and quiet hours configured\n[ ] Kill switch and rollback owner\n[ ] Seed list and spam score checked"
    },
    {
      "title": "Model card",
      "hint": "ML",
      "body": "MODEL:\nVERSION / DATE:\nOWNER:\nBUSINESS DECISION:\nACTION (what changes with the score):\n\nPOPULATION:\nLABEL / DEFINITION:\nHORIZON:\nOBSERVATION WINDOW:\nEXCLUSIONS:\nFEATURES (key, source, freshness):\nLEAKAGE CHECK:\n\nMETRICS:\nCalibration:\nRanking (AUC / Qini / lift@decile):\nBusiness (incremental revenue / saved value):\n\nLIMITATIONS:\nBIAS / FAIRNESS:\nMONITORING (drift, calibration, latency):\nRETRAINING:\nFALLBACK:\nAUDIT LOG:\nCHANGELOG:"
    },
    {
      "title": "Deliverability audit",
      "hint": "email",
      "body": "DOMAIN / IP:\nSENDING STREAMS (marketing / transactional):\nSPF:\nDKIM:\nDMARC (p / sp / rua):\nBIMI:\nWARM-UP PLAN:\nVOLUME BY DAY:\nBOUNCE / COMPLAINT OVER 30 DAYS:\nSPAM RATE:\nSUNSET POLICY:\nDOUBLE OPT-IN:\nONE-CLICK UNSUBSCRIBE:\nPREFERENCE CENTRE:\nSEED LISTS:\nBLACKLIST MONITORING:\nINCIDENT PLAN:\nNEXT REVIEW:"
    },
    {
      "title": "Lifecycle program brief",
      "hint": "1 page",
      "body": "PROGRAM:\nBUSINESS GOAL:\nSEGMENT / ELIGIBLE:\nSTAGE / TRIGGER:\nCHURN REASON / BARRIER:\nACTION (NBA):\nOFFER (NBO):\nCHANNEL / FALLBACK:\nFREQUENCY / PRESSURE BUDGET:\nSTOP RULES:\nPRIMARY METRIC:\nGUARDRAILS:\nHOLDOUT / DESIGN:\nEXPECTED INCREMENTAL EFFECT:\nECONOMICS (cost / margin / payback):\nRISKS:\nOWNER:\nLAUNCH DATE:"
    }
  ],
  "practice": {
    "models": {
      "subscription": {
        "name": "B2C subscription",
        "focus": "retention, renewal and expansion",
        "segment": "paying customers with different time to renewal; new and at-risk separately",
        "channels": "email + in-app + push; WhatsApp for high-value",
        "metric": "renewal rate, NRR, 60-day churn",
        "risk": "a renewal discount teaches customers to wait for a promo"
      },
      "ecommerce": {
        "name": "E-commerce",
        "focus": "frequency, cart and repeat purchase",
        "segment": "RFM + category + recency; abandoned cart separately",
        "channels": "email + push + SMS for time-sensitive",
        "metric": "repeat rate, AOV, contribution per eligible",
        "risk": "excessive frequency accelerates unsubscribes and refunds"
      },
      "edtech": {
        "name": "EdTech / learning",
        "focus": "activation, habit and return after a break",
        "segment": "progress, attendance, learning goal, drop-off risk",
        "channels": "email + in-app + WhatsApp + human assist",
        "metric": "activation, course completion, renewal",
        "risk": "communication does not replace the quality of schedule and support"
      },
      "saas": {
        "name": "B2B SaaS",
        "focus": "activation, seat expansion and renewal",
        "segment": "account + role + usage; admin and end-user separately",
        "channels": "email + in-app + human; WhatsApp only with consent",
        "metric": "activation, NRR, seat expansion",
        "risk": "one contact per account without accounting for roles"
      },
      "marketplace": {
        "name": "Marketplace",
        "focus": "first deal, repeat and supply/demand balance",
        "segment": "market side, category, geo, frequency",
        "channels": "push + email + in-app; SMS as fallback",
        "metric": "first transaction, repeat, take rate",
        "risk": "discounts destroy the platform's value"
      }
    },
    "goals": {
      "activation": {
        "name": "Activation",
        "focus": "a fast first result and time to value",
        "offer": "quick first result, onboarding, human help",
        "sequence": "welcome → quick win → proof → nudge",
        "metric": "activation rate, time-to-first-value",
        "guard": "unsubscribe, support load"
      },
      "retention": {
        "name": "Retention",
        "focus": "preventing churn and renewal",
        "offer": "value, pause/downgrade, human assist; discount is the last lever",
        "sequence": "value reminder → barrier diagnosis → assist → last nudge",
        "metric": "renewal / 60-day retention",
        "guard": "discount depth, refund, margin"
      },
      "expansion": {
        "name": "Expansion",
        "focus": "ARPU growth inside the base",
        "offer": "annual plan, bundle, cross-sell for the job",
        "sequence": "proof → usage insight → offer → comparison",
        "metric": "ARPU, expansion MRR, NRR",
        "guard": "30-day churn, refund, support load"
      },
      "winback": {
        "name": "Win-back",
        "focus": "bringing churned customers back with relevant terms",
        "offer": "a new start, changed terms, the churn reason",
        "sequence": "reason survey → new value → offer → sunset",
        "metric": "return rate, 90-day retained contribution",
        "guard": "incentive cost, repeat churn"
      },
      "efficiency": {
        "name": "Efficiency",
        "focus": "lower cost per touch without losing reach",
        "offer": "fewer touches, better targeting, higher relevance",
        "sequence": "audit → suppression → frequency cap → holdout",
        "metric": "contribution per 1k eligible, cost per conversion",
        "guard": "reach, retention, complaint"
      }
    },
    "constraints": {
      "data": {
        "name": "Low data maturity",
        "risk": "segments on dirty events; identity and event contract first",
        "channel": "email + in-app, without complex real-time orchestration"
      },
      "team": {
        "name": "Small team",
        "risk": "no capacity for 10 scenarios; choose 1–2 and automate",
        "channel": "email + in-app; human assist only for high-value"
      },
      "churn": {
        "name": "High churn",
        "risk": "do not treat a product problem with communication",
        "channel": "human assist + pause/downgrade; email for diagnosis"
      },
      "arpu": {
        "name": "Low ARPU",
        "risk": "expensive channels and incentives eat margin",
        "channel": "email + push; SMS/WhatsApp only for high-value"
      },
      "market": {
        "name": "New market",
        "risk": "no local proof and consent practices",
        "channel": "email + in-app; local WhatsApp after a policy check"
      }
    },
    "rubric": [
      {
        "id": "problem",
        "label": "Problem and context",
        "hint": "what is broken, for whom and why now"
      },
      {
        "id": "segment",
        "label": "Segment and barrier",
        "hint": "a specific segment and cause, not 'all customers'"
      },
      {
        "id": "mechanics",
        "label": "Mechanics and offer",
        "hint": "what exactly we change and why it should work"
      },
      {
        "id": "economics",
        "label": "Economics and incremental value",
        "hint": "contribution, cost per touch, break-even"
      },
      {
        "id": "measurement",
        "label": "Measurement and holdout",
        "hint": "primary metric, holdout, SRM check plan"
      },
      {
        "id": "guardrails",
        "label": "Guardrails and stop rules",
        "hint": "unsubscribes, complaints, refunds, discount depth"
      },
      {
        "id": "consent",
        "label": "Data and consent",
        "hint": "addressable base, consents, suppression"
      },
      {
        "id": "ethics",
        "label": "Ethics and governance",
        "hint": "transparency, reversibility, no dark patterns"
      },
      {
        "id": "plan",
        "label": "90-day plan",
        "hint": "first steps, owners, timelines"
      }
    ]
  }
};
