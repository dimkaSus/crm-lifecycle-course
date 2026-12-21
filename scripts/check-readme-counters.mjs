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
for (const f of ["assets/modules-01-03.js", "assets/modules-04-06.js", "assets/modules-07-10.js", "assets/modules-11-14.js", "assets/extras.js"]) {
  vm.runInContext(readFileSync(f, "utf8"), sandbox, { filename: f });
}
const modules = sandbox.window.COURSE_MODULES || [];
const glossary = sandbox.window.COURSE_GLOSSARY || [];
const examBank = sandbox.window.COURSE_EXAM || [];
const templates = sandbox.window.COURSE_TEMPLATES || [];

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
