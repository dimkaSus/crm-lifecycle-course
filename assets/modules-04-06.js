/* Course modules (part 2 of 4): analytics, segments, channels.
   Module numbers are assigned at runtime from TRACKS in app.js; never hardcode them here. */
window.COURSE_MODULES = (window.COURSE_MODULES || []).concat([

{
  id: "analytics",
  short: "Аналитика",
  title: "Аналитика, эксперименты и контроль",
  lead: "Отчётность отвечает на «что произошло», эксперимент — на «что изменилось бы без нас». Разберём A/B-дизайн, когорты, глобальный и локальный контроль, а также типичные способы обмануть себя.",
  duration: 70,
  reviewedAt: "2026-12-20",
  level: "Advanced",
  tags: ["Experiments", "Cohorts", "Holdout", "Attribution"],
  takeaways: [
    "A/B отвечает на вопрос «какой вариант лучше», holdout — «дал ли канал/программа incremental эффект вообще».",
    "До запуска фиксируются unit randomization, primary metric, MDE, power, guardrails и правило остановки.",
    "p-value — не вероятность того, что гипотеза верна; решение принимается по эффекту, CI и экономике.",
    "Когортный анализ отделяет возраст от календарного периода; без этого тренд легко объяснить миксом.",
    "Attribution — гипотеза о вкладе; инкрементальность — измерение. Иерархия доверия: эксперимент → holdout → MTA → last click."
  ],
  content: `
<p class="lead">В CRM легко получить красивый рост конверсии, который исчезает при честном контроле. Причина — отбор, контаминация и неправильная единица рандомизации. Аналитика здесь нужна не для отчёта, а для решения: запускать, масштабировать, остановить или перепроверить.</p>

<h2 id="layers">Три слоя отчётности</h2>
<div class="table-wrap"><table>
<thead><tr><th>Слой</th><th>Вопрос</th><th>Частота</th><th>Пример</th></tr></thead>
<tbody>
<tr><td><b>Операционный</b></td><td>Всё ли доставлено и корректно?</td><td>Ежедневно / real-time</td><td>Send, deliver, bounce, complaint, lag, suppression violations</td></tr>
<tr><td><b>Тактический</b></td><td>Какая кампания/сегмент/канал работает?</td><td>Еженедельно</td><td>CTR, conversion, revenue per eligible, unsubscribe, holdout lift</td></tr>
<tr><td><b>Стратегический</b></td><td>Меняем ли мы экономику базы?</td><td>Ежемесячно / квартал</td><td>Retention, NRR, LTV/CAC, contribution margin, incremental revenue</td></tr>
</tbody></table></div>
<p>Смешивать слои в одном дашборде — частая ошибка: операционный шум начинает конкурировать со стратегическим сигналом. У каждого слоя свой владелец и свой ритм.</p>

<h2 id="metric-tree">Диагностика через дерево метрик</h2>
<p>Падение выручки раскладывается на компоненты, а не обсуждается целиком:</p>
<pre><code>Revenue = Eligible × Delivered × Click × Session × Purchase × AOV
             ↑          ↑        ↑        ↑          ↑
         consent    reputation  creative  landing   offer/price
         segment    domain      relevance friction  trust
</code></pre>
<p>Для каждого множителя — свой набор гипотез и свой тип вмешательства. Если упал delivered — идите в deliverability, а не в креатив. Если упал click — в релевантность и subject/preheader. Если вырос click, но упал purchase — в landing и offer. Это банально, но 80% «аналитики» заканчивается на общем графике без декомпозиции.</p>

<h2 id="design">A/B: дизайн до запуска</h2>
<p>Эксперимент начинается с решения, а не с кнопки «запустить». Зафиксируйте:</p>
<ul>
<li><b>Гипотезу</b>: «Если мы заменим X на Y для сегмента Z, то метрика M вырастет на δ, потому что механизм…».</li>
<li><b>Единицу рандомизации</b>: клиент, аккаунт, устройство, сессия, регион, время. Для CRM почти всегда клиент, иначе один человек попадёт в оба варианта.</li>
<li><b>Варианты</b>: контроль и treatment; при A/B/n — поправка на множественные сравнения.</li>
<li><b>Primary metric</b>: одна, заранее; остальные — secondary и guardrail.</li>
<li><b>MDE</b>: минимальный эффект, который меняет решение, а не «любой красивый».</li>
<li><b>Power</b>: обычно 80%, alpha 5%, но для рискованных решений — выше.</li>
<li><b>Правило остановки</b>: фиксированный горизонт или sequential-подход; нельзя останавливать «когда стало значимо».</li>
<li><b>Guardrails</b>: refund, complaint, unsubscribe, margin, 60-day churn, support load.</li>
</ul>
<div class="formula"><span class="fl">Размер выборки на вариант (две пропорции)</span>n = (z<sub>1&minus;&alpha;/2</sub> + z<sub>1&minus;&beta;</sub>)<sup>2</sup> &times; [p<sub>1</sub>(1&minus;p<sub>1</sub>) + p<sub>2</sub>(1&minus;p<sub>2</sub>)] / (p<sub>2</sub> &minus; p<sub>1</sub>)<sup>2</sup><br><span class="cm">p<sub>2</sub> = p<sub>1</sub> &times; (1 + относительный MDE)</span></div>
<p>Для маленьких баз и редких событий мощность часто недостаточна. Тогда варианты: увеличить горизонт, объединить сегменты, использовать CUPED для снижения дисперсии, перейти на sequential-дизайн или принять решение по байесовской модели с явными priors. Не «докручивать» p-value.</p>
<div class="callout note"><div class="cl">CUPED</div><p>Если у вас есть pre-period метрика, коррелирующая с outcome, CUPED может заметно снизить дисперсию и требуемую выборку. Это не бесплатно: нужна корректная ковариата, доступная до рандомизации, и проверка, что она не затронута экспериментом.</p></div>

<h2 id="read">Как читать результат</h2>
<p>Три числа важнее p-value: <b>абсолютный эффект</b>, <b>доверительный интервал</b> и <b>экономический смысл</b>. Эффект +0,8 п.п. при CI [−0,2; +1,8] не даёт основания масштабировать. Эффект +0,3 п.п. при CI [+0,1; +0,5] может быть значимым, но не окупать затраты.</p>
<ul>
<li><b>Practical significance</b>: превышает ли нижняя граница CI точку безубыточности.</li>
<li><b>Novelty / primacy</b>: эффект может быть временным; смотрите динамику по неделям.</li>
<li><b>Interference</b>: treatment влияет на контроль (общий бюджет, supply, социальное доказательство). Тогда нужен cluster/switchback.</li>
<li><b>SRM</b>: sample ratio mismatch (например, 50/50 планировали, получили 52/48) — сигнал бага, а не удачи.</li>
<li><b>Multiplicity</b>: чем больше метрик и срезов, тем выше шанс найти «значимое» случайно.</li>
</ul>
<div class="callout trap"><div class="cl">Ловушка</div><p>«p = 0,04, значит гипотеза верна с вероятностью 96%» — неверно. p-value — вероятность увидеть такой или более экстремальный результат при истинной нулевой гипотезе. Вероятность гипотезы требует байесовского подхода и priors.</p></div>

<h2 id="control">Глобальный и локальный контроль</h2>
<p>Это разные инструменты с разными вопросами.</p>
<div class="table-wrap"><table>
<thead><tr><th>Тип</th><th>Что измеряет</th><th>Как устроен</th><th>Когда использовать</th><th>Ограничение</th></tr></thead>
<tbody>
<tr><td><b>Campaign A/B</b></td><td>Какой вариант кампании лучше</td><td>Рандомизация внутри eligible на variant A/B</td><td>Креатив, оффер, канал, частота</td><td>Не отвечает на вопрос «нужна ли кампания вообще»</td></tr>
<tr><td><b>Local holdout</b></td><td>Инкрементальный эффект конкретной программы</td><td>5–20% eligible не получают программу, остальное — treatment</td><td>Запуск новой программы, оценка ROI</td><td>Контроль может получать другие касания; contamination</td></tr>
<tr><td><b>Global holdout</b></td><td>Совокупный эффект CRM-коммуникаций</td><td>Случайные 2–10% базы исключены из всех CRM-касаний на период</td><td>Стратегическая оценка ценности CRM, бюджет</td><td>Дорого; нельзя использовать для тактических решений; требует discipline</td></tr>
<tr><td><b>Matched control</b></td><td>Эффект, когда рандомизация невозможна</td><td>Подбор похожих клиентов/регионов по pre-period</td><td>Гео-запуски, регуляторные ограничения</td><td>Скрытые различия; требует проверки баланса</td></tr>
<tr><td><b>Switchback</b></td><td>Эффект при интерференции</td><td>Чередование treatment/control по времени в регионе</td><td>Marketplace, supply constraints</td><td>Нужен стабильный временной паттерн; мало мощности</td></tr>
</tbody></table></div>
<div class="grid-3">
  <div class="panel"><div class="k">Campaign A/B</div><div class="pop-strip"><i class="t"></i><i class="c"></i><i class="t"></i><i class="c"></i><i class="t"></i><i class="c"></i><i class="t"></i><i class="c"></i><i class="t"></i><i class="c"></i><i class="t"></i><i class="c"></i><i class="t"></i><i class="c"></i><i class="t"></i><i class="c"></i><i class="t"></i><i class="c"></i><i class="t"></i><i class="c"></i></div><p>Рандомизация внутри eligible. Отвечает: какой вариант лучше. Не отвечает: нужна ли кампания вообще.</p></div>
  <div class="panel"><div class="k">Local holdout</div><div class="pop-strip"><i class="t"></i><i class="t"></i><i class="t"></i><i class="t"></i><i class="t"></i><i class="t"></i><i class="t"></i><i class="t"></i><i class="c"></i><i class="c"></i><i class="t"></i><i class="t"></i><i class="t"></i><i class="t"></i><i class="t"></i><i class="c"></i><i class="t"></i><i class="t"></i><i class="t"></i><i class="c"></i></div><p>5–20% eligible не получают программу. Отвечает: incremental effect конкретной программы.</p></div>
  <div class="panel"><div class="k">Global holdout</div><div class="pop-strip"><i class="t"></i><i class="t"></i><i class="t"></i><i class="t"></i><i class="t"></i><i class="t"></i><i class="t"></i><i class="t"></i><i class="h"></i><i class="t"></i><i class="t"></i><i class="t"></i><i class="t"></i><i class="t"></i><i class="t"></i><i class="t"></i><i class="t"></i><i class="t"></i><i class="t"></i><i class="h"></i></div><p>2–10% базы вне всех CRM-касаний. Отвечает: совокупный эффект CRM, а не отдельной кампании.</p></div>
</div>
<div class="pop-legend"><span><i style="background:var(--em)"></i> treatment</span><span><i style="background:var(--coral)"></i> control / local holdout</span><span><i style="background:var(--muted-2);opacity:.45"></i> global holdout</span></div>

<p>Ключевая дисциплина: <b>global holdout не должен получать ни одной CRM-коммуникации</b>, включая транзакционные, если они не критичны. Иначе эффект размывается. Local holdout, наоборот, исключает только конкретную программу; клиент может получать другие касания — это нормально, но тогда формулировка эффекта должна быть «вклад программы в присутствии остального CRM».</p>
<div class="formula"><span class="fl">Incremental lift</span>Lift = (Conversion<sub>treatment</sub> &minus; Conversion<sub>control</sub>) / Conversion<sub>control</sub><br>Incremental revenue = (Revenue per eligible<sub>treatment</sub> &minus; Revenue per eligible<sub>control</sub>) &times; Eligible<sub>total</sub></div>
<p>Считайте <b>на eligible</b>, а не на открывших или кликнувших. Иначе вы измеряете эффект среди тех, кто и так был вовлечён, и завышаете масштабируемость.</p>

<h2 id="cohorts">Когортный анализ</h2>
<p>Когорта — группа с общим стартовым событием (первая покупка, регистрация, первый заказ). Внутри когорты смотрите удержание по возрасту (M0, M1, …), а не по календарю. Это отделяет возраст от периода.</p>
<div class="table-wrap"><table>
<thead><tr><th>Когорта</th><th>M0</th><th>M1</th><th>M2</th><th>M3</th><th>M4</th></tr></thead>
<tbody>
<tr><td>Январь</td><td>100%</td><td>72%</td><td>61%</td><td>54%</td><td>49%</td></tr>
<tr><td>Февраль</td><td>100%</td><td>70%</td><td>59%</td><td>52%</td><td>—</td></tr>
<tr><td>Март</td><td>100%</td><td>74%</td><td>63%</td><td>—</td><td>—</td></tr>
<tr><td>Апрель</td><td>100%</td><td>69%</td><td>—</td><td>—</td><td>—</td></tr>
</tbody></table></div>
<p>Три направления чтения:</p>
<ul>
<li><b>Горизонтально</b> — кривая удержания возраста; сравнение когорт по форме.</li>
<li><b>Вертикально</b> — эффект календарного периода (например, все когорты просели в марте).</li>
<li><b>По диагонали</b> — один и тот же календарный месяц для разных возрастов; помогает отделить сезонность.</li>
</ul>
<p>Для выручки стройте не только retention %, но и <b>revenue cohort</b>: сколько денег когорта приносит на M1, M2, M3. Высокий retention при низком ARPU и наоборот — разные бизнесы.</p>
<div class="callout trap"><div class="cl">Ловушка</div><p>Сравнивать «retention за январь» и «retention за февраль» по календарю, не учитывая возраст когорт, — классическая ошибка. В январе много старых когорт, в феврале — новых; средний retention падает из-за микса, а не из-за продукта.</p></div>

<h2 id="attribution">Attribution vs incrementality</h2>
<p>Атрибуция распределяет заслуги; инкрементальность измеряет причинный вклад. Это разные вопросы.</p>
<div class="table-wrap"><table>
<thead><tr><th>Метод</th><th>Что даёт</th><th>Слабость</th></tr></thead>
<tbody>
<tr><td>Last click</td><td>Простая атрибуция касания</td><td>Недооценивает верх воронки, переоценивает «горячие» касания</td></tr>
<tr><td>Multi-touch</td><td>Распределение по нескольким касаниям</td><td>Правила распределения произвольны; не causal</td></tr>
<tr><td>MTA (multi-touch attribution)</td><td>Модель вклада на уровне пользователя</td><td>Cookies, identity, collinearity, selection</td></tr>
<tr><td>MMM (marketing mix modeling)</td><td>Агрегированная эластичность по каналам</td><td>Мало данных, confounding, медленно</td></tr>
<tr><td>Holdout / geo test</td><td>Причинный incremental lift</td><td>Дорого, ограниченный горизонт, внешняя валидность</td></tr>
</tbody></table></div>
<p>Иерархия доверия: <b>рандомизированный эксперимент → holdout/geo → MTA/MMM как объяснение → last click как операционный счётчик</b>. Last click может оставаться в отчёте, но не должен быть единственным основанием для бюджета.</p>

<h2 id="dashboard">Дашборд, который помогает решать</h2>
<p>Хороший CRM-дашборд — не «все метрики», а один экран с ответом на вопрос «что делать». Минимум:</p>
<ul>
<li><b>Главный вывод</b> текстом: что выросло/упало и на сколько.</li>
<li><b>Воронка от eligible</b> с декомпозицией по каналам и сегментам.</li>
<li><b>Incremental lift</b> и holdout-статус, а не только CTR.</li>
<li><b>Guardrails</b>: complaint, unsubscribe, refund, margin, fatigue.</li>
<li><b>Когортный срез</b> по возрасту и каналу.</li>
<li><b>Владелец и следующее действие</b> по каждой аномалии.</li>
</ul>

<div data-lab="experiments"></div>
<div data-lab="cohorts"></div>

<h2 id="case">Разбор: «+18% к конверсии, incremental — ноль»</h2>
<p>Кампания отправлена сегменту, который уже собирался купить: высокий intent, недавняя активность, конец триала. Контроль — «все остальные», а не рандомизированные eligible. В итоге измерен не эффект кампании, а разница между горячими и холодными. Лечение: рандомизация внутри eligible, holdout, primary metric «revenue per eligible», проверка SRM и pre-period balance. Если эффект исчез — это не провал аналитика, а спасённый бюджет.</p>

<h2 id="checklist">Чек-лист модуля</h2>
<ul>
<li>У эксперимента есть гипотеза, unit, primary metric, MDE, power, guardrails и правило остановки.</li>
<li>SRM и balance проверены до чтения результата.</li>
<li>Решение принимается по эффекту, CI и экономике, а не по p-value.</li>
<li>Global и local holdout не смешиваются; у каждого свой вопрос.</li>
<li>Когорты читаются горизонтально, вертикально и по диагонали.</li>
<li>Attribution не выдаётся за инкрементальность.</li>
<li>Дашборд заканчивается действием и владельцем.</li>
</ul>
`,
  caseHtml: `<h2 id="minicase">Кейс: тест остановили на шестой день</h2>
<p>A/B-тест на 12 000 пользователей в каждом варианте проверял 12 метрик. На шестой день CTR составил 8,9% против 8,1%, p = 0,04 — тест остановили и объявили победу treatment. К 14-му дню CTR выровнялся: 8,5% против 8,4%, а выручка на доставленное письмо в treatment оказалась ниже на 2%. Guardrail-метрики (отписки, возвраты) не смотрели.</p>
<div class="case-q"><b>Вопрос.</b> Какова вероятность увидеть хотя бы одну «значимую» метрику из 12 случайно при α = 0,05 и какие три ошибки дизайна здесь допущены?</div>
<details class="case-answer"><summary><span class="case-open-txt">Показать разбор</span><span class="case-close-txt">Скрыть разбор</span></summary><div class="case-body">
<p>Вероятность ложной находки хотя бы по одной из 12 независимых метрик: 1 − 0,95¹² ≈ 46%. Почти каждый второй такой тест даст «победителя» без всякого эффекта. Это multiplicity: без поправки (Holm, Benjamini–Hochberg) или заранее выбранной одной primary-метрики результат не читается.</p>
<p>Вторая ошибка — остановка на шестой день по p = 0,04. При фиксированном горизонте и повторных подглядываниях частота ложных срабатываний вырастает с 5% до 20–30%; нужен sequential-дизайн с корректными границами или заранее заданная дата окончания.</p>
<p>Третья — подмена цели: primary-метрикой выбрали CTR, а решение принимали про выручку, не проверив guardrails. К 14-му дню эффект исчез, выручка просела на 2%.</p>
<p><b>Вывод.</b> Одна primary-метрика до запуска, фиксированный горизонт или sequential-подход, поправка на множественность, guardrails в отчёте. Победа, которую нельзя воспроизвести на 14-й день, — это шум.</p>
</div></details>
<p class="case-src">Синтетический пример: числа условные и не являются бенчмарками.</p>`,

  quiz: [
    {
      q: "Чем local holdout принципиально отличается от campaign A/B?",
      options: [
        "Local holdout измеряет эффект программы против неполучения, A/B — разницу между вариантами",
        "Local holdout всегда дешевле",
        "A/B не требует рандомизации",
        "Local holdout используется только для email"
      ],
      answer: 0,
      explanation: "A/B сравнивает варианты внутри кампании; holdout отвечает, дала ли кампания эффект вообще, по сравнению с отсутствием воздействия."
    },
    {
      q: "Что означает p-value 0,03?",
      options: [
        "При истинной нулевой гипотезе вероятность такого или более экстремального результата — 3%",
        "Вероятность того, что гипотеза верна, — 97%",
        "Эффект обязательно больше нуля",
        "Кампания окупится с вероятностью 97%"
      ],
      answer: 0,
      explanation: "p-value — вероятность данных при H0, а не вероятность H0. Для решения нужны эффект, CI и экономика."
    },
    {
      q: "Почему нельзя останавливать A/B-тест сразу, как только p &lt; 0,05?",
      options: [
        "Это inflates false positive rate; нужен заранее заданный горизонт или sequential-дизайн",
        "Потому что p-value нельзя считать ежедневно",
        "Потому что контроль начинает получать treatment",
        "Потому что выборка всегда слишком мала"
      ],
      answer: 0,
      explanation: "Многократная проверка и остановка по значимости повышают вероятность ложноположительного результата. Нужен корректный sequential-подход."
    },
    {
      q: "Что такое SRM в эксперименте?",
      options: [
        "Несоответствие фактического распределения по вариантам ожидаемому — сигнал бага",
        "Метрика retention",
        "Тип атрибуции",
        "Способ ускорения отправки"
      ],
      answer: 0,
      explanation: "Sample ratio mismatch указывает на проблему рандомизации или логирования; результат такого теста нельзя читать как валидный."
    },
    {
      q: "Почему global holdout дороже local holdout?",
      options: [
        "Он исключает часть базы из всех CRM-касаний на длительный период, теряя потенциальную выручку",
        "Он требует больше дизайнеров",
        "Он работает только в WhatsApp",
        "Он не требует рандомизации"
      ],
      answer: 0,
      explanation: "Global holdout — стратегический инструмент: он измеряет совокупный эффект CRM, но цена — недополученная выручка и ограниченная тактическая пригодность."
    }
  ]
},

{
  id: "segments",
  short: "База",
  title: "Работа с базой и сегментация",
  lead: "Сегмент — это не список ID, а версионированное бизнес-правило с владельцем, лагом и ценой ошибки. Разберём здоровье базы, RFM, lifecycle, предиктивные сегменты и governance.",
  duration: 55,
  reviewedAt: "2026-12-20",
  level: "Advanced",
  tags: ["Segmentation", "RFM", "Data quality", "Activation"],
  takeaways: [
    "Сначала считайте addressable base: consent, reachability, validity, suppression. «Вся база» — почти всегда фикция.",
    "RFM — полезная эвристика, но не причинная модель; её нужно сочетать с lifecycle, маржой и предиктивными сигналами.",
    "Сегмент без владельца, версии и refresh-политики деградирует за несколько недель.",
    "Размер сегмента нужно проверять на достаточность мощности до эксперимента, а не после.",
    "Contact pressure — общий бюджет внимания, а не сумма оптимизаций каждого канала."
  ],
  content: `
<p class="lead">База — это не «контакты». Это актив с качеством, согласиями, историей и стоимостью обслуживания. Сегментация превращает актив в решения, но только если правила воспроизводимы и не конфликтуют между командами.</p>

<h2 id="health">Здоровье базы: от total к addressable</h2>
<p>Начинайте не с «сколько у нас клиентов», а с воронки пригодности:</p>
<div class="table-wrap"><table>
<thead><tr><th>Слой</th><th>Определение</th><th>Типичная потеря</th></tr></thead>
<tbody>
<tr><td><b>Total base</b></td><td>Все профили в системе</td><td>Дубли, тесты, удалённые</td></tr>
<tr><td><b>Valid</b></td><td>Валидный email/телефон/device, не hard bounce</td><td>5–20%</td></tr>
<tr><td><b>Consented</b></td><td>Есть согласие на конкретный канал</td><td>10–40% в зависимости от региона</td></tr>
<tr><td><b>Reachable</b></td><td>Канал технически доступен (push token, WhatsApp opt-in)</td><td>5–30%</td></tr>
<tr><td><b>Addressable</b></td><td>Valid + consented + reachable + not suppressed</td><td>Часто 40–70% от total</td></tr>
<tr><td><b>Engaged</b></td><td>Был активен/кликал/покупал за окно</td><td>Зависит от бизнеса</td></tr>
</tbody></table></div>
<p>Для планирования кампании используйте <b>addressable</b>, для оценки рынка — total, для эксперимента — eligible с достаточной мощностью. Смешение этих баз — источник завышенных ожиданий.</p>

<h2 id="quality">Качество данных: шесть измерений</h2>
<div class="grid-3">
<div class="panel"><div class="k">Completeness</div><h4>Полнота</h4><p>Доля обязательных полей; отдельно для критичных атрибутов (consent, timezone, plan).</p></div>
<div class="panel"><div class="k">Validity</div><h4>Валидность</h4><p>Формат email/телефона, допустимые значения, диапазоны, валюты.</p></div>
<div class="panel"><div class="k">Uniqueness</div><h4>Уникальность</h4><p>Дубли по identity; один клиент — один профиль (или объяснимое исключение).</p></div>
<div class="panel"><div class="k">Timeliness</div><h4>Свежесть</h4><p>Лаг от события до профиля; сегмент не старше обещанного окна.</p></div>
<div class="panel"><div class="k">Consistency</div><h4>Согласованность</h4><p>Одинаковые определения в BI, CRM и каналах; нет двух «активных».</p></div>
<div class="panel"><div class="k">Lineage</div><h4>Происхождение</h4><p>Откуда поле, кто пишет, какие трансформации, какая версия.</p></div>
</div>
<p>Хороший тест: возьмите 100 случайных клиентов и вручную проверьте 10 атрибутов в источнике и в CRM. Расхождение >2–3% — проблема пайплайна, а не «особенность данных».</p>

<h2 id="types">Типы сегментации</h2>
<div class="table-wrap"><table>
<thead><tr><th>Тип</th><th>Пример</th><th>Сильная сторона</th><th>Ограничение</th></tr></thead>
<tbody>
<tr><td><b>Демографическая / фирмографическая</b></td><td>Регион, возраст, отрасль, размер компании</td><td>Просто, стабильно, понятно</td><td>Слабо предсказывает поведение</td></tr>
<tr><td><b>Поведенческая</b></td><td>Активация, частота, recency, канал</td><td>Ближе к действию</td><td>Может быть шумной и краткосрочной</td></tr>
<tr><td><b>Транзакционная</b></td><td>Средний чек, категория, периодичность</td><td>Прямо связано с экономикой</td><td>Не видит мотивацию</td></tr>
<tr><td><b>Lifecycle</b></td><td>New, habit, at-risk, churned</td><td>Маршрутизация коммуникаций</td><td>Требует четких правил перехода</td></tr>
<tr><td><b>Value / RFM</b></td><td>Champions, at-risk high value</td><td>Быстрый приоритет по деньгам</td><td>Эвристика, не causal</td></tr>
<tr><td><b>Предиктивная</b></td><td>Churn score, propensity, uplift</td><td>Учитывает много сигналов</td><td>Калибровка, drift, leakage</td></tr>
<tr><td><b>Контекстная</b></td><td>Сейчас в сессии, гео, устройство</td><td>Relevance в моменте</td><td>Сложно масштабировать и измерять</td></tr>
</tbody></table></div>
<p>Сильная практика — <b>комбинировать</b>: lifecycle задаёт стадию, RFM/ценность — приоритет, предиктивный скор — момент и вероятность, контекст — канал и креатив. Слабая — строить 40 сегментов, которые пересекаются и конфликтуют.</p>

<h2 id="rfm">RFM: как использовать и где ломается</h2>
<p>RFM присваивает баллы по Recency, Frequency, Monetary. Обычно 1–5 по квинтилям внутри базы. Затем сегменты: Champions, Loyal, Potential, New, At-risk, Can’t Lose, Hibernating, Lost.</p>
<ul>
<li><b>Recency</b> обычно самый сильный предиктор повторной покупки, но не всегда причинный.</li>
<li><b>Frequency</b> зависит от бизнес-модели: для подписки — продления, для e-commerce — заказы.</li>
<li><b>Monetary</b> лучше считать по contribution margin, а не по выручке; иначе вы удерживаете убыточных «крупных» клиентов.</li>
<li><b>Квинтили</b> чувствительны к размеру базы и сезонности; пересчитывайте регулярно и фиксируйте версию.</li>
<li><b>Пересечения</b>: клиент может быть R5 F1 M5 — «новый, но крупный»; одна ось не описывает его.</li>
</ul>
<div class="callout trap"><div class="cl">Ловушка</div><p>RFM не отвечает на вопрос «что изменится, если мы вмешаемся». Он описывает прошлое. Для причинного решения нужен uplift/experiment, а не только высокий RFM-балл.</p></div>

<h2 id="predictive">Предиктивные сегменты</h2>
<p>Три разных скора, которые часто путают:</p>
<ul>
<li><b>Churn score</b> — вероятность уйти в горизонте H. Определите label, окно наблюдения и цензурирование.</li>
<li><b>Propensity</b> — вероятность совершить целевое действие (покупка, апгрейд, ответ).</li>
<li><b>Uplift</b> — изменение вероятности действия <i>из-за</i> воздействия. Именно uplift, а не propensity, отвечает «кому отправлять».</li>
</ul>
<p>Порог выбирайте по экономике: стоимость контакта, маржа, риск fatigue. Высокий churn score не всегда означает «спасать»: некоторые клиенты уйдут независимо, а контакт лишь ускорит решение. Нужна матрица «риск × uplift», где uplift — это изменение вероятности, а не сама вероятность.</p>
<div class="formula"><span class="fl">Приоритет вмешательства</span>Priority = &Delta;P(save | contact) &times; Value at risk &minus; Incentive cost &minus; Contact cost<br><span class="cm">&Delta;P — инкрементальный uplift, а не P(churn) и не propensity.</span></div>

<h2 id="governance">Governance сегмента</h2>
<p>У каждого сегмента должен быть паспорт:</p>
<ul>
<li><b>Название и ID</b> по конвенции; никаких «segment_final_v2».</li>
<li><b>Владелец</b> и business question.</li>
<li><b>Определение</b>: правила, окно, event time, исключения.</li>
<li><b>Refresh</b>: частота, лаг, источник.</li>
<li><b>QA</b>: ожидаемый размер, контрольные примеры, аномалии.</li>
<li><b>Использование</b>: кампании, исключения, holdout.</li>
<li><b>Версия</b> и changelog.</li>
</ul>
<p>Без паспорта сегмент через месяц превращается в «тот список, который нам прислали». Версионирование особенно важно для предиктивных сегментов: модель переобучилась — определение изменилось.</p>

<h2 id="activation">Активация: от сегмента к касанию</h2>
<p>Сегмент бесполезен, если он не доходит до канала вовремя и с соблюдением consent. Проверяйте:</p>
<ul>
<li><b>Match key</b>: email/phone/device_id; доля совпадений и потери.</li>
<li><b>Latency</b>: batch за 24 часа или real-time; соответствует ли сценарию.</li>
<li><b>Suppression</b>: глобальные и локальные списки, причина и срок.</li>
<li><b>Consent</b>: канал-специфичный, с proof.</li>
<li><b>Size</b>: достаточно ли для мощности и окупаемости.</li>
<li><b>Overlap</b>: не пересекается ли с другими активными кампаниями.</li>
</ul>

<h2 id="pressure">Contact strategy и давление на базу</h2>
<p>Частота — не сумма оптимизаций каналов. Введите <b>pressure budget</b>: максимум касаний в неделю на клиента с весами по каналу и типу сообщения. Например, email = 1, push = 2, WhatsApp = 3, human call = 5. Бюджет общий; приоритет у критичных и транзакционных сообщений.</p>
<p>Следите за <b>pressure index</b> (касания на активного клиента), <b>fatigue rate</b> (рост unsubscribe/complaint после касания), <b>channel affinity</b> (где клиент реально реагирует). Preference center должен позволять снизить частоту, а не только отписаться.</p>

<div data-lab="rfm"></div>

<h2 id="case">Разбор: сегмент 2 млн, кампания не окупилась</h2>
<p>Причины по порядку проверки: (1) в сегмент попали невалидные и неподтверждённые контакты; (2) высокая доля недавно касавшихся, каннибализация; (3) низкий intent, оффер не соответствует стадии; (4) слишком короткое окно измерения; (5) стоимость инцентива съела маржу. Лечение — не «ещё больше отправок», а addressable base, exclusion logic, stage-offer fit и holdout.</p>

<h2 id="checklist">Чек-лист модуля</h2>
<ul>
<li>Addressable base посчитан отдельно от total.</li>
<li>У сегментов есть владелец, версия, refresh и QA.</li>
<li>RFM сочетается с lifecycle и маржой, а не используется в одиночку.</li>
<li>Предиктивные пороги выбраны по экономике, а не по красоте AUC.</li>
<li>Consent и suppression применяются до отправки.</li>
<li>Есть общий pressure budget и preference center.</li>
</ul>
`,
  caseHtml: `<h2 id="minicase">Кейс: «отправили на всю базу», а дошли до 104 тысяч</h2>
<p>В CRM 250 000 контактов. После сверки: согласие на email есть у 148 000, валидный адрес у 121 000, в suppression (жалобы и hard bounce) 17 000. Кампанию планировали на всю базу, фактически отправили на addressable-сегмент. Кликов 3 100, покупок 486. В отчёте конверсию посчитали от 250 000 контактов.</p>
<div class="case-q"><b>Вопрос.</b> Посчитайте addressable base, CTR и conversion per eligible. Какую ошибку даёт знаменатель «вся база»?</div>
<details class="case-answer"><summary><span class="case-open-txt">Показать разбор</span><span class="case-close-txt">Скрыть разбор</span></summary><div class="case-body">
<p>Addressable = валидные и согласные, минус подавленные: 121 000 − 17 000 = 104 000 (41,6% от 250 000). Остальные 146 000 контактов не могут получить письмо в принципе: нет согласия, невалидный адрес или suppression.</p>
<p>CTR = 3 100 / 104 000 = 2,98%. Conversion per eligible = 486 / 104 000 = 0,47%. Если делить на 250 000, получается 0,19% — в 2,4 раза меньше. Такой отчёт занижает результат кампании и одновременно завышает потенциал базы: кажется, что «можно расти в 2,4 раза, просто отправив тем, кому не отправили».</p>
<p><b>Вывод.</b> Знаменатель выбирается по вопросу: эффективность кампании — от eligible, потенциал роста — от addressable base, а не от total. Заведите паспорт сегмента с числами total, consented, reachable, suppressed и addressable — тогда разговор про «всю базу» закончится за минуту.</p>
</div></details>
<p class="case-src">Синтетический пример: числа условные и не являются бенчмарками.</p>`,

  quiz: [
    {
      q: "Почему addressable base может быть вдвое меньше total?",
      options: [
        "Часть базы без валидных контактов, consent, reachability или в suppression",
        "Потому что половина клиентов всегда удаляется",
        "Из-за ошибки в BI",
        "Потому что push доступен только в iOS"
      ],
      answer: 0,
      explanation: "Addressable — пересечение valid, consented, reachable и not suppressed. Планировать охват от total — завышать ожидания."
    },
    {
      q: "Чем uplift отличается от propensity?",
      options: [
        "Uplift измеряет изменение вероятности из-за воздействия, propensity — саму вероятность действия",
        "Uplift применим только к email",
        "Propensity всегда причинная",
        "Это одно и то же"
      ],
      answer: 0,
      explanation: "Высокая propensity может означать, что клиент купит и без вас. Uplift показывает, кому контакт действительно меняет исход."
    },
    {
      q: "Что не так с RFM-сегментом «Champions» на основе выручки?",
      options: [
        "Выручка не равна марже; можно удерживать убыточных клиентов",
        "Champions всегда убыточны",
        "RFM нельзя считать в SQL",
        "Нужно использовать только frequency"
      ],
      answer: 0,
      explanation: "Monetary лучше считать по contribution margin. Иначе приоритет получают клиенты, которые приносят выручку, но не прибыль."
    },
    {
      q: "Зачем сегменту паспорт с версией и владельцем?",
      options: [
        "Чтобы определение было воспроизводимым и не деградировало при изменениях данных",
        "Чтобы сегмент выглядел красивее в UI",
        "Чтобы увеличить размер сегмента",
        "Чтобы отказаться от QA"
      ],
      answer: 0,
      explanation: "Без версии и владельца сегмент становится «тем списком», который никто не может объяснить и воспроизвести."
    }
  ]
},

{
  id: "channels",
  short: "Каналы",
  title: "Каналы и их особенности",
  lead: "Email, push, WhatsApp, SMS, in-app и pop-up — разные системы ограничений, а не взаимозаменяемые «кнопки». Выбор канала определяется задачей, consent, срочностью и ценой ошибки.",
  duration: 60,
  reviewedAt: "2026-12-20",
  level: "Advanced",
  tags: ["Email", "Push", "WhatsApp", "SMS", "In-app"],
  takeaways: [
    "Канал — это ограничение: permission, формат, стоимость, политика, деградация внимания.",
    "Email — про масштаб и richness; push — про immediacy; WhatsApp — про высокий отклик и строгую политику; SMS — про универсальность и цену; in-app — про контекст; pop-up — про захват намерения.",
    "Сравнивайте каналы по revenue per eligible и incremental lift, а не по open rate.",
    "Fallback-цепочка должна учитывать consent и не превращаться в спам по трём каналам.",
    "Частота и давление — общие для всех каналов."
  ],
  content: `
<p class="lead">Каждый канал имеет свою физику: permission, формат, стоимость, latency, политику и тип внимания. Ошибка — выбирать канал по привычке команды, а не по задаче и ограничениям.</p>

<h2 id="choose">Как выбирать канал</h2>
<p>Шесть критериев, которые нужно оценить до запуска:</p>
<div class="table-wrap"><table>
<thead><tr><th>Критерий</th><th>Вопрос</th><th>Что меняет</th></tr></thead>
<tbody>
<tr><td><b>Reach</b></td><td>Сколько eligible реально доступно?</td><td>Масштаб и мощность эксперимента</td></tr>
<tr><td><b>Cost</b></td><td>Сколько стоит одно доставленное касание?</td><td>Минимальный окупаемый lift</td></tr>
<tr><td><b>Latency</b></td><td>Нужно сейчас или можно завтра?</td><td>Триггеры, transactional, time-sensitive</td></tr>
<tr><td><b>Richness</b></td><td>Нужны изображения, видео, кнопки, формы?</td><td>Креатив и глубина сценария</td></tr>
<tr><td><b>Consent / policy</b></td><td>Есть ли разрешение и соответствует ли сообщение политике?</td><td>Юридический риск и deliverability</td></tr>
<tr><td><b>Risk</b></td><td>Что будет при ошибке: жалоба, блокировка, штраф?</td><td>Кто утверждает и как тестируем</td></tr>
</tbody></table></div>

<h2 id="email">Email</h2>
<p><b>Сильная сторона</b>: масштаб, низкая стоимость, богатый контент, длинная история, возможность персонализации и сложных сценариев. <b>Ограничение</b>: deliverability, конкуренция за inbox, MPP, разные клиенты и ограничения вёрстки.</p>
<ul>
<li><b>Лучше всего</b>: lifecycle-сценарии, onboarding, дайджесты, receipts, win-back, education, complex offers.</li>
<li><b>Метрики</b>: delivered, bounce, complaint, click, CTOR, conversion per delivered, revenue per eligible, unsubscribe.</li>
<li><b>Не цель</b>: open rate. Он искажён prefetch и сканерами.</li>
<li><b>Риск</b>: один плохой список или всплеск жалоб может испортить репутацию домена на недели.</li>
</ul>
<p class="small">Требования к массовым отправителям: <a class="cite" href="https://support.google.com/a/answer/81126" target="_blank" rel="noopener noreferrer">Gmail sender guidelines</a> · <a class="cite" href="https://senders.yahooinc.com/best-practices/" target="_blank" rel="noopener noreferrer">Yahoo sender best practices</a> · <a class="cite" href="https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business" target="_blank" rel="noopener noreferrer">CAN-SPAM Act: guide for business (FTC)</a>.</p>

<h2 id="push">Push (mobile и web)</h2>
<p><b>Сильная сторона</b>: immediacy, низкая стоимость, прямой канал к устройству, deep link в нужный экран. <b>Ограничение</b>: permission, OS-политики, короткий формат, высокая конкуренция за внимание, fatigue.</p>
<ul>
<li><b>Mobile push</b>: требует opt-in; iOS может давать provisional authorization (тихие уведомления), Android — каналы уведомлений. Разрешение легко потерять навсегда.</li>
<li><b>Web push</b>: работает в браузере, но зависит от permission и платформы; часто используется для возврата на сайт.</li>
<li><b>Лучше всего</b>: time-sensitive, transactional, короткие nudges, возврат в приложение, статус заказа.</li>
<li><b>Метрики</b>: send, delivered, open (с оговорками), click, conversion, opt-out, per-permission rate.</li>
<li><b>Риск</b>: одно неуместное уведомление — и пользователь отключает канал навсегда. Сегментируйте по частоте и контексту.</li>
</ul>

<h2 id="whatsapp">WhatsApp</h2>
<p><b>Сильная сторона</b>: высокий отклик, rich media, привычный интерфейс, двусторонний диалог. <b>Ограничение</b>: строгая политика Meta, обязательный opt-in, шаблоны для инициирующих сообщений, 24-часовое окно для свободного ответа, quality rating, плата за сообщения/диалоги.</p>
<ul>
<li><b>Шаблоны</b>: нужно заранее утвердить категорию и содержание; маркетинговые шаблоны — осторожно, utility — для транзакций.</li>
<li><b>Окно 24 часа</b>: после ответа клиента можно вести свободный диалог; вне окна — только утверждённый шаблон.</li>
<li><b>Лучше всего</b>: подтверждения, доставка, сервисные сценарии, высокоценные напоминания, диалоговый win-back.</li>
<li><b>Метрики</b>: delivered, read, reply, conversion, block rate, quality rating, cost per conversation/message.</li>
<li><b>Риск</b>: блокировка номера, падение quality rating, рост стоимости. Не используйте как «email с большим open rate».</li>
</ul>
<div class="callout warn"><div class="cl">Политика</div><p>Правила WhatsApp и тарифы меняются. Проверяйте актуальную политику Meta и pricing до запуска (<a class="cite" href="https://business.whatsapp.com/policy" target="_blank" rel="noopener noreferrer">WhatsApp Business Policy</a>); не переносите прошлогоднюю модель «conversation-based» автоматически.</p></div>

<h2 id="sms">SMS</h2>
<p><b>Сильная сторона</b>: универсальность, не требует приложения, высокая заметность, работает на любом телефоне. <b>Ограничение</b>: стоимость за сообщение, 160 символов GSM-7 (Unicode — меньше), локальные правила sender ID, opt-out, ограниченный креатив.</p>
<ul>
<li><b>Лучше всего</b>: OTP, критичные уведомления, срочные напоминания, подтверждения, fallback для высокоприоритетных сценариев.</li>
<li><b>Метрики</b>: delivered, conversion, cost per conversion, opt-out, complaint.</li>
<li><b>Риск</b>: высокая цена при масштабе; раздражение; регуляторные требования по маркетингу.</li>
</ul>

<h2 id="inapp">In-app</h2>
<p><b>Сильная сторона</b>: контекст, богатый формат, не требует permission, можно показывать в нужный момент. <b>Ограничение</b>: только внутри приложения, конкурирует с интерфейсом, может мешать основному действию.</p>
<ul>
<li><b>Форматы</b>: modal, tooltip, banner, carousel, bottom sheet, полноэкранный.</li>
<li><b>Лучше всего</b>: onboarding, feature adoption, upgrade prompts, survey, contextual help.</li>
<li><b>Метрики</b>: impression, interaction, completion, conversion, dismiss, session impact.</li>
<li><b>Риск</b>: interruption cost. Не блокируйте критический путь и не показывайте одно и то же чаще, чем помогает.</li>
</ul>

<h2 id="popup">Pop-up</h2>
<p><b>Сильная сторона</b>: захват намерения на сайте, email/phone capture, промо, exit-intent. <b>Ограничение</b>: раздражает, влияет на UX/SEO, требует consent, легко превращается в тёмный паттерн.</p>
<ul>
<li><b>Триггеры</b>: time on page, scroll depth, exit intent, click, query parameter.</li>
<li><b>Лучше всего</b>: lead capture с честным обменом (скидка, гайд), предупреждение о важном, выбор языка/региона.</li>
<li><b>Метрики</b>: impression, conversion, close rate, scroll impact, unsubscribe после.</li>
<li><b>Риск</b>: перекрытие контента, мобильный UX, блокировка поисковиками при агрессивных интерстишиалах.</li>
</ul>

<h2 id="orchestration">Оркестрация и fallback</h2>
<p>Каналы не работают поодиночке. Сценарий должен иметь:</p>
<ul>
<li><b>Primary channel</b> по задаче и affinity.</li>
<li><b>Fallback</b> только при отсутствии доставки/реакции, с учётом consent.</li>
<li><b>Общий frequency cap</b> и приоритет критичных сообщений.</li>
<li><b>Единый customer_id</b> и exposure, иначе атрибуция разваливается.</li>
<li><b>Правило «не догонять»</b>: если клиент купил или отписался, сценарий останавливается.</li>
</ul>
<div class="formula"><span class="fl">Минимальный окупаемый lift</span>Требуемый lift = Cost per contact / (Revenue per conversion &times; Gross margin)<br><span class="cm">Если lift ниже — канал/оффер не окупается даже при статистической значимости.</span></div>

<div data-lab="channels"></div>

<h2 id="case">Разбор: WhatsApp вместо email</h2>
<p>Команда видит высокий read rate в WhatsApp и переносит туда весь lifecycle. Через месяц: рост стоимости, падение quality rating, блокировки, часть базы без opt-in. Причина — WhatsApp не масштабируется как email и требует другой частоты/контента. Правильно: оставить email для масштаба и richness, WhatsApp — для высокоценных, time-sensitive и сервисных сценариев, SMS — для критичного fallback, in-app — для контекста.</p>

<h2 id="checklist">Чек-лист модуля</h2>
<ul>
<li>Канал выбран по задаче, consent, срочности и стоимости, а не по привычке.</li>
<li>Для каждого канала есть свои метрики и ограничения.</li>
<li>Fallback не нарушает consent и не дублирует касания.</li>
<li>Частота общая для всех каналов.</li>
<li>Политики провайдеров проверены на актуальную дату.</li>
<li>Сравнение каналов идёт по revenue per eligible / incremental lift.</li>
</ul>
`,
  caseHtml: `<h2 id="minicase">Кейс: fallback «чтобы точно дошло»</h2>
<p>Кампания на 200 000 клиентов шла цепочкой email → push → SMS → WhatsApp. Email открыли 20%, push отправили на 160 000 устройств, SMS — на 100 000 по 3,5 ₽, WhatsApp — на 20 000 по 8 ₽. Покупок 1 200. Годом ранее email-only принесла 1 450 покупок при затратах 40 000 ₽. После кампании push opt-out вырос на 3,2 п.п.</p>
<div class="case-q"><b>Вопрос.</b> Посчитайте стоимость покупки в обоих случаях и назовите два необратимых побочных эффекта.</div>
<details class="case-answer"><summary><span class="case-open-txt">Показать разбор</span><span class="case-close-txt">Скрыть разбор</span></summary><div class="case-body">
<p>Затраты: 40 000 + 100 000 × 3,5 + 20 000 × 8 = 550 000 ₽. Стоимость покупки 550 000 / 1 200 = 458 ₽. У прошлой email-кампании 40 000 / 1 450 = 27,6 ₽ — в 16,6 раза дешевле. Покупок при этом стало на 250 меньше.</p>
<p>Необратимое первое: push opt-out +3,2 п.п. — это выключенные уведомления, вернуть их почти невозможно. Второе: репутационный след в SMS и WhatsApp — жалобы и блокировки номера, которые платформа запоминает, а качество оценивает автоматически.</p>
<p>Логика цепочки была сломана: fallback срабатывал не по «не доставлено», а по «не открыл». Email доставлен почти всем, поэтому SMS и WhatsApp ушли поверх доставленного канала, без проверки задачи и цены касания.</p>
<p><b>Вывод.</b> Канал выбирается под задачу и ограничения: срочное и критичное — push или SMS, сложный сценарий — email, сервисный диалог — WhatsApp. Для каждого шага fallback считайте дополнительную стоимость покупки и проверяйте согласие; иначе «чтобы точно дошло» превращается в самый дорогой канал в миксе.</p>
</div></details>
<p class="case-src">Синтетический пример: числа условные и не являются бенчмарками.</p>`,

  quiz: [
    {
      q: "Почему WhatsApp нельзя масштабировать так же, как email?",
      options: [
        "Строгая политика, opt-in, шаблоны, 24-часовое окно, quality rating и стоимость за сообщения",
        "Потому что в WhatsApp нет изображений",
        "Потому что там нельзя отправлять ссылки",
        "Потому что он работает только на Android"
      ],
      answer: 0,
      explanation: "WhatsApp — высокоценный, но ограниченный канал. Массовая бездумная отправка ведёт к блокировкам и росту стоимости."
    },
    {
      q: "Что честнее сравнивать между email и push?",
      options: [
        "Revenue per eligible и incremental lift, а не open rate",
        "Open rate, потому что он есть в обоих",
        "Размер письма и длину push",
        "Количество символов"
      ],
      answer: 0,
      explanation: "Open rate имеет разный смысл и искажения. Сравнение по деньгам на eligible и причинному эффекту корректнее."
    },
    {
      q: "Когда SMS уместнее push?",
      options: [
        "Когда нужна универсальность и срочность, а пользователь может быть без приложения",
        "Когда нужен rich media",
        "Когда нужен длинный текст",
        "Когда бюджет не ограничен"
      ],
      answer: 0,
      explanation: "SMS не требует приложения и хорошо работает для критичных уведомлений, но дороже и ограничен по формату."
    },
    {
      q: "Что не так с fallback «email → push → WhatsApp → SMS» для всех?",
      options: [
        "Нужны consent, приоритет и правило остановки; иначе это спам по четырём каналам",
        "Слишком мало каналов",
        "Нужно добавить pop-up",
        "Fallback должен быть только ночью"
      ],
      answer: 0,
      explanation: "Fallback — не каскад любой ценой. Он применяется при отсутствии доставки/реакции, с согласием и общим frequency cap."
    }
  ]
}

]);
