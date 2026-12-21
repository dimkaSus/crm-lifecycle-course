/* Course modules (part 1 of 4): metrics, goals, stack.
   Module numbers are assigned at runtime from TRACKS in app.js; never hardcode them here. */
window.COURSE_MODULES = (window.COURSE_MODULES || []).concat([

{
  id: "metrics",
  short: "Метрики",
  title: "Метрики и экономика удержания",
  lead: "Retention, NCR, return rate, ARPU и конверсии воронки — не набор красивых чисел, а система контрактов. В этом модуле мы фиксируем знаменатели, разводим похожие метрики и собираем из них управляемую экономику базы.",
  duration: 55,
  reviewedAt: "2026-12-20",
  level: "Advanced",
  tags: ["Retention", "NCR", "ARPU", "Unit economics"],
  takeaways: [
    "Любая метрика — это контракт: вопрос, формула, зерно, знаменатель, окно, исключения, владелец и источник.",
    "NCR расшифровывается по-разному: net churn rate и net customer retention. В части компаний это net churn rate — фиксируйте знак и базу.",
    "Return rate — тоже омоним: реактивация, возврат денег и возврат товара считаются разными формулами.",
    "ARPU без определения базы и типа выручки не сравним между периодами и командами.",
    "Конверсии воронки считаются от eligible, а не от opens: открытия искажены Apple MPP и превью-ботами."
  ],
  content: `
<p class="lead">Метрика становится управленческой только тогда, когда два аналитика, взявшие её независимо, получают одно и то же число. Всё остальное — декоративный дашборд. Начнём с контракта, затем разберём пять групп метрик, которые чаще всего ломают отчётность.</p>

<h2 id="contract">Контракт метрики: семь обязательных полей</h2>
<p>Прежде чем строить график, зафиксируйте контракт. Он должен лежать рядом с определением в BI-словаре, а не в голове владельца метрики.</p>
<div class="table-wrap"><table>
<thead><tr><th>Поле</th><th>Что фиксируем</th><th>Пример: NCR</th></tr></thead>
<tbody>
<tr><td><b>Вопрос</b></td><td>Какое решение поддерживает метрика</td><td>Насколько быстро мы теряем платящую базу после вычета возвратов</td></tr>
<tr><td><b>Формула</b></td><td>Числитель и знаменатель словами и символами</td><td>(Churned − Returned) / Paid base на начало периода</td></tr>
<tr><td><b>Зерно</b></td><td>Одна строка = кто/что/когда</td><td>Студент-месяц; churn фиксируется в месяце окончания оплаченного периода</td></tr>
<tr><td><b>Окно</b></td><td>Период наблюдения и лаг</td><td>Календарный месяц; 30-дневный порог churn; данные закрываются на 5-й день</td></tr>
<tr><td><b>Исключения</b></td><td>Кого/что не считаем</td><td>Тестовые аккаунты, сотрудники, мигранты с искажёнными возвратами</td></tr>
<tr><td><b>Источник</b></td><td>Таблица, витрина, версия</td><td><code>kpi_user_month</code>, поле <code>status</code>, версия dbt-модели</td></tr>
<tr><td><b>Владелец</b></td><td>Кто отвечает за число и изменения</td><td>CRM Analytics Lead; изменение — через PR и запись в changelog</td></tr>
</tbody></table></div>

<div class="callout trap"><div class="cl">Ловушка</div><p>«Retention вырос» без указания типа retention — это не факт, а приглашение к спору. Gross logo, net logo, gross revenue и net revenue могут двигаться в разные стороны в одном месяце.</p></div>

<h2 id="retention">Retention: четыре разных числа</h2>
<p>Слово «retention» описывает как минимум четыре конструкции. Они отвечают на разные вопросы и не взаимозаменяемы.</p>
<div class="table-wrap"><table>
<thead><tr><th>Метрика</th><th>Формула</th><th>Что отвечает</th><th>Где ломается</th></tr></thead>
<tbody>
<tr><td><b>Gross logo retention</b></td><td>(Начало − Churned) / Начало</td><td>Сколько клиентов осталось без учёта возвратов</td><td>Возвраты и реактивации не видны; база «стареет»</td></tr>
<tr><td><b>Net logo retention</b></td><td>(Начало − Churned + Returned) / Начало</td><td>Сколько клиентов осталось с учётом win-back</td><td>Может превысить 100%; маскирует качество удержания</td></tr>
<tr><td><b>GRR</b></td><td>(Начальный MRR − Churn − Contraction) / Начальный MRR</td><td>Сколько выручки сохранилось без expansion</td><td>Смешивает downgrade и полный уход</td></tr>
<tr><td><b>NRR</b></td><td>(Начальный MRR − Churn − Contraction + Expansion) / Начальный MRR</td><td>Сколько выручки сохранилось с ростом внутри базы</td><td>Рост NRR может скрывать высокий logo churn</td></tr>
</tbody></table></div>
<p>Для подписочного бизнеса смотрите пару <b>logo retention + NRR</b>. Логотипы показывают, какая часть клиентов осталась; NRR — сколько денег осталось и выросло. Одно без другого даёт неполную картину: можно иметь NRR 105% при потере 30% клиентов, если оставшиеся много докупают.</p>
<div class="formula"><span class="fl">Дисконтированная ценность когорты</span>LTV<sub>cohort</sub> = &sum;<sub>t=0..T</sub> [ ARPU<sub>t</sub> &times; GrossMargin<sub>t</sub> &times; Survival<sub>t</sub> / (1 + d)<sup>t</sup> ] &minus; CAC</div>
<p>Выражение <code>ARPU / churn</code> — удобное приближение, а не истина: оно предполагает постоянный churn и бесконечный горизонт. Для реальных решений считайте сумму по когорте с дисконтированием и отсечкой.</p>

<h2 id="ncr">NCR: сначала договоритесь о знаке</h2>
<p>В индустрии NCR чаще всего означает <b>Net Customer Retention</b> — долю клиентов, оставшихся после ухода и возвратов. В операционной отчётности части компаний та же аббревиатура используется для <b>Net Churn Rate</b>: (churn − returned) / база. Это не косметическая разница: 6% NCR в одном контуре означает «потеряли 6%», в другом — «сохранили 94%».</p>
<div class="formula"><span class="fl">Две несовместимые расшифровки</span><b>NCR как net churn:</b> (Churned &minus; Returned) / Base<sub>start</sub><br><b>NCR как net retention:</b> (Base<sub>start</sub> &minus; Churned + Returned) / Base<sub>start</sub><br><span class="cm">Сумма двух величин = 100%, если база и окно совпадают.</span></div>
<p>Пример: база 1 000, ушло 80, вернулось 20. Gross churn = 8,0%, net churn = 6,0%, gross retention = 92,0%, net retention = 94,0%. Если в отчёте стоит «NCR 6,0%» без расшифровки, невозможно понять, это хорошая новость или плохая.</p>
<div class="callout note"><div class="cl">Правило</div><p>В названии метрики всегда указывайте направление: <b>NCR (net churn)</b> или <b>NCR (net retention)</b>. В комментарии к дашборду — формулу и базу. Знак не должен зависеть от того, кто открыл отчёт.</p></div>

<h2 id="return">Return rate: три разных явления</h2>
<div class="table-wrap"><table>
<thead><tr><th>Контекст</th><th>Что считают</th><th>Формула</th><th>Управленческий смысл</th></tr></thead>
<tbody>
<tr><td><b>Подписка / EdTech</b></td><td>Реактивация после churn</td><td>Returned / Churned (или / Base)</td><td>Качество win-back и причина ухода</td></tr>
<tr><td><b>Платежи</b></td><td>Возвраты денег / chargeback</td><td>Refunded revenue / Gross revenue</td><td>Качество продукта, биллинга, обещаний</td></tr>
<tr><td><b>E-commerce</b></td><td>Возврат товара</td><td>Returned orders / Delivered orders</td><td>Fit, размер, описание, логистика</td></tr>
</tbody></table></div>
<p>Пример: 80 ушедших, 20 вернулись. Return rate = 25% от ушедших или 2% от базы в 1 000 — это разные числа, и оба могут быть полезны, если знаменатель назван.</p>
<p>В подписке return rate полезен только вместе с причиной и окном: вернулся на 3-й день после отмены или через 90 дней — это разные сценарии. Считайте <b>return rate по когорте ушедших</b> и отдельно <b>return rate по каналу win-back</b>, иначе агрегат будет смешивать органическое возвращение с промо-реактивацией.</p>

<h2 id="arpu">ARPU: знаменатель важнее числителя</h2>
<div class="formula"><span class="fl">Базовые определения</span>ARPU = Revenue / Average paying base<br>ARPPU = Revenue / Average paying users (только платящие)<br>Average base = (Base<sub>start</sub> + Base<sub>end</sub>) / 2 <span class="cm">или</span> среднее по дням</div>
<p>Пример: 1 000 клиентов, $30 000 выручки → ARPU $30. Если платящих только 600, ARPPU = $50. Сравнивать $30 и $50 нельзя — это разные метрики.</p>
<p>Три вопроса, без которых ARPU не сравним:</p>
<ul>
<li><b>Какая выручка?</b> Gross, net of refunds, accrual, cash, с НДС или без, в какой валюте и по какому курсу.</li>
<li><b>Какая база?</b> Все зарегистрированные, активные, платящие, paid_end, среднее за период или среднее по дням. Для подписки честнее среднее по дням, а не (начало + конец) / 2.</li>
<li><b>Кого исключили?</b> B2B-аккаунты, сотрудники, тесты, бесплатные триалы, мигранты.</li>
</ul>
<div class="callout trap"><div class="cl">Ловушка</div><p>ARPU растёт, а бизнес падает: числитель держится на upsell, знаменатель сжимается из-за churn. Всегда смотрите ARPU вместе с абсолютной выручкой, числом платящих и churn. Рост ARPU при падении базы — не обязательно хорошая новость.</p></div>

<h2 id="funnel">Funnel conversions: от eligible, а не от opens</h2>
<p>В CRM воронка почти всегда начинается не с «отправлено», а с <b>eligible</b> — клиентов, которым мы имели право и возможность отправить сообщение. Это ключевой знаменатель для сравнения кампаний и каналов.</p>
<div class="table-wrap"><table>
<thead><tr><th>Шаг</th><th>Значение</th><th>Step conversion</th><th>От eligible</th></tr></thead>
<tbody>
<tr><td>Eligible (consent + reachable + not suppressed)</td><td>1 000 000</td><td>—</td><td>100,0%</td></tr>
<tr><td>Delivered</td><td>970 000</td><td>97,0%</td><td>97,0%</td></tr>
<tr><td>Opened (включая MPP и ботов)</td><td>310 000</td><td>32,0%</td><td>31,0%</td></tr>
<tr><td>Clicked</td><td>24 000</td><td>7,7% от opens</td><td>2,4%</td></tr>
<tr><td>Session / landing</td><td>7 200</td><td>30,0% от clicks</td><td>0,72%</td></tr>
<tr><td>Purchase</td><td>1 150</td><td>16,0% от sessions</td><td>0,115%</td></tr>
</tbody></table></div>
<div class="funnel-mini">
  <div class="funnel-row"><span>Eligible</span><div class="funnel-track"><i style="width:100%"></i></div><span><b>1 000 000</b> · 100%</span></div>
  <div class="funnel-row"><span>Delivered</span><div class="funnel-track"><i style="width:97%"></i></div><span><b>970 000</b> · 97,0%</span></div>
  <div class="funnel-row"><span>Opened</span><div class="funnel-track"><i style="width:31%;background:var(--em-2)"></i></div><span><b>310 000</b> · 31,0%</span></div>
  <div class="funnel-row"><span>Clicked</span><div class="funnel-track"><i style="width:2.4%;background:var(--amber)"></i></div><span><b>24 000</b> · 2,4%</span></div>
  <div class="funnel-row"><span>Session</span><div class="funnel-track"><i style="width:0.72%;background:var(--blue)"></i></div><span><b>7 200</b> · 0,72%</span></div>
  <div class="funnel-row"><span>Purchase</span><div class="funnel-track"><i style="width:0.115%;background:var(--coral);min-width:2px"></i></div><span><b>1 150</b> · 0,115%</span></div>
</div>
<p class="small" style="margin-top:-6px">Ширина полосы — доля от eligible, а не от предыдущего шага. Справа — абсолютное число и end-to-end доля.</p>
<p>Три правила:</p>
<ul>
<li><b>Open rate</b> — диагностический, не целевой показатель. Apple Mail Privacy Protection prefetch-ит пиксели, корпоративные сканеры открывают письма, а часть клиентов читает превью. Сравнивайте клики и конверсии, а не открытия.</li>
<li><b>CTOR</b> (click-to-open) полезен для креатива, но не для сравнения каналов: у push нет «open», у WhatsApp — свойство прочитанности, у SMS — доставка.</li>
<li><b>End-to-end conversion</b> считается от eligible до покупки, а не произведением округлённых step rates. Округления дают ложную точность.</li>
</ul>
<div class="formula"><span class="fl">Пример декомпозиции</span>Revenue = Eligible &times; DeliveredRate &times; ClickRate &times; SessionRate &times; PurchaseRate &times; AOV<br><span class="cm">Каждый множитель — отдельная гипотеза и отдельный владелец.</span></div>

<h2 id="ltv">LTV, payback и маржинальность</h2>
<p>LTV должен считаться в <b>contribution margin</b>, а не в выручке. Иначе вы сравниваете CAC с деньгами, которых у вас никогда не было. Для подписки базовая формула:</p>
<div class="formula"><span class="fl">Упрощённый LTV</span>LTV = ARPU &times; GrossMargin &times; Lifetime<br>Lifetime &asymp; 1 / MonthlyChurn <span class="cm">только при постоянном churn</span><br>Payback (мес.) = CAC / (ARPU &times; GrossMargin)</div>
<p>Если churn 5% в месяц, наивный lifetime = 20 месяцев. Но реальная кривая удержания не экспоненциальна: первые месяцы жёстче, дальше остаётся ядро. Поэтому LTV по когорте почти всегда отличается от формулы. Для решений используйте <b>cohort LTV</b> и <b>payback по когорте</b>, а формулу — только для быстрой прикидки.</p>

<h2 id="tree">Дерево метрик: одна идентичность</h2>
<pre><code>Revenue
├── Active paying base
│   ├── New paying
│   ├── Retained
│   ├── Returned (win-back)
│   └── − Churned
└── ARPU
    ├── Price / plan mix
    ├── Expansion (upsell, cross-sell)
    ├── Contraction (downgrade)
    └── Discounts / refunds

Contribution = Revenue × Gross margin − Service cost − Incentives
</code></pre>
<p>Дерево нужно не для красоты, а для проверки гипотез: если Revenue вырос, какой именно узел сработал? Если ARPU вырос, это цена, микс или expansion? Если база выросла, это new, return или замедление churn? Без декомпозиции рост нельзя воспроизвести.</p>

<h2 id="guardrails">Goodhart и guardrails</h2>
<p>Любая метрика, ставшая целью, начинает искажаться. Для CRM типичны четыре искажения:</p>
<ul>
<li><b>Open rate</b> — оптимизация темы письма в ущерб клику и покупке.</li>
<li><b>Conversion per send</b> — отправка только «горячим», чтобы не портить знаменатель; охват падает, incremental revenue тоже.</li>
<li><b>Retention</b> — удержание любой ценой: скидки, паузы, бесплатные продления; страдает маржа.</li>
<li><b>ARPU</b> — агрессивный upsell, который повышает выручку сейчас и churn через 60 дней.</li>
</ul>
<p>К каждой основной метрике добавьте 1–2 guardrail: refund rate, complaint rate, unsubscribe, 60-дневный churn, contribution margin, frequency pressure. Guardrail не должен улучшаться за счёт основной метрики.</p>

<div data-lab="unit-economics"></div>

<h2 id="case">Разбор: retention упал на 2 п.п.</h2>
<p>Типичная реакция — запустить win-back. Но прежде чем тратить бюджет, проверьте пять слоёв:</p>
<ol>
<li><b>Определение.</b> Не поменяли ли базу, окно или учёт возвратов? Половина «падений» — методологические.</li>
<li><b>Микс.</b> Не выросла ли доля нового канала или региона с объективно более низким retention? Это композиция, а не деградация.</li>
<li><b>Когорты.</b> Падение во всех когортах или только в одной? Если только в одной — ищите изменение продукта, цены или онбординга.</li>
<li><b>Продукт.</b> Изменились ли usage, качество, расписание, поддержка? CRM не компенсирует продуктовую проблему.</li>
<li><b>Сезонность.</b> Сравните с аналогичным периодом и с контрольной группой, а не только с прошлым месяцем.</li>
</ol>
<div class="callout practice"><div class="cl">Практика</div><p>Сначала постройте <b>waterfall</b>: сколько падения объясняется миксом, сколько — поведением внутри когорт, сколько — определением. Только остаток — кандидат на CRM-вмешательство.</p></div>

<h2 id="checklist">Чек-лист модуля</h2>
<ul>
<li>У каждой метрики есть контракт: формула, зерно, база, окно, исключения, владелец.</li>
<li>NCR расшифрован: net churn или net retention; знак указан.</li>
<li>Return rate определён как реактивация, refund или товарный возврат.</li>
<li>ARPU считается от корректной базы и типа выручки; рядом — абсолютная выручка и churn.</li>
<li>Конверсии считаются от eligible; open rate не используется как цель.</li>
<li>LTV — в contribution margin; payback — по когорте.</li>
<li>У основной метрики есть guardrails.</li>
</ul>
`,
  caseHtml: `<h2 id="minicase">Кейс: «ARPU вырос, а выручка упала»</h2>
<p>Курс: 50 000 платящих клиентов, ARPU 1 200 ₽. За месяц ушло 4 000 клиентов, вернулось после паузы 500. ARPU вырос до 1 248 ₽ (+4%). В отчёте для руководства написано: «ARPU +4%, retention 93% — база здорова».</p>
<p>Фактически выручка за месяц снизилась: 50 000 × 1 200 = 60,0 млн ₽ в начале периода против 46 500 × 1 248 = 58,0 млн ₽ в конце.</p>
<div class="case-q"><b>Вопрос.</b> Какие определения метрик скрывает строка «retention 93%» и какая часть падения выручки объясняется базой, а не ценой?</div>
<details class="case-answer"><summary><span class="case-open-txt">Показать разбор</span><span class="case-close-txt">Скрыть разбор</span></summary><div class="case-body">
<p>«Retention 93%» здесь — это net customer retention: (50 000 − 4 000 + 500) / 50 000. Тот же поток, посчитанный как net churn rate, даёт (4 000 − 500) / 50 000 = 7,0%. Одна и та же ситуация читается как «сохранили 93%» или «потеряли 7%» — и в отчёте не сказано, какой знак и какая база использованы.</p>
<p>ARPU — отношение выручки к базе. Знаменатель сократился на 7,0%, цена выросла на 4%, поэтому ARPU вырос, а выручка упала: 0,93 × 1,04 = 0,967, то есть −3,3%. ARPU не может быть KPI роста: он растёт ровно тогда, когда база сжимается быстрее, чем падает цена.</p>
<p><b>Вывод.</b> В контракте метрики фиксируйте NCR от базы на начало периода, абсолютную выручку и ARPU только вместе с размером базы. Отчёт «retention 93%» без расшифровки — пример того, как одно число скрывает потерю 3 500 клиентов.</p>
</div></details>
<p class="case-src">Синтетический пример: числа условные и не являются бенчмарками.</p>`,

  quiz: [
    {
      q: "В отчёте указано: «NCR = 6,0%». Что нужно уточнить в первую очередь?",
      options: [
        "Это net churn rate или net customer retention, и какая база в знаменателе",
        "Какая используется валюта",
        "Сколько писем было отправлено",
        "Какой канал дал возвраты"
      ],
      answer: 0,
      explanation: "Одна и та же аббревиатура может означать потерю 6% или сохранение 94%. Без расшифровки и базы число не интерпретируется."
    },
    {
      q: "ARPU вырос на 8%, платящая база упала на 12%, выручка упала на 4%. Что вероятнее?",
      options: [
        "Рост ARPU маскирует сжатие базы; нужно смотреть абсолютную выручку и churn",
        "Бизнес стал эффективнее, можно масштабировать",
        "Это ошибка данных, ARPU не может расти при падении базы",
        "Нужно срочно повысить цены ещё раз"
      ],
      answer: 0,
      explanation: "ARPU — отношение. При сжатии знаменателя он может расти даже при падении выручки. Решение принимается по паре метрик, а не по одной."
    },
    {
      q: "Почему open rate нельзя использовать как основной KPI email-кампании?",
      options: [
        "Его искажают Apple MPP, превью-боты и корпоративные сканеры; он не равен прочтению",
        "Он всегда ниже click rate",
        "Он не считается почтовыми провайдерами",
        "Он не влияет на доставляемость"
      ],
      answer: 0,
      explanation: "Open rate — диагностический сигнал, а не измерение внимания. Для решений нужны клики, сессии, конверсии и incremental revenue."
    },
    {
      q: "Что честнее для LTV в подписочном бизнесе?",
      options: [
        "Сумма дисконтированной contribution margin по когорте с реальной кривой удержания",
        "Выручка за первый месяц, умноженная на 12",
        "ARPU, делённый на CAC",
        "Общая выручка, делённая на всех зарегистрированных"
      ],
      answer: 0,
      explanation: "LTV должен учитывать маржу, реальное удержание и дисконтирование. Формула ARPU/churn — только грубая прикидка."
    },
{
      q: "Что означает «зерно» (grain) метрики?",
      options: ["Уровень, на котором одна строка данных соответствует одному объекту: клиенту, заказу или дню", "Размер выборки для расчёта", "Частота обновления дашборда", "Единица валюты отчёта"],
      answer: 0,
      explanation: "Зерно задаёт, от чего считается метрика. Если смешать зерно клиента и зерно заказа, суммы и средние перестают сходиться."
    },
{
      q: "База 20 000 клиентов, net churn rate 4%. Сколько платящих клиентов потеряно за период?",
      options: ["80", "400", "800", "4 000"],
      answer: 1,
      explanation: "Net churn rate — доля чистой потери от базы на начало периода: 20 000 × 0,04 = 400 клиентов. Возвраты уже учтены в ставке."
    },
{
      q: "CAC 36 000 ₽, месячная contribution margin с клиента 1 200 ₽. Через сколько месяцев окупится клиент?",
      options: ["12", "18", "30", "36"],
      answer: 2,
      explanation: "Payback = CAC / месячная contribution = 36 000 / 1 200 = 30 месяцев. Если клиент живёт меньше, привлечение убыточно."
    },
{
      q: "Почему LTV = ARPU / churn — грубая прикидка, а не метрика?",
      options: ["Формула не учитывает маржу, дисконтирование и то, что удержание меняется по месяцам", "Потому что ARPU всегда завышен", "Потому что churn считается только для email", "Потому что LTV нельзя выразить в валюте"],
      answer: 0,
      explanation: "LTV — дисконтированная contribution margin по когорте. Формула ARPU / churn игнорирует маржу, дисконт и кривую удержания."
    }
  ]
},

{
  id: "goals",
  short: "Цели",
  title: "Цели и задачи CRM-маркетинга",
  lead: "CRM — не фабрика рассылок, а система управления жизненным циклом и экономикой базы. Здесь мы переводим бизнес-цель в lifecycle-стратегию, программы и измеримые обязательства.",
  duration: 60,
  reviewedAt: "2026-12-20",
  level: "Advanced",
  tags: ["Strategy", "Lifecycle", "OKR", "Operating model"],
  takeaways: [
    "У CRM три мандата: выручка, удержание и качество клиентского опыта — плюс cost-to-serve.",
    "Lifecycle-стадии определяются поведением и экономикой, а не произвольными «днями с регистрации».",
    "Цель декомпозируется в программу, программа — в эксперимент, эксперимент — в метрику с guardrail.",
    "Приоритизация без оценки incremental value превращается в список идей, а не в план.",
    "Операционная модель (central vs embedded) определяет скорость и качество исполнения сильнее, чем инструменты."
  ],
  content: `
<p class="lead">CRM-лид отвечает не за «количество кампаний», а за то, как база превращается в предсказуемую выручку и удержание. Это управленческая роль на пересечении P&amp;L, продукта, данных и креатива. Ниже — как собрать её в систему.</p>

<h2 id="mandate">Три мандата и один ограничитель</h2>
<div class="grid-3">
<div class="panel"><div class="k">Мандат 1</div><h4>Выручка</h4><p>Активация, expansion, win-back, частота покупок. CRM влияет на выручку через поведение, а не через «отправку».</p></div>
<div class="panel"><div class="k">Мандат 2</div><h4>Удержание</h4><p>Снижение churn, рост полезной жизни, возврат после ухода. Здесь важна не только кампания, но и продукт.</p></div>
<div class="panel"><div class="k">Мандат 3</div><h4>Опыт</h4><p>Релевантность, частота, прозрачность, consent. Плохой опыт — это будущий churn и рост complaint rate.</p></div>
</div>
<p>Ограничитель — <b>cost-to-serve и маржа</b>. Можно удержать клиента скидкой 40%, но если contribution margin отрицательная, это не успех. Поэтому у каждой программы должны быть не только revenue-цели, но и margin/refund/fatigue guardrails.</p>

<h2 id="value">Где CRM создаёт стоимость</h2>
<p>Пять рычагов, каждый со своей математикой и ограничением:</p>
<div class="table-wrap"><table>
<thead><tr><th>Рычаг</th><th>Механика</th><th>Метрика</th><th>Ограничение</th></tr></thead>
<tbody>
<tr><td><b>Acquisition support</b></td><td>Конверсия лида в первую покупку, onboarding</td><td>Lead → paid, time-to-first-value</td><td>Не компенсирует плохой продукт</td></tr>
<tr><td><b>Activation</b></td><td>Довести до «ага-момента» и первого результата</td><td>Activation rate, D7/D30</td><td>Слишком много шагов = падение</td></tr>
<tr><td><b>Retention</b></td><td>Снизить отток, повысить habit</td><td>Logo retention, churn, NRR</td><td>Скидка удерживает ценой маржи</td></tr>
<tr><td><b>Expansion</b></td><td>Upsell, cross-sell, annual plan</td><td>ARPU, expansion MRR</td><td>Преждевременный upsell ускоряет churn</td></tr>
<tr><td><b>Reactivation</b></td><td>Вернуть ушедших и спящих</td><td>Return rate, win-back ROI</td><td>Низкая база, высокий incentive cost</td></tr>
</tbody></table></div>
<p>Полезно считать <b>цену одного процентного пункта</b>. Пример: база 100 000 платящих, ARPU $30, месячный churn 8%. Один пункт churn — это 1 000 клиентов и $30 000 месячной выручки, около $360 000 годовой выручки без учёта компаундинга. Это помогает выбирать, где вообще стоит тратить силы.</p>
<div class="callout note"><div class="cl">Не путать</div><p>Снижение churn на 1 п.п. и рост retention на 1 п.п. — не одно и то же, если база и возвраты учитываются по-разному. Всегда пересчитывайте в деньги и в incremental margin.</p></div>

<h2 id="bridge">Мост базы: от 100k к 106k</h2>
<p>База меняется не одним «retention-процентом», а потоком: новые, ушедшие, вернувшиеся. Мост помогает увидеть, какой рычаг даёт вклад и кто за него отвечает.</p>
<div class="bridge">
  <div class="bridge-row"><span>Старт базы</span><div class="bridge-track"><i style="width:94.3%"></i></div><b>100 000</b></div>
  <div class="bridge-row"><span>+ New</span><div class="bridge-track"><i style="width:11.3%;background:var(--em-2)"></i></div><b>+12 000</b></div>
  <div class="bridge-row neg"><span>− Churn</span><div class="bridge-track"><i style="width:7.5%"></i></div><b>−8 000</b></div>
  <div class="bridge-row lime"><span>+ Returned</span><div class="bridge-track"><i style="width:1.9%"></i></div><b>+2 000</b></div>
  <div class="bridge-row total"><span>= End base</span><div class="bridge-track"><i style="width:100%"></i></div><b>106 000</b></div>
</div>
<p class="small" style="margin-top:-4px">Ширина полос пропорциональна абсолютному вкладу. Это не waterfall с накоплением, а мост потоков: каждый элемент — отдельная программа, владелец и метрика.</p>

<h2 id="charter">CRM charter: семь вопросов до первой кампании</h2>
<p>Лидер CRM начинает не с календаря рассылок, а с явного контракта с бизнесом. Если мандат размыт, любая приоритизация превращается в политику, а успех — в спор о том, чей атрибуционный отчёт правильный.</p>
<div class="table-wrap"><table>
<thead><tr><th>Вопрос</th><th>Что зафиксировать</th><th>Пример</th></tr></thead>
<tbody>
<tr><td><b>За что отвечаем?</b></td><td>Retention, revenue, contribution, NRR или их комбинация</td><td>90-day retained contribution в SMB</td></tr>
<tr><td><b>Кто владеет P&amp;L?</b></td><td>Бюджет, инцентивы, cost-to-serve, headcount</td><td>CRM-лид владеет бюджетом программ и вендорами</td></tr>
<tr><td><b>Где decision rights?</b></td><td>Что можно менять без согласования: цена, канал, сегмент, частота</td><td>Цена — с продуктом; канал и частота — CRM</td></tr>
<tr><td><b>Какой scope?</b></td><td>Продукты, рынки, сегменты, каналы, transactional vs marketing</td><td>Только платящие B2C, без B2B-аккаунтов</td></tr>
<tr><td><b>Какие данные?</b></td><td>Доступ к витринам, identity, consent, скорость обновления</td><td>Daily profile, hourly events, read-only warehouse</td></tr>
<tr><td><b>Что считается успехом?</b></td><td>Primary metric, guardrails, горизонт, holdout</td><td>Incremental renewal, discount depth, complaint</td></tr>
<tr><td><b>Что вне scope?</b></td><td>Явные non-goals, чтобы не размывать фокус</td><td>Не отвечаем за acquisition-каналы и product pricing</td></tr>
</tbody></table></div>
<div class="callout practice"><div class="cl">Практика</div><p>Согласуйте charter на одной странице и пересматривайте раз в квартал. Если метрика успеха меняется каждую неделю, это не стратегия, а реакция на шум.</p></div>

<h2 id="lifecycle">Lifecycle-стадии без карго-культа</h2>
<p>Стадии нужны для маршрутизации сообщений и бюджета, а не для красивой диаграммы. Определяйте их по поведению и экономике, с явными правилами перехода и приоритетом.</p>
<div class="table-wrap"><table>
<thead><tr><th>Стадия</th><th>Рабочее определение</th><th>Цель</th><th>Метрика выхода</th></tr></thead>
<tbody>
<tr><td><b>New</b></td><td>Регистрация/первый контакт, ещё нет ценности</td><td>Первый результат</td><td>Activation event</td></tr>
<tr><td><b>Activated</b></td><td>Совершил ключевое действие N раз</td><td>Привычка</td><td>2-я и 3-я покупка / регулярное использование</td></tr>
<tr><td><b>Habit</b></td><td>Регулярное использование или повторные покупки</td><td>Удержание и expansion</td><td>Продление / апгрейд</td></tr>
<tr><td><b>At-risk</b></td><td>Сигнал снижения активности или приближение конца периода</td><td>Предотвратить уход</td><td>Продление / возврат активности</td></tr>
<tr><td><b>Churned</b></td><td>Нет оплаты/активности дольше порога</td><td>Понять причину, вернуть</td><td>Reactivation</td></tr>
<tr><td><b>Win-back</b></td><td>Ушедший, но ещё reachable и consent</td><td>Возврат с релевантным оффером</td><td>Повторная покупка</td></tr>
</tbody></table></div>
<div class="flow">
  <div class="flow-step"><div class="n">01</div><b>New</b><small>first value</small></div><div class="flow-arrow">→</div>
  <div class="flow-step"><div class="n">02</div><b>Activated</b><small>aha / 1st result</small></div><div class="flow-arrow">→</div>
  <div class="flow-step"><div class="n">03</div><b>Habit</b><small>repeat / usage</small></div><div class="flow-arrow">→</div>
  <div class="flow-step gate"><div class="n">04</div><b>At-risk</b><small>signal / renewal</small></div><div class="flow-arrow">→</div>
  <div class="flow-step"><div class="n">05</div><b>Churned</b><small>no payment</small></div><div class="flow-arrow">→</div>
  <div class="flow-step"><div class="n">06</div><b>Win-back</b><small>if reachable</small></div>
</div>
<p><b>Приоритет стадий</b> обязателен: клиент не должен одновременно получать onboarding, win-back и upsell. Стройте waterfall: at-risk → churn prevention → win-back → expansion → nurture. Исключения — только по бизнес-правилам.</p>
<div class="callout trap"><div class="cl">Ловушка</div><p>«День 7» — не стадия. Если клиент активировался в день 1, ему не нужно письмо «как всё прошло» в день 7. Стадия — это состояние, а не таймер.</p></div>

<h2 id="okr">От цели к программе: четыре уровня</h2>
<pre><code>Business goal:   +$2.4M contribution за 12 месяцев
Lifecycle goal:  снизить 90-дневный churn с 18% до 15% в сегменте SMB
Program:         «Early warning + human assist» для at-risk SMB
Campaign:        триггер за 14 дней до конца периода + предложение продления
Experiment:      holdout 10%, primary metric = 90-day renewal, guardrail = discount depth
</code></pre>
<div class="goal-map">
  <div class="gm-top"><div class="k">Business goal</div><b>+$2.4M contribution</b><span>12 месяцев · guardrail: средняя скидка ≤8%</span></div>
  <div class="gm-branches">
    <div class="gm-branch"><div class="gm-node"><b>Retention</b><small>churn 18% → 15%</small></div><div class="gm-leaves"><span>At-risk assist</span><span>Onboarding</span><span>Pause plan</span></div></div>
    <div class="gm-branch"><div class="gm-node"><b>Expansion</b><small>NRR 102% → 108%</small></div><div class="gm-leaves"><span>Annual plan</span><span>Bundle</span><span>Seats</span></div></div>
    <div class="gm-branch"><div class="gm-node"><b>Reactivation</b><small>return +2 п.п.</small></div><div class="gm-leaves"><span>Win-back</span><span>New start</span><span>Sunset</span></div></div>
  </div>
</div>
<p>Хорошая цель отвечает на четыре вопроса: <b>кто</b> (сегмент), <b>что</b> (поведение), <b>на сколько</b> (эффект), <b>когда</b> (горизонт). «Улучшить retention» — не цель. «Снизить 90-дневный churn на 3 п.п. в SMB с ARPU выше $200, не увеличивая среднюю скидку выше 8%» — цель.</p>

<h2 id="prioritize">Приоритизация: считайте incremental value</h2>
<div class="formula"><span class="fl">Ожидаемая ценность инициативы</span>EV = Reach &times; IncrementalLift &times; ValuePerConversion &minus; ProgramCost &minus; FatigueCost<br><span class="cm">Reach — eligible, а не вся база. Lift — из эксперимента или консервативной оценки.</span></div>
<p>Impact / Confidence / Effort полезен как быстрый фильтр, но не заменяет расчёт. Если lift неизвестен, начните с обратной задачи: какой минимальный lift нужен, чтобы инициатива окупилась? Если он нереалистичен — не запускайте.</p>
<div class="table-wrap"><table>
<thead><tr><th>Инициатива</th><th>Reach</th><th>Гипотеза lift</th><th>Ценность</th><th>Уверенность</th><th>Приоритет</th></tr></thead>
<tbody>
<tr><td>Onboarding redesign</td><td>12 000/мес</td><td>+6 п.п. activation</td><td>Высокая</td><td>Средняя</td><td>P1</td></tr>
<tr><td>Win-back с 30% скидкой</td><td>8 000</td><td>+2 п.п. return</td><td>Средняя</td><td>Низкая</td><td>P3</td></tr>
<tr><td>At-risk human assist</td><td>1 200</td><td>+8 п.п. renewal</td><td>Высокая</td><td>Высокая</td><td>P1</td></tr>
<tr><td>Новый канал WhatsApp</td><td>40 000</td><td>+1 п.п. CTOR</td><td>Средняя</td><td>Средняя</td><td>P2</td></tr>
</tbody></table></div>

<div data-lab="priority-matrix"></div>

<h2 id="portfolio">Портфель: 70/20/10 и WIP-лимит</h2>
<p>Один удачный сценарий не заменяет портфель. Управляйте тремя горизонтами и ограничивайте количество одновременных инициатив: команда, которая ведёт 12 проектов, обычно не доводит до статистически значимого результата ни один.</p>
<div class="table-wrap"><table>
<thead><tr><th>Горизонт</th><th>Пример</th><th>Доля capacity</th><th>Метрика</th><th>Риск</th></tr></thead>
<tbody>
<tr><td><b>H1 · Улучшение</b></td><td>Onboarding, частота, subject/CTA, suppression</td><td>~70%</td><td>Conversion, cost per eligible</td><td>Локальный максимум</td></tr>
<tr><td><b>H2 · Новое</b></td><td>Новый канал, сегмент, оффер, win-back</td><td>~20%</td><td>Incremental revenue, payback</td><td>Мало мощности, novelty</td></tr>
<tr><td><b>H3 · Инфраструктура</b></td><td>Identity, event contract, CDP, uplift, AI</td><td>~10%</td><td>Match rate, latency, model quality</td><td>Долгий payback</td></tr>
</tbody></table></div>
<p>Доли — пример, не догма. Важнее явно зарезервировать capacity на H2/H3: если 100% команды занято текущими кампаниями, стратегия не начнётся никогда. WIP-лимит на эксперименты — 2–4 одновременно, иначе QA, measurement и внимание размываются.</p>

<h2 id="operating">Операционная модель</h2>
<p>Три типовые модели, каждая с разной скоростью и качеством:</p>
<ul>
<li><b>Central team.</b> CRM-лид, аналитик, дизайнер, CRM-менеджер, инженер. Плюс: стандарты, переиспользование, контроль частоты. Минус: очередь и отрыв от продукта.</li>
<li><b>Embedded pods.</b> CRM-специалист внутри продуктовой команды. Плюс: контекст и скорость. Минус: дубли, конфликтующие коммуникации, разный уровень зрелости.</li>
<li><b>Hub-and-spoke.</b> Центр задаёт данные, инструменты, политику и measurement; споки запускают кампании. Плюс: баланс. Минус: требует сильной governance.</li>
</ul>
<div class="op-model">
  <div class="op-card"><div class="k">Central</div><h4>Один центр</h4><div class="op-mini"><span class="op-node hub">CRM hub</span><span class="op-lines">→</span><span class="op-node">Product A</span><span class="op-node">Product B</span></div><p>Стандарты и переиспользование. Быстро для малой команды, медленно для многих продуктов.</p></div>
  <div class="op-card"><div class="k">Embedded</div><h4>Специалисты в подах</h4><div class="op-mini"><span class="op-node spoke">Pod A</span><span class="op-node spoke">Pod B</span><span class="op-node spoke">Pod C</span></div><p>Контекст и скорость. Риск — дубли, конфликтующие касания и разный уровень качества.</p></div>
  <div class="op-card"><div class="k">Hub-and-spoke</div><h4>Центр + споки</h4><div class="op-mini"><span class="op-node hub">Hub</span><span class="op-lines">↔</span><span class="op-node spoke">Spoke 1</span><span class="op-node spoke">Spoke 2</span></div><p>Баланс: hub задаёт данные, policy, measurement; споки запускают. Нужен сильный governance.</p></div>
</div>
<p>Независимо от модели, зафиксируйте RACI: кто владеет данными, кто — календарём коммуникаций, кто — экспериментом, кто — инцидентом. Без этого при сбое все ищут виноватого, а не причину.</p>

<h2 id="business-case">Как защитить бюджет</h2>
<p>Бизнес-кейс CRM — не «нам нужен новый инструмент», а «какой исход, какая альтернатива, сколько стоит, как измерим и что будет, если не делать». Финансовый язык повышает шансы, что вас услышат.</p>
<div class="table-wrap"><table>
<thead><tr><th>Блок</th><th>Вопрос</th><th>Доказательство</th></tr></thead>
<tbody>
<tr><td><b>Проблема</b></td><td>Где теряется ценность и сколько это стоит?</td><td>Размер базы, churn, ARPU, contribution at risk</td></tr>
<tr><td><b>Альтернативы</b></td><td>Что будет, если не делать? Что дешевле?</td><td>Do nothing, fix product, discount, human assist</td></tr>
<tr><td><b>Эффект</b></td><td>Какой incremental effect и на какой базе?</td><td>Holdout, pilot, conservative lift, CI</td></tr>
<tr><td><b>Стоимость</b></td><td>Люди, вендоры, инцентивы, opportunity cost</td><td>TCO, payback, sensitivity</td></tr>
<tr><td><b>Риск</b></td><td>Что может пойти не так и как это ограничить?</td><td>Guardrails, этапы, kill switch</td></tr>
<tr><td><b>Решение</b></td><td>Что просим и когда пересматриваем?</td><td>Бюджет, owner, decision date</td></tr>
</tbody></table></div>
<div class="callout note"><div class="cl">Язык</div><p>«Кампания дала +12% к конверсии» — слабее, чем «программа дала $180k incremental contribution, payback 2,4 месяца, holdout 10%, guardrails в норме».</p></div>

<h2 id="antipatterns">Анти-паттерны</h2>
<ul>
<li><b>Campaign-first.</b> Сначала выбирают канал и креатив, потом цель и сегмент.</li>
<li><b>Batch-and-blast.</b> Одинаковое сообщение всей базе, потому что «так проще».</li>
<li><b>Discount as default.</b> Скидка заменяет понимание причины churn и разрушает маржу.</li>
<li><b>No holdout.</b> Все получили кампанию, сравнить не с чем, incremental эффект неизвестен.</li>
<li><b>Local maxima.</b> Оптимизация open rate при падении покупок.</li>
<li><b>Data debt.</b> Сегменты строятся на грязных событиях, а кампании — на устаревших профилях.</li>
<li><b>Channel silos.</b> Email, push и in-app конкурируют за внимание клиента без общего frequency cap.</li>
</ul>

<div data-lab="lifecycle"></div>

<h2 id="case">Разбор: скидка как единственный рычаг</h2>
<p>Команда видит churn 10% и запускает win-back со скидкой 30%. Return rate растёт, но через квартал contribution margin падает, а churn возвращается. Что произошло: скидка привлекла чувствительных к цене клиентов, которые уйдут снова, и обучила базу ждать скидку. Правильнее — разделить причины: продуктовая, ценовая, сервисная, ситуативная. Для каждой — свой рычаг: onboarding, pause plan, human assist, downgrade, а скидка — только там, где экономика выдерживает.</p>

<h2 id="checklist">Чек-лист модуля</h2>
<ul>
<li>Цель сформулирована через сегмент, поведение, эффект и горизонт.</li>
<li>У каждой программы есть incremental value и guardrail.</li>
<li>Lifecycle-стадии определены поведением, имеют правила перехода и приоритет.</li>
<li>Есть общий календарь и frequency cap между каналами.</li>
<li>Операционная модель и RACI зафиксированы.</li>
<li>Скидка — не единственный и не дефолтный рычаг.</li>
</ul>
`,
  caseHtml: `<h2 id="minicase">Кейс: win-back, который выполнил цель и потерял деньги</h2>
<p>За месяц ушло 4 800 клиентов. Команда запустила win-back со скидкой 30% и целью «вернуть 25% ушедших». Результат: 1 200 возвратов, цель выполнена. В holdout 10% базы (480 клиентов) скидку не давали — вернулось 18%. Тариф стоит 2 500 ₽, маржа до скидки 65%, после скидки 35%.</p>
<div class="case-q"><b>Вопрос.</b> Программа выполнила цель. Посчитайте эффект на contribution margin и решите, масштабировать её или останавливать.</div>
<details class="case-answer"><summary><span class="case-open-txt">Показать разбор</span><span class="case-close-txt">Скрыть разбор</span></summary><div class="case-body">
<p>В группе кампании вернулось 4 800 × 0,90 × 0,25 = 1 080 клиентов. Contribution с каждого: 2 500 × 0,35 = 875 ₽, итого 945 000 ₽. В holdout вернулось бы 4 800 × 0,18 = 864 клиента без скидки: 2 500 × 0,65 = 1 625 ₽ с каждого, итого 1 404 000 ₽.</p>
<p>Скидка добавила 216 возвратов, но обесценила маржу у всех 1 080, включая тех 864, кто вернулся бы и без неё. Итог: 945 000 против 1 404 000 ₽ — минус 459 000 ₽ на том же потоке ушедших.</p>
<p><b>Вывод.</b> Цель была сформулирована как активность («вернуть 25%»), без сегмента, горизонта и guardrail по contribution. Корректный контракт: вернуть ушедших в сегменте X за 90 дней, прирост измерять против holdout, guardrail — contribution на ушедшего не ниже baseline. По такому контракту программу остановили бы до запуска или пересобрали: без скидки, с персональным оффером для тех, кто реагирует на цену.</p>
</div></details>
<p class="case-src">Синтетический пример: числа условные и не являются бенчмарками.</p>`,

  quiz: [
    {
      q: "Какой набор лучше всего описывает цель CRM-программы?",
      options: [
        "Сегмент, целевое поведение, ожидаемый эффект, горизонт и guardrail",
        "Канал, креатив и дата запуска",
        "Количество писем и open rate",
        "Список идей на квартал"
      ],
      answer: 0,
      explanation: "Цель должна быть проверяемой и привязанной к сегменту, поведению, эффекту и ограничению. Канал и креатив — следствие."
    },
    {
      q: "Почему «день 7 после регистрации» — плохое определение lifecycle-стадии?",
      options: [
        "Стадия — это поведенческое состояние, а таймер не учитывает активацию и контекст",
        "Потому что день 7 слишком рано",
        "Потому что день 7 нельзя посчитать в SQL",
        "Потому что lifecycle-стадии не нужны"
      ],
      answer: 0,
      explanation: "Одинаковый срок у разных клиентов означает разное состояние. Стадия должна определяться действиями и экономикой."
    },
    {
      q: "Что нужно сделать перед запуском win-back со скидкой 30%?",
      options: [
        "Оценить incremental margin, риск каннибализации и причину ухода",
        "Проверить, что скидка больше, чем у конкурентов",
        "Отправить всей базе, чтобы быстрее собрать данные",
        "Увеличить частоту до трёх писем в неделю"
      ],
      answer: 0,
      explanation: "Скидка — дорогой рычаг. Сначала экономика, причина churn и контрольная группа, иначе можно купить возврат ценой маржи."
    },
    {
      q: "Что типично ломается при отсутствии общего frequency cap между каналами?",
      options: [
        "Клиент получает несколько касаний в один день, растут unsubscribe и complaint rate",
        "Падает стоимость отправки",
        "Увеличивается LTV",
        "Улучшается атрибуция"
      ],
      answer: 0,
      explanation: "Каналы конкурируют за одно внимание. Без общего бюджета касаний возникает fatigue и разрушается опыт."
    },
{
      q: "Что фиксирует CRM charter до первой кампании?",
      options: ["Мандат, ответственность за P&L, decision rights, scope и метрики успеха", "Календарь рассылок на квартал", "Список запрещённых слов в письмах", "Шаблон письма для онбординга"],
      answer: 0,
      explanation: "Charter — контракт с бизнесом: за что отвечаем, кто владеет бюджетом, что решаем сами, что вне скоупа и как измеряется успех."
    },
{
      q: "Цель «повысить retention на 5 п.п.» без дополнительных уточнений. Чего не хватает для проверяемости?",
      options: ["Сегмента, горизонта и guardrail", "Названия канала", "Цвета кнопки в письме", "Количества писем в сценарии"],
      answer: 0,
      explanation: "Цель без сегмента, срока и guardrail нельзя проверить: непонятно, у кого считаем, когда и что считается провалом."
    },
{
      q: "Три мандата CRM-функции: выручка, удержание и что ещё?",
      options: ["Опыт клиента", "SEO", "Дизайн бренда", "Юридическая отчётность"],
      answer: 0,
      explanation: "CRM отвечает за выручку через поведение, за удержание и за опыт: релевантность, частоту, прозрачность и consent."
    },
{
      q: "Зачем для цели программы прописывать guardrail заранее?",
      options: ["Чтобы рост метрики не был куплен ценой жалоб, возвратов и маржи, и был критерий остановки", "Чтобы отчёт выглядел полнее", "Чтобы не считать baseline", "Чтобы отказаться от holdout"],
      answer: 0,
      explanation: "Guardrail ограничивает цену победы: если complaint rate или refund растут выше порога, цель не считается достигнутой."
    }
  ]
},

{
  id: "stack",
  short: "Технологии",
  title: "Технические аспекты и настройка",
  lead: "CRM-стек — это цепочка поставки данных и петля обратной связи. Сбой на любом слое выглядит как «плохая кампания», хотя причина — identity, схема события или consent.",
  duration: 75,
  reviewedAt: "2026-12-20",
  level: "Advanced",
  tags: ["MarTech", "Data", "Deliverability", "Consent"],
  takeaways: [
    "Архитектура CRM — это data supply chain: источники → ingestion → identity → profile → decisioning → orchestration → channels → measurement.",
    "Событие без контракта (имя, версия, обязательные поля, идемпотентность) — будущий мусор в сегментах.",
    "Identity resolution — главный источник дублей и «четырёх писем одному клиенту».",
    "Deliverability — это аутентификация, репутация, гигиена и жалобы; одна кампания может испортить домен.",
    "Consent и suppression должны быть техническим enforced-правилом, а не «галочкой в брифе»."
  ],
  content: `
<p class="lead">Технический слой CRM обычно не виден в отчётах, пока не ломается. Тогда выясняется, что сегмент построен на устаревшем событии, push уходит без consent, а один клиент существует в четырёх профилях. Разберём архитектуру и контрольные точки.</p>

<h2 id="architecture">Референсная архитектура</h2>
<p>Девять слоёв, которые должны быть явно спроектированы. Не каждый бизнес нуждается в отдельном продукте на каждом слое, но функция должна существовать.</p>
<pre><code>Sources            web / app / backend / CRM / support / offline
   ↓
Ingestion          SDK, API, webhooks, batch, CDC, streaming
   ↓
Identity           deterministic + probabilistic graph, merge rules
   ↓
Profile            customer 360, consents, subscriptions, scores
   ↓
Decisioning        segments, eligibility, NBA/NBO, arbitration
   ↓
Orchestration      journeys, triggers, waits, frequency caps
   ↓
Channels           email, push, WhatsApp, SMS, in-app, pop-up
   ↓
Measurement        events, exposure, holdouts, attribution, experiments
   ↓
Governance         schema, PII, access, retention, QA, observability</code></pre>
<p>Ключевой принцип: <b>exposure</b> (факт показа/отправки) должен возвращаться в хранилище с тем же идентификатором, что и конверсия. Иначе невозможно ни атрибутировать, ни построить holdout, ни обучить модель.</p>

<div class="arch-map">
  <div class="arch-band"><div class="arch-label">Data plane</div><div class="arch-boxes">
    <div class="arch-box"><b>Sources</b><span>web / app / billing / support</span></div><div class="arch-arrow">→</div>
    <div class="arch-box"><b>Ingestion</b><span>SDK / API / CDC / batch</span></div><div class="arch-arrow">→</div>
    <div class="arch-box"><b>Identity</b><span>graph / merge / unmerge</span></div><div class="arch-arrow">→</div>
    <div class="arch-box"><b>Profile</b><span>360 / consent / scores</span></div>
  </div></div>
  <div class="arch-band"><div class="arch-label">Decision plane</div><div class="arch-boxes">
    <div class="arch-box decision"><b>Segments</b><span>eligible / suppression</span></div><div class="arch-arrow">→</div>
    <div class="arch-box decision"><b>Eligibility</b><span>consent / frequency</span></div><div class="arch-arrow">→</div>
    <div class="arch-box decision"><b>NBA / NBO</b><span>action / offer</span></div><div class="arch-arrow">→</div>
    <div class="arch-box decision"><b>Arbitration</b><span>priority / pressure</span></div>
  </div></div>
  <div class="arch-band"><div class="arch-label">Activation</div><div class="arch-boxes">
    <div class="arch-box activation"><b>Orchestration</b><span>journeys / waits / triggers</span></div><div class="arch-arrow">→</div>
    <div class="arch-box activation"><b>Channels</b><span>email / push / WA / SMS / in-app</span></div>
  </div></div>
  <div class="arch-band"><div class="arch-label">Feedback</div><div class="arch-boxes">
    <div class="arch-box feedback"><b>Exposure</b><span>campaign / variant / eligible</span></div><div class="arch-arrow">→</div>
    <div class="arch-box feedback"><b>Measurement</b><span>conversion / holdout</span></div><div class="arch-arrow">→</div>
    <div class="arch-box feedback"><b>Experiments</b><span>SRM / lift / decision</span></div>
  </div></div>
  <div class="arch-cross"><b>Cross-cutting:</b> schema &amp; data contracts · consent &amp; PII · access &amp; retention · QA &amp; release · observability &amp; incident response</div>
</div>
<p class="small" style="margin-top:-6px">Слои — не обязательно отдельные вендоры. Важна функция и контракт между слоями: что передаётся, с какой задержкой, кто владеет качеством.</p>

<div data-lab="stack"></div>

<h2 id="contracts">Data contracts: кто гарантирует качество</h2>
<p>Контракт — это не документ ради документа. Это соглашение между producer и consumer: какие поля обязательны, с какой задержкой приходят данные, что происходит при нарушении и кто реагирует.</p>
<div class="table-wrap"><table>
<thead><tr><th>Producer</th><th>Событие</th><th>Гарантия</th><th>Владелец</th><th>Алерт</th></tr></thead>
<tbody>
<tr><td>Billing</td><td><code>subscription_renewed</code></td><td>UTC, revenue, currency, plan_id; lag &lt; 5 мин</td><td>Billing team</td><td>Объём −30% или lag &gt; 15 мин</td></tr>
<tr><td>Web</td><td><code>checkout_started</code></td><td>event_id, customer_id, step; lag &lt; 2 мин</td><td>Web team</td><td>Доля событий без customer_id &gt; 3%</td></tr>
<tr><td>App</td><td><code>push_delivered</code></td><td>campaign_id, variant, platform; at-least-once</td><td>Mobile team</td><td>Delivery rate падает &gt; 10%</td></tr>
<tr><td>Support</td><td><code>ticket_created</code></td><td>PII masking, category, SLA</td><td>Support ops</td><td>Всплеск категории</td></tr>
</tbody></table></div>
<div class="callout note"><div class="cl">Принцип</div><p>Если у события нет владельца и SLA, оно рано или поздно станет «данными, которым мы не доверяем». Контракт важнее дашборда: дашборд показывает симптом, контракт предотвращает болезнь.</p></div>

<h2 id="events">Event taxonomy: контракт вместо зоопарка</h2>
<p>Плохая схема событий — это когда <code>purchase</code>, <code>Purchase</code>, <code>order_paid</code> и <code>payment_success</code> означают одно и то же в разных командах. Хорошая схема имеет:</p>
<ul>
<li><b>Единый шаблон имени</b>: <code>object_action</code> в snake_case, версия схемы, владелец.</li>
<li><b>Обязательные поля</b>: <code>event_id</code>, <code>customer_id</code>, <code>occurred_at</code> (UTC), <code>received_at</code>, <code>source</code>, <code>schema_version</code>, <code>consent</code>, <code>currency</code>.</li>
<li><b>Идемпотентность</b>: повторная доставка не должна удваивать покупку. Ключ — <code>event_id</code> + источник.</li>
<li><b>Валидация на входе</b>: обязательные поля, допустимые значения, типы; плохие события — в dead-letter, а не в витрину.</li>
<li><b>Версионирование</b>: изменение схемы не ломает старые дашборды; миграция описана.</li>
</ul>
<pre><code>{
  "event_id": "evt_01J8...",
  "type": "subscription_renewed",
  "schema_version": "2.1",
  "customer_id": "cus_1842",
  "occurred_at": "2026-11-03T09:14:22Z",
  "received_at": "2026-11-03T09:14:25Z",
  "source": "billing",
  "properties": {
    "plan_id": "pro_annual",
    "revenue": 348.00,
    "currency": "USD",
    "payment_method": "card"
  },
  "consent": { "email": true, "push": false }
}</code></pre>
<div class="callout trap"><div class="cl">Ловушка</div><p>Событие <code>purchase</code> без <code>currency</code> и <code>revenue_type</code> (gross/net/refund) через месяц превращается в несводимую выручку. Валюта и тип суммы — обязательные поля, а не «пожелание».</p></div>

<div class="flow">
  <div class="flow-step"><div class="n">01</div><b>Producer</b><small>web / app / billing</small></div><div class="flow-arrow">→</div>
  <div class="flow-step"><div class="n">02</div><b>SDK / API</b><small>event_id, timestamp</small></div><div class="flow-arrow">→</div>
  <div class="flow-step gate"><div class="n">03</div><b>Validation</b><small>schema / required / dedupe</small></div><div class="flow-arrow">→</div>
  <div class="flow-step"><div class="n">04</div><b>Warehouse</b><small>raw → modeled → mart</small></div><div class="flow-arrow">→</div>
  <div class="flow-step"><div class="n">05</div><b>Activation</b><small>segment / trigger / model</small></div>
</div>
<p class="small" style="margin-top:-6px">Валидация — не «nice to have». Плохое событие должно попадать в dead-letter с причиной, а не в витрину, где оно тихо искажает сегмент.</p>

<h2 id="identity">Identity resolution</h2>
<p>В B2C обычно есть несколько идентификаторов: cookie, device_id, email, phone, user_id, external billing_id. Задача — сшить их в один профиль, не склеив разных людей и не разорвав одного.</p>
<div class="table-wrap"><table>
<thead><tr><th>Подход</th><th>Когда работает</th><th>Риск</th></tr></thead>
<tbody>
<tr><td><b>Deterministic</b></td><td>Есть явный ключ: login, email, phone, billing_id</td><td>Один email на разных людей; смена номера</td></tr>
<tr><td><b>Probabilistic</b></td><td>Нет явного ключа, нужен матчинг по комбинации признаков</td><td>False positive → смешение PII и коммуникаций</td></tr>
<tr><td><b>Household / account</b></td><td>B2B или семейная подписка</td><td>Один плательщик — несколько пользователей</td></tr>
</tbody></table></div>
<p>Правила merge должны быть версионированы: что делать при конфликте email, какой профиль primary, можно ли разъединять. Обязательно иметь <b>unmerge</b> и аудит. B2B-иерархия (account → contact → user) проектируется отдельно: кампания на аккаунт и кампания на пользователя — разные единицы.</p>
<div class="callout practice"><div class="cl">Практика</div><p>Постройте отчёт «один клиент — сколько профилей и сколько касаний за 7 дней». Если распределение с длинным хвостом, проблема не в креативе, а в identity и orchestration.</p></div>

<div class="identity-map">
  <div class="id-col"><div class="k">Identifiers</div><div class="id-chips"><span class="id-chip">cookie</span><span class="id-chip">device_id</span><span class="id-chip">email</span><span class="id-chip">phone</span><span class="id-chip">billing_id</span></div></div>
  <div class="id-arrow">→</div>
  <div class="id-col"><div class="k">Match rules</div><h4>Deterministic + probabilistic</h4><p>Явные ключи в приоритете; вероятностный матчинг — только с порогом и аудитом.</p></div>
  <div class="id-arrow">→</div>
  <div class="id-col dark"><div class="k">Profile</div><h4>Customer 360</h4><div class="id-chips"><span class="id-chip">consent</span><span class="id-chip">subscription</span><span class="id-chip">scores</span><span class="id-chip">events</span></div><p style="margin-top:5px">Merge / unmerge, primary id, history.</p></div>
</div>

<h2 id="model">Data model и зерно</h2>
<p>Пять базовых сущностей, которые должны иметь стабильные ключи и историю:</p>
<ul>
<li><b>Customer</b>: идентификаторы, атрибуты, статус, consent, timezone, locale.</li>
<li><b>Event</b>: действие, время, свойства, источник, schema_version.</li>
<li><b>Subscription / order</b>: план, период, сумма, статус, причина окончания.</li>
<li><b>Exposure</b>: campaign_id, variant, channel, timestamp, eligible, delivered.</li>
<li><b>Consent / suppression</b>: канал, статус, источник, дата, proof.</li>
</ul>
<p>Типичная ошибка — считать «активным» клиента по последнему событию, не отделяя <b>event time</b> от <b>processing time</b>. Задержка ingestion в 6 часов меняет сегмент «не заходил 7 дней» и триггер «брошенная корзина». Фиксируйте, по какому времени строится правило.</p>

<h2 id="integrations">Интеграции: latency vs cost</h2>
<div class="table-wrap"><table>
<thead><tr><th>Паттерн</th><th>Latency</th><th>Когда использовать</th><th>Контроль</th></tr></thead>
<tbody>
<tr><td>Batch / SFTP</td><td>Часы–дни</td><td>Справочники, исторические загрузки, отчёты</td><td>Расписание, checksum, идемпотентность</td></tr>
<tr><td>API / request-response</td><td>Секунды</td><td>Профиль, сегмент, отправка</td><td>Rate limit, таймауты, retry</td></tr>
<tr><td>Webhook / event</td><td>Секунды–минуты</td><td>Триггеры, платежи, статусы доставки</td><td>Подпись, retry, DLQ, ordering</td></tr>
<tr><td>Streaming</td><td>Мс–секунды</td><td>Real-time decisioning, anti-fraud</td><td>Exactly-once/at-least-once, backpressure</td></tr>
</tbody></table></div>
<p>Любая интеграция должна иметь <b>dead-letter queue</b>, <b>retry с backoff</b> и <b>алерт на рост ошибок</b>. «Тихо потеряли 2% событий» — худший тип сбоя: цифры выглядят правдоподобно.</p>

<h2 id="buildbuy">Build vs buy: TCO, а не цена лицензии</h2>
<p>Решение «купить CDP» или «собрать на warehouse» — не религиозный спор. Считайте совокупную стоимость: лицензия, интеграция, люди, поддержка, скорость изменений, lock-in и стоимость выхода.</p>
<div class="table-wrap"><table>
<thead><tr><th>Критерий</th><th>Buy / SaaS</th><th>Build / composable</th></tr></thead>
<tbody>
<tr><td>Time-to-value</td><td>Быстро, если процесс стандартный</td><td>Дольше, но точнее под процесс</td></tr>
<tr><td>Integration</td><td>Готовые коннекторы, ограниченная кастомизация</td><td>Полный контроль, выше engineering load</td></tr>
<tr><td>Data ownership</td><td>Зависит от вендора и контракта</td><td>Остаётся у вас</td></tr>
<tr><td>Cost</td><td>Предсказуемая подписка + overage</td><td>Люди, инфраструктура, поддержка</td></tr>
<tr><td>Lock-in</td><td>Экспорт, API, termination</td><td>Низкий, но растёт свой техдолг</td></tr>
</tbody></table></div>

<h2 id="realtime">Batch, micro-batch или streaming</h2>
<p>Real-time — не цель, а стоимость. Выбирайте по бизнес-триггеру: если «брошенная корзина» tolerates 15 минут, micro-batch дешевле и надёжнее streaming.</p>
<div class="table-wrap"><table>
<thead><tr><th>Паттерн</th><th>Latency</th><th>Сложность</th><th>Когда</th></tr></thead>
<tbody>
<tr><td>Batch</td><td>Часы</td><td>Низкая</td><td>Дайджесты, отчёты, исторические когорты</td></tr>
<tr><td>Micro-batch</td><td>5–30 мин</td><td>Средняя</td><td>Триггеры, сегменты, большинство CRM-сценариев</td></tr>
<tr><td>Streaming</td><td>Секунды</td><td>Высокая</td><td>Real-time decisioning, anti-fraud, in-session</td></tr>
</tbody></table></div>

<h2 id="deliverability">Deliverability: репутация как актив</h2>
<p>Доставляемость — не «настройка ESP», а совокупность аутентификации, репутации, гигиены и поведения получателей. Базовый минимум:</p>
<ul>
<li><b>SPF, DKIM, DMARC</b> для домена; DMARC-политика и отчёты; выравнивание доменов.</li>
<li><b>Отдельный отправляющий домен/субдомен</b> для маркетинга и транзакций, чтобы инцидент не убил критичные письма.</li>
<li><b>Warm-up</b> нового IP/домена: постепенный рост объёма, вовлечённые сегменты первыми.</li>
<li><b>Гигиена</b>: hard bounce suppression, validation, double opt-in где уместно, sunset для неактивных.</li>
<li><b>Жалобы</b>: complaint rate держать существенно ниже порогов провайдеров; Gmail/Yahoo требуют one-click unsubscribe для массовых отправителей и следят за spam rate (<a class="cite" href="https://support.google.com/a/answer/81126" target="_blank" rel="noopener noreferrer">Gmail sender guidelines</a> · <a class="cite" href="https://senders.yahooinc.com/best-practices/" target="_blank" rel="noopener noreferrer">Yahoo sender best practices</a>).</li>
<li><b>Контент</b>: не обещать того, чего нет; ссылки на прозрачные страницы; понятный sender name.</li>
</ul>
<div class="callout warn"><div class="cl">Политики меняются</div><p>Требования Gmail, Yahoo, Apple и Meta обновляются. Перед запуском сверяйтесь с актуальными официальными документами провайдеров, а не с прошлогодним чек-листом.</p></div>
<p><b>Apple Mail Privacy Protection</b> искажает open rate, но не клики и не покупки. Стройте диагностику на кликах, доставке, жалобах и конверсиях. Для push и WhatsApp ориентируйтесь на свои платформенные метрики, а не на email-аналоги. Как устроен prefetch: <a class="cite" href="https://support.apple.com/guide/mail/mail-privacy-protection-mlhlp1205/mac" target="_blank" rel="noopener noreferrer">Apple Mail Privacy Protection</a>.</p>

<div class="flow">
  <div class="flow-step"><div class="n">01</div><b>Authenticate</b><small>SPF / DKIM / DMARC</small></div><div class="flow-arrow">→</div>
  <div class="flow-step"><div class="n">02</div><b>Warm-up</b><small>volume + engaged first</small></div><div class="flow-arrow">→</div>
  <div class="flow-step"><div class="n">03</div><b>Send</b><small>throttle / quiet hours</small></div><div class="flow-arrow">→</div>
  <div class="flow-step"><div class="n">04</div><b>Observe</b><small>bounce / complaint / inbox</small></div><div class="flow-arrow">→</div>
  <div class="flow-step"><div class="n">05</div><b>Suppress</b><small>hard bounce / complaint / sunset</small></div><div class="flow-arrow">→</div>
  <div class="flow-step"><div class="n">06</div><b>Reputation</b><small>domain / IP / sender</small></div>
</div>
<p class="small" style="margin-top:-6px">Это петля, а не разовая настройка: репутация — общий актив домена, и инцидент в одном потоке влияет на все остальные.</p>

<h2 id="consent">Consent, privacy и suppression</h2>
<p>Consent — это не только юридический документ. Это техническое правило, которое должно применяться <b>до</b> отправки, на уровне сегмента, оркестратора и канала.</p>
<ul>
<li><b>Канал-специфичность</b>: согласие на email не означает согласие на WhatsApp или SMS.</li>
<li><b>Proof</b>: храните источник, дату, формулировку и версию политики.</li>
<li><b>Preference center</b>: клиент может снизить частоту или выбрать каналы, не отписываясь полностью.</li>
<li><b>Suppression</b>: глобальные и локальные списки, причина, срок, кто снял.</li>
<li><b>Retention</b>: не храните PII дольше необходимого; удаление должно доходить до всех систем.</li>
</ul>
<p>Для GDPR/CCPA важны lawful basis, минимизация, право на доступ/удаление и обработка данных вендорами. Для WhatsApp — отдельная политика Meta и шаблоны; для SMS — локальные правила sender ID и opt-out. Источники: <a class="cite" href="https://eur-lex.europa.eu/eli/reg/2016/679/oj" target="_blank" rel="noopener noreferrer">GDPR, Regulation 2016/679</a> · <a class="cite" href="https://oag.ca.gov/privacy/ccpa" target="_blank" rel="noopener noreferrer">CCPA</a> · <a class="cite" href="https://business.whatsapp.com/policy" target="_blank" rel="noopener noreferrer">WhatsApp Business Policy</a>.</p>

<div class="flow">
  <div class="flow-step"><div class="n">01</div><b>Collect</b><small>channel / purpose / proof</small></div><div class="flow-arrow">→</div>
  <div class="flow-step"><div class="n">02</div><b>Store</b><small>source / date / version</small></div><div class="flow-arrow">→</div>
  <div class="flow-step gate"><div class="n">03</div><b>Eligibility gate</b><small>consent + suppression</small></div><div class="flow-arrow">→</div>
  <div class="flow-step"><div class="n">04</div><b>Send</b><small>only if gate passed</small></div><div class="flow-arrow">→</div>
  <div class="flow-step"><div class="n">05</div><b>Audit</b><small>log / DSAR / deletion</small></div>
</div>
<div class="callout trap"><div class="cl">Инцидент</div><p>Если сообщение ушло без consent, это не «мелкий баг», а инцидент с юридическим и репутационным риском. Нужны остановка, аудит затронутых, уведомление и systemic fix.</p></div>

<h2 id="qa">QA и release-процесс</h2>
<p>Кампания — это релиз. У неё должны быть тестовая среда, seed-лист, проверка рендеринга, ссылки, UTM, динамические fallback, throttling, quiet hours и kill switch.</p>
<div class="table-wrap"><table>
<thead><tr><th>Проверка</th><th>Минимум</th></tr></thead>
<tbody>
<tr><td>Аудитория</td><td>Размер, пересечения, suppression, consent, тестовые аккаунты</td></tr>
<tr><td>Контент</td><td>Динамические поля с fallback, ссылки, alt, dark mode, images-off</td></tr>
<tr><td>Доставка</td><td>Seed-листы, домен, IP, throttling, timezone, quiet hours</td></tr>
<tr><td>Данные</td><td>UTM, campaign_id, variant, exposure, conversion event</td></tr>
<tr><td>Откат</td><td>Kill switch, пауза, повторный запуск, кто принимает решение</td></tr>
</tbody></table></div>

<div class="pipeline">
  <div class="flow-step"><div class="n">01</div><b>Brief</b><small>goal / segment / guardrails</small></div>
  <div class="flow-step"><div class="n">02</div><b>Build</b><small>template / logic / UTM</small></div>
  <div class="flow-step"><div class="n">03</div><b>QA</b><small>seed / links / consent</small></div>
  <div class="flow-step"><div class="n">04</div><b>Throttle</b><small>volume / timezone</small></div>
  <div class="flow-step"><div class="n">05</div><b>Send</b><small>monitor first hour</small></div>
  <div class="flow-step"><div class="n">06</div><b>Monitor</b><small>delivery / complaint / lag</small></div>
  <div class="flow-step gate"><div class="n">07</div><b>Rollback</b><small>kill switch / owner</small></div>
</div>

<h2 id="observability">Observability: что мониторить</h2>
<ul>
<li><b>Event volume и lag</b>: падение потока на 30% — сигнал, а не «тихий день».</li>
<li><b>Identity match rate</b>: доля событий, привязанных к профилю; рост unmatched — проблема SDK.</li>
<li><b>Send / deliver / bounce / complaint</b> по каналу и домену.</li>
<li><b>Pipeline freshness</b>: возраст последней успешной загрузки; сегмент не должен строиться на вчерашних данных, если обещан real-time.</li>
<li><b>Suppression violations</b>: ноль — норма; любой случай — инцидент.</li>
<li><b>Experiment integrity</b>: SRM, доля exposure без варианта, расхождение assignment.</li>
</ul>
<div class="health-grid">
  <div class="health-card"><div class="k">Event lag</div><b>4 мин</b><span>OK · порог 15</span></div>
  <div class="health-card warn"><div class="k">Identity match</div><b>92%</b><span>watch · цель 95</span></div>
  <div class="health-card"><div class="k">Complaint</div><b>0,08%</b><span>OK · порог 0,3</span></div>
  <div class="health-card"><div class="k">Suppression violations</div><b>0</b><span>OK · инцидент при 1</span></div>
</div>
<div class="health-bars" aria-hidden="true"><i style="height:38%"></i><i style="height:52%"></i><i style="height:47%"></i><i style="height:61%"></i><i style="height:74%"></i><i style="height:68%"></i><i style="height:81%"></i><i style="height:66%"></i><i style="height:72%"></i><i style="height:88%"></i><i style="height:91%"></i><i style="height:84%"></i><i style="height:76%"></i><i style="height:69%"></i><i style="height:58%"></i><i style="height:64%"></i><i style="height:71%"></i><i style="height:79%"></i><i style="height:86%"></i><i style="height:93%"></i><i style="height:89%"></i><i style="height:82%"></i><i style="height:75%"></i><i style="height:68%"></i></div>
<p class="small" style="margin-top:4px">Пример панели: у каждого сигнала есть порог, владелец и действие. Дашборд без runbook — просто красивые цифры.</p>
<p>Заведите <b>data contracts</b> между командами: кто производит событие, какие поля гарантирует, с какой задержкой, что происходит при сбое. Контракт важнее дашборда.</p>

<h2 id="security">Безопасность</h2>
<p>PII минимизируйте, доступ — по least privilege, секреты — в vault, логи — без чувствительных полей. Отдельно проверьте вендоров: где хранятся данные, кто имеет доступ, как удаляются, есть ли субпроцессоры. Модели и сегменты не должны превращаться в обходной канал утечки.</p>

<h2 id="runbook">Incident runbook: что делать, когда сломалось</h2>
<p>У каждого типа инцидента должен быть короткий сценарий: симптом → первая проверка → действие → владелец. Без runbook команда тратит первые 30 минут на выяснение, кто виноват.</p>
<div class="table-wrap"><table>
<thead><tr><th>Симптом</th><th>Первая проверка</th><th>Действие</th><th>Владелец</th></tr></thead>
<tbody>
<tr><td>Поток событий упал</td><td>Объём, lag, DLQ, SDK errors</td><td>Остановить отправки на грязных данных, включить fallback</td><td>Data / CRM ops</td></tr>
<tr><td>Клиент получает дубли</td><td>Identity, journey state, frequency cap</td><td>Pause journey, merge, suppress duplicate</td><td>CRM ops</td></tr>
<tr><td>Всплеск жалоб</td><td>Домен, IP, сегмент, контент</td><td>Снизить объём, остановить кампанию, проверить consent</td><td>Deliverability</td></tr>
<tr><td>Сообщение без consent</td><td>Suppression, consent store, version</td><td>Остановить, аудит затронутых, уведомить legal</td><td>CRM lead / legal</td></tr>
</tbody></table></div>

<h2 id="case">Разбор: «клиент получил четыре письма за день»</h2>
<p>Причина почти всегда не в одном баге, а в комбинации: два профиля (email и device), три джорни (onboarding, win-back, promo), отсутствие общего frequency cap и задержка suppression. Лечение: identity merge, единый customer_id в exposure, глобальный pressure budget, приоритет стадий и алерт на аномалию касаний.</p>

<h2 id="checklist">Чек-лист модуля</h2>
<ul>
<li>Схема событий версионирована, обязательные поля и идемпотентность есть.</li>
<li>Identity merge/unmerge описаны и аудируются.</li>
<li>Exposure и конверсия используют один идентификатор.</li>
<li>SPF/DKIM/DMARC настроены; есть warm-up и suppression.</li>
<li>Consent применяется технически до отправки, по каналам.</li>
<li>Есть QA-процесс, kill switch и наблюдаемость.</li>
<li>Data contracts и владельцы слоёв зафиксированы.</li>
</ul>
`,
  caseHtml: `<h2 id="minicase">Кейс: 45 000 писем на подавленные адреса</h2>
<p>Ночью 14 ноября сегмент «не заходил 7 дней» собрали по вчерашнему снапшоту и отправили 500 000 писем. Проверка после инцидента показала: 45 000 адресов уже 30 дней были в suppression-списке по hard bounce и жалобам, но фильтр в выборку не попал. Доставлено 455 000 писем, жалоб 4 000. Прошлый месяц: complaint rate 0,08%, bounce 1,2%.</p>
<div class="case-q"><b>Вопрос.</b> Какие слои стека отказали и что нужно сделать в первые 24 часа?</div>
<details class="case-answer"><summary><span class="case-open-txt">Показать разбор</span><span class="case-close-txt">Скрыть разбор</span></summary><div class="case-body">
<p>Bounce rate 45 000 / 500 000 = 9,0% при обычных 1,2% — это не «удачный сегмент», а сломанный eligibility gate. Complaint rate 4 000 / 455 000 = 0,88% при пороге Gmail и Yahoo 0,3% — почти в три раза выше.</p>
<p>Ошиблись сразу три слоя: снапшот сегмента устарел на сутки; suppression-список не применялся к выборке; eligibility-гейт проверял только consent, но не подавление. Ещё один слой — отсутствие dry-run: тестовая отправка на 1 000 адресов показала бы 9% bounce до рассылки.</p>
<p><b>Вывод.</b> В первые 24 часа: остановить остальные очереди, добавить suppression и validation в сам runtime-гейт перед отправкой, а не в SQL-отчёт; пересчитать complaint rate по домену и проверить его в Postmaster-инструментах; следующие две недели отправлять только вовлечённым сегментам, чтобы восстановить репутацию. В контракте данных зафиксируйте: suppression проверяется в момент отправки, снапшот сегмента не старше 1 часа.</p>
</div></details>
<p class="case-src">Синтетический пример: числа условные и не являются бенчмарками.</p>`,

  quiz: [
    {
      q: "Почему exposure должен храниться с тем же customer_id, что и конверсия?",
      options: [
        "Иначе невозможно корректно измерить инкрементальность и связать кампанию с покупкой",
        "Чтобы уменьшить размер хранилища",
        "Чтобы ускорить отправку писем",
        "Это требование только для push"
      ],
      answer: 0,
      explanation: "Без единого ключа exposure и outcome расходятся, holdout и атрибуция ломаются, а модель учится на неполных данных."
    },
    {
      q: "Что из перечисленного НЕ является надёжным слоем защиты deliverability?",
      options: [
        "Покупка готового списка с высокой открываемостью",
        "SPF/DKIM/DMARC и прогрев домена",
        "Подавление hard bounce и жалоб",
        "Сегментация по вовлечённости и sunset-политика"
      ],
      answer: 0,
      explanation: "Купленный список — прямой путь к жалобам и блокировкам. Репутация строится на согласии, гигиене и предсказуемом поведении."
    },
    {
      q: "Где чаще всего теряется корректность сегмента «не заходил 7 дней»?",
      options: [
        "Смешиваются event time и processing time, а также задержка ingestion",
        "Используется слишком красивый цвет графика",
        "Сегмент строится в SQL, а не в UI",
        "В сегменте слишком мало клиентов"
      ],
      answer: 0,
      explanation: "Задержка загрузки и разные часовые пояса меняют границу окна. Правило должно явно указывать, по какому времени оно считается."
    },
    {
      q: "Что должно происходить при конфликте идентификаторов (два email на один профиль)?",
      options: [
        "Сработать версионированное правило merge с аудитом и возможностью unmerge",
        "Автоматически выбрать первый email",
        "Удалить оба профиля",
        "Отправить письмо на оба адреса"
      ],
      answer: 0,
      explanation: "Merge без правил и аудита создаёт смешение PII и ошибочные коммуникации. Нужны детерминированная политика и возможность отката."
    },
{
      q: "Что такое event contract?",
      options: ["Схема события: поля, типы, владелец, SLA доставки и версия", "Договор с ESP на отправку писем", "Список согласий клиента", "Регламент ответа на инциденты"],
      answer: 0,
      explanation: "Event contract — контракт данных: без него события одного продукта приходят с разными полями и ломают сегменты."
    },
{
      q: "Зачем в событии хранить occurred_at и received_at отдельно?",
      options: ["Разница показывает лаг доставки; поздние события искажают окна и сегменты", "Для красоты логов", "Чтобы удвоить стоимость хранения", "received_at заменяет consent"],
      answer: 0,
      explanation: "occurred_at — когда действие случилось у клиента, received_at — когда событие доехало до хранилища. По разнице ловят задержки и late events."
    },
{
      q: "Письма ушли на suppression-список. Где фильтр suppression должен работать, чтобы инцидент не повторился?",
      options: ["В runtime eligibility gate перед отправкой, а не только в SQL-выгрузке сегмента", "В отчёте после отправки", "В настройках ESP по умолчанию", "В юридическом договоре с вендором"],
      answer: 0,
      explanation: "Suppression, consent и frequency проверяются в момент отправки на уровне гейта. Отчёт или разовая выгрузка не защищают."
    },
{
      q: "Что означает unmerge в управлении идентичностями?",
      options: ["Возможность разорвать ошибочно объединённые профили с аудитом и без потери истории", "Удалить клиента из базы навсегда", "Объединить два email в один профиль", "Отписать клиента от всех каналов"],
      answer: 0,
      explanation: "False positive merge склеивает двух разных людей: PII и коммуникации смешиваются. Нужен обратимый unmerge с журналом."
    }
  ]
}

]);
