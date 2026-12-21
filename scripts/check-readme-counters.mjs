#!/usr/bin/env node
// Сверка чисел в README с кодом: модули, треки, лаборатории, вопросы квизов и экзамена,
// термины. Падает с понятным списком расхождений, если README разошёлся с кодом.
import { readFileSync } from "node:fs";
import vm from "node:vm";

const readmePath = process.argv[2] || "README.md";
const readme = readFileSync(readmePath, "utf8");

// --- код: модули, глоссарий, экзамен, шаблоны ---
const sandbox = { window: {} };
vm.createContext(sandbox);
for (const f of ["assets/modules-01-03.js", "assets/modules-04-06.js", "assets/modules-07-10.js", "assets/modules-11-14.js", "assets/extras.js", "assets/content.en.js"]) {
  vm.runInContext(readFileSync(f, "utf8"), sandbox, { filename: f });
}
const modules = sandbox.window.COURSE_MODULES || [];
const glossary = sandbox.window.COURSE_GLOSSARY || [];
const examBank = sandbox.window.COURSE_EXAM || [];
const templates = sandbox.window.COURSE_TEMPLATES || [];
const contentEn = (sandbox.window.COURSE_CONTENT_EN && sandbox.window.COURSE_CONTENT_EN.modules) || {};

// --- English content layer: count translated modules and validate their structure ---
const h2ids = (html) => [...String(html || "").matchAll(/<h2[^>]*id="([^"]+)"/g)].map((m) => m[1]);
const enProblems = [];
let enCount = 0;
for (const [id, en] of Object.entries(contentEn)) {
  const base = modules.find((m) => m.id === id);
  if (!base) { enProblems.push(`content.en.js: неизвестный модуль ${id}`); continue; }
  if (!en.short || !en.title || !en.lead) enProblems.push(`${id}: в EN-слое нет short/title/lead`);
  if (!en.content || String(en.content).length < 500) continue;
  enCount++;
  if (!Array.isArray(en.takeaways) || en.takeaways.length !== base.takeaways.length) enProblems.push(`${id}: takeaways EN (${(en.takeaways || []).length}) не совпадают с RU (${base.takeaways.length})`);
  if (!Array.isArray(en.quiz) || en.quiz.length !== base.quiz.length) {
    enProblems.push(`${id}: вопросов квиза EN ${(en.quiz || []).length}, в RU ${base.quiz.length}`);
  } else {
    en.quiz.forEach((q, i) => {
      if (!Array.isArray(q.options) || q.options.length !== base.quiz[i].options.length) enProblems.push(`${id}: вопрос ${i + 1} — другое число вариантов`);
      if (!(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.options.length)) enProblems.push(`${id}: вопрос ${i + 1} — некорректный answer`);
      if (!q.explanation || q.explanation.length < 20) enProblems.push(`${id}: вопрос ${i + 1} — нет разбора`);
      if (!q.q || q.q.length < 10) enProblems.push(`${id}: вопрос ${i + 1} — пустая формулировка`);
    });
  }
  const labsRu = (String(base.content).match(/data-lab=/g) || []).length;
  const labsEn = (String(en.content).match(/data-lab=/g) || []).length;
  if (labsRu !== labsEn) enProblems.push(`${id}: лабораторий в EN ${labsEn}, в RU ${labsRu}`);
  const idsRu = new Set([...h2ids(base.content), ...h2ids(base.caseHtml)]);
  const idsEn = new Set([...h2ids(en.content), ...h2ids(en.caseHtml)]);
  for (const x of idsRu) if (!idsEn.has(x)) enProblems.push(`${id}: в EN потерян якорь #${x}`);
}
// --- EN glossary and exam bank: coverage and structure ---
const enGlossary = (sandbox.window.COURSE_CONTENT_EN && sandbox.window.COURSE_CONTENT_EN.glossary) || [];
const enExam = (sandbox.window.COURSE_CONTENT_EN && sandbox.window.COURSE_CONTENT_EN.exam) || {};
if (enGlossary.length !== glossary.length) enProblems.push(`глоссарий EN: ${enGlossary.length} записей против ${glossary.length} в RU`);
enGlossary.forEach((g, i) => {
  if (!g || !g.term || !g.cat || !g.def || String(g.def).length < 20) enProblems.push(`глоссарий EN: запись ${i + 1} неполная`);
});
const examIds = new Set(examBank.map((q) => q.id));
for (const id of examIds) if (!enExam[id]) enProblems.push(`экзамен EN: нет перевода вопроса ${id}`);
for (const id of Object.keys(enExam)) if (!examIds.has(id)) enProblems.push(`экзамен EN: лишний вопрос ${id}`);
examBank.forEach((q) => {
  const e = enExam[q.id];
  if (!e) return;
  if (!e.q || e.q.length < 10) enProblems.push(`экзамен EN ${q.id}: пустая формулировка`);
  if (!Array.isArray(e.options) || e.options.length !== q.options.length) enProblems.push(`экзамен EN ${q.id}: другое число вариантов`);
  if (!e.explanation || e.explanation.length < 20) enProblems.push(`экзамен EN ${q.id}: нет разбора`);
});
// --- EN templates and practice builder ---
const enTemplates = (sandbox.window.COURSE_CONTENT_EN && sandbox.window.COURSE_CONTENT_EN.templates) || [];
const enPractice = (sandbox.window.COURSE_CONTENT_EN && sandbox.window.COURSE_CONTENT_EN.practice) || {};
if (enTemplates.length !== templates.length) enProblems.push(`шаблоны EN: ${enTemplates.length} против ${templates.length} в RU`);
enTemplates.forEach((t, i) => {
  if (!t || !t.title || !t.hint || !t.body || String(t.body).length < 200) enProblems.push(`шаблоны EN: запись ${i + 1} неполная`);
});
const prKeys = { models: ["subscription", "ecommerce", "edtech", "saas", "marketplace"], goals: ["activation", "retention", "expansion", "winback", "efficiency"], constraints: ["data", "team", "churn", "arpu", "market"] };
for (const [group, keys] of Object.entries(prKeys)) {
  const g = enPractice[group] || {};
  for (const k of keys) {
    const item = g[k];
    if (!item) { enProblems.push(`практикум EN: нет ${group}.${k}`); continue; }
    for (const [f, v] of Object.entries(item)) if (!v || String(v).length < 3) enProblems.push(`практикум EN: пустое поле ${group}.${k}.${f}`);
  }
}
const rubricIds = ["problem", "segment", "mechanics", "economics", "measurement", "guardrails", "consent", "ethics", "plan"];
const enRubric = Array.isArray(enPractice.rubric) ? enPractice.rubric : [];
if (enRubric.length !== rubricIds.length) enProblems.push(`практикум EN: рубрика ${enRubric.length} из ${rubricIds.length}`);
enRubric.forEach((r, i) => {
  if (!r || r.id !== rubricIds[i] || !r.label || !r.hint) enProblems.push(`практикум EN: рубрика ${i + 1} не совпадает (${r && r.id})`);
});
// --- EN strings for interactive labs ---
let enLabs = 0;
try {
  vm.runInContext(readFileSync("assets/labs.en.js", "utf8"), sandbox, { filename: "assets/labs.en.js" });
  const labsMap = sandbox.window.LABS_EN || {};
  enLabs = Object.keys(labsMap).length;
  if (typeof sandbox.window.T !== "function") enProblems.push("labs.en.js: window.T не определена");
  for (const [k, v] of Object.entries(labsMap)) {
    if (!v || /[А-Яа-яЁё]/.test(v)) enProblems.push(`labs.en.js: непереведённое значение для «${k.slice(0, 40)}»`);
  }
} catch (e) {
  enProblems.push("labs.en.js: " + e.message);
}
if (enProblems.length) {
  console.error("Проблемы EN-слоя контента:");
  for (const e of enProblems) console.error(" - " + e);
  process.exit(1);
}

const appJs = readFileSync("assets/app.js", "utf8");
const labsJs = readFileSync("assets/labs.js", "utf8");

const quizTotal = modules.reduce((n, m) => n + (m.quiz ? m.quiz.length : 0), 0);
const quizMin = modules.length ? Math.min(...modules.map((m) => m.quiz ? m.quiz.length : 0)) : 0;
const labsInContent = modules.reduce((n, m) => n + ((m.content.match(/data-lab=/g) || []).length), 0);
const labsMapBlock = labsJs.slice(labsJs.indexOf("var map = {"), labsJs.indexOf("window.Labs"));
const labsInMap = (labsMapBlock.match(/^\s{4}"?[a-z-]+"?:/gm) || []).length;
const tracksCount = (appJs.slice(appJs.indexOf("var TRACKS"), appJs.indexOf("var MODULE_ORDER")).match(/\n\s+id:/g) || []).length;
const quizSize = Number((appJs.match(/var QUIZ_SIZE = (\d+)/) || [])[1]);
const examSize = Number((appJs.match(/var EXAM_SIZE = (\d+)/) || [])[1]);
const passNeed = Math.ceil(examSize * 0.7);

const actual = {
  modules: modules.length,
  tracks: tracksCount,
  labs: labsInContent,
  quizTotal,
  quizBankPerModule: quizMin,
  quizSize,
  examBank: examBank.length,
  examSize,
  examPass: passNeed,
  terms: glossary.length,
  templates: templates.length,
  enTranslated: enCount,
  enGlossary: enGlossary.length,
  enExam: Object.keys(enExam).length,
  enTemplates: enTemplates.length,
  enRubric: enRubric.length,
  enLabs: enLabs,
};
console.log("Код:", JSON.stringify(actual));

if (labsInMap !== labsInContent) {
  console.error(`Расхождение кода: лабораторий в контенте ${labsInContent}, в диспетчере labs.js ${labsInMap}`);
  process.exit(1);
}

// --- проверки README ---
const problems = [];
function check(name, re, expected) {
  const m = readme.match(re);
  if (!m) { problems.push(`${name}: в README не найден шаблон ${re}`); return; }
  const nums = m.slice(1).map(Number);
  const exp = Array.isArray(expected) ? expected : [expected];
  exp.forEach((e, i) => {
    if (nums[i] !== e) problems.push(`${name}: в README ${nums[i]}, в коде ${e} («${m[0].slice(0, 90)}»)`);
  });
}

check("Сводка курса", /\*\*(\d+) модулей, (\d+) трека, (\d+) интерактивных лабораторий, банк (\d+) вопросов в квизах, экзамен (\d+) из (\d+) вопросов, (\d+) терминов/, [actual.modules, actual.tracks, actual.labs, actual.quizTotal, actual.examSize, actual.examBank, actual.terms]);
check("Банк квиза и размер попытки", /банк (\d+) вопросов на модуль, в попытке (\d+) случайных/, [actual.quizBankPerModule, actual.quizSize]);
check("Экзамен: выборка из банка", /Экзамен\*\* — (\d+) случайных вопросов из банка (\d+)/, [actual.examSize, actual.examBank]);
check("Экзамен: порог", /порог 70% \((\d+) из (\d+)\)/, [actual.examPass, actual.examSize]);
check("Глоссарий", /Глоссарий\*\* — (\d+) терминов/, [actual.terms]);
check("Сводка проверок", /все (\d+) модулей и (\d+) лабораторий монтируются/, [actual.modules, actual.labs]);
check("Строчка о лабораториях в структуре", /labs\.js\s+# (\d+) интерактивных лабораторий/, [actual.labs]);
check("EN-перевод модулей", /Полностью переведено модулей: (\d+) из (\d+)/, [actual.enTranslated, actual.modules]);
check("EN-строки лабораторий", /строк интерфейса лабораторий: (\d+)/, [actual.enLabs]);

// список лабораторий в README: количество нумерованных пунктов в разделе
const labsSection = (readme.match(/## Интерактивные лаборатории([\s\S]*?)\n## /) || [])[1] || "";
const labBullets = (labsSection.match(/^\d+\. \*\*/gm) || []).length;
if (labBullets !== actual.labs) problems.push(`Список лабораторий в README: пунктов ${labBullets}, в коде ${actual.labs}`);

// таблица программы: число строк модулей
const progSection = (readme.match(/## Программа([\s\S]*?)\n## /) || [])[1] || "";
const progRows = (progSection.match(/^\|\s*\d{2}\s*\|/gm) || []).length;
if (progRows !== actual.modules) problems.push(`Таблица программы в README: строк ${progRows}, модулей в коде ${actual.modules}`);

if (problems.length) {
  console.error("\nREADME разошёлся с кодом:");
  for (const p of problems) console.error(" - " + p);
  console.error("\nОбновите числа в README или проверьте контент.");
  process.exit(1);
}
console.log(`README сверен с кодом: ${readmePath} — расхождений нет.`);
