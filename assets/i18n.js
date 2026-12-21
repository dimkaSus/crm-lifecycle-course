/* Language layer: English interface strings and patterns over the Russian source UI.
   Russian is the source language: DOM is rendered in Russian and translated on the fly
   when lang = "en". Untranslated strings stay Russian and are marked in the page UI.
   Module content is provided separately in assets/content.en.js. */
(function () {
  var DICT = {
    en: {
      strings: {
  "Перейти к содержимому": "Skip to content",
  "Прогресс курса": "Course progress",
  "Поиск по содержанию курса": "Search course content",
  "Поиск по всему курсу: SRM, churn…": "Search the whole course: SRM, churn…",
  "Курс": "Course",
  "Модули": "Modules",
    "Разделы": "Sections",
  "Навигация курса": "Course navigation",
  "Открыть меню": "Open menu",
  "Пройдено модулей": "Modules completed",
  "Печать или сохранение в PDF": "Print or save as PDF",
  "Печать / PDF": "Print / PDF",
  "О курсе": "About",
  "Практика": "Practice",
  "Практикум: собрать программу": "Program builder: draft a plan",
  "Финальный экзамен": "Final exam",
  "Карточки повторения": "Review cards",
  "Сертификат о прохождении": "Certificate of completion",
  "Шаблоны и чек-листы": "Templates & checklists",
  "Результат": "Result",
    "прошёл(ла) курс": "completed the course",
    "Карточка": "Card",

    "Случайная выборка из банка 44 вопросов, варианты перемешиваются. Один правильный ответ. Без таймера. Можно вернуться к предыдущему вопросу.": "Random draw from a bank of 44 questions, options shuffled. One correct answer. No timer. You can go back to the previous question.",
    "Модуль уже засчитан квизом — ручная отметка не нужна": "Module already credited by a quiz — no manual mark needed",
    "Откроется форма на GitHub: модуль, раздел и адрес страницы подставятся автоматически, а поля «Что не так» и «Ожидалось» вы заполните в самой форме. Для отправки нужен аккаунт GitHub.": "A GitHub form will open: the module, section and page URL are prefilled, while the 'What is wrong' and 'Expected' fields are filled in the form itself. A GitHub account is required to submit.",
    "Глоссарий": "Glossary",
    "Шаблоны": "Templates",
  "v2.0 · декабрь 2026": "v2.0 · December 2026",
  "/ Обзор": "/ Overview",
  "/ Практикум": "/ Program builder",
  "/ Экзамен": "/ Exam",
  "/ Глоссарий": "/ Glossary",
  "/ Шаблоны": "/ Templates",
  "/ Сертификат": "/ Certificate",
  "/ Повторение": "/ Review",
  "Ресурсы": "Resources",
  "Практика ": "Practice ",
  "· 16 лабораторий · 3 трека": "· 16 labs · 3 tracks",
  "система, а не": "a system, not",
  "рассылки": "mailouts",
  "Курс для тех, кто управляет экономикой базы:": "For people who manage the economics of the customer base:",
  "метрики, данные, эксперименты, поведение, креатив, монетизация, ML и лидерство": "metrics, data, experiments, behaviour, creative, monetisation, ML and leadership",
  ". Без базовых определений — сразу к контрактам, ограничениям и решениям.": ". No basics — straight to contracts, constraints and decisions.",
  "Начать курс →": "Start the course →",
  "Собрать программу": "Build a program",
  "Проверить себя": "Test yourself",
  "Прогресс": "Progress",
  "Лаборатории": "Labs",
  "калькуляторы и симуляторы": "calculators and simulators",
  "Экзамен": "Exam",
  "Время": "Time",
  "включая практику": "including practice",
  "Маршрут": "Route",
  "Три трека, один контур": "Three tracks, one loop",
  "Последовательно — от экономики к поведению, затем к масштабу и защите стратегии. Можно открыть любой модуль.": "In sequence — from economics to behaviour, then to scale and defending the strategy. Any module can be opened directly.",
  "Экономика и система": "Economics & Systems",
  "Поведение и конверсия": "Behaviour & Conversion",
  "Масштаб и лидерство": "Scale & Leadership",
  "Метрики, цели, данные, аналитика, база и каналы — фундамент решений.": "Metrics, goals, data, analytics, base and channels — the foundation of decisions.",
  "Поведение, креатив, CRO, дизайн, офферы и монетизация — слой контакта.": "Behaviour, creative, CRO, design, offers and monetisation — the layer of contact.",
  "ML, будущее, operating model и capstone — масштаб и защита стратегии.": "ML, the future, operating model and capstone — scale and defending the strategy.",
  "Трек I": "Track I",
  "Трек II": "Track II",
  "Трек III": "Track III",
  "Метрики, цели, данные, аналитика, база и каналы. Здесь вы учитесь считать и проверять, а не верить дашборду.": "Metrics, goals, data, analytics, base and channels. Here you learn to calculate and verify rather than trust a dashboard.",
  "Behavioral science, creative, CRO, дизайн, офферы и монетизация. Слой, где стратегия встречается с клиентом.": "Behavioural science, creative, CRO, design, offers and monetisation. Where strategy meets the customer.",
  "ML/NBA-NBO, будущее, operating model и capstone. Как масштабировать решения без катастроф и защитить план.": "ML/NBA-NBO, the future, operating model and capstone. How to scale decisions safely and defend the plan.",
  "6 модулей": "6 modules",
  "5 модулей": "5 modules",
  "3 модуля": "3 modules",
  "· 55–70 мин каждый": "· 55–70 min each",
  "· 50–60 мин каждый": "· 50–60 min each",
  "· 65–75 мин каждый": "· 65–75 min each",
  "Контракты метрик, holdout, identity, RFM": "Metric contracts, holdout, identity, RFM",
  "Каналы как системы ограничений": "Channels as constraint systems",
  "P&L, команда, governance, capstone": "P&L, team, governance, capstone",
  "Проверка уровня": "Level check",
  "Это не курс для новичка": "This is not a beginner course",
  "Мы предполагаем, что вы знаете, что такое CRM, сегмент и email-кампания. Вместо основ — знаменатели, причинность, ограничения и цена ошибки.": "We assume you know what CRM, a segment and an email campaign are. Instead of basics: denominators, causality, constraints and the cost of error.",
  "Формат": "Format",
  "— текст + интерактив + квиз": "— text + interactive + quiz",
  "Уровень": "Level",
  "— senior / lead": "— senior / lead",
  "Язык": "Language",
  "— русский, термины — международные": "— Russian original; terms are international (EN interface available)",
  "Данные": "Data",
  "— синтетические примеры, не кейсы компаний": "— synthetic examples, not company case studies",
  "Перенос прогресса": "Progress transfer",
  "Сохранить или перенести": "Save or transfer",
  "Скачать прогресс": "Download progress",
  "Загрузить файл": "Upload file",
  "Сбросить прогресс": "Reset progress",
  "Файл прогресса": "Progress file",
  "из": "of",
  "модулей · квизов": "modules · quizzes",
  "· экзамен": "· exam",
  "Понятно": "Got it",
  "Да, сбросить": "Yes, reset",
  "Отмена": "Cancel",
  "Да, загрузить": "Yes, load",
  "В процессе": "In progress",
  "Засчитано квизом ✓": "Credited by quiz ✓",
  "Отмечено вручную": "Marked manually",
  "Отметить пройденным без проверки": "Mark as completed without a quiz",
  "Снять ручную отметку": "Remove manual mark",
  "Содержание": "Contents",
  "Главное в модуле": "Key takeaways",
  "← Предыдущий": "← Previous",
  "Следующий →": "Next →",
  "Финал →": "Final →",
  "← Назад": "← Back",
  "Обзор курса": "Course overview",
  "Нашли опечатку, неверный ответ в квизе или сломанную лабораторию? Сообщите — исправим.": "Found a typo, a wrong quiz answer or a broken lab? Report it and we will fix it.",
  "Сообщить об ошибке": "Report an issue",
  "Следующая тема →": "Next topic →",
  "Последняя тема": "Last topic",
  "Завершить повтор": "Finish review",
  "Самопроверка": "Self-check",
  "верно": "correct",
  "результат": "result",
  "Проверить": "Check",
  "Пройти заново": "Try again",
  "Другие вопросы": "More questions",
  "модуль засчитан квизом": "module credited by quiz",
  "попробуйте ещё раз": "try again",
  "ответьте на все вопросы": "answer every question",
  "из экзамена": "from exam",
  "Ответьте на все вопросы": "Answer every question",
  "Выберите ответ": "Choose an answer",
  "Модуль уже засчитан квизом": "This module is already credited by a quiz",
  "Модуль отмечен вручную, без проверки": "Module marked manually, without a quiz",
  "Ручная отметка снята": "Manual mark removed",
  "Модуль засчитан квизом": "Module credited by quiz",
  "Проверьте разбор и попробуйте снова": "Check the explanations and try again",
  "Черновик скачан": "Draft downloaded",
  "Скопировано": "Copied",
  "Ссылка скопирована": "Link copied",
  "Прогресс сброшен": "Progress reset",
  "Экзамен по курсу": "Course exam",
  "Проверка не памяти, а решений: знаменатели, holdout, uplift, экономика скидки и архитектура. Один вопрос — один выбор. В конце разбор.": "Not a memory test but a decision test: denominators, holdout, uplift, discount economics and architecture. One question, one choice. Full review at the end.",
  "Правила": "Rules",
  "Порог — 70%": "Pass mark — 70%",
  "Начать экзамен →": "Start the exam →",
  "Завершить": "Finish",
  "Далее →": "Next →",
  "Уровень lead: вы держите систему целиком.": "Lead level: you hold the whole system.",
  "Уровень senior: база есть, точечные пробелы видны в разборе.": "Senior level: solid foundation; the remaining gaps are visible in the review.",
  "Вернитесь к модулям с ошибками — это не провал, а карта.": "Go back to the modules with mistakes — that is not a failure, it is a map.",
  "Повторить слабые темы →": "Review weak topics →",
  "Открыть сертификат →": "Open the certificate →",
  "К обзору": "Back to overview",
  "Ваш ответ:": "Your answer:",
  "Правильно:": "Correct:",
  "Лучший результат:": "Best score:",
  "Практикум · capstone": "Program builder · capstone",
  "Соберите lifecycle-программу": "Build your lifecycle program",
  "Выберите бизнес-модель, цель и ограничение — получите черновик программы с сегментами, сценарием, каналами, метриками, holdout и рисками. Это не генератор «идеального плана», а тренажёр решений.": "Choose a business model, a goal and a constraint to get a draft program with segments, scenario, channels, metrics, holdout and risks. This is not an 'ideal plan' generator but a decision trainer.",
  "Бизнес-модель": "Business model",
  "Главная цель": "Primary goal",
  "Ключевое ограничение": "Key constraint",
  "Ваш черновик": "Your draft",
  "Заполните своими словами — ввод сохраняется в этом браузере и попадает в .md. Пустое поле допустимо: рубрика покажет, чего не хватает.": "Write in your own words — the input is saved in this browser and goes into the .md file. Empty fields are fine: the rubric will show what is missing.",
  "Сегмент": "Segment",
  "Механика и оффер": "Mechanics & offer",
  "Риски и stop rules": "Risks & stop rules",
  "Метрики": "Metrics",
  "Черновик сохраняется по мере ввода": "Draft saves as you type",
  "Черновик программы": "Program draft",
  "Фокус:": "Focus:",
  "Контекст:": "Context:",
  "Ограничение:": "Constraint:",
  "Сегменты": "Segments",
  "Сценарий": "Scenario",
  "Оффер": "Offer",
  "Каналы": "Channels",
  "Измерение": "Measurement",
  "Holdout и метрики": "Holdout & metrics",
  "Риски": "Risks",
  "Первые 14 дней": "First 14 days",
  "Самопроверка · рубрика capstone": "Self-check · capstone rubric",
  "Отметьте пункты, которые в вашем плане уже есть. Рубрика согласована с лабораторией leadership.": "Tick the items your plan already covers. The rubric matches the leadership lab.",
  "Проблема и контекст": "Problem & context",
  "Сегмент и барьер": "Segment & barrier",
  "Экономика и incremental value": "Economics & incremental value",
  "Измерение и holdout": "Measurement & holdout",
  "Guardrails и stop rules": "Guardrails & stop rules",
  "Данные и consent": "Data & consent",
  "Этика и governance": "Ethics & governance",
  "90-дневный план": "90-day plan",
  "Все критерии закрыты. Проверьте, что экономика и дизайн holdout выдержат вопросы на защите.": "All criteria covered. Make sure the economics and holdout design hold up to defence questions.",
  "Черновик можно скачать в Markdown и использовать как бриф.": "Download the draft as Markdown and use it as a brief.",
  "Скачать .md": "Download .md",
  "Ресурсы · шаблоны": "Resources · templates",
  "Шаблоны, которые фиксируют решения": "Templates that lock in decisions",
  "Шесть артефактов: контракт метрики, бриф эксперимента, QA, model card, аудит deliverability и бриф lifecycle-программы. Копируйте и адаптируйте.": "Six artefacts: metric contract, experiment brief, QA checklist, model card, deliverability audit and lifecycle program brief. Copy and adapt.",
  "Копировать": "Copy",
  "Шаблоны — отправная точка, а не замена юридической и data-проверке.": "Templates are a starting point, not a substitute for legal and data review.",
  "1 страница": "1 page",
  "до запуска": "pre-launch",
  "перед отправкой": "before sending",
  "Ресурсы · глоссарий": "Resources · glossary",
  "Сертификат · условия": "Certificate · requirements",
  "Сертификат пока не открыт": "The certificate is not open yet",
  "В работе": "In progress",
  "Выполнено": "Done",
  "Порог —": "Pass mark —",
  ". Лучший результат:": ". Best score:",
  "Продолжить курс →": "Continue the course →",
  "Сдать экзамен на 70%": "Pass the exam at 70%",
  "Перейти к экзамену →": "Go to the exam →",
  "Настоящим подтверждается, что": "This certifies that",
  "Слушатель курса": "Course participant",
  "Квизы по модулям": "Module quizzes",
  "Лучший экзамен": "Best exam",
  "Дата": "Date",
  "ID сертификата": "Certificate ID",
  "пока не сдавались": "not taken yet",
  "Имя на сертификате": "Name on the certificate",
  "Имя и фамилия — необязательно": "Full name — optional",
  "Попадёт на сертификат и в PDF; хранится только в этом браузере.": "Appears on the certificate and in the PDF; stored only in this browser.",
  "автор курса": "course author",
  "ID вычисляется из результатов (модули, квизы, экзамен) и воспроизводится при том же наборе данных.": "The ID is derived from your results (modules, quizzes, exam) and reproduces for the same data set.",
  "Сертификат сформирован страницей курса по локальному прогрессу браузера · dimkasus.github.io/crm-lifecycle-course": "Generated by the course page from local browser progress · dimkasus.github.io/crm-lifecycle-course",
  "Практика · интервальное повторение": "Practice · spaced repetition",
  "Повторить сегодня": "Review today",
  "карточек к повторению": "due for review",
  "Начать повторение →": "Start review →",
  "На сегодня всё": "All done for today",
  "Новые": "New",
  "ещё не видели": "not seen yet",
  "Выйти": "Exit",
  "Ответ": "Answer",
  "Вспомните определение или ответ, затем нажмите «Показать ответ».": "Recall the definition or answer, then press 'Show answer'.",
  "Показать ответ": "Show answer",
  "Не знаю": "Don't know",
  "Знаю": "Know",
  "Повторение · итог сессии": "Review · session summary",
  "Сессия завершена": "Session complete",
  "Ответы сохранены: карточки разошлись по коробкам и вернутся в свои сроки.": "Answers saved: cards moved between boxes and will return on schedule.",
  "знаю": "known",
  "не знаю": "not known",
  "осталось на сегодня": "left today",
  "К повторению": "Back to review",
  "Обратная связь": "Feedback",
  "Закрыть окно": "Close dialog",
  "Раздел": "Section",
  "Страница": "Page",
  "Модуль": "Module",
  "Весь модуль": "Whole module",
  "Открыть форму на GitHub →": "Open the GitHub form →",
  "Открыть форму на GitHub": "Open the GitHub form",
  "Термины без двусмысленности": "Terms without ambiguity",
  "Определения, которые можно ставить в контракт метрики. Поиск по термину и фильтр по категории.": "Definitions you can put into a metric contract. Search by term and filter by category.",
  "Найти термин: NCR, uplift, holdout…": "Find a term: NCR, uplift, holdout…",
  "Все": "All",
  "Ничего не найдено. Попробуйте другой запрос.": "Nothing found. Try another query.",
  "Сегментация": "Segmentation",
  "Право": "Legal",
  "Дизайн": "Design",
  "Офферы": "Offers",
  "Поведение": "Behaviour",
  "Монетизация": "Monetisation",
  "Лидерство": "Leadership",
  "Контракт метрики": "Metric contract",
  "Бриф эксперимента": "Experiment brief",
  "CRM QA-чек-лист": "CRM QA checklist",
  "Аудит deliverability": "Deliverability audit",
  "Бриф lifecycle-программы": "Lifecycle program brief",
  "Все карточки в третьей коробке.": "All cards are in box 3.",
  "«Знаю» → следующая коробка (1 → 3 → 7 дней). «Не знаю» → первая коробка, повтор завтра.": "“Know” moves a card to the next box (1 → 3 → 7 days). “Don't know” sends it back to box 1 and repeats tomorrow.",
  "CRM & Lifecycle Marketing — продвинутый курс": "CRM & Lifecycle Marketing — advanced course",
  "Практикум — CRM & Lifecycle": "Program builder — CRM & Lifecycle",
  "Экзамен — CRM & Lifecycle": "Exam — CRM & Lifecycle",
  "Глоссарий — CRM & Lifecycle": "Glossary — CRM & Lifecycle",
  "Шаблоны — CRM & Lifecycle": "Templates — CRM & Lifecycle",
  "Сертификат — CRM & Lifecycle": "Certificate — CRM & Lifecycle",
  "Карточки повторения — CRM & Lifecycle": "Review cards — CRM & Lifecycle",
  "Кто именно, какой барьер и почему этот сегмент выбран": "Who exactly, what barrier, why this segment",
  "Что меняем, какой оффер и почему это должно сработать": "What changes, which offer, why it should work",
  "Primary-метрика, guardrails, дизайн holdout и проверка SRM": "Primary metric, guardrails, holdout design and SRM check",
  "Что может пойти не так и при каких числах останавливаемся": "What can go wrong and at which numbers we stop",
  "Показать разбор": "Show solution",
  "Скрыть разбор": "Hide solution",
  "Пройдено": "Completed"
},
      patterns: [
    [new RegExp("^Модули · (\\d+)$"), "Modules · $1"],
    [new RegExp("^Разделы · (\\d+)$"), "Sections · $1"],
    [new RegExp("^Глоссарий · (\\d+)$"), "Glossary · $1"],
    [new RegExp("^Ещё (\\d+) — уточните запрос$"), "$1 more — refine your query"],
    [new RegExp("^Ничего не найдено по запросу «(.+)»\\. Попробуйте «holdout», «NCR», «WhatsApp» или «скидка»\\.$"), "Nothing found for “$1”. Try “holdout”, “NCR”, “WhatsApp” or “discount”."],
    [new RegExp("^: (\\d+) модулей, (\\d+) интерактивных лабораторий, практикум и финальная аттестация по банку из (\\d+) вопросов\\.$"), ": $1 modules, $2 hands-on labs, the program builder and a final assessment drawn from a bank of $3 questions."],
    [new RegExp("^(карточка|карточки|карточек) к повторению$"), "due for review"],
    [new RegExp("^из (\\d+)$"), "of $1"],
    [new RegExp("^Ваш ответ: (.+)$"), "Your answer: $1"],
    [new RegExp("^Правильно: (.+)$"), "Correct: $1"],
    [new RegExp("^(\\d+) из (\\d+) модулей$"), "$1 of $2 modules"],
    [new RegExp("^~(\\d+) ч$"), "~$1 h"],
    [new RegExp("^(\\d+) \u043c\u043e\u0434\u0443\u043b\u0435\u0439$", ""), "$1 modules"],
    [new RegExp("^\u0432\u043e\u043f\u0440\u043e\u0441\u043e\u0432 \u0441 \u0440\u0430\u0437\u0431\u043e\u0440\u043e\u043c \u0438\u0437 \u0431\u0430\u043d\u043a\u0430 (\\d+)$", ""), "questions with explanations from a bank of $1"],
    [new RegExp("^(\\d+) \u043c\u0438\u043d$", ""), "$1 min"],
    [new RegExp("^\u041f\u0440\u043e\u0432\u0435\u0440\u0435\u043d\u043e (\\d{2})\\.(\\d{2})\\.(\\d{4})$", ""), "Reviewed $3-$2-$1"],
    [new RegExp("^\u041c\u043e\u0434\u0443\u043b\u044c (\\d+) \u00b7 (.+)$", ""), "Module $1 · $2"],
    [new RegExp("^\u0424\u0438\u043d\u0430\u043b \u00b7 (\\d+) \u0432\u043e\u043f\u0440\u043e\u0441\u043e\u0432 \u0438\u0437 \u0431\u0430\u043d\u043a\u0430 (\\d+)$", ""), "Final · $1 questions from a bank of $2"],
    [new RegExp("^(\\d+) \u0432\u043e\u043f\u0440\u043e\u0441\u043e\u0432$", ""), "$1 questions"],
    [new RegExp("^~(\\d+) \u043c\u0438\u043d\u0443\u0442$", ""), "~$1 minutes"],
    [new RegExp("^\u042d\u043a\u0437\u0430\u043c\u0435\u043d \u00b7 \u0432\u043e\u043f\u0440\u043e\u0441 (\\d+) \u0438\u0437 (\\d+)$", ""), "Exam · question $1 of $2"],
    [new RegExp("^(\\d+)\\/(\\d+) \u043e\u0442\u0432\u0435\u0447\u0435\u043d\u043e$", ""), "$1/$2 answered"],
    [new RegExp("^\u042d\u043a\u0437\u0430\u043c\u0435\u043d \u00b7 (\\d+) \u0432\u043e\u043f\u0440\u043e\u0441\u043e\u0432$", ""), "Exam · $1 questions"],
    [new RegExp("^(\\d+) \u0432\u043e\u043f\u0440\u043e\u0441(\u0430|\u043e\u0432)? \u0438\u0437 \u0431\u0430\u043d\u043a\u0430 (\\d+)$", ""), "$1 questions from a bank of $3"],
    [new RegExp("^\u0412 \u043f\u043e\u0434\u0431\u043e\u0440\u043a\u0435 (\\d+) \u0432\u043e\u043f\u0440\u043e\u0441(\u0430|\u043e\u0432)? \u0438\u0437 \u043f\u0440\u043e\u0448\u043b\u044b\u0445 \u043e\u0448\u0438\u0431\u043e\u043a( \u0438 \u044d\u043a\u0437\u0430\u043c\u0435\u043d\u0430)?\\.$", ""), "Includes $1 questions from past mistakes and the exam."],
    [new RegExp("^\u041a\u0430\u0440\u0442\u043e\u0447\u043a\u0430 (\\d+) \u0438\u0437 (\\d+)$", ""), "Card $1 of $2"],
    [new RegExp("^\u041a\u043e\u0440\u043e\u0431\u043a\u0430 (\\d)$", ""), "Box $1"],
    [new RegExp("^\u0447\u0435\u0440\u0435\u0437 1 \u0434\u0435\u043d\u044c$", ""), "in 1 day"],
    [new RegExp("^\u0447\u0435\u0440\u0435\u0437 (\\d+) (\u0434\u043d\u044f|\u0434\u043d\u0435\u0439)$", ""), "in $1 days"],
    [new RegExp("^(\\d+) \u043a\u0430\u0440\u0442\u043e\u0447\u043a\u0430$", ""), "$1 card"],
    [new RegExp("^(\\d+) (\u043a\u0430\u0440\u0442\u043e\u0447\u043a\u0438|\u043a\u0430\u0440\u0442\u043e\u0447\u0435\u043a)$", ""), "$1 cards"],
    [new RegExp("^\u0421\u043e\u0434\u0435\u0440\u0436\u0430\u043d\u0438\u0435 \u00b7 (\\d+) (\u0440\u0430\u0437\u0434\u0435\u043b|\u0440\u0430\u0437\u0434\u0435\u043b\u0430|\u0440\u0430\u0437\u0434\u0435\u043b\u043e\u0432)$", ""), "Contents · $1 sections"],
    [new RegExp("^(\\d+) \u0438\u0437 (\\d+) \u0441\u0434\u0430\u043d\u043e \u00b7 (\\d+)%$", ""), "$1 of $2 passed · $3%"],
    [new RegExp("^(\\d+) \u0438\u0437 (\\d+) \u00b7 (\\d+)%$", ""), "$1 of $2 · $3%"],
    [new RegExp("^(\\d+) \u0438\u0437 (\\d+)$", ""), "$1 of $2"],
    [new RegExp("^\u0412 \u043e\u0447\u0435\u0440\u0435\u0434\u0438: (\\d+) \u043f\u043e \u0440\u0430\u0441\u043f\u0438\u0441\u0430\u043d\u0438\u044e \u0438 (\\d+) \u043d\u043e\u0432\u044b\u0445\\.$", ""), "Queue: $1 scheduled and $2 new."],
    [new RegExp("^\u041f\u043e\u0432\u0442\u043e\u0440 \u0441\u043b\u0430\u0431\u044b\u0445 \u0442\u0435\u043c \u00b7 (\\d+) \u0438\u0437 (\\d+)$", ""), "Review weak topics · $1 of $2"],
    [new RegExp("^\u0427\u0442\u043e \u043f\u0435\u0440\u0435\u0447\u0438\u0442\u0430\u0442\u044c \u00b7 (\\d+) (\u0442\u0435\u043c\u0430|\u0442\u0435\u043c\u044b|\u0442\u0435\u043c)$", ""), "What to revisit · $1 topics"],
    [new RegExp("^\u0412 \u0441\u043b\u0435\u0434\u0443\u044e\u0449\u0435\u0439 \u043f\u043e\u043f\u044b\u0442\u043a\u0435 \u0431\u0443\u0434\u0443\u0442 \u0432\u043e\u043f\u0440\u043e\u0441\u044b \u043f\u0440\u043e\u0448\u043b\u044b\u0445 \u043e\u0448\u0438\u0431\u043e\u043a: (\\d+)\\.$", ""), "The next attempt will include your previous mistakes: $1."],
    [new RegExp("^\\((\\d+)%\\). \u041c\u043e\u0434\u0443\u043b\u044c \u0437\u0430\u0441\u0447\u0438\u0442\u044b\u0432\u0430\u0435\u0442\u0441\u044f \u043a\u0432\u0438\u0437\u043e\u043c \\(70% \u0438 \u0432\u044b\u0448\u0435\\) \u0438\u043b\u0438 \u0440\u0443\u0447\u043d\u043e\u0439 \u043e\u0442\u043c\u0435\u0442\u043a\u043e\u0439 \u00ab\u043f\u0440\u043e\u0439\u0434\u0435\u043d\u043e \u0431\u0435\u0437 \u043f\u0440\u043e\u0432\u0435\u0440\u043a\u0438\u00bb\\.$", ""), "($1%). A module is credited by a quiz (70%+) or a manual 'completed without a quiz' mark."],
    [new RegExp("^\\((\\d+)%\\). \u0412\u043e\u043f\u0440\u043e\u0441\u044b \u0432\u044b\u0431\u0438\u0440\u0430\u044e\u0442\u0441\u044f \u0438\u0437 \u0431\u0430\u043d\u043a\u0430 (\\d+)\\.$", ""), "($1%). Questions are drawn from a bank of $2."],
    [new RegExp("^(\\d+) \u0438\u0437 (\\d+)\\. \u041f\u043e\u0441\u043b\u0435 \u043e\u0442\u043f\u0440\u0430\u0432\u043a\u0438 \u2014 \u0440\u0430\u0437\u0431\u043e\u0440 \u043a\u0430\u0436\u0434\u043e\u0433\u043e \u0432\u043e\u043f\u0440\u043e\u0441\u0430 \u0438 \u0441\u043e\u0445\u0440\u0430\u043d\u0435\u043d\u0438\u0435 \u043b\u0443\u0447\u0448\u0435\u0433\u043e \u0440\u0435\u0437\u0443\u043b\u044c\u0442\u0430\u0442\u0430\\.$", ""), "$1 of $2. After submitting you get a review of every question and your best score is saved."],
    [new RegExp("^\u041f\u0440\u043e\u0439\u0434\u0435\u043d\u043e (\\d+) \u0438\u0437 (\\d+) \\((\\d+)%\\)\\. \u041c\u043e\u0434\u0443\u043b\u044c \u0437\u0430\u0441\u0447\u0438\u0442\u044b\u0432\u0430\u0435\u0442\u0441\u044f \u043a\u0432\u0438\u0437\u043e\u043c.*$", ""), "Completed $1 of $2 ($3%). A module is credited by a quiz (70%+) or a manual mark."]
      ]
    }
  };

  var MONTHS = { "января": "January", "февраля": "February", "марта": "March", "апреля": "April", "мая": "May", "июня": "June", "июля": "July", "августа": "August", "сентября": "September", "октября": "October", "ноября": "November", "декабря": "December" };
  var TRACKS_EN = { "Экономика и система": "Economics & Systems", "Поведение и конверсия": "Behaviour & Conversion", "Масштаб и лидерство": "Scale & Leadership" };
  var LABELS_EN = { "Верно": "Correct", "Ошибка": "Incorrect" };

  function norm(s) { return String(s || "").replace(/\s+/g, " ").trim(); }
  function enMeta() {
    var out = { short: {}, title: {}, lead: {}, strings: {} };
    var en = (window.COURSE_CONTENT_EN && window.COURSE_CONTENT_EN.modules) || {};
    var mods = window.COURSE_MODULES || [];
    mods.forEach(function (m) {
      var t = en[m.id];
      if (!t) return;
      if (t.short) { out.short[norm(m.short)] = t.short; out.strings[norm(m.short)] = t.short; }
      if (t.title) { out.title[norm(m.title)] = t.title; out.strings[norm(m.title)] = t.title; }
      if (t.lead) out.strings[norm(m.lead)] = t.lead;
    });
    return out;
  }
  function enDate(str) {
    var s = norm(str);
    var m = s.match(/^(\d{1,2}) (января|февраля|марта|апреля|мая|июня|июля|августа|сентября|октября|ноября|декабря) (\d{4})$/);
    if (m) return MONTHS[m[2]] + " " + m[1] + ", " + m[3];
    return str;
  }
  function enLabel(str) {
    var s = norm(str);
    return DICT.en.strings[s] || s;
  }
  function lookup(core, dyn) {
    var s = norm(core);
    if (!s || !/[А-Яа-яЁё]/.test(s)) return null;
    if (Object.prototype.hasOwnProperty.call(dyn.strings, s)) return dyn.strings[s];
    if (Object.prototype.hasOwnProperty.call(DICT.en.strings, s)) return DICT.en.strings[s];
    var patterns = DICT.en.patterns;
    for (var i = 0; i < patterns.length; i++) {
      if (patterns[i][0].test(s)) {
        return s.replace(patterns[i][0], patterns[i][1]);
      }
    }
    return null;
  }

  // Complex rules that need code (maps, dates, conditional fragments)
  DICT.en.patterns.push(
    [new RegExp("^(\\d+) из (\\d+) модулей · (курс пройден|продолжайте)$"), function (all, a, b, state) {
      return a + " of " + b + " modules · " + (state === "курс пройден" ? "course complete" : "keep going");
    }],
    [new RegExp("^/ (\\d{2}) · (.+)$"), function (all, num, name, offset, s, dyn) {
      return "/ " + num + " · " + (enMeta().short[name] || name);
    }],
    [new RegExp("^(\\d{2}) · (.+)$"), function (all, num, name) {
      return num + " · " + (enMeta().short[name] || name);
    }],
    [new RegExp("^([IVX]+) · (.+)$"), function (all, roman, title) {
      return roman + " · " + (TRACKS_EN[title] || title);
    }],
    [new RegExp("^(\\d{2}) (.+) — CRM & Lifecycle$"), function (all, num, title) {
      return num + " " + (enMeta().title[title] || title) + " — CRM & Lifecycle";
    }],
    [new RegExp("^Не хватает: (.+)\\.$"), function (all, list) {
      return "Missing: " + list.split("; ").map(enLabel).join("; ") + ".";
    }],
    [new RegExp("^прошёл\\(ла\\) курс «CRM & Lifecycle Marketing — advanced course»: (\\d+) модулей, (\\d+) интерактивных лабораторий, практикум и финальная аттестация по банку из (\\d+) вопросов\\.$"), function (all, a, b, c) {
      return "completed the course «CRM & Lifecycle Marketing — advanced course»: " + a + " modules, " + b + " hands-on labs, the program builder and a final assessment drawn from a bank of " + c + " questions.";
    }],
    [new RegExp("^(\\d{1,2}) (января|февраля|марта|апреля|мая|июня|июля|августа|сентября|октября|ноября|декабря) (\\d{4})$"), function (all) { return enDate(all); }],
    [new RegExp("^В колоде (\\d+) (карточка|карточки|карточек): (\\d+) терминов глоссария и (\\d+) (вопрос|вопроса|вопросов) из ошибок квизов и экзамена\\. Новые ошибки попадают в колоду автоматически, а исправленные — исчезают из неё\\.$"), function (all, total, cardWord, terms, qs) {
      return "The deck has " + total + " cards: " + terms + " glossary terms and " + qs + " questions from quiz and exam mistakes. New mistakes join the deck automatically; fixed ones leave it.";
    }],
    [new RegExp("^Следующее повторение: (.+)\\.$"), function (all, d) { return "Next review: " + enDate(d) + "."; }],
    [new RegExp("^Коробки: 1 — (\\d+) · 2 — (\\d+) · 3 — (\\d+) · новые — (\\d+)(?: · следующая дата: (.+))?\\.$"), function (all, a, b, c, d, next) {
      return "Boxes: 1 — " + a + " · 2 — " + b + " · 3 — " + c + " · new — " + d + (next ? " · next date: " + enDate(next) : "") + ".";
    }],
    [new RegExp("^Термины глоссария и вопросы.*$"), function () {
      return "Glossary terms and questions you got wrong in quizzes and on the exam. Three boxes: 'know' moves a card forward — 1 → 3 → 7 days, 'don't know' sends it back to box 1.";
    }],
    [new RegExp("^Термин · (.+)$"), function (all, cat) { return "Term · " + enLabel(cat); }],
    [new RegExp("^Квиз · (\\d+) (вопрос|вопроса|вопросов) · (.+)$"), function (all, n, w, cat) { return "Quiz · " + n + " questions · " + enLabel(cat); }],
    [new RegExp("^(\\d+)\\. (Верно|Ошибка) — (.+)$"), function (all, n, status, q) { return n + ". " + LABELS_EN[status] + " — " + q; }],
    [new RegExp("^→ Модуль (\\d+) · (.+?)(, раздел «(.+)»)?$"), function (all, num, name, rest, section) {
      return "→ Module " + num + " · " + (enMeta().short[name] || name) + (section ? ", section «" + section + "»" : "");
    }],
    [new RegExp("^Модуль (\\d+) · (.+)$"), function (all, num, name) {
      return "Module " + num + " · " + (enMeta().short[name] || name);
    }],
    [new RegExp("^Версия ([\\d.]+) · декабрь (\\d{4}) · все числовые примеры синтетические и предназначены для обучения\\.$"), function (all, v, y) {
      return "Version " + v + " · December " + y + " · all numeric examples are synthetic and for learning purposes.";
    }],
    [new RegExp("^Прогресс хранится только в этом браузере\\..*$"), function () {
      return "Progress is stored only in this browser. Download a file to move it to another device or keep it safe when clearing your browser.";
    }],
    [new RegExp("^Он появляется по результатам:.*$"), function () {
      return "It opens based on results: complete all 14 modules or pass the exam at 70% or higher. Either condition is enough.";
    }],
    [new RegExp("^Пройти все (\\d+) модулей$"), function (all, n) { return "Complete all " + n + " modules"; }],
    [new RegExp("^Повторить оставшиеся \\((\\d+)\\)$"), function (all, n) { return "Review remaining (" + n + ")"; }],
    [new RegExp("^(.+) карточек пройдено$"), function (all, n) { return n + " cards completed"; }],
    [new RegExp("^карточка пройдена$"), function () { return "card completed"; }],
    [new RegExp("^карточки пройдено$"), function () { return "cards completed"; }],
    [new RegExp("^Новый$|^новых$"), function () { return "new"; }]
  );

  // Used by toast(): translate raw dynamic strings (returns original if unknown)
  window.translateRaw = function (lang, raw) {
    if (lang !== "en") return raw;
    var dyn = enMeta();
    var tr = lookup(raw, dyn);
    return tr === null ? raw : tr;
  };

  var textOrig = new WeakMap();
  var attrOrig = new WeakMap();
  var ATTRS = ["placeholder", "aria-label", "title", "alt"];
  var titleOrig = null;

  function translateTextNode(node, dyn) {
    var raw = node.nodeValue;
    if (!raw || !/[А-Яа-яЁё]/.test(raw)) return;
    var m = raw.match(/^(\s*)([\s\S]*?)(\s*)$/);
    var core = m[2];
    if (!core) return;
    var tr = lookup(core, dyn);
    if (tr === null) return;
    if (!textOrig.has(node)) textOrig.set(node, raw);
    node.nodeValue = m[1] + tr + m[3];
  }
  function translateAttrs(el, dyn) {
    for (var i = 0; i < ATTRS.length; i++) {
      var a = ATTRS[i];
      var v = el.getAttribute && el.getAttribute(a);
      if (!v || !/[А-Яа-яЁё]/.test(v)) continue;
      var tr = lookup(v, dyn);
      if (tr === null) continue;
      var orig = attrOrig.get(el);
      if (!orig) { orig = {}; attrOrig.set(el, orig); }
      if (!(a in orig)) orig[a] = v;
      el.setAttribute(a, tr);
    }
  }
  function restoreNode(node) {
    if (textOrig.has(node)) node.nodeValue = textOrig.get(node);
  }
  function restoreAttrs(el) {
    var orig = attrOrig.get(el);
    if (!orig) return;
    for (var a in orig) if (Object.prototype.hasOwnProperty.call(orig, a)) el.setAttribute(a, orig[a]);
    attrOrig.delete(el);
  }

  window.applyI18n = function (lang, root) {
    root = root || document.body;
    var allNodes = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    var nodes = [];
    var n;
    while ((n = allNodes.nextNode())) nodes.push(n);
    var els = Array.prototype.slice.call(root.querySelectorAll ? root.querySelectorAll("[placeholder],[aria-label],[title],[alt]") : []);

    if (lang !== "en") {
      for (var i = 0; i < nodes.length; i++) restoreNode(nodes[i]);
      for (var j = 0; j < els.length; j++) restoreAttrs(els[j]);
      if (titleOrig !== null) { document.title = titleOrig; titleOrig = null; }
      return;
    }
    var dyn = enMeta();
    for (var k = 0; k < nodes.length; k++) {
      var par = nodes[k].parentElement;
      if (par && par.closest && par.closest("script,style,noscript")) continue;
      translateTextNode(nodes[k], dyn);
    }
    for (var q = 0; q < els.length; q++) {
      if (els[q].closest && els[q].closest("script,style,noscript")) continue;
      translateAttrs(els[q], dyn);
    }
    if (document.title && /[А-Яа-яЁё]/.test(document.title)) {
      if (titleOrig === null) titleOrig = document.title;
      var tt = lookup(document.title, dyn);
      if (tt !== null) document.title = tt;
    }
  };

  window.COURSE_I18N = DICT;
})();
