/* Course modules (part 3 of 4): design, offers, ml, future.
   Module numbers are assigned at runtime from TRACKS in app.js; never hardcode them here. */
window.COURSE_MODULES = (window.COURSE_MODULES || []).concat([

{
  id: "design",
  short: "Дизайн",
  title: "Дизайн и визуальные особенности",
  lead: "Дизайн CRM — это инфраструктура конверсии в жёстких ограничениях: почтовые клиенты, dark mode, images-off, маленькие экраны и доступность. Красота без устойчивости не работает.",
  duration: 50,
  reviewedAt: "2026-12-20",
  level: "Advanced",
  tags: ["Email design", "Accessibility", "Dark mode", "QA"],
  takeaways: [
    "Одно сообщение — одна задача; иерархия важнее декора.",
    "Email должен выживать в dark mode, с выключенными картинками и в Outlook.",
    "Контраст, alt, семантика и tap targets — не «nice to have», а условие доступности и доставляемости.",
    "Дизайн-система снижает стоимость производства и количество ошибок, но требует governance.",
    "QA-матрица должна включать клиенты, устройства, динамические поля, ссылки и UTM."
  ],
  content: `
<p class="lead">В CRM дизайн почти всегда ограничен: 600 px, инлайн-CSS, картинки могут не загрузиться, тёмная тема инвертирует цвета, а пользователь смотрит 3 секунды. Хороший дизайн не «красивый», а устойчивый и понятный в этих условиях.</p>

<h2 id="principles">Принципы, которые важнее трендов</h2>
<ul>
<li><b>Одна задача.</b> Если в письме три равноправных CTA, пользователь не выберет ни один.</li>
<li><b>Иерархия.</b> Сначала — зачем открыл, потом — что сделать, потом — детали. Не наоборот.</li>
<li><b>Сканируемость.</b> Заголовок, подзаголовок, 2–3 коротких абзаца, один основной CTA.</li>
<li><b>Mobile-first.</b> Большинство открытий — мобильные; 600 px и одноколоночная вёрстка.</li>
<li><b>Доступность.</b> Контраст, размер шрифта, alt, клавиатура, reduced motion.</li>
<li><b>Бренд.</b> Узнаваемость важнее украшения; цвет и типографика должны работать в dark mode.</li>
</ul>

<h2 id="anatomy">Анатомия email</h2>
<p>Порядок элементов, который выдерживает ограничения:</p>
<ol>
<li><b>Sender name</b> — понятный, не «no-reply».</li>
<li><b>Preheader</b> — продолжает тему, не дублирует её.</li>
<li><b>Header / logo</b> — компактно; не занимает пол-экрана.</li>
<li><b>Hero</b> — один визуальный акцент, не обязательный для смысла.</li>
<li><b>Заголовок</b> — выгода или задача, не игра слов.</li>
<li><b>Body</b> — 2–4 коротких блока; ссылки и кнопки.</li>
<li><b>Primary CTA</b> — один, контрастный, с глаголом.</li>
<li><b>Доказательство</b> — цифра, отзыв, логотип, гарантия.</li>
<li><b>Footer</b> — отписка, адрес, preference center, legal.</li>
</ol>
<div data-lab="email-anatomy"></div>

<h2 id="constraints">Технические ограничения</h2>
<div class="table-wrap"><table>
<thead><tr><th>Ограничение</th><th>Что делать</th><th>Что проверять</th></tr></thead>
<tbody>
<tr><td>Почтовые клиенты</td><td>Табличная или гибридная вёрстка, инлайн-CSS, fallback-шрифты</td><td>Outlook, Gmail, Apple Mail, мобильные</td></tr>
<tr><td>Изображения выключены</td><td>Смысл в тексте, alt, читаемая кнопка без картинки</td><td>Images-off режим</td></tr>
<tr><td>Dark mode</td><td>Прозрачные PNG, контрастные цвета, тест инверсии</td><td>Логотип, кнопки, текст, фоны</td></tr>
<tr><td>Маленький экран</td><td>Одна колонка, 14–16 px, tap target 44 px</td><td>320–390 px ширина</td></tr>
<tr><td>Шрифты</td><td>System fallback, не полагаться на веб-шрифт</td><td>Размеры и переносы</td></tr>
<tr><td>Ссылки</td><td>UTM, deep link, fallback на веб</td><td>Все линки, redirects</td></tr>
</tbody></table></div>
<div class="devices">
  <div class="device"><div class="screen"><i></i><i class="short"></i><i style="height:22px"></i><i></i><i class="cta"></i></div><div class="device-label">320–390 px · mobile</div></div>
  <div class="device"><div class="screen"><i></i><i></i><i class="short"></i><i style="height:36px"></i><i></i><i class="cta"></i><i class="short"></i></div><div class="device-label">600 px · tablet / desktop email</div></div>
  <div class="device"><div class="screen"><i></i><i class="short"></i><i style="height:28px"></i><i></i><i></i><i class="cta"></i></div><div class="device-label">Outlook · desktop client</div></div>
</div>
<p class="small" style="margin-top:-6px">Один контент — три контекста. Проверяйте не «макет», а то, как смысл и CTA выживают в каждом из них.</p>
<div class="callout trap"><div class="cl">Ловушка</div><p>«Красиво на макете» не значит «работает в Outlook». Самая частая причина плохого релиза — не дизайн, а отсутствие QA на реальных клиентах.</p></div>

<h2 id="hierarchy">Иерархия и копирайт</h2>
<p>Пользователь не читает, а сканирует. Работайте с тремя уровнями:</p>
<ul>
<li><b>Зачем открыл</b> — тема и preheader; обещание конкретное, без кликбейта.</li>
<li><b>Что делать</b> — один CTA, глагол, понятный результат: «Продлить на год», «Забрать бонус», «Посмотреть расписание».</li>
<li><b>Почему верить</b> — доказательство: цифра, отзыв, гарантия, прозрачные условия.</li>
</ul>
<p>Избегайте: пассивных конструкций, «мы рады сообщить», нескольких равноправных кнопок, скрытых условий, ложной срочности. Хороший CRM-текст — короткий, конкретный, уважительный.</p>
<h3>Один смысл — разные форматы</h3>
<div class="table-wrap"><table>
<thead><tr><th>Формат</th><th>Главный вопрос</th><th>Ограничение</th><th>Что проверять</th></tr></thead>
<tbody>
<tr><td><b>Email</b></td><td>Зачем открыл и что сделать?</td><td>Клиенты, dark mode, images-off</td><td>Тема, preheader, CTA, вес</td></tr>
<tr><td><b>Push</b></td><td>Почему сейчас?</td><td>2 строки, permission, deep link</td><td>Ясность, время, opt-out</td></tr>
<tr><td><b>In-app</b></td><td>Не мешает ли основному действию?</td><td>Контекст экрана, частота</td><td>Dismiss, completion, session impact</td></tr>
<tr><td><b>Landing</b></td><td>Продолжает ли обещание?</td><td>Mobile, payment, proof</td><td>Message match, friction, conversion</td></tr>
</tbody></table></div>

<h2 id="system">Дизайн-система</h2>
<p>Дизайн-система для CRM — это не UI-kit ради красоты, а способ производить много кампаний без роста ошибок.</p>
<ul>
<li><b>Токены</b>: цвета, типографика, отступы, радиусы, тени; версия и владелец.</li>
<li><b>Блоки</b>: header, hero, text, CTA, proof, footer; каждый — с ограничениями и fallback.</li>
<li><b>Шаблоны</b>: welcome, nurture, offer, win-back, transactional; с полями для динамики.</li>
<li><b>Governance</b>: кто меняет, как тестируется, как деприкейтится.</li>
<li><b>Локализация</b>: длина строк, RTL, валюта, даты, юридические требования.</li>
</ul>
<div class="flow">
  <div class="flow-step"><div class="n">01</div><b>Tokens</b><small>color / type / spacing</small></div><div class="flow-arrow">→</div>
  <div class="flow-step"><div class="n">02</div><b>Components</b><small>header / CTA / proof</small></div><div class="flow-arrow">→</div>
  <div class="flow-step"><div class="n">03</div><b>Templates</b><small>welcome / offer / win-back</small></div><div class="flow-arrow">→</div>
  <div class="flow-step"><div class="n">04</div><b>Governance</b><small>version / QA / deprecation</small></div>
</div>

<h2 id="typography">Типографика и цвет: системные решения</h2>
<p>В CRM типографика решает не «красоту», а считываемость за 3 секунды. Используйте ограниченную шкалу: 1–2 размера заголовка, 1–2 размера текста, один акцентный цвет и нейтральную базу. Чем больше вариаций, тем выше риск, что в dark mode или на маленьком экране что-то сломается.</p>
<div class="grid-2">
  <div class="panel"><div class="k">Типографика</div><h4>Шкала и ритм</h4><p>Заголовок 24–32 px, подзаголовок 16–18, текст 14–16, line-height 1.4–1.6. Не используйте больше двух гарнитур; fallback-шрифты обязательны.</p></div>
  <div class="panel"><div class="k">Цвет</div><h4>Один акцент</h4><p>Accent — для CTA и ключевого смысла, не для декора. Проверьте контраст на светлом, тёмном и цветном фоне; не кодируйте смысл только цветом.</p></div>
</div>

<h2 id="a11y">Dark mode, accessibility, images-off</h2>
<p><b>Контраст</b>: минимум 4.5:1 для обычного текста и 3:1 для крупного. <b>Alt</b>: описывает смысл, а не «image1.png». <b>Семантика</b>: заголовки по порядку, списки, кнопки — не div. <b>Клавиатура</b>: все интерактивные элементы доступны с Tab. <b>Reduced motion</b>: без автопрокрутки и агрессивных анимаций. Критерии: <a class="cite" href="https://www.w3.org/TR/WCAG22/" target="_blank" rel="noopener noreferrer">WCAG 2.2</a> · <a class="cite" href="https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html" target="_blank" rel="noopener noreferrer">Understanding contrast minimum</a>.</p>
<p>В dark mode проверяйте: логотип на тёмном фоне, белые фоны карточек, цвет кнопки, серый текст, прозрачные PNG. В images-off: остаётся ли смысл, виден ли CTA, не разваливается ли сетка.</p>
<div class="contrast-grid">
  <div class="contrast-cell" style="background:#10201B;color:#F2EFE7"><b>#10201B / #F2EFE7</b><span>AAA · основной текст</span></div>
  <div class="contrast-cell" style="background:#0B6B53;color:#FFFFFF"><b>#0B6B53 / #FFFFFF</b><span>AA · CTA</span></div>
  <div class="contrast-cell" style="background:#D9F26B;color:#10201B"><b>#D9F26B / #10201B</b><span>AAA · accent</span></div>
  <div class="contrast-cell" style="background:#F2EFE7;color:#33453D"><b>#F2EFE7 / #9AA198</b><span style="color:#7A3B2E">fail · только декор</span><i class="cc-sample" aria-hidden="true" style="background:#F2EFE7;color:#9AA198">Aa</i></div>
</div>
<p class="small" style="margin-top:-6px">Контраст проверяется для конкретной пары цветов, а не «на глаз». Для обычного текста — минимум 4.5:1, для крупного — 3:1.</p>

<h2 id="localization">Локализация, RTL и длина строк</h2>
<p>Локализация ломает дизайн чаще, чем кажется: немецкий текст длиннее английского на 30–40%, арабский требует RTL, а азиатские языки — других переносов. Проектируйте компоненты с запасом и проверяйте реальные строки, а не lorem ipsum.</p>
<div class="table-wrap"><table>
<thead><tr><th>Риск</th><th>Что проверить</th><th>Решение</th></tr></thead>
<tbody>
<tr><td>Длинный заголовок</td><td>Перенос, обрезка, CTA</td><td>Гибкая высота, max 2 строки, fallback</td></tr>
<tr><td>RTL</td><td>Иконки, выравнивание, стрелки</td><td>Логические свойства, mirroring, QA</td></tr>
<tr><td>Валюта и даты</td><td>Формат, разделители, локаль</td><td>Локализованные форматы, не хардкод</td></tr>
<tr><td>Юридический текст</td><td>Длина, ссылки, версия</td><td>Отдельный блок, версионирование</td></tr>
</tbody></table></div>
<p><b>Performance budget</b> тоже часть дизайна: тяжёлые изображения и видео увеличивают время загрузки, а в email — риск обрезки. Ограничьте вес, используйте сжатие и текстовые версии смысла.</p>

<h2 id="qa">QA-матрица</h2>
<div class="table-wrap"><table>
<thead><tr><th>Область</th><th>Минимум</th></tr></thead>
<tbody>
<tr><td>Клиенты</td><td>Outlook desktop, Gmail web/iOS, Apple Mail, мобильный Android</td></tr>
<tr><td>Режимы</td><td>Dark mode, images-off, узкий экран, увеличенный шрифт</td></tr>
<tr><td>Контент</td><td>Fallback для merge-полей, пустые значения, длинные имена</td></tr>
<tr><td>Ссылки</td><td>Все кликабельны, UTM корректны, deep link ведёт в нужный экран</td></tr>
<tr><td>Данные</td><td>campaign_id, variant, exposure, тестовые аккаунты исключены</td></tr>
<tr><td>Доставка</td><td>Seed-листы, spam score, размер, throttling</td></tr>
</tbody></table></div>
<h3>QA-scorecard: что считать «готово»</h3>
<div class="table-wrap"><table>
<thead><tr><th>Критерий</th><th>0 — блокер</th><th>1 — допустимо</th><th>2 — готово</th></tr></thead>
<tbody>
<tr><td>Смысл без картинок</td><td>Пустой блок</td><td>Частично читается</td><td>Полностью понятен</td></tr>
<tr><td>Один CTA</td><td>3+ равных</td><td>2 конкурируют</td><td>Один primary</td></tr>
<tr><td>Dark mode</td><td>Логотип исчез</td><td>Есть контрастные артефакты</td><td>Всё читается</td></tr>
<tr><td>Мобильный</td><td>Горизонтальный скролл</td><td>Мелкий текст</td><td>14–16 px, tap 44</td></tr>
<tr><td>Динамика</td><td>Пустой merge field</td><td>Fallback без смысла</td><td>Понятный fallback</td></tr>
<tr><td>Ссылки / UTM</td><td>Битые</td><td>Работают, но без campaign_id</td><td>Все + exposure</td></tr>
<tr><td>Доступность</td><td>Нет alt / контраста</td><td>Частично</td><td>Alt, семантика, контраст</td></tr>
</tbody></table></div>

<h2 id="case">Разбор: «красивый email с одной картинкой»</h2>
<p>В Gmail images-off пользователь видит пустой блок, CTA не читается, смысл потерян. В dark mode белый логотип исчезает. Лечение: текстовая версия смысла, alt, контрастная кнопка, прозрачный логотип с подложкой, QA в трёх режимах. Дизайн, который не выживает в ограничениях, — не дизайн, а макет.</p>

<h2 id="checklist">Чек-лист модуля</h2>
<ul>
<li>Одна задача и один primary CTA.</li>
<li>Смысл читается без картинок.</li>
<li>Dark mode и контраст проверены.</li>
<li>Mobile-first, tap targets, шрифты.</li>
<li>Дизайн-система и шаблоны версионированы.</li>
<li>QA прошёл по клиентам, ссылкам, динамике и UTM.</li>
</ul>
`,
  caseHtml: `<h2 id="minicase">Кейс: письмо весом 160 КБ и просевший CTR</h2>
<p>Рассылка на 300 000 контактов: доставлено 292 000, кликов 4 240, CTR 1,45%. В прошлой кампании CTR был 2,3%. Письмо весило 160 КБ, единственная кнопка стояла внизу длинного креатива. Среди получателей 54% — Gmail: там клики 0,9%, у остальных 2,1%. Тестировали только светлую тему и картинки включены.</p>
<div class="case-q"><b>Вопрос.</b> Почему просела конверсия и какой CTR можно ожидать, если починить проблему в Gmail до уровня остальных?</div>
<details class="case-answer"><summary><span class="case-open-txt">Показать разбор</span><span class="case-close-txt">Скрыть разбор</span></summary><div class="case-body">
<p>Gmail обрезает письма длиннее примерно 102 КБ и показывает ссылку «Показать полностью». Всё, что ниже порога, — включая единственную кнопку — в обрезанной части. Проверка: 54% доставленных — это 157 680 человек, у них 0,9% кликов; остальные 134 320 дают 2,1%. Взвешенный CTR совпадает с отчётом: (157 680 × 0,009 + 134 320 × 0,021) / 292 000 ≈ 1,45%.</p>
<p>Если довести Gmail до 2,1%, кликов станет 157 680 × 0,021 + 2 821 ≈ 6 132, CTR ≈ 2,1% — на уровне прошлой кампании. Проблема была не в оффере, а в вёрстке: вес, позиция CTA и отсутствие прехедера.</p>
<p>Плюс не проверены два обязательных режима: тёмная тема (кнопка может слиться с фоном) и просмотр с выключенными картинками (остаётся ли смысл и виден ли CTA по alt-тексту).</p>
<p><b>Вывод.</b> Перед запуском: вес письма меньше 102 КБ, CTA выше первого экрана и продублирована текстом, проверка в dark mode и images-off, клиентский QA хотя бы в Gmail, Apple Mail и Outlook. Гейт «вес и позиция CTA» в чек-листе стоит дешевле, чем потерянный миллион кликов.</p>
</div></details>
<p class="case-src">Синтетический пример: числа условные и не являются бенчмарками.</p>`,

  quiz: [
    {
      q: "Почему email должен оставаться понятным с выключенными изображениями?",
      options: [
        "Многие клиенты и корпоративные фильтры не загружают картинки; смысл и CTA не должны зависеть от них",
        "Потому что картинки увеличивают вес письма",
        "Потому что Gmail запрещает изображения",
        "Потому что так требует Outlook"
      ],
      answer: 0,
      explanation: "Images-off — реальный режим просмотра. Если смысл только в картинке, письмо становится пустым."
    },
    {
      q: "Что важнее для CTA в CRM-письме?",
      options: [
        "Один контрастный CTA с понятным глаголом и результатом",
        "Три равноправных CTA, чтобы пользователь выбрал",
        "Маленькая серая ссылка внизу",
        "Картинка вместо кнопки"
      ],
      answer: 0,
      explanation: "Одна задача — один CTA. Конкурирующие действия снижают конверсию и повышают когнитивную нагрузку."
    },
    {
      q: "Что обязательно проверить в dark mode?",
      options: [
        "Логотип, фон карточек, контраст текста и кнопок",
        "Только размер шрифта",
        "Только скорость загрузки",
        "Только UTM-метки"
      ],
      answer: 0,
      explanation: "Инверсия цветов ломает прозрачные PNG, белые фоны и серый текст. Нужен отдельный визуальный тест."
    },
    {
      q: "Зачем дизайн-системе governance?",
      options: [
        "Иначе шаблоны расходятся, появляются дубли и ошибки, а качество зависит от автора",
        "Чтобы запретить все изменения",
        "Чтобы уменьшить число кампаний",
        "Чтобы отказаться от QA"
      ],
      answer: 0,
      explanation: "Без владельца и версионирования система деградирует в набор несвязанных макетов."
    }
  ]
},

{
  id: "offers",
  short: "Офферы",
  title: "Оптимизация конверсий и офферы",
  lead: "Оффер — не скидка, а архитектура решения: обещание, доказательство, стимул, снятие риска и снижение трения. Разберём экономику, последовательности и тесты.",
  duration: 55,
  reviewedAt: "2026-12-20",
  level: "Advanced",
  tags: ["Offer", "Conversion", "Pricing", "Testing"],
  takeaways: [
    "Скидка — один из рычагов, а не стратегия; её цена — маржа и обучение базы ждать промо.",
    "Сила оффера = воспринимаемая ценность / (время + усилие + риск), а не глубина скидки.",
    "Stage-offer fit важнее креатива: один и тот же оффер работает по-разному в onboarding и win-back.",
    "Минимальный окупаемый lift считается до запуска; иначе успех кампании может быть убытком.",
    "Тестируйте один элемент за раз и смотрите guardrails: refund, churn, margin, unsubscribe."
  ],
  content: `
<p class="lead">Конверсия — это функция релевантности, ясности и трения. Оффер может быть сильным без скидки и слабым с ней. Задача — собрать предложение, которое клиент понимает, которому верит и которое легко принять.</p>

<h2 id="value">Оффер — не скидка</h2>
<p>Базовая модель воспринимаемой ценности:</p>
<div class="formula"><span class="fl">Value equation</span>Perceived value = (Dream outcome &times; Perceived likelihood) / (Time delay &times; Effort &times; Risk)</div>
<p>Скидка влияет только на одну часть уравнения — цену. Но можно усиливать оффер через:</p>
<ul>
<li><b>Dream outcome</b>: конкретный результат, а не «станьте лучше».</li>
<li><b>Likelihood</b>: доказательство, кейс, гарантия, пробный период.</li>
<li><b>Time</b>: быстрый первый результат, понятный срок.</li>
<li><b>Effort</b>: меньше шагов, предзаполнение, one-click.</li>
<li><b>Risk</b>: возврат, пауза, отмена в любой момент, прозрачные условия.</li>
</ul>
<div class="callout note"><div class="cl">Принцип</div><p>Если оффер требует объяснения дольше 10 секунд, проблема не в скидке, а в ясности. Сначала упростите, потом стимулируйте.</p></div>

<h2 id="anatomy">Анатомия оффера</h2>
<div class="table-wrap"><table>
<thead><tr><th>Элемент</th><th>Вопрос клиента</th><th>Пример</th></tr></thead>
<tbody>
<tr><td><b>Promise</b></td><td>Что я получу?</td><td>«Сдайте экзамен с первого раза»</td></tr>
<tr><td><b>Proof</b></td><td>Почему я должен верить?</td><td>Цифра, отзыв, кейс, сертификат</td></tr>
<tr><td><b>Incentive</b></td><td>Почему сейчас?</td><td>Бонус, скидка, extended trial</td></tr>
<tr><td><b>Risk reversal</b></td><td>Что если не получится?</td><td>Гарантия, возврат, пауза</td></tr>
<tr><td><b>Urgency</b></td><td>Почему не отложить?</td><td>Реальный дедлайн, ограничение мест</td></tr>
<tr><td><b>CTA</b></td><td>Что нажать?</td><td>Один глагол, один результат</td></tr>
<tr><td><b>Friction</b></td><td>Сколько усилий?</td><td>Один шаг, предзаполнение, без звонка</td></tr>
</tbody></table></div>

<h3>Pricing psychology без обмана</h3>
<div class="table-wrap"><table>
<thead><tr><th>Приём</th><th>Как работает</th><th>Этичное применение</th></tr></thead>
<tbody>
<tr><td><b>Anchoring</b></td><td>Первое число задаёт шкалу</td><td>Показать premium рядом с целевым планом, не скрывая цену</td></tr>
<tr><td><b>Framing</b></td><td>Та же цена в другом масштабе</td><td>«$1 в день» вместо $30 в месяц, если это правда</td></tr>
<tr><td><b>Decoy</b></td><td>Сравнение с менее выгодной опцией</td><td>Помочь выбрать, а не запутать</td></tr>
<tr><td><b>Charm pricing</b></td><td>$29 воспринимается ниже $30</td><td>Не использовать для скрытых сборов</td></tr>
<tr><td><b>Payment framing</b></td><td>Annual = месячный эквивалент</td><td>Показать полную сумму и условия</td></tr>
</tbody></table></div>
<h3>Offer teardown: шесть вопросов</h3>
<div class="table-wrap"><table>
<thead><tr><th>Вопрос</th><th>Если ответ «нет»</th></tr></thead>
<tbody>
<tr><td>Понятен ли результат за 5 секунд?</td><td>Упростить обещание, убрать украшения</td></tr>
<tr><td>Видна ли цена и условия до CTA?</td><td>Добавить прозрачный блок условий</td></tr>
<tr><td>Есть ли доказательство рядом с сомнением?</td><td>Добавить proof, кейс, гарантию</td></tr>
<tr><td>Снят ли риск ошибки?</td><td>Добавить trial, возврат, паузу</td></tr>
<tr><td>Один ли CTA?</td><td>Убрать конкурирующие действия</td></tr>
<tr><td>Есть ли stop rule и guardrails?</td><td>Добавить до запуска, не после</td></tr>
</tbody></table></div>

<h2 id="fit">Stage-offer fit</h2>
<div class="table-wrap"><table>
<thead><tr><th>Стадия</th><th>Задача</th><th>Оффер</th><th>Плохой выбор</th></tr></thead>
<tbody>
<tr><td><b>New</b></td><td>Первый результат</td><td>Onboarding, быстрый win, помощь</td><td>Скидка на год</td></tr>
<tr><td><b>Activated</b></td><td>Привычка</td><td>План, серия, напоминание</td><td>Агрессивный upsell</td></tr>
<tr><td><b>Habit</b></td><td>Expansion</td><td>Апгрейд, bundle, annual</td><td>Скидка на базовый план</td></tr>
<tr><td><b>At-risk</b></td><td>Предотвратить уход</td><td>Pause, downgrade, human assist</td><td>Ещё один промо-бласт</td></tr>
<tr><td><b>Churned</b></td><td>Вернуть</td><td>Reactivation, новый старт, причина</td><td>Скидка без изменения продукта</td></tr>
</tbody></table></div>

<h2 id="economics">Экономика скидки</h2>
<p>Скидка уменьшает contribution margin. Чтобы остаться в плюсе, конверсия должна вырасти настолько, чтобы компенсировать потерю маржи.</p>
<div class="formula"><span class="fl">Точка безубыточности скидки</span>Требуемый рост конверсии = Margin<sub>before</sub> / (Margin<sub>before</sub> &minus; Discount) &minus; 1<br><span class="cm">Пример: маржа 70%, скидка 10% → 0,70 / 0,60 − 1 = 16,7%</span></div>
<p>Если скидка 10% при марже 70%, конверсия должна вырасти минимум на 16,7%, чтобы не потерять contribution. Если реальный lift 5%, кампания «успешна» по conversion, но убыточна по марже.</p>
<div class="mini-chart">
  <div class="bar" style="height:4%"><span>0%</span></div>
  <div class="bar" style="height:17%"><span>10%</span></div>
  <div class="bar" style="height:40%"><span>20%</span></div>
  <div class="bar hot" style="height:75%"><span>30%</span></div>
  <div class="bar bad" style="height:100%"><span>40%+</span></div>
</div>
<p class="small" style="margin-top:-4px">Иллюстрация при марже 70%: чем глубже скидка, тем непропорциональнее требуемый рост конверсии. При 40% скидке маржа падает до 30%, а требуемый рост конверсии — 133%; поэтому бар обрезан.</p>
<div class="callout trap"><div class="cl">Ловушка</div><p>Скидка обучает базу ждать промо. Через несколько циклов клиенты перестают покупать по полной цене, и вы получаете рост return rate при падении LTV. Считайте не только текущую конверсию, но и 90/180-дневный эффект.</p></div>

<h2 id="sequence">Последовательность офферов</h2>
<p>Оффер редко работает одним касанием. Типовая последовательность:</p>
<ol>
<li><b>Nudge</b> — напоминание о ценности, без стимула.</li>
<li><b>Proof</b> — кейс/результат, снятие сомнения.</li>
<li><b>Incentive</b> — ограниченный стимул, если экономика выдерживает.</li>
<li><b>Last chance</b> — реальный дедлайн, без ложной срочности.</li>
<li><b>Stop</b> — прекращение касаний; клиент не обязан конвертироваться.</li>
</ol>
<p>Каждый шаг должен иметь <b>stop rule</b>: покупка, отписка, тикет в поддержку, смена стадии. Без stop rule вы догоняете клиента, который уже решил.</p>
<div class="timeline" style="grid-template-columns:repeat(5,1fr)">
  <div class="tl-step"><div class="k">01 · value</div><b>Nudge</b><p>Напомнить о ценности, без стимула.</p></div>
  <div class="tl-step"><div class="k">02 · trust</div><b>Proof</b><p>Кейс или результат, снять сомнение.</p></div>
  <div class="tl-step"><div class="k">03 · incentive</div><b>Offer</b><p>Стимул, если экономика выдерживает.</p></div>
  <div class="tl-step"><div class="k">04 · urgency</div><b>Last chance</b><p>Реальный дедлайн, без давления.</p></div>
  <div class="tl-step"><div class="k">05 · respect</div><b>Stop</b><p>Прекратить касания; клиент не обязан.</p></div>
</div>

<h2 id="continuity">Landing и continuity</h2>
<p>Конверсия падает не в письме, а после клика. Проверяйте:</p>
<ul>
<li><b>Message match</b>: заголовок landing повторяет обещание письма.</li>
<li><b>Один шаг</b>: без лишней регистрации, если можно предзаполнить.</li>
<li><b>Цена и условия</b>: видны до оплаты; никаких скрытых сборов.</li>
<li><b>Mobile</b>: платеж и ввод данных работают на телефоне.</li>
<li><b>Ошибки</b>: понятные, с восстановлением, а не «что-то пошло не так».</li>
</ul>

<h2 id="testing">Что и как тестировать</h2>
<div class="table-wrap"><table>
<thead><tr><th>Гипотеза</th><th>Что меняем</th><th>Метрика</th><th>Guardrail</th></tr></thead>
<tbody>
<tr><td>Ясность обещания</td><td>Заголовок / первый экран</td><td>Click → purchase</td><td>Refund, unsubscribe</td></tr>
<tr><td>Ценность стимула</td><td>Размер/формат скидки</td><td>Contribution per eligible</td><td>Margin, 90-day repeat</td></tr>
<tr><td>Снятие риска</td><td>Гарантия / пауза</td><td>Conversion</td><td>Refund, support load</td></tr>
<tr><td>Снижение трения</td><td>Шаги / prefill</td><td>Completion rate</td><td>Ошибки оплаты</td></tr>
<tr><td>Срочность</td><td>Реальный дедлайн</td><td>Conversion before deadline</td><td>Complaint, trust</td></tr>
</tbody></table></div>
<p>Тестируйте один элемент за раз, если эффекты не взаимодействуют. Если взаимодействуют — factorial design, но следите за мощностью и множественными сравнениями.</p>
<div class="table-wrap"><table>
<thead><tr><th>Тип теста</th><th>Что проверяет</th><th>Метрика</th><th>Риск</th></tr></thead>
<tbody>
<tr><td>Concept</td><td>Идея/angle оффера</td><td>Click → purchase</td><td>Мало мощности на маленькой базе</td></tr>
<tr><td>Offer economics</td><td>Глубина/формат стимула</td><td>Contribution per eligible</td><td>Каннибализация, margin</td></tr>
<tr><td>Landing</td><td>Match, proof, friction</td><td>Conversion</td><td>Novelty, трафик</td></tr>
<tr><td>Sequence</td><td>Количество и порядок касаний</td><td>Incremental conversion</td><td>Fatigue, unsubscribe</td></tr>
</tbody></table></div>

<h3>B2B-оффер: другие правила</h3>
<p>В B2B решение принимает не один человек, а комитет. Оффер должен отвечать на вопросы закупки, безопасности, интеграции и ROI, а не только на «нравится / не нравится».</p>
<div class="table-wrap"><table>
<thead><tr><th>Элемент</th><th>B2C</th><th>B2B</th></tr></thead>
<tbody>
<tr><td>Единица решения</td><td>Индивид</td><td>Комитет: champion, budget owner, security, legal</td></tr>
<tr><td>Доказательство</td><td>Отзыв, цифра</td><td>Кейс, пилот, SLA, security review</td></tr>
<tr><td>Стимул</td><td>Скидка, бонус</td><td>Пилот, extended terms, onboarding support</td></tr>
<tr><td>CTA</td><td>Купить / попробовать</td><td>Demo / pilot / ROI-расчёт</td></tr>
<tr><td>Цикл</td><td>Минуты–дни</td><td>Недели–месяцы</td></tr>
</tbody></table></div>

<div data-lab="offer"></div>

<h2 id="ethics">Этика и устойчивость</h2>
<p>Ложная срочность, скрытые условия, «отписка» через поддержку, тёмные паттерны — это краткосрочный рост и долгосрочная потеря доверия. Для регулируемых рынков — ещё и юридический риск. Устойчивый оффер выдерживает вопрос: «Клиент пожалеет об этом решении через месяц?»</p>

<h2 id="case">Разбор: скидка 30% подняла return rate, но не LTV</h2>
<p>Win-back скидкой вернул 12% ушедших, но большинство вернувшихся ушло снова после первого периода, а средняя маржа упала. Причина: скидка не устранила причину ухода (сложность продукта, неудобное расписание), а привлекла чувствительных к цене. Лечение: сначала причина, потом оффер; для части сегмента — pause/downgrade/human assist вместо скидки; измерять 90/180-дневный retained contribution, а не только return rate.</p>

<h2 id="checklist">Чек-лист модуля</h2>
<ul>
<li>Оффер сформулирован через ценность, доказательство и снятие риска, а не только цену.</li>
<li>Stage-offer fit проверен.</li>
<li>Точка безубыточности скидки посчитана до запуска.</li>
<li>Есть stop rules и ограничение частоты.</li>
<li>Landing и payment проверены на мобильном.</li>
<li>Guardrails: refund, margin, 90-day churn, unsubscribe.</li>
</ul>
`,
  caseHtml: `<h2 id="minicase">Кейс: скидка 25% при марже 40%</h2>
<p>База 100 000 eligible. Базовый оффер без скидки: конверсия 2,0%, средний чек 3 000 ₽, маржа 40%. Запустили скидку 25%: конверсия выросла до 2,36% (+18% относительно), чек не изменился, маржа после скидки 15%.</p>
<div class="case-q"><b>Вопрос.</b> Посчитайте требуемый и фактический lift и contribution до и после. Стоило ли запускать скидку?</div>
<details class="case-answer"><summary><span class="case-open-txt">Показать разбор</span><span class="case-close-txt">Скрыть разбор</span></summary><div class="case-body">
<p>Требуемый рост конверсии: Margin / (Margin − Discount) − 1 = 0,40 / 0,15 − 1 = 166,7%. Фактический lift: 2,36 / 2,00 − 1 = 18%. Скидка должна была почти утроить конверсию, чтобы просто не потерять contribution.</p>
<p>База без скидки: 100 000 × 2,0% = 2 000 заказов × 3 000 × 0,40 = 2 400 000 ₽ contribution. Со скидкой: 2 360 заказов × 3 000 × 0,15 = 1 062 000 ₽. Потеря 1 338 000 ₽, или 55,7%.</p>
<p>Причина в геометрии скидки: она уменьшает маржу в единице, а конверсию сдвигает слабо. Чем ниже маржа, тем дороже каждая процентная точка скидки: при марже 40% скидка 25% забирает 62,5% маржи с каждого заказа.</p>
<p><b>Вывод.</b> Запускать только при подтверждённом lift выше точки безубыточности и c stop rule: если к дате X lift ниже порога, скидка отключается. Более дешёвые рычаги — оффер-упаковка (бандл, гарантия, срок), тест канала и сегмент: скидка уместна там, где она реально меняет решение, а не «у всех».</p>
</div></details>
<p class="case-src">Синтетический пример: числа условные и не являются бенчмарками.</p>`,

  quiz: [
    {
      q: "При марже 60% и скидке 15% какой минимальный рост конверсии нужен для сохранения contribution?",
      options: [
        "Примерно 33%",
        "Ровно 15%",
        "5%",
        "Не нужен, скидка всегда увеличивает выручку"
      ],
      answer: 0,
      explanation: "0,60 / (0,60 − 0,15) − 1 = 0,60 / 0,45 − 1 = 33,3%. Без такого роста скидка съедает маржу."
    },
    {
      q: "Что важнее всего проверить после клика по офферу?",
      options: [
        "Message match, количество шагов, цену/условия и мобильный платёж",
        "Цвет кнопки в письме",
        "Длину темы письма",
        "Количество изображений"
      ],
      answer: 0,
      explanation: "Конверсия часто теряется на landing и оплате, а не в письме. Соответствие обещанию и трение — ключевые."
    },
    {
      q: "Почему скидка может снизить LTV, даже если повышает return rate?",
      options: [
        "Она привлекает чувствительных к цене клиентов и обучает базу ждать промо, снижая маржу и повторные покупки по полной цене",
        "Потому что скидка всегда убыточна",
        "Потому что return rate не связан с LTV",
        "Потому что клиенты не любят скидки"
      ],
      answer: 0,
      explanation: "Return rate — промежуточная метрика. Считайте retained contribution и долгосрочное поведение, а не только возврат."
    },
    {
      q: "Что такое stop rule в последовательности офферов?",
      options: [
        "Условие прекращения касаний: покупка, отписка, тикет, смена стадии",
        "Правило увеличивать скидку до максимума",
        "Запрет на тестирование",
        "Ограничение на один канал"
      ],
      answer: 0,
      explanation: "Без stop rule вы продолжаете догонять клиента, который уже принял решение, и разрушаете опыт."
    }
  ]
},

{
  id: "ml",
  short: "ML · NBA/NBO",
  title: "ML, модельная логика, NBA и NBO",
  lead: "Модель — это не продукт, а компонент решения. Разберём постановку задачи, churn/propensity/uplift, next best action и next best offer, архитектуру decisioning и model ops.",
  duration: 75,
  reviewedAt: "2026-12-20",
  level: "Advanced",
  tags: ["ML", "Uplift", "NBA", "NBO", "Decisioning"],
  takeaways: [
    "Сначала решение и действие, потом модель. Большинство провалов — не в алгоритме, а в постановке задачи.",
    "Propensity отвечает «кто сделает», uplift — «кому контакт меняет исход». Для таргетинга нужен uplift.",
    "NBA — выбор действия (включая «ничего не делать»), NBO — выбор оффера внутри действия. Это разные слои.",
    "Expected value действия = вероятность успеха × incremental margin − стоимость − fatigue, с жёсткими ограничениями.",
    "Модель без мониторинга, калибровки и holdout деградирует тихо; model card и audit log обязательны."
  ],
  content: `
<p class="lead">ML в CRM полезен там, где решений слишком много для правил: кому, когда, с каким действием и оффером. Но модель не заменяет стратегию — она исполняет её в масштабе. Начнём с постановки, затем перейдём к NBA/NBO и эксплуатации.</p>

<h2 id="where">Где ML действительно полезен</h2>
<div class="table-wrap"><table>
<thead><tr><th>Задача</th><th>Что предсказывает</th><th>Действие</th><th>Метрика качества</th></tr></thead>
<tbody>
<tr><td><b>Churn</b></td><td>Вероятность уйти в горизонте H</td><td>Retention, pause, human assist</td><td>Calibration, recall at threshold, value saved</td></tr>
<tr><td><b>Propensity</b></td><td>Вероятность покупки/апгрейда</td><td>Nurture, upsell</td><td>AUC, lift@decile, calibration</td></tr>
<tr><td><b>Uplift</b></td><td>Изменение вероятности из-за контакта</td><td>Таргетинг кампании</td><td>Qini, uplift@decile, policy value</td></tr>
<tr><td><b>Recommendation</b></td><td>Какой товар/план/контент</td><td>NBO, cross-sell</td><td>Precision@k, revenue, diversity</td></tr>
<tr><td><b>Timing</b></td><td>Когда лучше контактировать</td><td>Send-time optimization</td><td>Incremental conversion, fatigue</td></tr>
</tbody></table></div>

<h2 id="framing">Постановка задачи: шесть вопросов</h2>
<ol>
<li><b>Какое решение?</b> Кого включить, что предложить, когда, по какому каналу, когда остановиться.</li>
<li><b>Какое действие доступно?</b> Не «предсказать churn», а «спасти, предложив X».</li>
<li><b>Каков исход и горизонт?</b> Продление через 30 дней, покупка через 14, возврат через 90.</li>
<li><b>Кто population?</b> Кого скорим и кого исключаем (уже купившие, suppressed, тесты).</li>
<li><b>Какие ограничения?</b> Consent, частота, бюджет, политика, маржа.</li>
<li><b>Как измерим?</b> Holdout, uplift, calibration, бизнес-метрика.</li>
</ol>
<p>Если на эти вопросы нет ответа, модель будет точной и бесполезной.</p>

<h2 id="churn">Churn: label, окно, цензурирование</h2>
<p>Churn-модель начинается с определения. «Ушёл» — это отсутствие оплаты, отсутствие активности, отмена подписки или истечение периода? Для каждого — свой label и окно.</p>
<ul>
<li><b>Observation window</b>: период, за который собираем признаки.</li>
<li><b>Outcome window</b>: горизонт, в котором фиксируем churn.</li>
<li><b>Censoring</b>: клиенты, у которых горизонт ещё не наступил, не должны считаться «оставшимися» без поправки.</li>
<li><b>Class imbalance</b>: churn редко; accuracy бесполезна, смотрите calibration, recall at threshold, value saved.</li>
<li><b>Time-based validation</b>: случайный split по клиентам может утечь будущее; валидируйте по времени.</li>
<li><b>Leakage</b>: признаки, которые становятся известны после события, нельзя использовать.</li>
</ul>
<div class="timeline" style="grid-template-columns:repeat(3,1fr)">
  <div class="tl-step"><div class="k">−90…0 дней</div><b>Observation window</b><p>Собираем признаки: usage, recency, support, plan, payment.</p></div>
  <div class="tl-step"><div class="k">0…+30 дней</div><b>Outcome window</b><p>Фиксируем churn/renewal. Горизонт должен совпадать с действием.</p></div>
  <div class="tl-step"><div class="k">+30…+90</div><b>Censoring / validation</b><p>Клиенты без полного окна не считаются «оставшимися» без поправки.</p></div>
</div>
<div class="callout trap"><div class="cl">Ловушка</div><p>AUC 0,9 на churn часто означает утечку: модель видит будущую отмену, тикет или возврат. Проверьте, что каждый признак доступен в момент скоринга.</p></div>

<h2 id="uplift">Propensity vs uplift</h2>
<p>Это разные вопросы, и путаница дорого стоит.</p>
<div class="table-wrap"><table>
<thead><tr><th>Сегмент</th><th>Высокая propensity</th><th>Высокий uplift</th><th>Что делать</th></tr></thead>
<tbody>
<tr><td><b>Sure things</b></td><td>Да</td><td>Нет</td><td>Не тратить инцентив; максимум — напоминание</td></tr>
<tr><td><b>Persuadables</b></td><td>Средняя</td><td>Да</td><td>Целевое воздействие; основной фокус</td></tr>
<tr><td><b>Lost causes</b></td><td>Нет</td><td>Нет</td><td>Не контактировать или минимальный nurture</td></tr>
<tr><td><b>Sleeping dogs</b></td><td>Низкая</td><td>Отрицательный</td><td>Избегать контакта; кампания может навредить</td></tr>
</tbody></table></div>
<div class="matrix2">
  <div class="m2q q1"><div class="k">Высокая propensity · высокий uplift</div><b>Persuadables</b><p>Основной фокус: контакт меняет исход. Здесь инцентив и персонализация окупаются.</p><span class="tag em">Target</span></div>
  <div class="m2q q2"><div class="k">Высокая propensity · низкий uplift</div><b>Sure things</b><p>Купят и без вас. Максимум — напоминание; инцентив съедает маржу.</p><span class="tag">Не тратить</span></div>
  <div class="m2q q3"><div class="k">Низкая propensity · высокий uplift</div><b>Hidden persuadables</b><p>Их легко пропустить: модель по propensity их недооценивает, но контакт работает.</p><span class="tag em">Искать</span></div>
  <div class="m2q q4"><div class="k">Низкая propensity · отрицательный uplift</div><b>Sleeping dogs</b><p>Контакт снижает вероятность действия. Лучшее действие — не беспокоить.</p><span class="tag coral">Suppress</span></div>
</div>
<p>Uplift-модели (T-learner, S-learner, causal forest) оценивают гетерогенный эффект. Qini-кривая показывает, насколько хорошо модель ранжирует по incremental effect, а не по исходной вероятности. Для принятия решения сравнивайте <b>policy value</b>: сколько incremental margin даст таргетинг по модели против альтернатив.</p>
<div class="qini">
  <svg viewBox="0 0 520 190" role="img" aria-label="Иллюстративная Qini-кривая">
    <line x1="42" y1="158" x2="500" y2="158" stroke="#D9D3C5" stroke-width="1"></line>
    <line x1="42" y1="158" x2="42" y2="18" stroke="#D9D3C5" stroke-width="1"></line>
    <line x1="42" y1="158" x2="500" y2="30" stroke="#9AA198" stroke-width="1" stroke-dasharray="4 4"></line>
    <path d="M42 158 C110 96 170 62 240 50 C330 36 420 30 500 24" fill="none" stroke="#0B6B53" stroke-width="2.6"></path>
    <line x1="210" y1="18" x2="210" y2="158" stroke="#C34F3B" stroke-width="1" stroke-dasharray="3 3"></line>
    <text x="42" y="178" fill="#5E6862" font-size="10">0%</text>
    <text x="460" y="178" fill="#5E6862" font-size="10">100%</text>
    <text x="214" y="28" fill="#B0452F" font-size="10">target 30%</text>
    <text x="350" y="48" fill="#0B6B53" font-size="10">model</text>
    <text x="405" y="70" fill="#5E6862" font-size="10">random</text>
    <text x="12" y="92" fill="#5E6862" font-size="10" transform="rotate(-90 12 92)">incremental gain</text>
  </svg>
  <p class="small" style="margin-top:2px">Иллюстративная Qini-кривая: модель выше диагонали на выбранном проценте базы. Смотрите не только площадь, но и <b>policy value</b> выбранного порога: иногда 30% базы дают большую часть эффекта, а остальные — шум и fatigue.</p>
</div>

<h2 id="recs">Рекомендации и bandits</h2>
<p>Рекомендательные системы отвечают «что предложить», а не «стоит ли беспокоить». Основные подходы:</p>
<ul>
<li><b>Collaborative filtering</b> — «похожие клиенты купили»; хорошо при плотных данных, плохо при cold start.</li>
<li><b>Content-based</b> — по атрибутам товара/контента; лучше для нового.</li>
<li><b>Hybrid</b> — комбинация; обычно практичнее.</li>
<li><b>Contextual bandits</b> — баланс exploration/exploitation; полезны для креативов, офферов, send-time, но требуют guardrails и non-stationarity-контроля.</li>
</ul>
<p>Не оптимизируйте CTR в вакууме: рекомендация может увеличить клики и снизить margin/retention. Вознаграждение должно включать ценность, а не только клик.</p>

<h2 id="features">Признаки: где модель чаще всего ошибается</h2>
<div class="table-wrap"><table>
<thead><tr><th>Группа</th><th>Примеры</th><th>Риск</th></tr></thead>
<tbody>
<tr><td><b>Recency / frequency</b></td><td>Дни с последнего события, число сессий</td><td>Шум, боты, shared device</td></tr>
<tr><td><b>Monetary</b></td><td>ARPU, скидка, refund, payment method</td><td>Смешивание gross/net/refund</td></tr>
<tr><td><b>Usage</b></td><td>Активация, глубина, ключевые действия</td><td>Событие не отправлено / изменилось</td></tr>
<tr><td><b>Support</b></td><td>Тикеты, тон, причина обращения</td><td>PII, selection bias</td></tr>
<tr><td><b>Lifecycle</b></td><td>Стадия, tenure, план, renewal date</td><td>Устаревшая стадия</td></tr>
<tr><td><b>Context</b></td><td>Канал, устройство, время, гео</td><td>Proxy для чувствительных признаков</td></tr>
</tbody></table></div>
<p>Проверяйте <b>feature availability at scoring time</b>: если признак появляется только после решения, это leakage. Для каждого признака фиксируйте источник, freshness и владельца.</p>

<h2 id="llm">LLM в CRM: где помогает и где опасен</h2>
<p>LLM полезны для summarization, intent classification, drafting, search и agent assist. Они не заменяют causal measurement и не должны сами решать, кому отправлять чувствительное сообщение.</p>
<div class="table-wrap"><table>
<thead><tr><th>Сценарий</th><th>Польза</th><th>Контроль</th></tr></thead>
<tbody>
<tr><td>Суммаризация тикетов</td><td>Быстрее триаж и причины ухода</td><td>PII, hallucination, human review</td></tr>
<tr><td>Черновики креатива</td><td>Больше вариантов, быстрее тесты</td><td>Brand, claims, legal, evals</td></tr>
<tr><td>Классификация интента</td><td>Сегменты и маршрутизация</td><td>Label quality, drift</td></tr>
<tr><td>Агент в поддержке</td><td>Скорость ответа</td><td>Human-in-the-loop, escalation</td></tr>
</tbody></table></div>

<h2 id="nba">NBA vs NBO: два слоя решения</h2>
<p><b>Next Best Action (NBA)</b> — какое действие предпринять: обучить, напомнить, удержать, апгрейдить, вернуть, не беспокоить. <b>Next Best Offer (NBO)</b> — какой оффер/план/креатив предложить <i>внутри</i> выбранного действия. Это не синонимы.</p>
<pre><code>Action layer (NBA):   educate | nudge | retain | upsell | cross-sell | win-back | suppress
Offer layer (NBO):    plan | discount | bundle | trial | content | human call | pause
Channel layer:        email | push | WhatsApp | SMS | in-app | call
Timing layer:         now | next session | next billing cycle | quiet hours
Creative layer:       variant | proof | CTA | format</code></pre>
<p>Хорошая NBA-система умеет выбрать <b>«ничего не делать»</b>. Это часто оптимальное действие: контакт стоит денег, внимания и риска. Если expected value отрицательный — не контактируйте.</p>
<div class="formula"><span class="fl">Expected value действия</span>EV(a) = P(success | a, x) &times; IncrementalMargin(a, x) &minus; Cost(a) &minus; FatiguePenalty(a, x)<br><span class="cm">с ограничениями: consent, frequency cap, budget, policy, brand</span></div>
<p>Важно: <code>P(success)</code> должна быть <b>инкрементальной</b>, а не просто propensity. Иначе вы приписываете себе покупки, которые произошли бы без контакта.</p>
<div class="table-wrap"><table>
<thead><tr><th>Действие (NBA)</th><th>Варианты оффера (NBO)</th><th>Когда выбирать</th><th>Ограничение</th></tr></thead>
<tbody>
<tr><td><b>Onboard</b></td><td>Чек-лист, демо, первый проект, human assist</td><td>Нет первого результата</td><td>Не продавать до ценности</td></tr>
<tr><td><b>Nurture</b></td><td>Кейс, бенчмарк, контент, приглашение в community</td><td>Низкий intent, длинный цикл</td><td>Не маскировать продажу</td></tr>
<tr><td><b>Retain</b></td><td>Pause, downgrade, персональные условия, продление</td><td>Есть риск ухода и ценность</td><td>Скидка — последний рычаг</td></tr>
<tr><td><b>Win-back</b></td><td>Новый старт, изменённое расписание, реактивационный бонус</td><td>Причина ухода устранима</td><td>Sunset после N попыток</td></tr>
<tr><td><b>Upsell</b></td><td>Annual, bundle, premium tier, дополнительные места</td><td>Ценность подтверждена, есть usage</td><td>Не ускорять churn</td></tr>
<tr><td><b>Cross-sell</b></td><td>Комплементарный продукт под задачу</td><td>Есть доказанная потребность</td><td>Не размывать фокус</td></tr>
<tr><td><b>Suppress</b></td><td>—</td><td>EV ≤ 0, fatigue, нет consent</td><td>Уважать решение клиента</td></tr>
</tbody></table></div>
<p>NBO выбирается не по «максимальной скидке», а по incremental margin, fit к причине и ограничениям. Один и тот же оффер может быть лучшим для одного сегмента и худшим для другого — поэтому NBO без сегмента и причины ухода быстро превращается в генератор промо.</p>

<h2 id="architecture">Архитектура decisioning</h2>
<ol>
<li><b>Feature store</b>: онлайн/офлайн признаки, freshness, версия, отсутствие leakage.</li>
<li><b>Scoring</b>: batch/real-time, latency budget, fallback при недоступности модели.</li>
<li><b>Rules</b>: consent, suppression, frequency, eligibility, legal.</li>
<li><b>Arbitration</b>: конфликт кампаний, приоритет, pressure budget.</li>
<li><b>Experiment assignment</b>: holdout, variant, exposure.</li>
<li><b>Audit log</b>: почему выбрано действие, какие признаки, версия модели.</li>
</ol>
<div class="arch-map">
  <div class="arch-band"><div class="arch-label">Features</div><div class="arch-boxes"><div class="arch-box"><b>Event / profile</b><span>usage, tenure, plan</span></div><div class="arch-arrow">→</div><div class="arch-box"><b>Aggregates</b><span>RFM, support, value</span></div><div class="arch-arrow">→</div><div class="arch-box"><b>Feature store</b><span>freshness / version</span></div></div></div>
  <div class="arch-band"><div class="arch-label">Scoring</div><div class="arch-boxes"><div class="arch-box decision"><b>Churn</b><span>risk</span></div><div class="arch-arrow">→</div><div class="arch-box decision"><b>Uplift</b><span>incremental effect</span></div><div class="arch-arrow">→</div><div class="arch-box decision"><b>Value</b><span>margin / LTV</span></div></div></div>
  <div class="arch-band"><div class="arch-label">Rules</div><div class="arch-boxes"><div class="arch-box"><b>Consent</b><span>channel / purpose</span></div><div class="arch-arrow">→</div><div class="arch-box"><b>Frequency</b><span>pressure budget</span></div><div class="arch-arrow">→</div><div class="arch-box"><b>Eligibility</b><span>suppression / policy</span></div></div></div>
  <div class="arch-band"><div class="arch-label">Action</div><div class="arch-boxes"><div class="arch-box activation"><b>NBA</b><span>act / wait / suppress</span></div><div class="arch-arrow">→</div><div class="arch-box activation"><b>NBO</b><span>offer / creative</span></div><div class="arch-arrow">→</div><div class="arch-box activation"><b>Channel</b><span>send / call / in-app</span></div></div></div>
  <div class="arch-cross"><b>Feedback:</b> exposure → outcome → holdout → retraining · <b>audit:</b> why this action, which features, which model version</div>
</div>
<p>Правила должны иметь приоритет над моделью. Модель не может «разрешить» отправить сообщение без consent или превысить frequency cap.</p>

<h2 id="ops">Model ops и мониторинг</h2>
<div class="table-wrap"><table>
<thead><tr><th>Что мониторить</th><th>Сигнал</th><th>Действие</th></tr></thead>
<tbody>
<tr><td>Data drift</td><td>PSI (population stability index) по ключевым признакам</td><td>Проверить источник, переобучить</td></tr>
<tr><td>Calibration</td><td>Brier, reliability curve</td><td>Platt/isotonic, пересмотр label</td></tr>
<tr><td>Ranking</td><td>Qini/AUC/lift@decile</td><td>Сравнить с champion</td></tr>
<tr><td>Business outcome</td><td>Incremental revenue, churn, margin</td><td>Champion/challenger, holdout</td></tr>
<tr><td>Fairness / compliance</td><td>Различия по группам, consent violations</td><td>Аудит, ограничения, откат</td></tr>
<tr><td>Latency / errors</td><td>p95, fallback rate</td><td>Деградация, алерт</td></tr>
</tbody></table></div>
<p>Model card фиксирует: цель, population, label, горизонт, features, метрики, ограничения, известные bias, владельца, дату, версию. Без неё модель невозможно безопасно переиспользовать.</p>

<div data-lab="nba"></div>

<h2 id="case">Разбор: AUC 0,9, а кампания не работает</h2>
<p>Модель отлично предсказывала churn, но кампания не давала incremental эффекта. Причины: (1) label содержал будущие тикеты — leakage; (2) таргетинг по propensity, а не uplift, выбрал «sure things»; (3) оффер не соответствовал причине ухода; (4) не было holdout, и весь эффект объяснялся сезонностью. Лечение: time-based validation, uplift, stage-offer fit, holdout. AUC — не бизнес-результат.</p>

<h2 id="checklist">Чек-лист модуля</h2>
<ul>
<li>Сформулировано решение, действие, исход, горизонт, population и ограничения.</li>
<li>Label и окно определены; leakage проверен.</li>
<li>Для таргетинга используется uplift, а не только propensity.</li>
<li>NBA и NBO разделены; «ничего не делать» доступно.</li>
<li>Правила consent/frequency имеют приоритет над моделью.</li>
<li>Есть model card, audit log, мониторинг и holdout.</li>
</ul>
`,
  caseHtml: `<h2 id="minicase">Кейс: пропенсити-модель против uplift</h2>
<p>Propensity-модель с AUC 0,91 отобрала топ-10% базы (8 000 клиентов) для удержания. Внутри сегмента рандомизировали 50/50: retention 58,0% в контроле против 60,0% в кампании. Следующие 10% базы отобрала uplift-модель, тоже 8 000, рандомизация 50/50: 44,0% против 55,0%.</p>
<div class="case-q"><b>Вопрос.</b> Какой сегмент выбрать, если стоимость контакта одинакова, и почему AUC 0,91 не аргумент?</div>
<details class="case-answer"><summary><span class="case-open-txt">Показать разбор</span><span class="case-close-txt">Скрыть разбор</span></summary><div class="case-body">
<p>В сегменте propensity кампания добавила 2 п.п. retention: 8 000 × 0,02 = 160 сохранённых клиентов. В сегменте uplift — 11 п.п.: 8 000 × 0,11 = 880 клиентов. Та же стоимость контакта, в 5,5 раза больше инкрементального эффекта.</p>
<p>Propensity предсказывает вероятность ухода, а не изменение вероятности от контакта. Топ-10% по propensity — это клиенты с высокой вероятностью уйти; среди них много «sure things», которые уйдут при любом сценарии, и тех, кого контакт не изменит. Высокий AUC говорит лишь о качестве ранжирования риска, а не о пользе intervention.</p>
<p>Отдельно: AUC 0,91 на churn-задаче — повод проверить leakage, а не повод гордиться. Случайный сплит по клиентам с признаками из будущего легко даёт нереалистично высокое качество, которое исчезает при time-based валидации.</p>
<p><b>Вывод.</b> Для таргетинга кампаний — uplift (или causal-модели), для оценки риска и приоритизации сервиса — propensity. В отчёте о модели смотрите калибровку и инкрементальный эффект на holdout, а не только AUC.</p>
</div></details>
<p class="case-src">Синтетический пример: числа условные и не являются бенчмарками.</p>`,

  quiz: [
    {
      q: "Чем NBA отличается от NBO?",
      options: [
        "NBA выбирает действие (включая бездействие), NBO — оффер внутри выбранного действия",
        "NBA — это email, NBO — push",
        "NBO выбирает канал, NBA — креатив",
        "Это одно и то же"
      ],
      answer: 0,
      explanation: "Сначала решается, что делать (учить, удерживать, апгрейдить, не беспокоить), затем — какой оффер предложить."
    },
    {
      q: "Почему таргетинг по propensity может быть хуже uplift?",
      options: [
        "Propensity выбирает тех, кто и так купит; uplift — тех, кому контакт меняет исход",
        "Propensity всегда неточна",
        "Uplift не требует данных",
        "Propensity нельзя посчитать"
      ],
      answer: 0,
      explanation: "Высокая вероятность действия не означает, что действие вызвано кампанией. Инцентив на sure things — потеря маржи."
    },
    {
      q: "Что должно иметь приоритет над решением модели?",
      options: [
        "Consent, suppression, frequency cap и юридические ограничения",
        "Красота креатива",
        "Размер модели",
        "Количество признаков"
      ],
      answer: 0,
      explanation: "Модель не может разрешить нарушение согласия или превышение частоты. Правила — жёсткие ограничения."
    },
    {
      q: "Какой сигнал чаще всего указывает на утечку в churn-модели?",
      options: [
        "Подозрительно высокий AUC и признаки, доступные только после события",
        "Низкий AUC",
        "Много признаков",
        "Использование time-based validation"
      ],
      answer: 0,
      explanation: "Leakage даёт нереалистичную точность. Проверяйте доступность каждого признака в момент скоринга."
    }
  ]
},

{
  id: "future",
  short: "Будущее",
  title: "Будущее направления и профессии в эпоху AI",
  lead: "AI снижает стоимость производства контента и тестов, но повышает ценность суждения, данных и причинного измерения. Разберём сдвиги, роли и 90-дневный план развития.",
  duration: 45,
  reviewedAt: "2026-12-20",
  level: "Advanced",
  tags: ["AI", "Career", "Strategy", "MarTech"],
  takeaways: [
    "AI commoditizes производство креатива и рутинную аналитику, но не стратегию, taste и доверие.",
    "Бутылочные горлышки смещаются к вниманию, качеству данных, consent и измерению.",
    "Роль CRM-лида усиливается: больше экспериментов, больше автоматизации, выше цена ошибки.",
    "Востребованы гибриды: lifecycle-стратег с данными, MarTech-архитектор, experimentation lead, AI-ops.",
    "Портфолио должно доказывать incremental impact, а не список кампаний."
  ],
  content: `
<p class="lead">AI не отменяет CRM-маркетинг — он меняет экономику производства и скорость обучения. Когда креатив и код дешевеют, дефицитом становятся внимание, доверие, качество данных и способность доказать причинный эффект.</p>

<h2 id="shifts">Что меняется</h2>
<div class="table-wrap"><table>
<thead><tr><th>Сдвиг</th><th>Что дешевеет</th><th>Что дорожает</th></tr></thead>
<tbody>
<tr><td><b>Генеративный креатив</b></td><td>Варианты текста, изображений, локализации</td><td>Taste, бренд-консистентность, юридическая проверка</td></tr>
<tr><td><b>Агенты</b></td><td>Рутинные операции, сборка сценариев, QA-черновики</td><td>Оркестрация, guardrails, аудит, ответственность</td></tr>
<tr><td><b>Real-time decisioning</b></td><td>Стоимость скоринга и персонализации</td><td>Data quality, latency, privacy</td></tr>
<tr><td><b>Измерение</b></td><td>Автоматические отчёты</td><td>Причинность, holdout, доверие к цифрам</td></tr>
<tr><td><b>Каналы</b></td><td>Запуск нового канала</td><td>Consent, deliverability, фрагментация внимания</td></tr>
</tbody></table></div>
<p>Парадокс: чем легче запускать кампании, тем выше риск перенасыщения и тем ценнее <b>тормоз</b> — frequency cap, приоритизация, «не беспокоить». AI-оркестратор без governance быстро превращается в генератор спама.</p>
<div class="matrix2">
  <div class="m2q q1"><div class="k">Низкое суждение · высокий объём</div><b>Автоматизировать</b><p>Черновики, варианты, суммаризация, QA-проверки, рутинная отчётность. Человек проверяет выборочно.</p><span class="tag em">Delegate</span></div>
  <div class="m2q q2"><div class="k">Высокое суждение · высокий объём</div><b>Усиливать</b><p>Стратегия, приоритизация, дизайн экспериментов. AI ускоряет, но решение и ответственность — на человеке.</p><span class="tag">Augment</span></div>
  <div class="m2q q3"><div class="k">Низкое суждение · низкий объём</div><b>Убрать / отдать</b><p>Лишние отчёты, дубли, ручные сверки. Если это не влияет на решение — не делать.</p><span class="tag">Eliminate</span></div>
  <div class="m2q q4"><div class="k">Высокое суждение · низкий объём</div><b>Оставить себе</b><p>Доверие, этика, ключевые ставки, отношения со стейкхолдерами. Это не делегируется модели.</p><span class="tag coral">Own</span></div>
</div>

<h2 id="unchanged">Что не меняется</h2>
<ul>
<li><b>Экономика</b>: contribution margin, payback, LTV/CAC, incremental value.</li>
<li><b>Доверие</b>: обещания, качество продукта, прозрачность условий.</li>
<li><b>Данные</b>: identity, consent, свежесть, качество.</li>
<li><b>Причинность</b>: без holdout вы измеряете корреляцию и приписываете себе чужой результат.</li>
<li><b>Вкус</b>: релевантность, ясность, уважение к вниманию.</li>
</ul>

<h2 id="governance">AI governance: шесть контролей</h2>
<div class="table-wrap"><table>
<thead><tr><th>Контроль</th><th>Вопрос</th><th>Артефакт</th></tr></thead>
<tbody>
<tr><td><b>Scope</b></td><td>Какие решения агент может принимать сам?</td><td>Policy, allowlist, human-in-the-loop</td></tr>
<tr><td><b>Data</b></td><td>Какие данные видит модель и где хранятся?</td><td>Retention, PII mapping, DPA</td></tr>
<tr><td><b>Evals</b></td><td>Как измеряем качество и вред?</td><td>Eval set, red team, regression</td></tr>
<tr><td><b>Audit</b></td><td>Можем ли объяснить решение?</td><td>Decision log, model/version, prompt</td></tr>
<tr><td><b>Escalation</b></td><td>Когда человек обязателен?</td><td>Rules, SLA, incident runbook</td></tr>
<tr><td><b>Brand</b></td><td>Не нарушает ли тон, claims, legal?</td><td>Brand guide, approval, spot checks</td></tr>
</tbody></table></div>
<h3>Портфель AI-инициатив</h3>
<div class="table-wrap"><table>
<thead><tr><th>Use case</th><th>Ценность</th><th>Риск</th><th>Готовность</th><th>Следующий шаг</th></tr></thead>
<tbody>
<tr><td>Суммаризация тикетов</td><td>Скорость triage</td><td>PII, hallucination</td><td>Высокая</td><td>Пилот + eval set</td></tr>
<tr><td>Черновики креатива</td><td>Больше вариантов</td><td>Brand, claims</td><td>Высокая</td><td>Brand guardrails + spot check</td></tr>
<tr><td>Классификация интента</td><td>Маршрутизация</td><td>Drift, label quality</td><td>Средняя</td><td>Label audit</td></tr>
<tr><td>Агент в поддержке</td><td>Скорость ответа</td><td>Ответственность</td><td>Средняя</td><td>Human-in-the-loop + SLA</td></tr>
<tr><td>Автономный decisioning</td><td>Масштаб</td><td>Model risk, brand</td><td>Низкая</td><td>Policy engine + shadow mode</td></tr>
</tbody></table></div>

<h2 id="scenarios">Сценарии 2027–2030: что планировать</h2>
<p>Не пытайтесь предсказать одну траекторию. Стройте сценарии и проверяйте, какие решения устойчивы в каждом.</p>
<div class="table-wrap"><table>
<thead><tr><th>Сценарий</th><th>Что меняется</th><th>Что делать уже сейчас</th></tr></thead>
<tbody>
<tr><td><b>Agent-assisted</b></td><td>Агенты собирают черновики и рутину, человек утверждает</td><td>Evale, guardrails, audit log, skills в промптинге</td></tr>
<tr><td><b>Composable real-time</b></td><td>CDP + warehouse + decisioning в реальном времени</td><td>Identity, event contracts, latency budget, cost</td></tr>
<tr><td><b>Privacy-first</b></td><td>Меньше third-party данных, выше цена consent</td><td>Zero-party, preference center, clean rooms, measurement</td></tr>
<tr><td><b>Autonomous lifecycle</b></td><td>Система сама выбирает действие в рамках policy</td><td>Policy engine, human-in-the-loop, model risk, brand</td></tr>
</tbody></table></div>

<h2 id="roles">Профессии и роли</h2>
<div class="table-wrap"><table>
<thead><tr><th>Роль</th><th>Миссия</th><th>Ключевые навыки</th><th>Доказательство работы</th></tr></thead>
<tbody>
<tr><td><b>CRM / Lifecycle Lead</b></td><td>P&amp;L базы, стратегия, команда</td><td>Экономика, сегментация, эксперименты, leadership</td><td>Рост retained contribution, holdout-эффект</td></tr>
<tr><td><b>Lifecycle Strategist</b></td><td>Сценарии по стадиям и сегментам</td><td>JTBD, офферы, journey mapping, копирайт</td><td>Конверсия и удержание в сценариях</td></tr>
<tr><td><b>Marketing Data Scientist</b></td><td>Модели, uplift, измерение</td><td>Python/SQL, causal inference, ML, калибровка</td><td>Incremental lift, Qini, model card</td></tr>
<tr><td><b>MarTech / CRM Architect</b></td><td>Стек, данные, интеграции</td><td>CDP, API, identity, security, cost</td><td>Надёжность, latency, стоимость владения</td></tr>
<tr><td><b>Experimentation Lead</b></td><td>Культура и качество тестов</td><td>Дизайн, power, sequential, guardrails</td><td>Портфель валидных экспериментов</td></tr>
<tr><td><b>AI Ops / Agent Orchestrator</b></td><td>Автоматизация с контролем</td><td>LLM, evals, guardrails, observability</td><td>Скорость + отсутствие инцидентов</td></tr>
<tr><td><b>Conversation Designer</b></td><td>Диалоги и сценарии в мессенджерах</td><td>UX writing, policy, branching, tone</td><td>Resolution rate, CSAT, opt-out</td></tr>
</tbody></table></div>
<p>Границы ролей размываются, но растёт цена <b>T-shaped</b> специалиста: глубокая экспертиза в одном + достаточная грамотность в данных, продукте и AI, чтобы не делегировать суждение.</p>
<div class="flow">
  <div class="flow-step"><div class="n">2020</div><b>Оператор</b><small>кампании, рассылки</small></div><div class="flow-arrow">→</div>
  <div class="flow-step"><div class="n">2023</div><b>Аналитик</b><small>сегменты, атрибуция</small></div><div class="flow-arrow">→</div>
  <div class="flow-step"><div class="n">2026</div><b>Стратег</b><small>lifecycle, экономика</small></div><div class="flow-arrow">→</div>
  <div class="flow-step"><div class="n">2027+</div><b>Systems owner</b><small>agents, governance, P&amp;L</small></div>
</div>

<h2 id="skills">Карта навыков</h2>
<div class="grid-3">
<div class="panel"><div class="k">Стратегия</div><h4>Экономика и приоритеты</h4><p>P&amp;L базы, unit economics, lifecycle, opportunity sizing, guardrails.</p></div>
<div class="panel"><div class="k">Данные</div><h4>SQL и причинность</h4><p>Когорты, эксперименты, uplift, калибровка, data quality.</p></div>
<div class="panel"><div class="k">Технологии</div><h4>Стек и интеграции</h4><p>CDP, API, identity, consent, observability, стоимость.</p></div>
<div class="panel"><div class="k">Креатив</div><h4>Оффер и дизайн</h4><p>Value proposition, копирайт, email/push UX, доступность.</p></div>
<div class="panel"><div class="k">AI</div><h4>Агенты и evals</h4><p>Prompting, RAG, guardrails, evaluation, human-in-the-loop.</p></div>
<div class="panel"><div class="k">Лидерство</div><h4>Люди и система</h4><p>RACI, operating model, stakeholders, инциденты, развитие.</p></div>
</div>
<div class="table-wrap"><table>
<thead><tr><th>Навык</th><th>Базовый уровень</th><th>Преимущество 2027+</th><th>Как доказать</th></tr></thead>
<tbody>
<tr><td>Причинное измерение</td><td>Читает A/B</td><td>Проектирует holdout и uplift</td><td>Кейс с incremental effect и CI</td></tr>
<tr><td>Data contracts</td><td>Пишет SQL</td><td>Владеет качеством и lineage</td><td>Снижение unmatched / lag</td></tr>
<tr><td>AI evals</td><td>Промптит</td><td>Строит eval-набор и guardrails</td><td>Скорость + отсутствие инцидентов</td></tr>
<tr><td>Экономика</td><td>Считает ARPU</td><td>Связывает действие с P&amp;L</td><td>Retained contribution</td></tr>
<tr><td>Лидерство</td><td>Ведёт кампании</td><td>Строит operating model</td><td>RACI, найм, roadmap</td></tr>
</tbody></table></div>

<h2 id="plan">90-дневный план развития</h2>
<div class="timeline" style="grid-template-columns:repeat(3,1fr)">
  <div class="tl-step"><div class="k">01–30</div><b>Аудит</b><p>Метрики, контракты, top-5 потерь, один quick win с holdout.</p></div>
  <div class="tl-step"><div class="k">31–60</div><b>Система</b><p>Эксперимент, exposure, guardrails, dashboard, decision log.</p></div>
  <div class="tl-step"><div class="k">61–90</div><b>Масштаб</b><p>Playbook, обучение, автоматизация, кейс для портфолио.</p></div>
</div>
<ol>
<li><b>Дни 1–30: аудит.</b> Соберите метрики, контракты, карту каналов, top-5 потерь и 3 гипотезы с оценкой EV. Найдите один quick win с holdout.</li>
<li><b>Дни 31–60: система.</b> Запустите эксперимент, настройте exposure/guardrails, соберите dashboard, опишите decision log. Покажите incremental, а не CTR.</li>
<li><b>Дни 61–90: масштаб.</b> Опишите playbook, обучите команду, автоматизируйте рутину, зафиксируйте model/segment cards. Подготовьте кейс для портфолио.</li>
</ol>

<h2 id="portfolio">Портфолио, которое отличает</h2>
<ul>
<li><b>Кейс с incremental effect</b>: гипотеза, дизайн, holdout, результат, ограничения, решение.</li>
<li><b>Экономика</b>: как изменение метрики превратилось в contribution margin.</li>
<li><b>Система</b>: сегменты, каналы, governance, а не один креатив.</li>
<li><b>AI-автоматизация</b>: что делегировано, какие guardrails, какие evals, какой эффект.</li>
<li><b>Провал</b>: что не сработало и почему — это доказательство зрелости.</li>
</ul>
<h3>Три нарратива для позиционирования</h3>
<div class="grid-3">
  <div class="panel"><div class="k">Экономика</div><h4>«Я отвечаю за retained contribution»</h4><p>P&amp;L базы, holdout, unit economics. Подходит для lead/head ролей и консалтинга.</p></div>
  <div class="panel"><div class="k">Система</div><h4>«Я строю lifecycle-систему»</h4><p>Данные, decisioning, operating model, governance. Подходит для MarTech/CRM architect и lead.</p></div>
  <div class="panel"><div class="k">AI</div><h4>«Я масштабирую решения с контролем»</h4><p>Evale, guardrails, agents, human-in-the-loop. Подходит для AI Ops и продуктовых ролей.</p></div>
</div>

<div data-lab="career"></div>

<h2 id="case">Разбор: «AI заменит CRM-маркетолога»</h2>
<p>AI уже заменяет отдельные операции: черновики, варианты, рутиную сегментацию, отчёты. Но он не берёт на себя ответственность за экономику, доверие и причинность. Компании, которые выиграют, будут использовать AI для скорости, а людей — для суждения, приоритизации и governance. Роль «оператора рассылок» сжимается; роль «владельца lifecycle-экономики» растёт.</p>

<h2 id="checklist">Чек-лист модуля</h2>
<ul>
<li>Вы понимаете, какие операции AI удешевляет, а какие риски повышает.</li>
<li>У вас есть кейс с incremental effect и экономикой.</li>
<li>Вы умеете проектировать holdout и читать uplift.</li>
<li>Вы можете описать governance для AI-агентов.</li>
<li>Есть 90-дневный план и портфолио из 3 проектов.</li>
</ul>
`,
  caseHtml: `<h2 id="minicase">Кейс: AI-оркестратор разогнал частоту</h2>
<p>Команда подключила AI-оркестратор: темп вырос с 6 до 40 запусков в неделю, за месяц 2,1 млн касаний. Средняя частота выросла с 2,1 до 4,6 касания в неделю. Отписки +64%, complaint rate 0,52% против 0,18% месяцем ранее. Конверсия в покупку изменилась на +0,1 п.п. при доверительном интервале ±0,4 п.п.</p>
<div class="case-q"><b>Вопрос.</b> Где здесь ценность AI и что нужно было ограничить до масштабирования?</div>
<details class="case-answer"><summary><span class="case-open-txt">Показать разбор</span><span class="case-close-txt">Скрыть разбор</span></summary><div class="case-body">
<p>Ценность AI видна в скорости: в 6,7 раза больше запусков и вариантов креатива при том же штате. Но результат эффекта нет: +0,1 п.п. при CI ±0,4 — ноль внутри доверительного интервала. А вот вред измерим: complaint rate вырос в 2,9 раза (0,52 против 0,18), отписки +64%.</p>
<p>Причина — отсутствие тормозов. Объём касаний вырос в 2,2 раза на клиента, потому что frequency cap, приоритизация и holdout не были встроены в оркестратор. Чем дешевле запуск, тем ценнее ограничитель: лимит частоты, правило «не беспокоить», явный владелец тем.</p>
<p>Что ограничить до масштабирования: frequency cap на клиента в неделю по каналам; обязательный holdout на каждую программу; evals и человеческий ревью креатива до отправки; лимит одновременных тестов, чтобы не ловить interference.</p>
<p><b>Вывод.</b> AI удешевил производство кампаний, но дефицитом остались суждение, причинное измерение и governance. Оркестратор без guardrails — генератор шума; оркестратор с ограничителями и holdout — ускоритель проверенных решений.</p>
</div></details>
<p class="case-src">Синтетический пример: числа условные и не являются бенчмарками.</p>`,

  quiz: [
    {
      q: "Что становится дефицитным, когда AI удешевляет производство креатива?",
      options: [
        "Внимание, доверие, качество данных и способность доказать причинный эффект",
        "Количество email-шаблонов",
        "Число каналов",
        "Скорость отправки"
      ],
      answer: 0,
      explanation: "Когда производство дешевеет, узкие места смещаются к вниманию, доверию и измерению."
    },
    {
      q: "Какая роль выигрывает от AI в первую очередь?",
      options: [
        "Владелец lifecycle-экономики, который использует AI для скорости и сохраняет суждение",
        "Оператор рассылок, чья работа — только отправка",
        "Дизайнер, который рисует один макет",
        "Копирайтер, который пишет один текст"
      ],
      answer: 0,
      explanation: "AI автоматизирует операции, но усиливает того, кто отвечает за стратегию, данные и результат."
    },
    {
      q: "Что обязательно для AI-оркестратора в CRM?",
      options: [
        "Guardrails, evals, audit log и human-in-the-loop",
        "Максимальная автономность без контроля",
        "Только генерация текста",
        "Отказ от holdout"
      ],
      answer: 0,
      explanation: "Автоматизация без контроля масштабирует ошибки. Нужны ограничения, оценка качества и аудит."
    },
    {
      q: "Какой кейс сильнее всего отличает senior-специалиста?",
      options: [
        "Кейс с holdout, incremental effect и переводом в contribution margin",
        "Список из 100 отправленных кампаний",
        "Красивый дизайн письма",
        "Количество подписчиков"
      ],
      answer: 0,
      explanation: "Доказанный incremental impact и экономика отличают управленца от исполнителя."
    }
  ]
}

]);
