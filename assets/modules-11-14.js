/* Course modules (part 4 of 4): behavioral, creative, monetization, leadership.
   Module numbers are assigned at runtime from TRACKS in app.js; never hardcode them here. */
window.COURSE_MODULES = (window.COURSE_MODULES || []).concat([

{
  id: "behavioral",
  short: "Behavioral",
  title: "Behavioral Science: архитектура решений",
  lead: "Клиент не оптимизирует LTV. Он выбирает самое простое действие в моменте. Разберём, как проектировать поведение, не скатываясь в манипуляции.",
  duration: 50,
  reviewedAt: "2026-12-20",
  level: "Advanced",
  tags: ["Behavioral Science", "Friction", "Ethics"],
  takeaways: [
    "Разрыв между намерением и действием — норма; знание не равно поведению.",
    "B=MAP и COM-B полезнее «списка биасов»: сначала барьер, потом рычаг.",
    "Friction — переменная дизайна: убирайте её на пути к ценности, но не превращайте отмену в квест.",
    "Биасы работают только в контексте; переносить приём с одного рынка на другой без теста нельзя.",
    "Этический тест: прозрачно, обратимо, не противоречит интересам клиента."
  ],
  content: `
<p class="lead">Behavioral science в CRM — это не коллекция «триггеров», а способ понять, почему человек не делает то, что декларирует. Обычно барьер не в мотивации, а в способности и в своевременном prompt.</p>

<h2 id="gap">Почему клиент не делает то, что говорит</h2>
<p>В исследованиях клиенты завышают готовность покупать, заниматься спортом, продлевать подписку и пользоваться новыми функциями. Это не ложь: намерение формируется в одном контексте, действие — в другом. В CRM это проявляется как «сказал, что важно, но не открыл письмо» и «нажал, но не завершил оплату».</p>
<div class="callout note"><div class="cl">Правило</div><p>Смотрите на <b>revealed preference</b> — что люди реально делают, а не только на то, что выбирают в опросе. Опрос объясняет причину, поведение показывает ограничение.</p></div>

<h2 id="models">Три модели, которые полезнее списка биасов</h2>
<div class="table-wrap"><table>
<thead><tr><th>Модель</th><th>Формула / идея</th><th>Что даёт CRM</th><th>Ограничение</th></tr></thead>
<tbody>
<tr><td><b>Fogg B=MAP</b></td><td>Behavior = Motivation × Ability × Prompt</td><td>Если поведение не происходит, проверьте все три компонента, а не только мотивацию</td><td>Не объясняет социальные и структурные барьеры</td></tr>
<tr><td><b>COM-B</b></td><td>Capability, Opportunity, Motivation → Behavior</td><td>Помогает найти барьеры: знание, доступность, среда, привычка</td><td>Требует качественных данных, не только аналитики</td></tr>
<tr><td><b>EAST</b></td><td>Easy, Attractive, Social, Timely</td><td>Быстрый чек-лист для коммуникации и формы</td><td>Может превратиться в поверхностные «улучшения»</td></tr>
</tbody></table></div>
<p>Начинайте с барьера, а не с приёма. «Добавим social proof» — не гипотеза, пока не понятно, что именно останавливает: недоверие, непонимание цены, страх ошибки или банальное отсутствие времени.</p>
<div class="table-wrap"><table>
<thead><tr><th>Симптом</th><th>Вероятный барьер</th><th>Что проверить</th><th>Вмешательство</th></tr></thead>
<tbody>
<tr><td>Соглашается, но не покупает</td><td>Ability или Prompt</td><td>Сколько шагов, когда напоминание</td><td>Упростить путь, дать триггер в момент решения</td></tr>
<tr><td>Открывает, но не кликает</td><td>Clarity или Trust</td><td>Понятен ли следующий шаг, есть ли proof</td><td>Message match, доказательство рядом с CTA</td></tr>
<tr><td>Начинает форму и бросает</td><td>Friction</td><td>Поля, ошибки, скорость, мобильный ввод</td><td>Сократить, предзаполнить, починить ошибки</td></tr>
<tr><td>Продлевает, но не пользуется</td><td>Value / Habit</td><td>Дошёл ли до первого результата</td><td>Onboarding, привычка, напоминание о ценности</td></tr>
<tr><td>Отменяет в конце периода</td><td>Price / Value / Alternative</td><td>Причина, альтернатива, usage</td><td>Pause, downgrade, human assist, а не только скидка</td></tr>
</tbody></table></div>

<h2 id="biases">Биасы как рычаги — с этической границей</h2>
<div class="table-wrap"><table>
<thead><tr><th>Принцип</th><th>Как проявляется</th><th>Пример в CRM</th><th>Этическая граница</th></tr></thead>
<tbody>
<tr><td><b>Default effect</b></td><td>Люди склонны оставлять предустановленный вариант</td><td>Предвыбранный annual plan, автопродление, канал уведомлений</td><td>Default должен быть выгоден клиенту и легко обратим</td></tr>
<tr><td><b>Loss aversion</b></td><td>Потеря ощущается сильнее эквивалентного выигрыша</td><td>«Вы потеряете сохранённый прогресс», «останется 2 дня»</td><td>Только реальная потеря, не выдуманный дедлайн</td></tr>
<tr><td><b>Social proof</b></td><td>Решения других снижают неопределённость</td><td>«12 000 клиентов продлили», отзывы у CTA</td><td>Данные должны быть правдивыми и проверяемыми</td></tr>
<tr><td><b>Anchoring</b></td><td>Первое число задаёт шкалу</td><td>Показ annual рядом с monthly, premium рядом с basic</td><td>Anchor не должен скрывать реальную цену</td></tr>
<tr><td><b>Scarcity</b></td><td>Ограниченность повышает ценность</td><td>«Осталось 3 места», лимит бонуса</td><td>Дефицит должен быть настоящим</td></tr>
<tr><td><b>Reciprocity</b></td><td>Получив ценность, человек хочет ответить</td><td>Бесплатный гайд, полезный отчёт, демо</td><td>Без скрытого обязательства</td></tr>
<tr><td><b>Commitment</b></td><td>Маленькое действие повышает вероятность следующего</td><td>Микро-шаг в onboarding, выбор цели</td><td>Не превращать в воронку навязывания</td></tr>
<tr><td><b>Choice overload</b></td><td>Слишком много опций увеличивает отказ</td><td>Три плана вместо семи, один CTA</td><td>Не скрывать важные альтернативы</td></tr>
</tbody></table></div>
<div class="callout trap"><div class="cl">Ловушка</div><p>Биас — это не кнопка «увеличить конверсию». Один и тот же приём может работать в одном сегменте и вызывать раздражение в другом. Без сегмента, контекста и guardrails это не behavioral science, а случайный рост.</p></div>

<h2 id="friction">Friction: где ускорять, где тормозить</h2>
<p>Friction — это любое усилие, которое человек должен приложить: шаги, поля, ожидание, неопределённость, переключение канала. На пути к ценности её нужно убирать. В рискованных действиях — например, удаление аккаунта, крупная покупка, отмена подписки — прозрачное подтверждение уместно, но оно не должно превращаться в препятствие.</p>
<ul>
<li><b>Покупка:</b> меньше шагов, предзаполнение, понятная цена, один CTA, работающая оплата.</li>
<li><b>Onboarding:</b> один первый результат, а не экскурсия по всем функциям.</li>
<li><b>Отмена:</b> легко найти, понять последствия, выбрать альтернативу (pause/downgrade), но не «застрять».</li>
<li><b>Смена канала:</b> не заставляйте звонить, если можно решить в два клика.</li>
</ul>

<h3>Friction × Pressure: где вы находитесь</h3>
<p>По горизонтали — сколько усилий требует путь; по вертикали — сколько давления вы добавляете. Хороший дизайн стремится в левый нижний угол: легко, прозрачно, без давления.</p>
<div class="matrix2">
  <div class="m2q q1"><div class="k">Низкий friction · низкое давление</div><b>Помощь</b><p>Понятно, легко, без принуждения. Клиент принимает решение, о котором не пожалеет.</p><span class="tag em">Цель</span></div>
  <div class="m2q q2"><div class="k">Низкий friction · высокое давление</div><b>Манипуляция</b><p>Легко нажать, но выбор навязан: предвыбранные опции, скрытые условия, ложная срочность.</p><span class="tag coral">Риск</span></div>
  <div class="m2q q3"><div class="k">Высокий friction · низкое давление</div><b>Сложно</b><p>Благие намерения, плохой UX: длинная форма, непонятная цена, сложная отмена.</p><span class="tag">Потеря</span></div>
  <div class="m2q q4"><div class="k">Высокий friction · высокое давление</div><b>Тёмный паттерн</b><p>Клиента удерживают против его интересов. Краткосрочный рост, долгосрочный ущерб.</p><span class="tag coral">Стоп</span></div>
</div>

<h2 id="choice">Choice architecture без тёмных паттернов</h2>
<p>Хорошая архитектура выбора помогает клиенту принять решение, о котором он не пожалеет. Плохая — подталкивает к решению, выгодному только бизнесу.</p>
<div class="table-wrap"><table>
<thead><tr><th>Приём</th><th>Хорошая версия</th><th>Тёмная версия</th></tr></thead>
<tbody>
<tr><td>Default</td><td>Полезный annual plan с понятной экономией</td><td>Скрытое автопродление без напоминания</td></tr>
<tr><td>Urgency</td><td>Реальный дедлайн с понятной причиной</td><td>Таймер, который перезапускается</td></tr>
<tr><td>Social proof</td><td>Проверяемые отзывы и цифры</td><td>Выдуманные «клиенты» и рейтинги</td></tr>
<tr><td>Bundle</td><td>Экономия за счёт общего контекста</td><td>Ненужные опции, которые нельзя убрать</td></tr>
<tr><td>Cancel flow</td><td>Pause/downgrade как альтернатива</td><td>«Позвоните нам», чтобы отписаться</td></tr>
</tbody></table></div>

<h2 id="audit">Behavioral journey audit</h2>
<p>Проведите аудит по шести стадиям и трём линзам:</p>
<ol>
<li><b>Motivation</b>: клиент понимает, зачем ему это? Ценность конкретна?</li>
<li><b>Ability</b>: может ли он сделать это без звонка, лишних полей и ожидания?</li>
<li><b>Prompt</b>: находится ли напоминание в момент, когда действие возможно?</li>
</ol>
<p>Для каждой стадии — onboarding, habit, renewal, at-risk, win-back, cancel — зафиксируйте барьер, intervention, метрику и этический риск. Не начинайте с креатива, пока барьер не назван.</p>
<div class="flow">
  <div class="flow-step"><div class="n">01</div><b>Observe</b><small>funnel / replay / tickets</small></div><div class="flow-arrow">→</div>
  <div class="flow-step"><div class="n">02</div><b>Diagnose</b><small>B=MAP / COM-B</small></div><div class="flow-arrow">→</div>
  <div class="flow-step"><div class="n">03</div><b>Design</b><small>intervention + ethics</small></div><div class="flow-arrow">→</div>
  <div class="flow-step"><div class="n">04</div><b>Test</b><small>holdout / MDE</small></div><div class="flow-arrow">→</div>
  <div class="flow-step gate"><div class="n">05</div><b>Guardrail</b><small>complaint / refund / churn</small></div>
</div>
<div class="table-wrap"><table>
<thead><tr><th>Гипотеза</th><th>Intervention</th><th>Primary</th><th>Guardrail</th></tr></thead>
<tbody>
<tr><td>Клиент не понимает, что получит</td><td>Один outcome + пример результата</td><td>Activation</td><td>Support load</td></tr>
<tr><td>Боится списания</td><td>Прозрачные условия + отмена в два клика</td><td>Trial → paid</td><td>Refund</td></tr>
<tr><td>Откладывает продление</td><td>Напоминание за 14 дней + план</td><td>Renewal</td><td>Unsubscribe</td></tr>
<tr><td>Не видит смысла возвращаться</td><td>Персональный прогресс + новый результат</td><td>D30 retention</td><td>Complaint</td></tr>
</tbody></table></div>

<div data-lab="behavioral-audit"></div>

<h2 id="ethics">Этика и цена ошибки</h2>
<p>Тёмные паттерны дают краткосрочный рост и долгосрочный долг: жалобы, chargebacks, отписки, регуляторные риски и потерю доверия. Регуляторный контекст: <a class="cite" href="https://www.ftc.gov/reports/bringing-dark-patterns-light" target="_blank" rel="noopener noreferrer">FTC, Bringing Dark Patterns to Light</a> · <a class="cite" href="https://eur-lex.europa.eu/eli/dir/2005/29/oj" target="_blank" rel="noopener noreferrer">Директива ЕС 2005/29/EC о недобросовестной коммерческой практике</a>. Проверяйте intervention тремя вопросами:</p>
<ul>
<li><b>Прозрачно?</b> Клиент понимает, что происходит и на каких условиях.</li>
<li><b>Обратимо?</b> Он может легко отменить, вернуть, изменить решение.</li>
<li><b>В его интересах?</b> Вы бы согласились на такое же решение для себя?</li>
</ul>
<div class="callout practice"><div class="cl">Практика</div><p>Добавьте в эксперимент guardrails: complaint rate, refund, unsubscribe, support contacts, 60-day churn. Если рост конверсии достигнут за счёт этих метрик — это не успех, а перенос проблемы в будущее.</p></div>

<h2 id="segments">Сегменты и культура: один приём не работает для всех</h2>
<p>Behavioral science чувствительна к контексту. То, что снижает трение у молодой B2C-аудитории, может восприниматься как давление в B2B или регулируемом рынке. Проверяйте три различия:</p>
<div class="grid-3">
  <div class="panel"><div class="k">B2C, низкий чек</div><h4>Скорость и простота</h4><p>Мало шагов, понятная цена, мгновенная выгода. Social proof и default работают, но ложная срочность быстро вызывает жалобы.</p></div>
  <div class="panel"><div class="k">B2B / high-ticket</div><h4>Доверие и риск</h4><p>Proof, кейсы, безопасность, human contact. Default и давление неуместны: решение принимает комитет, цена ошибки высока.</p></div>
  <div class="panel"><div class="k">Регулируемый рынок</div><h4>Прозрачность</h4><p>Consent, условия, отмена, доступность. Любой «рост» через скрытые условия — юридический и репутационный риск.</p></div>
</div>
<p>Культурные различия тоже важны: прямая срочность, юмор, обращение к статусу и социальное доказательство по-разному считываются в разных странах. Локализуйте не только текст, но и силу приёма; тестируйте на локальной аудитории, а не переносите результат из другого рынка.</p>

<h2 id="case">Разбор: «сложная отмена снизила churn»</h2>
<p>Команда добавила три экрана и звонок в поддержку при отмене. Churn в моменте упал, но выросли жалобы, chargebacks и нагрузка на поддержку; часть клиентов ушла с негативом и не вернулась. Это не удержание, а отсрочка. Правильнее — понять причину, предложить pause/downgrade, сделать отмену простой и сохранить доверие.</p>

<h2 id="checklist">Чек-лист модуля</h2>
<ul>
<li>Барьер назван до выбора приёма.</li>
<li>Проверены motivation, ability, prompt.</li>
<li>Friction убран на пути к ценности; отмена остаётся простой.</li>
<li>Биас используется прозрачно и обратимо.</li>
<li>Есть guardrails на доверие и жалобы.</li>
<li>Эффект измеряется на поведении, а не на декларациях.</li>
</ul>
`,
  caseHtml: `<h2 id="minicase">Кейс: предвыбранный чекбокс</h2>
<p>Сервис перевёл пробный период на автопродление: галочка согласия предвыбрана, отмена только через обращение в поддержку. На 20 000 триалов конверсия в платных выросла с 12,0% до 14,2%. Возвраты среди новых платных выросли с 2,1% до 11,2%. Жалобы на письма: 18 на 10 000 доставленных против 310 после изменения.</p>
<div class="case-q"><b>Вопрос.</b> Был ли рост конверсии успехом? Посчитайте чистых платящих после возвратов и назовите принцип, который нарушили.</div>
<details class="case-answer"><summary><span class="case-open-txt">Показать разбор</span><span class="case-close-txt">Скрыть разбор</span></summary><div class="case-body">
<p>До изменения: 20 000 × 12,0% = 2 400 платных, возвратов 2,1% — 50 человек, чистых 2 350. После: 20 000 × 14,2% = 2 840 платных, возвратов 11,2% — 318, чистых 2 522. Прирост чистых всего +172, или +7,3%, хотя конверсия «выросла» на 18%.</p>
<p>Дальше хуже: 310 жалоб на 10 000 против 18 — рост в 17 раз. Это прямой удар по репутации домена и deliverability, который проявится в следующих кампаниях.</p>
<p>Нарушены сразу два принципа поведенческой архитектуры: прозрачность (условия продления не очевидны) и обратимость (отмена через поддержку — намеренное трение). Предвыбранный чекбокс и сложная отмена — классический тёмный паттерн: он покупает конверсию в моменте за счёт доверия.</p>
<p><b>Вывод.</b> Считайте чистых платящих после возвратов и смотрите guardrails: возвраты, жалобы, отписки, chargebacks. Корректная версия того же приёма: автопродление включено по умолчанию, но явно показано, как отключить в один клик. Конверсия может быть ниже 14,2%, зато чистые платящие и репутация не просядут.</p>
</div></details>
<p class="case-src">Синтетический пример: числа условные и не являются бенчмарками.</p>`,

  quiz: [
    {
      q: "Клиент говорит, что хочет продлить подписку, но не продлевает. Что проверить в первую очередь по B=MAP?",
      options: [
        "Мотивацию, способность и своевременность prompt, а не только «желание»",
        "Только цену",
        "Только креатив письма",
        "Только сегмент по возрасту"
      ],
      answer: 0,
      explanation: "Поведение требует совпадения мотивации, способности и триггера. Декларация намерения не гарантирует действие."
    },
    {
      q: "Какой вариант использования default effect этичен?",
      options: [
        "Предвыбрать полезный клиенту annual plan с понятной экономией и возможностью изменить выбор",
        "Скрыто включить автопродление без напоминания",
        "Предвыбрать все дополнительные платные опции",
        "Спрятать отказ от подписки"
      ],
      answer: 0,
      explanation: "Default допустим, если он прозрачен, выгоден клиенту и легко обратим. Скрытые опции — тёмный паттерн."
    },
    {
      q: "Где friction может быть уместен?",
      options: [
        "В прозрачном подтверждении рискованного действия, но не в препятствии отмене",
        "В оплате, чтобы проверить намерение",
        "В отмене подписки, чтобы удержать клиента",
        "В onboarding, чтобы увеличить вовлечение"
      ],
      answer: 0,
      explanation: "Friction на пути к ценности вредит. В рискованных действиях допустимо подтверждение, но отмена должна оставаться простой."
    },
    {
      q: "Что важнее для оценки behavioral intervention?",
      options: [
        "Поведение и guardrails: жалобы, refund, unsubscribe, 60-day churn",
        "Только click-through rate",
        "Только результат опроса до запуска",
        "Красота креатива"
      ],
      answer: 0,
      explanation: "Краткосрочный клик может скрывать ухудшение доверия и отток. Нужны поведенческие исходы и guardrails."
    }
  ]
},

{
  id: "creative",
  short: "Creative & CRO",
  title: "Creative & CRO: идея, сообщение, landing",
  lead: "CRO — не бесконечный A/B кнопок, а система поиска ограничений и проверки идей. Creative — не украшение, а гипотеза о причине действия.",
  duration: 55,
  reviewedAt: "2026-12-20",
  level: "Advanced",
  tags: ["CRO", "Creative", "Landing", "Testing"],
  takeaways: [
    "Конверсия — функция мотивации, ясности, доверия и трения; начинайте с диагностики, а не с кнопки.",
    "Одна идея на ассет; сообщение должно продолжать обещание, а не начинать новое.",
    "Сильные concepts важнее микровариаций: тестируйте идею, затем исполнение.",
    "CRO-приоритизация без impact/confidence/effort превращается в список пожеланий.",
    "Guardrails: refund, unsubscribe, complaint, 60-day retention — иначе локальный рост убивает экономику."
  ],
  content: `
<p class="lead">CRO часто сводят к цвету кнопки. Но если оффер непонятен или landing не совпадает с обещанием, цвет не спасёт. Задача — найти ограничение и проверить гипотезу о причине, а не коллекционировать «лучшие практики».</p>

<h2 id="diagnose">CRO как диагностика</h2>
<p>Полезная декомпозиция:</p>
<div class="formula"><span class="fl">Упрощённая модель конверсии</span>Conversion &asymp; Motivation &times; Clarity &times; Trust / Friction</div>
<ul>
<li><b>Motivation</b>: клиент понимает, зачем ему это и почему сейчас.</li>
<li><b>Clarity</b>: обещание, цена, следующий шаг считываются за секунды.</li>
<li><b>Trust</b>: доказательство, прозрачность, снятие риска.</li>
<li><b>Friction</b>: шаги, поля, ожидание, ошибки, неопределённость.</li>
</ul>
<p>Если падает click-to-purchase, причина может быть в motivation (не тот сегмент), clarity (непонятно, что покупаю), trust (боюсь списания) или friction (не проходит оплата). Это четыре разных проекта, а не один A/B.</p>
<div class="funnel-mini">
  <div class="funnel-row"><span>Impression</span><div class="funnel-track"><i style="width:100%"></i></div><span><b>100%</b> · охват</span></div>
  <div class="funnel-row"><span>Click</span><div class="funnel-track"><i style="width:2.4%;background:var(--em-2)"></i></div><span><b>2,4%</b> · message</span></div>
  <div class="funnel-row"><span>Landing</span><div class="funnel-track"><i style="width:1.7%;background:var(--amber)"></i></div><span><b>70%</b> от click</span></div>
  <div class="funnel-row"><span>Add to cart</span><div class="funnel-track"><i style="width:0.3%;background:var(--blue);min-width:3px"></i></div><span><b>18%</b> · offer</span></div>
  <div class="funnel-row"><span>Purchase</span><div class="funnel-track"><i style="width:0.13%;background:var(--coral);min-width:3px"></i></div><span><b>40%</b> · trust</span></div>
</div>
<p class="small" style="margin-top:-4px">Иллюстративная воронка: на каждом шаге своя гипотеза. Падение на click — message/angle; на landing — match и proof; на purchase — trust, цена, платёж.</p>

<h2 id="idea">Одна идея на ассет</h2>
<p>Сильное сообщение строится по иерархии:</p>
<ol>
<li><b>Insight</b> — что мы знаем о клиенте и его барьере.</li>
<li><b>Promise</b> — какой результат он получит.</li>
<li><b>Mechanism</b> — почему это сработает.</li>
<li><b>Proof</b> — почему можно верить.</li>
<li><b>CTA</b> — что сделать сейчас.</li>
</ol>
<div class="flow">
  <div class="flow-step"><div class="n">01</div><b>Insight</b><small>барьер / мотив</small></div><div class="flow-arrow">→</div>
  <div class="flow-step"><div class="n">02</div><b>Promise</b><small>результат</small></div><div class="flow-arrow">→</div>
  <div class="flow-step"><div class="n">03</div><b>Mechanism</b><small>почему сработает</small></div><div class="flow-arrow">→</div>
  <div class="flow-step"><div class="n">04</div><b>Proof</b><small>почему верить</small></div><div class="flow-arrow">→</div>
  <div class="flow-step"><div class="n">05</div><b>CTA</b><small>один шаг</small></div>
</div>
<p>Если в письме три равноправные идеи, клиент не запомнит ни одну. Один ассет — одна задача: активировать, продлить, вернуть, апгрейдить.</p>

<h2 id="angles">Hook/angle matrix</h2>
<p>Не «придумывайте креатив», а комбинируйте:</p>
<div class="table-wrap"><table>
<thead><tr><th>Аудитория / барьер</th><th>Angle</th><th>Доказательство</th><th>CTA</th></tr></thead>
<tbody>
<tr><td>Новый клиент, не понимает ценность</td><td>Быстрый первый результат</td><td>Кейс за 7 дней</td><td>Начать с одного шага</td></tr>
<tr><td>Платит, но не пользуется</td><td>Упущенная ценность</td><td>Персональный прогресс</td><td>Вернуться к цели</td></tr>
<tr><td>Сомневается в цене</td><td>Стоимость бездействия</td><td>Расчёт экономии</td><td>Сравнить планы</td></tr>
<tr><td>Боится списания</td><td>Прозрачность и контроль</td><td>Условия, отмена в два клика</td><td>Попробовать безопасно</td></tr>
</tbody></table></div>
<p>Angle — это не headline. Это причина, по которой клиент должен пересмотреть решение. Headline — одна из её формулировок.</p>
<h3>Creative brief: восемь полей</h3>
<div class="table-wrap"><table>
<thead><tr><th>Поле</th><th>Вопрос</th><th>Пример</th></tr></thead>
<tbody>
<tr><td><b>Audience</b></td><td>Кто и на какой стадии?</td><td>Новый клиент, 3-й день trial</td></tr>
<tr><td><b>Barrier</b></td><td>Что мешает действию?</td><td>Не понимает, что входит в план</td></tr>
<tr><td><b>Insight</b></td><td>Что мы знаем о причине?</td><td>Боится скрытых списаний</td></tr>
<tr><td><b>Promise</b></td><td>Какой результат?</td><td>Понятная цена и отмена в два клика</td></tr>
<tr><td><b>Proof</b></td><td>Почему верить?</td><td>Условия, отзыв, пример</td></tr>
<tr><td><b>CTA</b></td><td>Один шаг?</td><td>Посмотреть план</td></tr>
<tr><td><b>Guardrail</b></td><td>Что не должно ухудшиться?</td><td>Refund, complaint</td></tr>
<tr><td><b>Measurement</b></td><td>Как поймём, что сработало?</td><td>Revenue per eligible, holdout</td></tr>
</tbody></table></div>

<h2 id="landing">Landing: продолжение обещания</h2>
<p>Landing не начинается с нуля. Он продолжает то, что клиент уже прочитал.</p>
<ul>
<li><b>Above the fold</b>: понятно, что это, для кого, какой результат и что нажать.</li>
<li><b>Message match</b>: заголовок повторяет обещание письма/ads, а не меняет тему.</li>
<li><b>Proof</b>: цифры, отзывы, логотипы, сертификаты — рядом с точкой сомнения.</li>
<li><b>Objections</b>: цена, условия, безопасность, «а если не подойдёт».</li>
<li><b>Risk reversal</b>: гарантия, trial, пауза, отмена.</li>
<li><b>One CTA</b>: без конкурирующих действий.</li>
<li><b>Form</b>: только необходимые поля; ошибки понятные; мобильный платёж работает.</li>
</ul>
<div class="wireframe">
  <div class="wf-canvas">
    <div class="wf-block"><b>1. Header</b>логотип, навигация, вход</div>
    <div class="wf-block hero"><b>2. Hero</b>один outcome + для кого + CTA<br><span style="color:var(--em)">«Сдайте экзамен с первого раза»</span></div>
    <div class="wf-block proof"><b>3. Proof</b>цифра / отзыв / логотипы</div>
    <div class="wf-block"><b>4. Objections</b>цена, условия, безопасность, «а если не подойдёт»</div>
    <div class="wf-block cta">5. Primary CTA · один шаг</div>
    <div class="wf-block"><b>6. Risk reversal</b>гарантия, trial, пауза, отмена</div>
    <div class="wf-block"><b>7. Footer</b>legal, consent, контакты</div>
  </div>
  <div class="wf-notes">
    <div class="wf-note"><b>1–2.</b> Проверьте message match: заголовок продолжает обещание, а не меняет тему.</div>
    <div class="wf-note"><b>3–4.</b> Proof и objections должны стоять рядом с точкой сомнения, а не в футере.</div>
    <div class="wf-note"><b>5.</b> Один CTA. Вторичные действия не должны конкурировать с основным.</div>
    <div class="wf-note"><b>6–7.</b> Снятие риска и юридическая прозрачность — часть конверсии, а не «формальность».</div>
  </div>
</div>

<h2 id="research">Research stack</h2>
<div class="table-wrap"><table>
<thead><tr><th>Источник</th><th>Что даёт</th><th>Ограничение</th></tr></thead>
<tbody>
<tr><td>Funnel analytics</td><td>Где теряются пользователи</td><td>Не объясняет почему</td></tr>
<tr><td>Session replay</td><td>Поведение и ошибки</td><td>Приватность, выборочность</td></tr>
<tr><td>Heatmaps</td><td>Внимание и клики</td><td>Не показывает намерение</td></tr>
<tr><td>On-site survey</td><td>Причина отказа</td><td>Маленькая выборка, bias</td></tr>
<tr><td>Customer interviews</td><td>Язык и барьеры</td><td>Не масштабируется, self-report</td></tr>
<tr><td>Support tickets</td><td>Реальные трения</td><td>Только те, кто дошёл до поддержки</td></tr>
</tbody></table></div>
<p>Триангулируйте: аналитика показывает <i>где</i>, качественные методы — <i>почему</i>, эксперимент — <i>что изменится</i>.</p>

<h3>B2C и B2B: разные ограничения</h3>
<div class="table-wrap"><table>
<thead><tr><th>Аспект</th><th>B2C / low-ticket</th><th>B2B / high-ticket</th></tr></thead>
<tbody>
<tr><td>Решение</td><td>Быстрое, эмоциональное, индивидуальное</td><td>Комитет, риск, бюджет, интеграция</td></tr>
<tr><td>Главный барьер</td><td>Ясность и трение</td><td>Доверие, security, ROI, внутренние согласования</td></tr>
<tr><td>Proof</td><td>Отзывы, цифры, простота</td><td>Кейсы, пилоты, SLA, безопасность, референсы</td></tr>
<tr><td>CTA</td><td>Купить / попробовать</td><td>Demo / pilot / расчёт ROI</td></tr>
<tr><td>Цикл теста</td><td>Дни</td><td>Недели–месяцы</td></tr>
</tbody></table></div>

<h2 id="prioritize">Приоритизация CRO</h2>
<p>ICE (Impact, Confidence, Effort) полезен, если вы честно оцениваете confidence. Ошибка — ставить высокий impact гипотезам, которые не меняют ограничение.</p>
<div class="formula"><span class="fl">ICE</span>ICE = Impact &times; Confidence / Effort<br><span class="cm">Impact — на целевую метрику, не на «вовлечённость».</span></div>
<p>Разделяйте <b>big bets</b> (новый оффер, pricing, onboarding) и <b>quick wins</b> (ясность, proof, форма). Big bets требуют мощности и времени; quick wins можно проверить быстрее, но они редко спасают плохой оффер.</p>

<h2 id="testing">Creative testing</h2>
<ul>
<li><b>Concept vs execution</b>: сначала проверьте идею (angle), потом формулировку/дизайн.</li>
<li><b>Один элемент</b> за раз, если эффекты не взаимодействуют; иначе factorial с достаточной мощностью.</li>
<li><b>Не тестируйте 10 вариантов на маленькой базе</b> без поправки на множественность.</li>
<li><b>Смотрите long-term</b>: novelty может дать краткий рост, который исчезнет.</li>
<li><b>Guardrails</b>: refund, unsubscribe, complaint, 60-day retention.</li>
</ul>
<div class="callout trap"><div class="cl">Ловушка</div><p>«Кнопка дала +0,2%» может быть шумом. Если вы не посчитали MDE и не зафиксировали горизонт, это не результат, а случайность.</p></div>

<h2 id="ai">AI и creative</h2>
<p>AI снижает стоимость вариантов, но увеличивает риск однородного «среднего» контента. Выигрывают те, у кого есть:</p>
<ul>
<li>сильный insight и позиционирование;</li>
<li>бренд-система и taste;</li>
<li>процесс оценки вариантов (evals, brand safety, legal);</li>
<li>гипотезы, а не просто генерация текста.</li>
</ul>

<div data-lab="cro-prioritization"></div>

<h2 id="case">Разбор: «кнопка +0,2%, а проблема в оффере»</h2>
<p>Команда месяц тестировала цвет и текст CTA. Конверсия не росла. Интервью показали: клиенты не понимали, что входит в план и можно ли отменить. Решение — comparison table, прозрачные условия и новый trial, а не кнопка. CRO начался с диагностики, а не с дизайна.</p>

<h2 id="checklist">Чек-лист модуля</h2>
<ul>
<li>Ограничение названо: motivation, clarity, trust или friction.</li>
<li>Одна идея на ассет; сообщение совпадает с landing.</li>
<li>Proof стоит рядом с сомнением.</li>
<li>Гипотезы приоритизированы по impact/confidence/effort.</li>
<li>Есть MDE, горизонт и guardrails.</li>
<li>AI-креатив проходит brand/legal/quality-проверку.</li>
</ul>
`,
  caseHtml: `<h2 id="minicase">Кейс: кнопка с ICE 26 и эффект на шесть недель</h2>
<p>CRO-команда собрала 40 гипотез и оценила их по ICE. Лидером стала «новая кнопка с другим текстом»: Impact 9, Confidence 9, Ease 8, сумма 26. Тест на 8 000 пользователей в каждом варианте: конверсия 3,2% → 3,5%, относительный lift 9,4%, 95% CI для разницы [0,05; 0,55] п.п. Через шесть недель после раскатки конверсия выровнялась: 3,22% против 3,25%.</p>
<div class="case-q"><b>Вопрос.</b> Почему ICE-оценка ввела в заблуждение и что команда упустила в дизайне теста?</div>
<details class="case-answer"><summary><span class="case-open-txt">Показать разбор</span><span class="case-close-txt">Скрыть разбор</span></summary><div class="case-body">
<p>Confidence 9 не подкреплена ничем: до теста не было данных о том, что текст кнопки вообще влияет на конверсию. На деле уверенность в такой гипотезе — 2–3 из 10. ICE не запрещает ставить высокие баллы, но с честной confidence идея «кнопка» получила бы около 9×3×8 = 18 и не обогнала бы концептуальные гипотезы лендинга и оффера.</p>
<p>Второе: тест проверял исполнение (execution), а не концепцию (concept). Новая кнопка не меняла причину отказа, поэтому эффект оказался краткосрочным новизной: к шестому сезону он исчез. Статистическая значимость при границе CI 0,05 п.п. была на грани — выборка лишь-лишь ловила эффект, а не устойчивую механику.</p>
<p>Третье: горизонт. Шесть недель никто не смотрел на когорту после раскатки, хотя novelty-эффект — известный риск в CRM.</p>
<p><b>Вывод.</b> Концептуальные гипотезы проверяйте на качественных метриках до запуска (concept-тест), execution-тесты держите дольше горизонта новизны и смотрите эффект на повторных когортах. ICE полезен как фильтр, когда confidence честная, а Ease не съедает риск.</p>
</div></details>
<p class="case-src">Синтетический пример: числа условные и не являются бенчмарками.</p>`,

  quiz: [
    {
      q: "Что означает «одна идея на ассет»?",
      options: [
        "У сообщения одна задача и один основной смысл, а не три равноправных обещания",
        "В письме должна быть одна картинка",
        "Можно использовать только один канал",
        "Нужно тестировать только одну кнопку"
      ],
      answer: 0,
      explanation: "Конкурирующие идеи размывают внимание. Один ассет — одна задача и один primary CTA."
    },
    {
      q: "Где чаще всего теряется конверсия после клика?",
      options: [
        "В message match, ясности условий, доверии и трении оплаты",
        "Только в цвете кнопки",
        "Только в длине письма",
        "В количестве сотрудников CRM-команды"
      ],
      answer: 0,
      explanation: "Landing и оплата — частые точки потерь. Обещание должно продолжаться, условия — быть понятными, платёж — работать."
    },
    {
      q: "Чем concept-тест отличается от execution-теста?",
      options: [
        "Concept проверяет идею/angle, execution — формулировку, дизайн или CTA",
        "Concept всегда дешевле",
        "Execution не требует выборки",
        "Это одно и то же"
      ],
      answer: 0,
      explanation: "Сначала проверяют, работает ли причина/идея, затем — как её лучше исполнить."
    },
    {
      q: "Почему ICE без честной confidence опасен?",
      options: [
        "Он продвигает идеи с высоким impact, но низкой вероятностью эффекта",
        "Он не учитывает effort",
        "Он применим только к email",
        "Он всегда занижает impact"
      ],
      answer: 0,
      explanation: "Confidence — калибровка. Без неё приоритет получают красивые, но нереалистичные гипотезы."
    }
  ]
},

{
  id: "monetization",
  short: "Monetization",
  title: "Offer Strategy & Subscription Monetization",
  lead: "Монетизация — это не цена, а архитектура выбора: планы, trial, скидки, expansion и NRR. Разберём, как принимать решения, а не копировать тарифы конкурентов.",
  duration: 60,
  reviewedAt: "2026-12-20",
  level: "Advanced",
  tags: ["Pricing", "Packaging", "NRR", "Subscription"],
  takeaways: [
    "Цена без упаковки и trial — половина решения; клиент покупает не «доступ», а способ закрыть задачу.",
    "Annual plan — это не только скидка: это cash flow, churn и обязательство; считайте все три эффекта.",
    "Скидка должна иметь срок, право и sunset; иначе она становится новой ценой.",
    "NRR — не одна метрика, а мост: retention + expansion − contraction − churn.",
    "Price increase и trial-изменения проверяются на когортах, а не на общем графике."
  ],
  content: `
<p class="lead">Монетизация в CRM начинается не с кнопки «купить», а с вопроса: за что клиент платит, почему выбирает этот план и что заставит его платить больше или дольше. Цена — только одна из переменных.</p>

<h2 id="system">Монетизация как система</h2>
<div class="table-wrap"><table>
<thead><tr><th>Элемент</th><th>Вопрос</th><th>Метрика</th></tr></thead>
<tbody>
<tr><td><b>Price</b></td><td>Сколько и за что?</td><td>ARPU, ARPPU, willingness to pay</td></tr>
<tr><td><b>Packaging</b></td><td>Как разбиты функции и лимиты?</td><td>Plan mix, upgrade rate</td></tr>
<tr><td><b>Trial</b></td><td>Как клиент пробует ценность?</td><td>Trial → paid, time-to-value</td></tr>
<tr><td><b>Discount</b></td><td>Когда и кому даём стимул?</td><td>Contribution, refund, repeat</td></tr>
<tr><td><b>Expansion</b></td><td>Как растёт ценность и чек?</td><td>NRR, expansion MRR</td></tr>
<tr><td><b>Churn</b></td><td>Почему уходят?</td><td>Logo/revenue churn, save rate</td></tr>
</tbody></table></div>

<h2 id="packaging">Packaging: планы и границы</h2>
<p>Хорошая упаковка помогает клиенту выбрать, а не запутывает. Три типовые оси:</p>
<ul>
<li><b>Good / better / best</b> — сегменты по потребности и готовности платить.</li>
<li><b>Usage / seats / limits</b> — цена растёт вместе с ценностью; нужен понятный порог.</li>
<li><b>Feature gating</b> — premium-функции, которые действительно нужны сегменту, а не случайный набор.</li>
</ul>
<div class="pricing">
  <div class="plan"><div class="k">Starter</div><h4>Базовый результат</h4><div class="price">$19<small>/мес</small></div><ul><li>1 проект</li><li>Базовая аналитика</li><li>Email-поддержка</li></ul></div>
  <div class="plan featured"><span class="badge">часто выбирают</span><div class="k">Growth</div><h4>Для растущей команды</h4><div class="price">$49<small>/мес</small></div><ul><li>5 проектов</li><li>Сегменты и автоматизация</li><li>Приоритетная поддержка</li></ul></div>
  <div class="plan"><div class="k">Scale</div><h4>Для нескольких команд</h4><div class="price">$99<small>/мес</small></div><ul><li>Безлимит проектов</li><li>SSO и роли</li><li>Выделенный менеджер</li></ul></div>
</div>
<p class="small" style="margin-top:-4px">Иллюстративная упаковка: цена растёт вместе с ценностью, а средний план — anchor. Проверяйте не «нравится ли», а выбор и удержание на реальных когортах.</p>
<h3>Willingness to pay: что можно и нельзя узнать</h3>
<div class="table-wrap"><table>
<thead><tr><th>Метод</th><th>Что даёт</th><th>Ограничение</th></tr></thead>
<tbody>
<tr><td>Van Westendorp</td><td>Диапазон приемлемой цены</td><td>Гипотетический выбор, не покупка</td></tr>
<tr><td>Интервью</td><td>Язык ценности и барьеры</td><td>Маленькая выборка, self-report</td></tr>
<tr><td>Pricing A/B</td><td>Реакция на цену в реальном потоке</td><td>Долго, риск каннибализации</td></tr>
<tr><td>Когортный анализ</td><td>Как цена связана с retention</td><td>Корреляция, не причина</td></tr>
</tbody></table></div>
<p>Van Westendorp и прямые вопросы о цене полезны как гипотезы, но не как доказательство: клиенты плохо предсказывают покупку. Проверяйте на реальных когортах и экспериментах.</p>
<div class="callout note"><div class="cl">Принцип</div><p>Если клиент не понимает, за что платит, он будет сравнивать только цену. Ясная упаковка снижает ценовое давление.</p></div>

<h2 id="trial">Trial, freemium и reverse trial</h2>
<div class="table-wrap"><table>
<thead><tr><th>Модель</th><th>Сильная сторона</th><th>Риск</th><th>Когда подходит</th></tr></thead>
<tbody>
<tr><td><b>Free trial</b></td><td>Быстрый доступ к полной ценности</td><td>Низкая конверсия, если нет aha</td><td>Продукт с быстрым результатом</td></tr>
<tr><td><b>Freemium</b></td><td>Широкая воронка, network effects</td><td>Бесплатные пользователи съедают cost-to-serve</td><td>Продукт с вирусностью/сетевым эффектом</td></tr>
<tr><td><b>Reverse trial</b></td><td>Сначала premium-ценность, потом откат</td><td>Откат воспринимается как потеря</td><td>Продукт, где premium очевиден</td></tr>
<tr><td><b>Paid pilot</b></td><td>Проверяет готовность платить</td><td>Дольше и дороже</td><td>B2B / high-ticket</td></tr>
</tbody></table></div>
<p>Главный вопрос trial — не «сколько дней», а «успевает ли клиент дойти до aha-момента». 7 дней с сильным onboarding могут дать больше, чем 30 дней без него.</p>
<div class="funnel-mini">
  <div class="funnel-row"><span>Trial starts</span><div class="funnel-track"><i style="width:100%"></i></div><span><b>100%</b></span></div>
  <div class="funnel-row"><span>Activated</span><div class="funnel-track"><i style="width:55%;background:var(--em-2)"></i></div><span><b>55%</b></span></div>
  <div class="funnel-row"><span>Paid</span><div class="funnel-track"><i style="width:30%;background:var(--amber)"></i></div><span><b>30%</b></span></div>
  <div class="funnel-row"><span>Retained M3</span><div class="funnel-track"><i style="width:20%;background:var(--blue)"></i></div><span><b>20%</b></span></div>
</div>
<p class="small" style="margin-top:-4px">Иллюстративная воронка trial: главный разрыв часто между «начал» и «дошёл до ценности», а не между «trial» и «paid».</p>

<h2 id="annual">Monthly vs annual</h2>
<p>Annual plan даёт бизнесу cash upfront и снижает churn, клиенту — скидку и предсказуемость. Но скидка уменьшает выручку, а обязательство может ухудшить опыт, если продукт не подошёл.</p>
<div class="formula"><span class="fl">Сравнение 12 месяцев</span>Monthly revenue<sub>12</sub> = &sum; p &times; retention<sub>m</sub><br>Annual revenue<sub>12</sub> = 12p &times; (1 &minus; discount)<br><span class="cm">Annual выигрывает по cash, но не всегда по contribution.</span></div>
<p>Считайте три эффекта: <b>cash</b> (деньги сейчас), <b>retention</b> (annual клиенты реже уходят), <b>margin</b> (скидка). Если annual discount 20%, а monthly churn 8%, annual может быть выгоден; если churn 2%, скидка может быть дороже удержания.</p>

<h2 id="discount">Discount policy</h2>
<p>Скидка — это не стратегия, а инструмент с условиями:</p>
<ul>
<li><b>Кому</b>: только сегменту с доказанным барьером, не всей базе.</li>
<li><b>Сколько</b>: глубина, при которой contribution остаётся положительным.</li>
<li><b>Как долго</b>: первый период, а не бессрочно.</li>
<li><b>Что после</b>: понятный sunset и возврат к цене.</li>
<li><b>Почему</b>: причина (win-back, annual prepay, bundle), а не «акция».</li>
</ul>
<div class="formula"><span class="fl">Break-even скидки</span>Требуемый рост конверсии = Margin / (Margin &minus; Discount) &minus; 1</div>
<div class="matrix2">
  <div class="m2q q1"><div class="k">Низкая глубина · короткий срок</div><b>Тест</b><p>Безопасный эксперимент на сегменте. Хорошо для проверки гипотезы, но не для удержания.</p></div>
  <div class="m2q q2"><div class="k">Низкая глубина · долгий срок</div><b>Новая цена</b><p>Клиенты привыкают; возврат к полной цене воспринимается как повышение.</p></div>
  <div class="m2q q3"><div class="k">Высокая глубина · короткий срок</div><b>Стимул</b><p>Сильный импульс, но риск каннибализации и обучения ждать промо.</p></div>
  <div class="m2q q4"><div class="k">Высокая глубина · долгий срок</div><b>Разрушение</b><p>Маржа и ценность бренда падают; вы конкурируете только ценой.</p></div>
</div>

<h2 id="expansion">Expansion и contraction</h2>
<p>NRR раскладывается на мост:</p>
<pre><code>Starting MRR
+ Expansion (upgrade, seats, usage, add-ons)
− Contraction (downgrade, lower usage)
− Churn
= Ending MRR
NRR = Ending / Starting</code></pre>
<p>Expansion не должен быть случайным. Проектируйте пути: когда клиент упирается в лимит, видит новую задачу, добавляет команду. Но не продавайте апгрейд до подтверждённой ценности — это ускоряет churn.</p>
<div class="bridge">
  <div class="bridge-row"><span>Starting MRR</span><div class="bridge-track"><i style="width:90.9%"></i></div><b>1 000 000</b></div>
  <div class="bridge-row lime"><span>+ Expansion</span><div class="bridge-track"><i style="width:10.9%"></i></div><b>+120 000</b></div>
  <div class="bridge-row neg"><span>− Contraction</span><div class="bridge-track"><i style="width:3.6%"></i></div><b>−40 000</b></div>
  <div class="bridge-row neg"><span>− Churn</span><div class="bridge-track"><i style="width:8.2%"></i></div><b>−90 000</b></div>
  <div class="bridge-row total"><span>= Ending MRR</span><div class="bridge-track"><i style="width:90%"></i></div><b>990 000</b></div>
</div>
<p class="small" style="margin-top:-4px">NRR = 99%. Мост показывает, что expansion почти компенсировал churn, но не удержал выручку. Для роста нужен либо больший expansion, либо меньший churn.</p>
<h3>Expansion triggers</h3>
<div class="table-wrap"><table>
<thead><tr><th>Триггер</th><th>Оффер</th><th>Метрика</th><th>Guardrail</th></tr></thead>
<tbody>
<tr><td>Упёрся в лимит</td><td>Следующий план / add-on</td><td>Upgrade rate</td><td>Downgrade, refund</td></tr>
<tr><td>Добавил команду</td><td>Seats / роли</td><td>Seat expansion</td><td>Admin friction</td></tr>
<tr><td>Новая задача</td><td>Bundle / cross-sell</td><td>Attach rate</td><td>Support load</td></tr>
<tr><td>Годовой цикл</td><td>Annual / multi-year</td><td>Annual mix</td><td>Margin, cash</td></tr>
<tr><td>Доказанная ценность</td><td>Premium tier</td><td>ARPU</td><td>30-day churn</td></tr>
</tbody></table></div>

<h2 id="price">Price increases</h2>
<p>Повышение цены — это коммуникационная и продуктовая операция, а не строчка в биллинге. Продумайте:</p>
<ul>
<li>кого затрагивает, какие когорты и контракты;</li>
<li>grandfathering и сроки;</li>
<li>что клиент получает взамен;</li>
<li>каналы и FAQ;</li>
<li>guardrails: churn, downgrade, support load, refund.</li>
</ul>
<div class="table-wrap"><table>
<thead><tr><th>Фаза</th><th>Действие</th><th>Метрика</th></tr></thead>
<tbody>
<tr><td>За 60 дней</td><td>Когорты, контракты, сегменты, сценарии коммуникации</td><td>Затронутая база, revenue at risk</td></tr>
<tr><td>За 30 дней</td><td>FAQ, письма, in-app, поддержка, sales brief</td><td>Open/read, tickets</td></tr>
<tr><td>День X</td><td>Новая цена, grandfathering, понятное объяснение</td><td>Conversion, downgrade</td></tr>
<tr><td>+30 дней</td><td>Разбор, save-сценарии, guardrails</td><td>Churn, refund, NPS</td></tr>
</tbody></table></div>

<h2 id="portfolio">Offer portfolio по lifecycle</h2>
<div class="table-wrap"><table>
<thead><tr><th>Стадия</th><th>Оффер</th><th>Цель</th><th>Метрика</th></tr></thead>
<tbody>
<tr><td>New</td><td>Trial / первый результат</td><td>Активация</td><td>Trial → paid, time-to-value</td></tr>
<tr><td>Habit</td><td>Monthly / annual выбор</td><td>Предсказуемость</td><td>Annual mix, renewal</td></tr>
<tr><td>Expansion</td><td>Upgrade, seats, bundle</td><td>Рост ARPU</td><td>Expansion MRR, NRR</td></tr>
<tr><td>At-risk</td><td>Pause, downgrade, human assist</td><td>Сохранить ценность</td><td>Save rate, revenue saved</td></tr>
<tr><td>Churned</td><td>Win-back с новым условием</td><td>Возврат</td><td>Return rate, 90-day contribution</td></tr>
</tbody></table></div>

<div data-lab="monetization"></div>

<h2 id="case">Разбор: annual со скидкой 30%</h2>
<p>Компания предложила annual со скидкой 30% всей базе. Cash вырос, но contribution margin упал, а часть клиентов, которые и так остались бы, получила скидку без incremental эффекта. Лечение: таргетинг на сегменты с высоким риском churn, скидка 15–20%, holdout, расчёт break-even и отказ от скидки для лояльных. Annual — не всегда «лучше», это trade-off.</p>

<h2 id="checklist">Чек-лист модуля</h2>
<ul>
<li>Упаковка понятна без звонка в продажи.</li>
<li>Trial ведёт к aha, а не просто «14 дней».</li>
<li>Annual discount посчитан по cash, retention и margin.</li>
<li>Скидка имеет сегмент, срок, причину и sunset.</li>
<li>NRR разложен на expansion/contraction/churn.</li>
<li>Price increase имеет план коммуникации и guardrails.</li>
</ul>
`,
  caseHtml: `<h2 id="minicase">Кейс: annual со скидкой 20% — выручка выше, маржа ниже</h2>
<p>1 000 новых подписчиков, тариф 1 000 ₽ в месяц, месячный отток 5%. Команда предлагает annual со скидкой 20%: клиент платит 9 600 ₽ сразу, годовой отток в этом варианте — 18%. Себестоимость обслуживания — 400 ₽ в месяц на клиента, маржа до скидки 60%. Прогноз на 12 месяцев.</p>
<div class="case-q"><b>Вопрос.</b> Сравните варианты за год по выручке, cash и contribution. Что нужно знать про второй год, чтобы принять решение?</div>
<details class="case-answer"><summary><span class="case-open-txt">Показать разбор</span><span class="case-close-txt">Скрыть разбор</span></summary><div class="case-body">
<p>Monthly: сумма выживших = 1 000 × (1 − 0,95¹²) / 0,05 ≈ 9 193 клиенто-месяцев, выручка 9,19 млн ₽, contribution при марже 60% — 5,52 млн ₽. Annual: 1 000 × 9 600 = 9,60 млн ₽ выручки сразу, себестоимость 1 000 × 4 800 = 4,80 млн ₽, contribution — 4,80 млн ₽.</p>
<p>Итог года: annual приносит на 0,41 млн ₽ больше выручки и 9,6 млн ₽ cash сейчас, но на 0,72 млн ₽ меньше contribution: скидка 20% съедает маржу быстрее, чем 5%-й месячный отток успевает «съесть» клиентов.</p>
<p>Решение зависит от двух вещей. Первое — стоимость денег и реинвестирования: 9,6 млн ₽ сегодня при ставке 15% стоят примерно как 10,9 млн ₽ через год, это может перекрыть потерю маржи. Второе — второй год: annual с оттоком 18% продлевает 82% базы и экономит CAC на повторное привлечение; monthly-когорта к концу года теряет 46% и требует новой оплаты трафика.</p>
<p><b>Вывод.</b> Annual оценивайте одновременно по cash, retention и margin, а не «по скидке». Считайте скидку через цену денег и CAC, проверяйте сценарий продления и ставьте guardrail по contribution на клиента.</p>
</div></details>
<p class="case-src">Синтетический пример: числа условные и не являются бенчмарками.</p>`,

  quiz: [
    {
      q: "Что важно посчитать перед запуском annual-плана со скидкой?",
      options: [
        "Cash upfront, влияние на retention и потерю contribution margin",
        "Только процент скидки",
        "Только число скачиваний",
        "Только NPS"
      ],
      answer: 0,
      explanation: "Annual — trade-off: деньги сейчас, удержание и маржа. Скидка может быть дороже выигрыша в churn."
    },
    {
      q: "Почему trial из 30 дней не всегда лучше 7 дней?",
      options: [
        "Важен момент достижения aha-ценности, а не длина срока",
        "Потому что 30 дней дороже",
        "Потому что trial не влияет на конверсию",
        "Потому что 7 дней всегда дают больше выручки"
      ],
      answer: 0,
      explanation: "Если клиент не дошёл до ценности, дополнительный срок не помогает. Onboarding важнее длины trial."
    },
    {
      q: "Что означает expansion в NRR?",
      options: [
        "Рост выручки от апгрейдов, мест, usage и add-ons внутри базы",
        "Только новых клиентов",
        "Только повышение цены",
        "Возврат ушедших"
      ],
      answer: 0,
      explanation: "Expansion — рост существующих клиентов. Он не равен acquisition и не заменяет удержание."
    },
    {
      q: "Какая скидочная политика наиболее устойчива?",
      options: [
        "Сегмент, причина, срок, sunset и расчёт break-even",
        "Скидка всей базе навсегда",
        "Скидка без срока, чтобы не давить",
        "Максимальная скидка для всех новых"
      ],
      answer: 0,
      explanation: "Бессрочная скидка становится новой ценой и обучает базу ждать промо. Нужны границы и экономика."
    }
  ]
},

{
  id: "leadership",
  short: "Leadership & Capstone",
  title: "CRM Leadership & Capstone",
  lead: "Лидер CRM отвечает не за рассылки, а за систему: P&L базы, operating model, команду, данные, эксперименты и доверие. Capstone собирает всё в защищаемый план.",
  duration: 65,
  reviewedAt: "2026-12-20",
  level: "Advanced",
  tags: ["Leadership", "Operating model", "Capstone"],
  takeaways: [
    "Мандат лидера — экономика базы и система решений, а не количество кампаний.",
    "Operating model определяет скорость сильнее инструментов: central, embedded или hub-and-spoke.",
    "Портфель программ приоритизируется по incremental value, capacity и риску, а не по громкости запросов.",
    "Лидер управляет не только метриками, но и governance: consent, частота, бренд, эксперименты, AI.",
    "Capstone защищается по рубрике: проблема, сегмент, механика, экономика, измерение, этика."
  ],
  content: `
<p class="lead">На senior-уровне CRM-лид перестаёт быть «человеком, который запускает кампании» и становится владельцем системы: как данные превращаются в решения, как команда исполняет, как бизнес видит вклад и как ошибки не масштабируются.</p>

<h2 id="mandate">Лидер vs менеджер</h2>
<div class="table-wrap"><table>
<thead><tr><th>Менеджер</th><th>Лидер</th></tr></thead>
<tbody>
<tr><td>Запускает кампании</td><td>Отвечает за портфель и экономику базы</td></tr>
<tr><td>Оптимизирует канал</td><td>Управляет конфликтом каналов и frequency</td></tr>
<tr><td>Собирает отчёт</td><td>Строит систему измерения и доверия к цифрам</td></tr>
<tr><td>Реагирует на запросы</td><td>Формирует roadmap и приоритеты</td></tr>
<tr><td>Нанимает исполнителей</td><td>Строит skills matrix и карьерные треки</td></tr>
</tbody></table></div>
<p>Мандат должен быть явным: за что вы отвечаете — retention, revenue, contribution margin, NRR? Без этого любая приоритизация превращается в политику.</p>
<div class="goal-map">
  <div class="gm-top"><div class="k">Owned outcome</div><b>Contribution margin базы</b><span>не «количество кампаний» и не open rate</span></div>
  <div class="gm-branches">
    <div class="gm-branch"><div class="gm-node"><b>Revenue</b><small>base × ARPU</small></div><div class="gm-leaves"><span>New</span><span>Retained</span><span>Expansion</span><span>Returned</span></div></div>
    <div class="gm-branch"><div class="gm-node"><b>Cost-to-serve</b><small>support / channels / tools</small></div><div class="gm-leaves"><span>Contacts</span><span>Vendors</span><span>Incentives</span></div></div>
    <div class="gm-branch"><div class="gm-node"><b>Risk &amp; trust</b><small>refund / complaint / churn</small></div><div class="gm-leaves"><span>Consent</span><span>Frequency</span><span>Brand</span></div></div>
  </div>
</div>

<h2 id="operating">Operating model</h2>
<div class="grid-3">
<div class="panel"><div class="k">Central</div><h4>Центральная команда</h4><p>Стандарты, переиспользование, контроль частоты. Минус — очередь и отрыв от продукта.</p></div>
<div class="panel"><div class="k">Embedded</div><h4>В продуктовых командах</h4><p>Контекст и скорость. Минус — дубли, конфликтующие коммуникации, разный уровень.</p></div>
<div class="panel"><div class="k">Hub-and-spoke</div><h4>Центр + споки</h4><p>Баланс: центр задаёт данные, инструменты, policy, measurement; споки запускают.</p></div>
</div>
<p>Независимо от модели зафиксируйте RACI: данные, календарь, эксперимент, инцидент, бюджет, vendor. Без этого при сбое все ищут виноватого.</p>

<h2 id="portfolio">Стратегия и портфель</h2>
<p>Три горизонта:</p>
<ul>
<li><b>H1</b> — улучшение текущих программ: быстрый эффект, низкий риск.</li>
<li><b>H2</b> — новые сценарии, каналы, сегменты: средний срок, нужна мощность.</li>
<li><b>H3</b> — инфраструктура, data, AI, operating model: долгий эффект, высокий leverage.</li>
</ul>
<div class="formula"><span class="fl">Приоритет портфеля</span>Priority = Incremental value &times; Confidence / (Cost + Risk)<br><span class="cm">с ограничениями по capacity, данным и политике</span></div>
<p>Не запускайте больше, чем команда способна качественно измерить. 10 кампаний без holdout хуже 3 программ с причинным эффектом.</p>
<div class="op-model">
  <div class="op-card"><div class="k">H1 · Run</div><h4>~70% capacity</h4><div class="bridge-track" style="height:8px;margin:7px 0"><i style="width:70%"></i></div><p>Текущие программы, частота, QA, быстрые улучшения. Низкий риск, короткий цикл.</p></div>
  <div class="op-card"><div class="k">H2 · Build</div><h4>~20% capacity</h4><div class="bridge-track" style="height:8px;margin:7px 0"><i style="width:20%;background:var(--em-2)"></i></div><p>Новые сценарии, каналы, сегменты. Нужны мощность и защита от текучки.</p></div>
  <div class="op-card"><div class="k">H3 · Transform</div><h4>~10% capacity</h4><div class="bridge-track" style="height:8px;margin:7px 0"><i style="width:10%;background:var(--amber)"></i></div><p>Identity, data contracts, uplift, AI, operating model. Долгий payback, высокий leverage.</p></div>
</div>

<h2 id="team">Команда и ритмы</h2>
<p>Skills matrix: стратегия, данные, tech, creative, experimentation, AI, leadership. Не каждый должен быть экспертом во всём, но команда не должна иметь слепых зон.</p>
<ul>
<li><b>Еженедельно</b> — операционный обзор, аномалии, инциденты.</li>
<li><b>Ежемесячно</b> — портфель, эксперименты, guardrails.</li>
<li><b>Ежеквартально</b> — стратегия, roadmap, budget, skills.</li>
<li><b>Постмортем</b> — без поиска виноватых, с фиксацией systemic fix.</li>
</ul>
<p>Карьерный трек: analyst → senior analyst → lead; CRM manager → lifecycle strategist → lead; architect; experimentation lead. Люди растут через ownership, а не через количество задач.</p>
<h3>Hiring plan</h3>
<div class="table-wrap"><table>
<thead><tr><th>Роль</th><th>Когда нанимать</th><th>Сигнал</th><th>Риск</th></tr></thead>
<tbody>
<tr><td>CRM analyst</td><td>Когда отчёты ручные</td><td>Метрики расходятся, нет доверия</td><td>Аналитик без влияния на решения</td></tr>
<tr><td>Lifecycle strategist</td><td>Когда кампании есть, системы нет</td><td>Много тактики, нет сценариев</td><td>Дубли с product marketing</td></tr>
<tr><td>Experimentation lead</td><td>Когда тесты стали регулярными</td><td>SRM, ложные победы</td><td>Бюрократия тестов</td></tr>
<tr><td>MarTech architect</td><td>Когда стек фрагментирован</td><td>Identity, latency, cost</td><td>Архитектор без мандата</td></tr>
<tr><td>AI Ops</td><td>Когда есть агенты/LLM</td><td>Инциденты, нет eval</td><td>Автоматизация без guardrails</td></tr>
</tbody></table></div>

<h2 id="stakeholders">Стейкхолдеры и бизнес-кейс</h2>
<p>Вам нужны союзники в продукте, финансах, данных, поддержке и юридическом. Говорите на их языке:</p>
<ul>
<li><b>Финансы</b> — contribution, payback, forecast, sensitivity.</li>
<li><b>Продукт</b> — activation, retention, usage, причины ухода.</li>
<li><b>Данные</b> — quality, identity, latency, contracts.</li>
<li><b>Поддержка</b> — contact drivers, refund, trust.</li>
<li><b>Юридические</b> — consent, dark patterns, retention, AI.</li>
</ul>
<p>Бизнес-кейс — не «нам нужен инструмент», а «какой исход, какая альтернатива, сколько стоит, как измерим, что будет, если не делать».</p>
<div class="matrix2">
  <div class="m2q q1"><div class="k">Высокое влияние · высокий интерес</div><b>Партнёры</b><p>Продукт, финансы, data. Вовлекайте в решения рано, согласуйте метрики и decision rights.</p></div>
  <div class="m2q q2"><div class="k">Высокое влияние · низкий интерес</div><b>Держать удовлетворёнными</b><p>Legal, security, exec. Короткие апдейты, отсутствие сюрпризов, ранние риски.</p></div>
  <div class="m2q q3"><div class="k">Низкое влияние · высокий интерес</div><b>Информировать</b><p>Support, sales, локальные команды. Им нужны FAQ, календарь и понятные правила.</p></div>
  <div class="m2q q4"><div class="k">Низкое влияние · низкий интерес</div><b>Мониторить</b><p>Соседние команды и вендоры. Не тратить политический капитал без необходимости.</p></div>
</div>

<h2 id="budget">Бюджет и вендоры</h2>
<p>Build vs buy решается по TCO: лицензии, интеграция, люди, поддержка, lock-in, скорость изменений. Дешёвый инструмент с дорогой интеграцией может быть дороже. Контракт должен включать data processing, SLA, export, termination, roadmap.</p>
<div class="table-wrap"><table>
<thead><tr><th>Статья TCO</th><th>Buy / SaaS</th><th>Build / composable</th></tr></thead>
<tbody>
<tr><td>Лицензия</td><td>Подписка, overage, seats</td><td>Инфраструктура, storage, compute</td></tr>
<tr><td>Интеграция</td><td>Коннекторы, ограниченная кастомизация</td><td>Engineering, API, поддержка</td></tr>
<tr><td>Люди</td><td>Администрирование, обучение</td><td>Data/ML/platform команда</td></tr>
<tr><td>Риск</td><td>Vendor lock-in, SLA, privacy</td><td>Свой техдолг, bus factor</td></tr>
<tr><td>Выход</td><td>Экспорт, termination, миграция</td><td>Контроль данных, но стоимость перехода</td></tr>
</tbody></table></div>

<h2 id="governance">Governance</h2>
<ul>
<li><b>Consent</b> — по каналам и целям, с proof и suppression.</li>
<li><b>Frequency</b> — общий pressure budget, приоритет критичных сообщений.</li>
<li><b>Brand</b> — tone, claims, legal, accessibility.</li>
<li><b>Experiments</b> — policy, holdout, SRM, публикация результатов.</li>
<li><b>AI</b> — evals, human-in-the-loop, audit log, запрещённые сценарии.</li>
</ul>
<p>Governance — не бюрократия, а способ масштабировать решения без катастроф.</p>

<h2 id="capstone">Capstone: что защищаем</h2>
<p>Capstone — не «презентация кампании», а план управления lifecycle-экономикой на 90 дней. Структура:</p>
<ol>
<li><b>Контекст и проблема</b>: бизнес-модель, база, метрики, ограничения.</li>
<li><b>Диагноз</b>: где теряется ценность, какие барьеры, что говорит data.</li>
<li><b>Стратегия</b>: сегменты, стадии, офферы, каналы, последовательность.</li>
<li><b>Экономика</b>: incremental value, cost, margin, payback, sensitivity.</li>
<li><b>Измерение</b>: primary, guardrails, holdout, MDE, stop rules.</li>
<li><b>Этика и governance</b>: consent, частота, dark patterns, AI.</li>
<li><b>План исполнения</b>: 30/60/90, роли, риски, решение о масштабе.</li>
</ol>
<div class="callout practice"><div class="cl">Рубрика</div><p>Оценивайте по 7 критериям: проблема, сегмент, механика, экономика, измерение, этика, исполнение. Сильный capstone выдерживает вопрос «что вы сделаете, если эффект не подтвердится?».</p><p style="margin-top:8px">Соберите черновик программы в <a href="#/practice" data-link>Практикуме</a> и проверьте его по этой рубрике.</p></div>
<div class="table-wrap"><table>
<thead><tr><th>Критерий</th><th>Вес</th><th>Сильное доказательство</th><th>Красный флаг</th></tr></thead>
<tbody>
<tr><td>Проблема и контекст</td><td>10%</td><td>Размер потерь, метрики, ограничения</td><td>«Нужно больше кампаний»</td></tr>
<tr><td>Сегмент и барьер</td><td>15%</td><td>Addressable base, причина, данные</td><td>Сегмент = вся база</td></tr>
<tr><td>Механика и оффер</td><td>15%</td><td>Stage-offer fit, альтернативы</td><td>Скидка как единственный рычаг</td></tr>
<tr><td>Экономика</td><td>20%</td><td>Incremental value, margin, payback</td><td>Только revenue без cost</td></tr>
<tr><td>Измерение</td><td>20%</td><td>Primary, guardrails, holdout, MDE</td><td>«Сравним с прошлым месяцем»</td></tr>
<tr><td>Этика и governance</td><td>10%</td><td>Consent, frequency, dark patterns, AI</td><td>Давление любой ценой</td></tr>
<tr><td>Исполнение</td><td>10%</td><td>30/60/90, роли, риски, stop rules</td><td>План без owner</td></tr>
</tbody></table></div>

<div data-lab="leadership"></div>

<h2 id="case">Разбор: CRM-лид без P&L</h2>
<p>Лиду дали «отвечать за retention», но не дали бюджета, доступа к данным и права менять продукт. Команда запускала кампании, но не могла влиять на причину ухода. Лечение — пересогласовать мандат: какие метрики, какие ресурсы, какие decision rights, что вне scope. Без этого лидерство превращается в ответственность без власти.</p>

<h2 id="plan90">90-дневный план</h2>
<div class="timeline" style="grid-template-columns:repeat(3,1fr)">
  <div class="tl-step"><div class="k">0–30</div><b>Audit</b><p>Метрики, данные, каналы, top-5 потерь, stakeholder map, quick win с holdout.</p></div>
  <div class="tl-step"><div class="k">31–60</div><b>System</b><p>Портфель, experiment policy, dashboard, RACI, hiring/skills gap.</p></div>
  <div class="tl-step"><div class="k">61–90</div><b>Scale</b><p>Масштаб подтверждённого, governance, budget, capstone/playbook.</p></div>
</div>
<ol>
<li><b>0–30</b>: аудит метрик, данных, каналов, top-5 потерь; карта стейкхолдеров; один quick win с holdout.</li>
<li><b>31–60</b>: портфель из 3 инициатив; experiment policy; dashboard; RACI; hiring/skills gap.</li>
<li><b>61–90</b>: масштабирование подтверждённого; governance; budget; capstone/playbook; план на следующий квартал.</li>
</ol>

<h2 id="checklist">Чек-лист модуля</h2>
<ul>
<li>Мандат и P&L-ответственность зафиксированы.</li>
<li>Operating model и RACI выбраны осознанно.</li>
<li>Портфель сбалансирован по H1/H2/H3 и capacity.</li>
<li>Есть skills matrix и план найма/развития.</li>
<li>Governance покрывает consent, frequency, brand, experiments, AI.</li>
<li>Capstone содержит экономику, измерение, этику и 90-дневный план.</li>
</ul>
`,
  caseHtml: `<h2 id="minicase">Кейс: три человека на семь рынков</h2>
<p>Центральная CRM-команда из трёх человек обслуживала 7 рынков. Медиана времени от заявки до запуска кампании — 34 дня; локальные маркетологи ждали приоритизации неделями. Компания перешла на hub-and-spoke: центр оставил данные, policy и измерение, локальные команды сами собирают кампании. Через два квартала: запуск — 11 дней, покрытие holdout — с 40% до 85%, жалобы не выросли, contribution вырос на 6% в 4 рынках из 7.</p>
<div class="case-q"><b>Вопрос.</b> Какие три метрики доказывают, что новая модель работает, и что вы бы оставили в центре?</div>
<details class="case-answer"><summary><span class="case-open-txt">Показать разбор</span><span class="case-close-txt">Скрыть разбор</span></summary><div class="case-body">
<p>Три метрики покрывают три вопроса. Скорость (leading): time-to-launch упал в 3,1 раза — 34 → 11 дней. Качество решения (lagging): покрытие holdout выросло с 40% до 85%, значит, эффект теперь можно измерять, а не обсуждать. Guardrail: жалобы и нарушения consent не выросли — масштаб не куплен ценой опыта клиента.</p>
<p>Contribution +6% в 4 рынках из 7 — сигнал, но не доказательство: в трёх рынках роста нет, и первый вопрос — это зрелость данных или объём базы, а не «плохие споки».</p>
<p>В центре остаются вещи, которые выигрывают от стандартизации: контракты метрик и данных, policy (consent, frequency), measurement и holdout, платформенные инструменты и аудит. У споков — приоритизация, креатив, календарь, знание локального клиента и право на ошибку в рамках guardrails.</p>
<p><b>Вывод.</b> Hub-and-spoke работает, когда у центра есть мандат на данные, policy и измерение, у споков — право решать быстро, а у модели — метрики скорости, инкрементальности и guardrails, по которым её видно.</p>
</div></details>
<p class="case-src">Синтетический пример: числа условные и не являются бенчмарками.</p>`,

  quiz: [
    {
      q: "Что отличает лидера CRM от менеджера кампаний?",
      options: [
        "Ответственность за портфель, экономику базы и систему измерения",
        "Количество отправленных писем",
        "Умение быстрее всех настроить рассылку",
        "Размер команды"
      ],
      answer: 0,
      explanation: "Лидер управляет системой и экономикой, а не только исполнением отдельных кампаний."
    },
    {
      q: "Почему hub-and-spoke часто лучше чистого central?",
      options: [
        "Балансирует стандарты и скорость, сохраняя контекст продуктовых команд",
        "Он всегда дешевле",
        "Он не требует governance",
        "Он убирает необходимость в аналитике"
      ],
      answer: 0,
      explanation: "Hub задаёт данные, policy и measurement, споки дают контекст и скорость. Нужен сильный governance."
    },
    {
      q: "Что должно быть в capstone в первую очередь?",
      options: [
        "Диагноз, сегменты, механика, экономика, измерение, этика и 90-дневный план",
        "Красивый креатив",
        "Список всех возможных каналов",
        "Только прогноз выручки"
      ],
      answer: 0,
      explanation: "Capstone — защищаемый план управления, а не презентация одной кампании."
    },
    {
      q: "Зачем лидеру нужен governance для AI?",
      options: [
        "Чтобы автоматизация не масштабировала ошибки, утечки и нарушения consent",
        "Чтобы запретить все AI-инструменты",
        "Чтобы увеличить количество кампаний",
        "Чтобы заменить команду"
      ],
      answer: 0,
      explanation: "AI ускоряет операции, но требует evals, human-in-the-loop, audit и ограничений."
    }
  ]
}

]);
