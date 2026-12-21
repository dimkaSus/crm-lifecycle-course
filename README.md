# CRM & Lifecycle Marketing — продвинутый интерактивный курс

[![CI](https://github.com/dimkaSus/crm-lifecycle-course/actions/workflows/ci.yml/badge.svg)](https://github.com/dimkaSus/crm-lifecycle-course/actions/workflows/ci.yml)

**Открыть онлайн:** [dimkasus.github.io/crm-lifecycle-course](https://dimkasus.github.io/crm-lifecycle-course/) — без установки и аккаунта, прогресс хранится в браузере.

**Локально:** открыть `index.html` (двойной клик). Всё работает офлайн: стили, данные и графики встроены, внешних зависимостей нет. Если браузер ограничивает локальные скрипты — `python3 -m http.server 8000` и открыть `http://127.0.0.1:8000/`.

**Репозиторий:** [dimkaSus/crm-lifecycle-course](https://github.com/dimkaSus/crm-lifecycle-course) · код — MIT, учебный контент — CC BY-NC 4.0.

![Обзор курса](docs/screenshots/01-overview.png)

| Модуль 05, лаборатория RFM | Экзамен: вопрос 1 из 28 |
|---|---|
| ![Модуль 05, лаборатория RFM](docs/screenshots/02-module-lab.png) | ![Экзамен, вопрос 1 из 28](docs/screenshots/03-exam.png) |

---

## Что это

Курс для senior/lead-уровня: не основы CRM, а контракты метрик, причинность, поведение, креатив, монетизация, ML и управление. **14 модулей, 3 трека, 16 интерактивных лабораторий, банк 112 вопросов в квизах, экзамен 28 из 44 вопросов, 80 терминов и шаблоны.**

**Объём:** ~14 часов с практикой. **Язык:** русский, термины — международные. **Данные:** все числовые примеры синтетические и предназначены для обучения; это не кейсы компаний.

## Как пройти

1. Откройте [онлайн-версию](https://dimkasus.github.io/crm-lifecycle-course/) — регистрация не нужна; или скачайте репозиторий и откройте `index.html`.
2. Начните с «Обзора»: три трека, маршрут и быстрый старт. Дальше идите модулями 01–14 по порядку или по выбранному треку. Поиск по всему курсу — в левой панели.
3. В каждом модуле: «Главное в модуле» → текст → мини-кейс (разбор скрыт до клика) → лаборатория → квиз. В квизе 5 случайных вопросов из банка 8; в следующую попытку попадают прошлые ошибки, порядок вариантов меняется.
4. После модулей: «Практикум» — выберите модель, цель и ограничение, заполните черновик программы, отметьте рубрику из 9 критериев и скачайте `.md`. Затем экзамен: 28 случайных вопросов из банка 44, порог 70% (20 из 28), разбор с ссылками на разделы модулей.
5. Прогресс, квизы, черновик и ручные отметки хранятся в `localStorage` этого браузера. Для переноса на другое устройство — «Экспорт прогресса» и «Импорт» в «Обзоре» (JSON); сброс — там же.
6. Между модулями и перед экзаменом заглядывайте в «Карточки повторения»: там термины глоссария и вопросы, в которых вы ошибались; «знаю» переводит карточку в следующую коробку (1 → 3 → 7 дней), «не знаю» возвращает в первую. Счётчик у пункта меню показывает, сколько карточек ждёт сегодня.
7. Дополнительно: шаблоны (контракт метрики, бриф эксперимента, QA-чек-лист, model card, аудит deliverability, бриф программы) и глоссарий на 80 терминов.
8. Сертификат в боковом меню откроется, когда пройдены все 14 модулей или сдан экзамен на 70% и выше (20 из 28). Его можно сохранить в PDF кнопкой «Печать / PDF»; ID на сертификате строится из результатов и не меняется при повторном открытии.

Ориентир по времени: один модуль с практикой — 40–70 минут, весь курс — около 14 часов.

## Как сообщить об ошибке

В футере каждого модуля есть кнопка **«Сообщить об ошибке»**: она открывает небольшое окно, где можно выбрать раздел (по умолчанию — тот, что на экране), и ведёт на форму GitHub Issue с уже заполненными полями «Модуль», «Раздел» и «URL страницы»; поля «Что не так» и «Ожидалось» заполняются в самой форме. Шаблон формы лежит в `.github/ISSUE_TEMPLATE/content-fix.yml`. Для отправки нужен аккаунт GitHub; можно также открыть issue вручную и описать проблему там.

## Как поделиться

- Прямая ссылка для коллег: <https://dimkasus.github.io/crm-lifecycle-course/> — открывается в браузере без клонирования и установки.
- Репозиторий для форка и локального запуска: <https://github.com/dimkaSus/crm-lifecycle-course>.
- Превью ссылки: `docs/og-cover.png` (1200×630) подключена через Open Graph и Twitter Card в `index.html`.
- Условия использования: код — MIT (`LICENSE`), учебный контент — CC BY-NC 4.0 (`LICENSE-CONTENT.md`). Коротко: делиться и адаптировать для некоммерческого обучения можно с указанием авторства; продавать доступ и включать в платные продукты — нельзя.

## Три трека

| Трек | Модули | Логика |
|---|---|---|
| **I. Экономика и система** | 01–06 | Метрики, цели, технологии, аналитика, база, каналы — фундамент решений |
| **II. Поведение и конверсия** | 07–11 | Behavioral Science, Creative & CRO, дизайн, офферы, монетизация — слой контакта |
| **III. Масштаб и лидерство** | 12–14 | ML/NBA-NBO, будущее, operating model и capstone — масштаб и защита стратегии |

## Программа

| № | Модуль | Что внутри |
|---|---|---|
| 01 | Метрики и экономика удержания | Контракт метрики, retention, NCR (net churn vs net retention), return rate, ARPU, funnel, LTV, guardrails |
| 02 | Цели и задачи CRM | Три мандата, lifecycle-стадии, OKR-декомпозиция, приоритизация, operating model, анти-паттерны |
| 03 | Технические аспекты | Архитектура, event taxonomy, identity, data model, интеграции, deliverability, consent, QA, observability |
| 04 | Аналитика и эксперименты | A/B-дизайн, power, CUPED, SRM, глобальный и локальный контроль, когорты, attribution vs incrementality |
| 05 | База и сегментация | Addressable base, качество данных, RFM, lifecycle, predictive segments, governance, pressure budget |
| 06 | Каналы | Email, push, WhatsApp, SMS, in-app, pop-up: ограничения, метрики, политика, оркестрация |
| 07 | Behavioral Science | B=MAP, COM-B, биасы, friction, choice architecture, этика и dark patterns |
| 08 | Creative & CRO | Диагностика конверсии, message hierarchy, hook/angle, landing, research stack, приоритизация, тесты |
| 09 | Дизайн | Анатомия email, dark mode, images-off, accessibility, дизайн-система, QA-матрица |
| 10 | Офферы и конверсия | Value equation, stage-offer fit, экономика скидки, последовательности, landing, тесты, этика |
| 11 | Offer Strategy & Subscription Monetization | Packaging, trial, annual, discount policy, expansion, NRR bridge, price increases |
| 12 | ML · NBA/NBO | Постановка задачи, churn, propensity vs uplift, рекомендации, bandits, decisioning, model ops |
| 13 | Будущее и профессии | AI-сдвиги, новые роли, карта навыков, 90-дневный план, портфолио |
| 14 | CRM Leadership & Capstone | P&L, operating model, команда, стейкхолдеры, governance, capstone-рубрика, 90-дневный план |

## Интерактивные лаборатории

1. **Unit economics** — когорта, удержание, ARPU, CAC, LTV, payback, графики.
2. **Lifecycle canvas** — стадии, триггеры, офферы, метрики, ограничения.
3. **Stack explorer** — девять слоёв архитектуры, отказы и диагностика.
4. **Experiments** — размер выборки, чтение A/B-результата, симуляция holdout.
5. **Cohorts** — треугольник когорт, retention/revenue, цензурирование.
6. **RFM** — 25 клеток, 9 сегментов, размер/выручка/действие/риск.
7. **Channel mix** — веса критериев и рейтинг каналов.
8. **Email anatomy** — hotspots, dark mode, images-off.
9. **Offer scorecard** — 7 критериев, радиар, break-even скидки.
10. **NBA/NBO** — профиль клиента, кандидаты действий, expected value, ограничения.
11. **Career** — роль, навыки, 90-дневный план, доказательство работы.
12. **Behavioral audit** — friction, pressure, trust risk, рекомендации по стадии.
13. **CRO prioritization** — ICE-рейтинг гипотез, quick wins и big bets.
14. **Subscription monetization** — monthly vs annual, cash, break-even скидки, retention.
15. **Leadership & capstone** — operating model, роли, 90 дней, rubric readiness.
16. **Priority matrix** — impact/effort, quick wins, big bets, fill-ins, money pit.

## Схемы и визуализации

- **Track I (02–03):** goal map, base bridge, lifecycle flow, operating-model diagram, impact/effort matrix; layered architecture map, event lifecycle, identity graph, build-vs-buy, batch/real-time, deliverability loop, consent gate, release pipeline, observability dashboard, incident runbook.
- **Track II (07–11):** behavioral friction/pressure matrix, behavioral experiment flow; CRO funnel, message hierarchy, landing wireframe, B2B/B2C table; device frames, contrast matrix, design-system flow; discount break-even chart, offer timeline, offer teardown; pricing plans, trial funnel, discount matrix, NRR bridge.
- **Track III (12–14):** churn timeline, uplift matrix, Qini curve, decisioning stack, AI portfolio; AI impact matrix, scenarios, role evolution, 90-day timeline; P&L tree, portfolio horizons, stakeholder matrix, TCO table, capstone rubric.

## Практика

- **Практикум** — выбор бизнес-модели, цели и ограничения → черновик lifecycle-программы с сегментами, сценарием, каналами, метриками, holdout и рисками; можно скачать в Markdown.
- **Квизы модулей** — банк 8 вопросов на модуль, в попытке 5 случайных; варианты и порядок перемешиваются, в следующую попытку попадают прошлые ошибки.
- **Экзамен** — 28 случайных вопросов из банка 44, разбор, сохранение лучшего результата; вопросы прошлых ошибок возвращаются в следующей попытке.
- **Шаблоны** — контракт метрики, бриф эксперимента, QA-чек-лист, model card, аудит deliverability, бриф программы.
- **Глоссарий** — 80 терминов с поиском и категориями.
- **Карточки повторения** — страница `#/review`: колода из 80 терминов глоссария и вопросов, в которых пользователь ошибался в квизах и на экзамене; «знаю / не знаю», три коробки (1 → 3 → 7 дней), расписание хранится в `localStorage`; на экране «Повторить сегодня» видно, сколько карточек к повторению.
- **Сертификат** — страница `#/certificate`: доступна после всех 14 пройденных модулей или экзамена на 70% (20 из 28). Показывает % квизов по модулям, лучший результат экзамена, дату и короткий ID, который воспроизводится из прогресса; имя на сертификате вводится на странице и хранится локально; печать в PDF — кнопка «Печать / PDF» (A4 landscape).

## Структура файлов

```
crm-lifecycle-course/
├── index.html
├── favicon.ico
├── README.md
├── LICENSE               # MIT — код
├── LICENSE-CONTENT.md    # CC BY-NC 4.0 — учебный контент
├── package.json          # npm-скрипты проверок и devDependencies (html-validate, playwright)
├── .htmlvalidate.json    # конфиг html-validate
├── .github/
│   ├── workflows/ci.yml  # CI: JS, HTML, счётчики README, смоук, внешние ссылки
│   └── ISSUE_TEMPLATE/   # форма «Ошибка в контенте»
├── scripts/
│   ├── check-js.mjs            # node --check по assets/*.js
│   ├── check-readme-counters.mjs # сверка чисел README с кодом
│   └── check-links.mjs         # проверка внешних ссылок
├── tests/
│   └── smoke.mjs         # Playwright-смоук: 21 маршрут × 2 ширины, 16 лабораторий
├── docs/
│   ├── og-cover.png      # OG-обложка 1200×630
│   └── screenshots/      # скриншоты для README
├── data/                 # учебные CSV (cohorts, rfm, ab_srm)
└── assets/
    ├── styles.css
    ├── modules-01-03.js
    ├── modules-04-06.js
    ├── modules-07-10.js
    ├── modules-11-14.js   # Behavioral, Creative & CRO, Monetization, Leadership
    ├── extras.js          # глоссарий, экзамен, шаблоны
    ├── charts.js          # SVG-графики без зависимостей
    ├── labs.js            # 16 интерактивных лабораторий
    ├── i18n.js            # языковой слой: английский интерфейс (словарь + паттерны)
    ├── content.en.js      # английский слой: 14 модулей, глоссарий (80), экзамен (44), шаблоны (6), практикум
    └── app.js             # роутер, треки, квизы, прогресс, экзамен
```

## Языки (RU / EN)

- **Переключатель языка** — кнопка `EN` / `RU` в верхней панели; меняет интерфейс без перезагрузки (повторный `render()` и языковой слой DOM), выбор хранится в `localStorage` вместе с прогрессом и не сбрасывается кнопкой сброса. В экспорт прогресса язык не входит.
- **Интерфейс** — строки английского интерфейса и правила для динамических строк лежат в `assets/i18n.js` (словарь `COURSE_I18N.en` + паттерны для чисел, дат, названий модулей). Русский — исходный язык: DOM строится по-русски и переводится при `lang = "en"`, при возврате к `RU` исходные тексты восстанавливаются.
- **Контент модулей** — отдельный языковой слой `assets/content.en.js` (`COURSE_CONTENT_EN.modules`). Полностью переведено модулей: 14 из 14 — вся программа: Track I (01–06: Metrics, Goals, Stack, Analytics, Segments, Channels), Track II (07–11: Behavioral, Creative, Design, Offers, Monetization), Track III (12–14: ML, Future, Leadership) — текст, кейс, 8 вопросов квиза и takeaways у каждого. Счётчик сверяется в CI, и там же проверяется структура EN-слоя: число вопросов и вариантов, разборы, якоря заголовков и лаборатории совпадают с русским оригиналом.
- **Глоссарий, экзамен и карточки повторения** — в том же файле: `glossary` (80 терминов и определений, категории) и `exam` (44 вопроса с вариантами и разборами). Поиск по глоссарию, фильтр категорий, экзамен (случайные 28 из 44, разбор, ссылки на модули) и карточки повторения работают на английском; русские данные остаются исходными. CI проверяет полноту и структуру: 80 записей глоссария, все 44 id экзамена, число вариантов и разборы.
- **Шаблоны и практикум** — `templates` (6 шаблонов: контракт метрики, бриф эксперимента, CRM QA-чек-лист, model card, аудит deliverability, бриф lifecycle-программы) и `practice` (5 бизнес-моделей, 5 целей, 5 ограничений, рубрика из 9 критериев). Селекты, черновик программы, рубрика самопроверки и скачиваемый `lifecycle-program.md` на английском; русская версия остаётся исходной. CI проверяет полноту ключей и полей.
- **Непереведёнными остались только строки интерфейса лабораторий** (`assets/labs.js`, ~485 строк) — на страницах с лабораториями выводится плашка о том, что интерактивные виджеты пока на русском, а контент и интерфейс переведены. Механизм fallback для модулей сохранён: модуль без `content` в языковом файле показывается по-русски с плашкой «This module is not translated yet…» (проверяется смоуком). Страница не падает и продолжает работать.
- Проверка языка добавлена в Playwright-смоук: переключение без перезагрузки, контент `channels`, `metrics`, `goals`, `stack`, `analytics`, `segments`, `behavioral`, `creative`, `design`, `offers`, `monetization`, `ml`, `future` и `leadership` из файла языка, fallback без `content` (подмена в браузере), глоссарий (80 терминов, категории, поиск), экзамен (интро, английский вопрос, полный прогон 28 вопросов и разбор), шаблоны (6 английских), практикум (селекты, генерация черновика, рубрика), возврат на русский.

## Проверки и CI

GitHub Actions (`.github/workflows/ci.yml`) запускается на push в `main` и на каждом PR:

1. `node --check` по всем `assets/*.js` — `npm run check:js`.
2. `html-validate` по `index.html` — `npm run check:html`.
3. Сверка чисел README с кодом — `npm run check:counters`: модули, треки, лаборатории, вопросы квизов и экзамена, порог, глоссарий. Если в README осталось старое число — скрипт падает и показывает, где расхождение.
4. Playwright-смоук — `npm run test:smoke`: 21 маршрут, 16 смонтированных лабораторий, 0 JS-ошибок, на 1440×900 и 390×844 нет горизонтального скролла; плюс переключение RU/EN без перезагрузки, контент `channels` из файла языка, плашка у непереведённого модуля и возврат на русский.
5. Отдельным job — проверка внешних ссылок из README, модулей и шаблонов (`npm run check:links`): падает на 404/410 и сетевых ошибках; 403/429 и бот-защита W3C/WhatsApp считаются предупреждением.

Локально те же проверки: `npm ci`, затем `npm test` (или по одному скрипту). Для смоука Playwright сам скачивает Chromium; если в системе уже есть браузер, можно указать `CHROME_PATH`. При изменении чисел в контенте обновите README и прогоните `npm run check:counters`.

## Методические допущения

- **NCR** — омоним. В курсе явно разведены **net churn rate** `(churn − returned) / base` и **net customer retention** `(base − churn + returned) / base`. В части компаний используется первый вариант; это указано в модуле.
- **Return rate** — тоже омоним: реактивация, refund и товарный возврат считаются по-разному.
- **ARPU** — всегда требует определения выручки, базы, валюты и исключений; ARPU и ARPPU не смешиваются.
- **LTV** — дисконтированная contribution margin, а не выручка. Формула `ARPU / churn` — только грубая прикидка.
- **A/B** — p-value не является вероятностью гипотезы; решение принимается по эффекту, CI и экономике.
- **Holdout** — глобальный и локальный контроль отвечают на разные вопросы; они не взаимозаменяемы.
- **Behavioral science** — не набор «триггеров». Биас применяется прозрачно и обратимо; сложная отмена и ложная срочность — dark patterns, а не рост.
- **CRO** — диагностика ограничения (motivation, clarity, trust, friction), а не бесконечные тесты кнопок. ICE требует честной confidence.
- **Monetization** — annual plan оценивается по cash, retention и margin одновременно; скидка имеет сегмент, срок и sunset.
- **ML** — NBA и NBO разделены; `P(success)` в формуле EV должна быть инкрементальной, а не просто propensity.
- **Лидерство** — мандат, operating model и decision rights важнее инструментов; capstone защищается по рубрике, а не по красоте презентации.
- **Платформенные правила** (Gmail/Yahoo, Apple MPP, WhatsApp, SMS) меняются. Перед запуском сверяйтесь с актуальными официальными документами провайдеров; курс даёт рамку, а не юридическую консультацию.

## Лицензия

| Что | Файл | Условия |
|---|---|---|
| Код: `index.html`, `assets/app.js`, `assets/labs.js`, `assets/charts.js`, `assets/styles.css`, скрипты | `LICENSE` | MIT — используйте, меняйте, распространяйте |
| Контент: тексты модулей, кейсы, вопросы квизов и экзамена, глоссарий, шаблоны, учебные данные | `LICENSE-CONTENT.md` | CC BY-NC 4.0 — делиться и адаптировать для некоммерческого обучения с указанием авторства; продавать доступ и включать в платные продукты нельзя |

Граница проходит по смыслу: механика и оформление страниц — MIT, содержание курса — CC BY-NC 4.0 (даже когда контент лежит строками внутри `assets/modules-*.js` и `assets/extras.js`).

## Проверка

Протестировано в Chromium (Playwright) на ширинах 1440 и 390 px:

- все 14 модулей и 16 лабораторий монтируются без JS-ошибок;
- квизы (5 из банка 8, ротация вопросов и вариантов, возврат ошибок), экзамен (28 из 44, 28/28 по правильным ответам), мини-кейсы во всех 14 модулях (разбор скрыт до клика), RFM, cohorts, email dark mode/images-off, offer scorecard, NBA/NBO, behavioral audit, CRO prioritization, monetization, leadership, priority matrix, практикум и скачивание Markdown;
- прогресс, черновик capstone, рубрика самопроверки (9 критериев), расписание карточек повторения и имя для сертификата сохраняются в `localStorage` (ключ `crm_lifecycle_course_v3`) и переносятся через экспорт/импорт;
- сертификат: заблокирован без условий (14/14 модулей или экзамен ≥ 70%), ID воспроизводится из прогресса и совпадает после перезагрузки и переноса прогресса, печать в PDF — одна страница A4 landscape;
- `.md` практикума содержит сгенерированный шаблон, ввод пользователя и статус рубрики;
- горизонтального скролла страницы нет; широкие таблицы скроллятся внутри контейнера;
- печать/PDF скрывает навигацию и интерактивные элементы управления.


## Учебные датасеты

Три набора данных для заданий в лабораториях. Числа синтетические; одни и те же строки лежат в `data/*.csv` и в `assets/datasets.js`. Эталон для проверки вычисляется из данных в `labs.js` (не хранится готовым числом), допуск — в задании.

| Файл | Что внутри | Задание в лаборатории |
|---|---|---|
| `data/cohorts.csv` | 5 когорт, удержание M1–M4 в %, пустые ячейки у молодых когорт | Модуль 04, лаба «Когорты»: средние M1 и M3 по наблюдённым когортам |
| `data/ab_srm.csv` | 14 дней A/B-теста: пользователи и конверсии по вариантам, перекос 6000/6250 | Модуль 04, лаба «Эксперименты»: χ² SRM и относительный lift |
| `data/rfm.csv` | 20 клиентов: recency_days, frequency, monetary | Модуль 05, лаба «RFM»: доля клиентов и выручки с frequency ≥ 4 |

## Регламент пересмотра

Дата последней ревизии: **20.12.2026**. У каждого модуля есть поле `reviewedAt` — дата последней проверки контента; она выводится в шапке модуля.

Проверять два раза в год, в июне и декабре, и перед запуском большого потока:

- **Gmail sender guidelines и Yahoo sender best practices** — пороги жалоб, one-click unsubscribe, требования аутентификации (модули 03, 06).
- **Apple Mail Privacy Protection** — как prefetch влияет на open rate и какие метрики из-за этого не годятся в цели (модули 03, 09).
- **WhatsApp Business Policy** — шаблоны, окно 24 часа, тарификация и quality rating (модули 03, 06).
- **GDPR и ePrivacy, CCPA** — lawful basis, consent, opt-out, сроки хранения (модули 03, 06, 07).
- **WCAG 2.2** — уровни контраста, alt, клавиатура, reduced motion (модуль 09).
- **FTC dark patterns и директива ЕС 2005/29/EC** — регуляторный контекст манипулятивных механик (модуль 07).

После проверки обновить `reviewedAt` у затронутых модулей и дату в этом разделе. Ссылки на официальные документы стоят в тексте модулей сносками (`.cite`, открываются в новой вкладке).

## Как менять

- Контент модулей: `assets/modules-*.js`; каждый модуль — объект с `content` (HTML), `caseHtml` (мини-кейс, дописывается в конец `content` при загрузке) и `quiz`.
- Порядок и треки: `TRACKS` в `assets/app.js`; номера модулей рассчитываются автоматически.
- Глоссарий/экзамен/шаблоны: `assets/extras.js`.
- Лаборатории: `assets/labs.js`; графики: `assets/charts.js`.
- После правок CSS/JS поднимите `?v=` у подключаемых файлов в `index.html`, чтобы браузер не показывал кэш.
- После изменения числа модулей, лабораторий, вопросов или терминов обновите числа в README и запустите `npm run check:counters` — CI сверит их с кодом.

## Ограничения

- Все числа и графики — синтетические. Не использовать как бенчмарки.
- Курс vendor-neutral: названия платформ приведены как примеры, не как рекомендация.
- Нет серверной части и аналитики; прогресс хранится только в браузере.
- Материал не заменяет юридическую проверку consent/privacy и актуальные правила каналов.

**Версия:** 2.0 · декабрь 2026. Отображаемая версия берётся из константы `APP_VERSION` в `assets/app.js`; ключ `localStorage` (`crm_lifecycle_course_v3`) — схема хранения прогресса и с версией курса не связан.

## Опорные источники для проверки

- [Google Email Sender Guidelines](https://support.google.com/a/answer/81126)
- [Yahoo Sender Best Practices (Sender Hub)](https://senders.yahooinc.com/best-practices/)
- [Apple Mail Privacy Protection](https://support.apple.com/guide/mail/mail-privacy-protection-mlhlp1205/mac)
- [WhatsApp Business Policy](https://business.whatsapp.com/policy)
- [GDPR — Regulation 2016/679 (EUR-Lex)](https://eur-lex.europa.eu/eli/reg/2016/679/oj)
- [ePrivacy Directive 2002/58/EC (EUR-Lex)](https://eur-lex.europa.eu/eli/dir/2002/58/oj)
- [CCPA (California Attorney General)](https://oag.ca.gov/privacy/ccpa)
- [CAN-SPAM Act: guide for business (FTC)](https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business)
- [FTC, Bringing Dark Patterns to Light](https://www.ftc.gov/reports/bringing-dark-patterns-light)
- [Unfair Commercial Practices Directive 2005/29/EC (EUR-Lex)](https://eur-lex.europa.eu/eli/dir/2005/29/oj)
- [WCAG 2.2](https://www.w3.org/TR/WCAG22/)
- Kohavi, Tang, Xu. *Trustworthy Online Controlled Experiments* — базовая книга по A/B-дизайну.
- [CausalML](https://causalml.readthedocs.io/) и [EconML](https://econml.azurewebsites.net/) — документация по uplift/causal-моделям.
- Чалдини, *Influence*; Канеман, *Thinking, Fast and Slow* — базовые работы по поведенческим механизмам (не заменяют локальные тесты).

Ссылки даны для проверки актуальных правил и методов; курс не пересказывает их полностью и не заменяет юридическую проверку.
