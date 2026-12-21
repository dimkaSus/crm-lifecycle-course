#!/usr/bin/env node
// Playwright-смоук: 21 маршрут, 16 лабораторий, 0 JS-ошибок,
// на 1440×900 и 390×844 нет горизонтального скролла.
import http from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize, resolve } from "node:path";
import { chromium } from "playwright";

const ROOT = resolve(".");
const MIME = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".csv": "text/csv; charset=utf-8", ".png": "image/png", ".jpg": "image/jpeg", ".svg": "image/svg+xml", ".ico": "image/x-icon", ".json": "application/json" };
const EXPECT_ROUTES = 21;
const EXPECT_MODULES = 14;
const EXPECT_LABS = 16;

const server = http.createServer(async (req, res) => {
  try {
    let rel = decodeURIComponent((req.url || "/").split("?")[0]);
    if (rel === "/") rel = "/index.html";
    const path = normalize(join(ROOT, rel));
    if (!path.startsWith(ROOT)) { res.writeHead(403); res.end(); return; }
    const st = await stat(path);
    if (st.isDirectory()) { res.writeHead(404); res.end(); return; }
    const body = await readFile(path);
    res.writeHead(200, { "content-type": MIME[extname(path)] || "application/octet-stream" });
    res.end(body);
  } catch {
    res.writeHead(404); res.end("not found");
  }
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const port = server.address().port;
const base = `http://127.0.0.1:${port}/`;

const failures = [];
function check(cond, msg) { if (!cond) { failures.push(msg); console.error("✗ " + msg); } else { console.log("✓ " + msg); } }

const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || undefined,
  args: ["--no-sandbox", "--disable-dev-shm-usage"],
});

const allErrors = [];
const viewports = [{ name: "desktop 1440×900", width: 1440, height: 900 }, { name: "mobile 390×844", width: 390, height: 844 }];

for (const vp of viewports) {
  const context = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  page.on("console", (m) => { if (m.type() === "error") console.error(`  [console ${vp.name}] ${m.text()}`); });

  await page.goto(base + "#/overview", { waitUntil: "load" });
  await page.waitForSelector("#moduleNav .nav-link");
  const moduleIds = await page.$$eval("#moduleNav .nav-link", (els) => els.map((a) => a.getAttribute("data-id")));
  check(moduleIds.length === EXPECT_MODULES, `${vp.name}: модулей в навигации ${moduleIds.length} (ожидалось ${EXPECT_MODULES})`);
  const routes = ["overview", ...moduleIds.map((id) => "module/" + id), "practice", "exam", "review", "certificate", "templates", "glossary"];
  check(routes.length === EXPECT_ROUTES, `${vp.name}: маршрутов ${routes.length} (ожидалось ${EXPECT_ROUTES})`);

  let labsTotal = 0, labsMounted = 0;
  for (const route of routes) {
    await page.evaluate((r) => { location.hash = "#/" + r; }, route);
    await page.waitForTimeout(180);
    const d = await page.evaluate(() => {
      const view = document.querySelector("#view");
      const labs = view ? view.querySelectorAll("[data-lab]") : [];
      const mounted = view ? view.querySelectorAll("[data-lab][data-mounted]") : [];
      return {
        hash: location.hash,
        len: view ? view.innerText.trim().length : 0,
        labs: labs.length,
        mounted: mounted.length,
        sw: document.documentElement.scrollWidth,
        cw: document.documentElement.clientWidth,
      };
    });
    if (d.hash !== "#/" + route) failures.push(`${vp.name} ${route}: hash не переключился (${d.hash})`);
    if (d.len < 200) failures.push(`${vp.name} ${route}: пустое содержимое (${d.len} символов)`);
    if (d.labs !== d.mounted) failures.push(`${vp.name} ${route}: лабораторий ${d.labs}, смонтировано ${d.mounted}`);
    if (d.sw > d.cw) failures.push(`${vp.name} ${route}: горизонтальный скролл ${d.sw} > ${d.cw}`);
    labsTotal += d.labs; labsMounted += d.mounted;
  }
  check(labsTotal === EXPECT_LABS, `${vp.name}: лабораторий на страницах ${labsTotal} (ожидалось ${EXPECT_LABS})`);
  check(labsMounted === EXPECT_LABS, `${vp.name}: смонтировано лабораторий ${labsMounted} (ожидалось ${EXPECT_LABS})`);
  check(errors.length === 0, `${vp.name}: JS-ошибок ${errors.length}`);
  if (errors.length) console.error(errors.join("\n"));
  allErrors.push(...errors);
  await context.close();
}

// RU/EN switch without reload, module content from the English content layer, fallback marking
{
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  await page.goto(base + "#/overview", { waitUntil: "load" });
  await page.waitForSelector("#moduleNav .nav-link");
  await page.evaluate(() => localStorage.clear());
  await page.reload({ waitUntil: "load" });
  await page.waitForSelector("#moduleNav .nav-link");
  await page.evaluate(() => { window.__noReload = 42; });
  await page.click("#langBtn");
  await page.waitForTimeout(250);
  const enState = await page.evaluate(() => ({
    noReload: window.__noReload === 42,
    htmlLang: document.documentElement.lang,
    side: document.querySelector(".side-progress-top span").textContent.trim(),
    h1: document.querySelector(".hero h1").textContent.replace(/\s+/g, " ").trim(),
    label: document.querySelector("#langBtn").textContent.trim(),
  }));
  check(enState.noReload, "EN: интерфейс переключился без перезагрузки");
  check(enState.htmlLang === "en" && enState.label === "RU", "EN: lang=en, кнопка показывает RU");
  check(/Course progress/i.test(enState.side) && /a system, not mailouts/.test(enState.h1), "EN: обзор переведён");

  await page.evaluate(() => { location.hash = "#/module/channels"; });
  await page.waitForTimeout(350);
  const enCh = await page.evaluate(() => ({
    h1: document.querySelector(".mod-hero h1").textContent,
    content: document.querySelector("#moduleProse").textContent,
    quiz: document.querySelector("[data-quiz=channels] .quiz-head h3") ? document.querySelector("[data-quiz=channels] .quiz-head h3").textContent : "",
    note: (document.querySelector(".i18n-note") || {}).textContent || "",
  }));
  check(/Channels and their constraints/.test(enCh.h1), "EN: модуль channels — английский заголовок из content.en.js");
  check(/How to choose a channel/.test(enCh.content), "EN: контент модуля channels подключён из отдельного файла языка");
  check(/questions from a bank/.test(enCh.quiz), "EN: интерфейс квиза переведён");
  check(!enCh.note, "EN: у переведённого модуля нет плашки о непереведённом контенте");

  await page.evaluate(() => { location.hash = "#/module/metrics"; });
  await page.waitForTimeout(350);
  const enMet = await page.evaluate(() => ({
    h1: document.querySelector(".mod-hero h1").textContent,
    note: (document.querySelector(".i18n-note") || {}).textContent || "",
    content: document.querySelector("#moduleProse").textContent,
    quiz: document.querySelector("[data-quiz=metrics] .qt") ? document.querySelector("[data-quiz=metrics] .qt").textContent : "",
  }));
  check(/Metrics and retention economics/.test(enMet.h1), "EN: модуль metrics — английский заголовок из content.en.js");
  check(/The metric contract: seven mandatory fields/.test(enMet.content), "EN: контент модуля metrics подключён из файла языка");
  check(!enMet.note, "EN: у переведённого enMet нет плашки");
  check(/[A-Za-z]{4,}/.test(enMet.quiz) && !/[А-Яа-яЁё]/.test(enMet.quiz), "EN: вопросы квиза metrics на английском");

  await page.evaluate(() => { location.hash = "#/module/goals"; });
  await page.waitForTimeout(350);
  const enGoals = await page.evaluate(() => ({
    h1: document.querySelector(".mod-hero h1").textContent,
    note: (document.querySelector(".i18n-note") || {}).textContent || "",
    content: document.querySelector("#moduleProse").textContent,
    quiz: document.querySelector("[data-quiz=goals] .qt") ? document.querySelector("[data-quiz=goals] .qt").textContent : "",
  }));
  check(/CRM goals and objectives/.test(enGoals.h1), "EN: модуль goals — английский заголовок из content.en.js");
  check(/Three mandates and one constraint/.test(enGoals.content), "EN: контент модуля goals подключён из файла языка");
  check(!enGoals.note, "EN: у переведённого enGoals нет плашки");
  check(/[A-Za-z]{4,}/.test(enGoals.quiz) && !/[А-Яа-яЁё]/.test(enGoals.quiz), "EN: вопросы квиза goals на английском");

  await page.evaluate(() => { location.hash = "#/module/stack"; });
  await page.waitForTimeout(350);
  const enStack = await page.evaluate(() => ({
    h1: document.querySelector(".mod-hero h1").textContent,
    note: (document.querySelector(".i18n-note") || {}).textContent || "",
    content: document.querySelector("#moduleProse").textContent,
    quiz: document.querySelector("[data-quiz=stack] .qt") ? document.querySelector("[data-quiz=stack] .qt").textContent : "",
    labs: [...document.querySelectorAll("[data-lab]")].filter((x) => x.dataset.mounted).length,
  }));
  check(/Technical setup and data stack/.test(enStack.h1), "EN: модуль stack — английский заголовок из content.en.js");
  check(/Reference architecture/.test(enStack.content) && /Data contracts: who guarantees quality/.test(enStack.content), "EN: контент модуля stack подключён из файла языка");
  check(!enStack.note, "EN: у переведённого enStack нет плашки");
  check(/[A-Za-z]{4,}/.test(enStack.quiz) && !/[А-Яа-яЁё]/.test(enStack.quiz), "EN: вопросы квиза stack на английском");
  check(enStack.labs >= 1, "EN: лаборатория модуля stack смонтирована");

  await page.evaluate(() => { location.hash = "#/module/analytics"; });
  await page.waitForTimeout(350);
  const enAnalytics = await page.evaluate(() => ({
    h1: document.querySelector(".mod-hero h1").textContent,
    note: (document.querySelector(".i18n-note") || {}).textContent || "",
    content: document.querySelector("#moduleProse").textContent,
    quiz: document.querySelector("[data-quiz=analytics] .qt") ? document.querySelector("[data-quiz=analytics] .qt").textContent : "",
    labs: [...document.querySelectorAll("[data-lab]")].filter((x) => x.dataset.mounted).length,
  }));
  check(/[A-Za-z]{4,}/.test(enAnalytics.h1) && /Analytics/.test(enAnalytics.h1), "EN: модуль analytics — английский заголовок из content.en.js");
  check(/Three layers of reporting/.test(enAnalytics.content) && /Cohort analysis/.test(enAnalytics.content), "EN: контент модуля analytics подключён из файла языка");
  check(!enAnalytics.note, "EN: у переведённого enAnalytics нет плашки");
  check(/[A-Za-z]{4,}/.test(enAnalytics.quiz) && !/[А-Яа-яЁё]/.test(enAnalytics.quiz), "EN: вопросы квиза analytics на английском");
  check(enAnalytics.labs >= 2, "EN: обе лаборатории analytics (experiments, cohorts) смонтированы");

  await page.evaluate(() => { location.hash = "#/module/segments"; });
  await page.waitForTimeout(350);
  const enSegments = await page.evaluate(() => ({
    h1: document.querySelector(".mod-hero h1").textContent,
    note: (document.querySelector(".i18n-note") || {}).textContent || "",
    content: document.querySelector("#moduleProse").textContent,
    quiz: document.querySelector("[data-quiz=segments] .qt") ? document.querySelector("[data-quiz=segments] .qt").textContent : "",
    labs: [...document.querySelectorAll("[data-lab]")].filter((x) => x.dataset.mounted).length,
  }));
  check(/[A-Za-z]{4,}/.test(enSegments.h1) && /segment/i.test(enSegments.h1), "EN: модуль segments — английский заголовок из content.en.js");
  check(/Base health: from total to addressable/.test(enSegments.content) && /RFM: how to use it and where it breaks/.test(enSegments.content), "EN: контент модуля segments подключён из файла языка");
  check(!enSegments.note, "EN: у переведённого enSegments нет плашки");
  check(/[A-Za-z]{4,}/.test(enSegments.quiz) && !/[А-Яа-яЁё]/.test(enSegments.quiz), "EN: вопросы квиза segments на английском");
  check(enSegments.labs >= 1, "EN: лаборатория rfm модуля segments смонтирована");

  await page.evaluate(() => { location.hash = "#/module/design"; });
  await page.waitForTimeout(350);
  const enDesign = await page.evaluate(() => ({
    h1: document.querySelector(".mod-hero h1").textContent,
    note: (document.querySelector(".i18n-note") || {}).textContent || "",
    content: document.querySelector("#moduleProse").textContent,
    quiz: document.querySelector("[data-quiz=design] .qt") ? document.querySelector("[data-quiz=design] .qt").textContent : "",
    labs: [...document.querySelectorAll("[data-lab]")].filter((x) => x.dataset.mounted).length,
  }));
  check(/[A-Za-z]{4,}/.test(enDesign.h1) && /Design/.test(enDesign.h1), "EN: модуль design — английский заголовок из content.en.js");
  check(/Principles that matter more than trends/.test(enDesign.content) && /Email anatomy/.test(enDesign.content), "EN: контент модуля design подключён из файла языка");
  check(!enDesign.note, "EN: у переведённого enDesign нет плашки");
  check(/[A-Za-z]{4,}/.test(enDesign.quiz) && !/[А-Яа-яЁё]/.test(enDesign.quiz), "EN: вопросы квиза design на английском");
  check(enDesign.labs >= 1, "EN: лаборатория email-anatomy модуля design смонтирована");

  await page.evaluate(() => { location.hash = "#/module/offers"; });
  await page.waitForTimeout(350);
  const enOffers = await page.evaluate(() => ({
    h1: document.querySelector(".mod-hero h1").textContent,
    note: (document.querySelector(".i18n-note") || {}).textContent || "",
    content: document.querySelector("#moduleProse").textContent,
    quiz: document.querySelector("[data-quiz=offers] .qt") ? document.querySelector("[data-quiz=offers] .qt").textContent : "",
    labs: [...document.querySelectorAll("[data-lab]")].filter((x) => x.dataset.mounted).length,
  }));
  check(/[A-Za-z]{4,}/.test(enOffers.h1) && /offer|conversion/i.test(enOffers.h1), "EN: модуль offers — английский заголовок из content.en.js");
  check(/An offer is not a discount/.test(enOffers.content) && /The economics of a discount/.test(enOffers.content), "EN: контент модуля offers подключён из файла языка");
  check(!enOffers.note, "EN: у переведённого enOffers нет плашки");
  check(/[A-Za-z]{4,}/.test(enOffers.quiz) && !/[А-Яа-яЁё]/.test(enOffers.quiz), "EN: вопросы квиза offers на английском");
  check(enOffers.labs >= 1, "EN: лаборатория offer модуля offers смонтирована");

  await page.evaluate(() => { location.hash = "#/module/ml"; });
  await page.waitForTimeout(350);
  const enMl = await page.evaluate(() => ({
    h1: document.querySelector(".mod-hero h1").textContent,
    note: (document.querySelector(".i18n-note") || {}).textContent || "",
    content: document.querySelector("#moduleProse").textContent,
    quiz: document.querySelector("[data-quiz=ml] .qt") ? document.querySelector("[data-quiz=ml] .qt").textContent : "",
    labs: [...document.querySelectorAll("[data-lab]")].filter((x) => x.dataset.mounted).length,
  }));
  check(/[A-Za-z]{4,}/.test(enMl.h1) && /ML|NBA/.test(enMl.h1), "EN: модуль ml — английский заголовок из content.en.js");
  check(/Where ML is genuinely useful/.test(enMl.content) && /NBA vs NBO: two layers of decision/.test(enMl.content), "EN: контент модуля ml подключён из файла языка");
  check(!enMl.note, "EN: у переведённого enMl нет плашки");
  check(/[A-Za-z]{4,}/.test(enMl.quiz) && !/[А-Яа-яЁё]/.test(enMl.quiz), "EN: вопросы квиза ml на английском");
  check(enMl.labs >= 1, "EN: лаборатория nba модуля ml смонтирована");

  await page.evaluate(() => { location.hash = "#/module/behavioral"; });
  await page.waitForTimeout(350);
  const enBeh = await page.evaluate(() => ({
    h1: document.querySelector(".mod-hero h1").textContent,
    note: (document.querySelector(".i18n-note") || {}).textContent || "",
    content: document.querySelector("#moduleProse").textContent,
    quiz: document.querySelector("[data-quiz=behavioral] .qt") ? document.querySelector("[data-quiz=behavioral] .qt").textContent : "",
    labs: [...document.querySelectorAll("[data-lab]")].filter((x) => x.dataset.mounted).length,
  }));
  check(/[A-Za-z]{4,}/.test(enBeh.h1) && /Behavioral/i.test(enBeh.h1), "EN: модуль behavioral — английский заголовок из content.en.js");
  check(/Why a customer does not do what they say/.test(enBeh.content) && /Choice architecture without dark patterns/.test(enBeh.content), "EN: контент модуля behavioral подключён из файла языка");
  check(!enBeh.note, "EN: у переведённого enBeh нет плашки");
  check(/[A-Za-z]{4,}/.test(enBeh.quiz) && !/[А-Яа-яЁё]/.test(enBeh.quiz), "EN: вопросы квиза behavioral на английском");
  check(enBeh.labs >= 1, "EN: лаборатория behavioral-audit модуля behavioral смонтирована");

  await page.evaluate(() => { location.hash = "#/module/creative"; });
  await page.waitForTimeout(350);
  const enCreative = await page.evaluate(() => ({
    h1: document.querySelector(".mod-hero h1").textContent,
    note: (document.querySelector(".i18n-note") || {}).textContent || "",
    content: document.querySelector("#moduleProse").textContent,
    quiz: document.querySelector("[data-quiz=creative] .qt") ? document.querySelector("[data-quiz=creative] .qt").textContent : "",
    labs: [...document.querySelectorAll("[data-lab]")].filter((x) => x.dataset.mounted).length,
  }));
  check(/[A-Za-z]{4,}/.test(enCreative.h1) && /Creative|CRO/i.test(enCreative.h1), "EN: модуль creative — английский заголовок из content.en.js");
  check(/CRO as diagnosis/.test(enCreative.content) && /Landing: continuing the promise/.test(enCreative.content), "EN: контент модуля creative подключён из файла языка");
  check(!enCreative.note, "EN: у переведённого enCreative нет плашки");
  check(/[A-Za-z]{4,}/.test(enCreative.quiz) && !/[А-Яа-яЁё]/.test(enCreative.quiz), "EN: вопросы квиза creative на английском");
  check(enCreative.labs >= 1, "EN: лаборатория cro-prioritization модуля creative смонтирована");

  await page.evaluate(() => { location.hash = "#/module/monetization"; });
  await page.waitForTimeout(350);
  const enMonet = await page.evaluate(() => ({
    h1: document.querySelector(".mod-hero h1").textContent,
    note: (document.querySelector(".i18n-note") || {}).textContent || "",
    content: document.querySelector("#moduleProse").textContent,
    quiz: document.querySelector("[data-quiz=monetization] .qt") ? document.querySelector("[data-quiz=monetization] .qt").textContent : "",
    labs: [...document.querySelectorAll("[data-lab]")].filter((x) => x.dataset.mounted).length,
  }));
  check(/[A-Za-z]{4,}/.test(enMonet.h1) && /Monetization/i.test(enMonet.h1), "EN: модуль monetization — английский заголовок из content.en.js");
  check(/Monetization as a system/.test(enMonet.content) && /Packaging: plans and boundaries/.test(enMonet.content), "EN: контент модуля monetization подключён из файла языка");
  check(!enMonet.note, "EN: у переведённого enMonet нет плашки");
  check(/[A-Za-z]{4,}/.test(enMonet.quiz) && !/[А-Яа-яЁё]/.test(enMonet.quiz), "EN: вопросы квиза monetization на английском");
  check(enMonet.labs >= 1, "EN: лаборатория monetization смонтирована");

  await page.evaluate(() => { location.hash = "#/module/future"; });
  await page.waitForTimeout(350);
  const enFuture = await page.evaluate(() => ({
    h1: document.querySelector(".mod-hero h1").textContent,
    note: (document.querySelector(".i18n-note") || {}).textContent || "",
    content: document.querySelector("#moduleProse").textContent,
    quiz: document.querySelector("[data-quiz=future] .qt") ? document.querySelector("[data-quiz=future] .qt").textContent : "",
    labs: [...document.querySelectorAll("[data-lab]")].filter((x) => x.dataset.mounted).length,
  }));
  check(/[A-Za-z]{4,}/.test(enFuture.h1), "EN: модуль future — английский заголовок из content.en.js");
  check(/What is changing/.test(enFuture.content) && /AI governance: six controls/.test(enFuture.content), "EN: контент модуля future подключён из файла языка");
  check(!enFuture.note, "EN: у переведённого enFuture нет плашки");
  check(/[A-Za-z]{4,}/.test(enFuture.quiz) && !/[А-Яа-яЁё]/.test(enFuture.quiz), "EN: вопросы квиза future на английском");
  check(enFuture.labs >= 1, "EN: лаборатория career модуля future смонтирована");

  await page.evaluate(() => { location.hash = "#/module/leadership"; });
  await page.waitForTimeout(350);
  const enLead = await page.evaluate(() => ({
    h1: document.querySelector(".mod-hero h1").textContent,
    note: (document.querySelector(".i18n-note") || {}).textContent || "",
    content: document.querySelector("#moduleProse").textContent,
    quiz: document.querySelector("[data-quiz=leadership] .qt") ? document.querySelector("[data-quiz=leadership] .qt").textContent : "",
    labs: [...document.querySelectorAll("[data-lab]")].filter((x) => x.dataset.mounted).length,
  }));
  check(/[A-Za-z]{4,}/.test(enLead.h1) && /Leadership|Capstone/i.test(enLead.h1), "EN: модуль leadership — английский заголовок из content.en.js");
  check(/Leader vs manager/.test(enLead.content) && /Capstone: what is defended/.test(enLead.content), "EN: контент модуля leadership подключён из файла языка");
  check(!enLead.note, "EN: у переведённого enLead нет плашки");
  check(/[A-Za-z]{4,}/.test(enLead.quiz) && !/[А-Яа-яЁё]/.test(enLead.quiz), "EN: вопросы квиза leadership на английском");
  check(enLead.labs >= 1, "EN: лаборатория leadership смонтирована");

  await page.evaluate(() => { location.hash = "#/module/metrics"; });
  await page.waitForTimeout(450);
  const enLab = await page.evaluate(() => {
    const host = document.querySelector("[data-lab=unit-economics]");
    const h3 = host ? host.querySelector("h3").textContent : "";
    const cyr1 = host ? /[А-Яа-яЁё]/.test(host.textContent) : true;
    const r = host ? host.querySelector("#ue-ret") : null;
    if (r) { r.value = "95"; r.dispatchEvent(new Event("input")); }
    return { h3, cyr1, cyr2: host ? /[А-Яа-яЁё]/.test(host.textContent) : true, mounted: host ? !!host.dataset.mounted : false };
  });
  check(enLab.mounted && /Build the cohort economics/.test(enLab.h3), "EN: лаборатория unit-economics на английском");
  check(enLab.cyr1 === false && enLab.cyr2 === false, "EN: лаборатория и пересчёт после ввода без кириллицы");

  await page.evaluate(() => { location.hash = "#/module/analytics"; });
  await page.waitForTimeout(600);
  const enDs = await page.evaluate(() => {
    const w = document.querySelector(".ds-lab[data-ds=cohorts]");
    if (!w) return { ok: false };
    const ins = w.querySelectorAll(".ds-fields input");
    [["81.2"], ["64.0"]].forEach((v, i) => { if (ins[i]) { ins[i].value = v[0]; ins[i].dispatchEvent(new Event("input")); } });
    w.querySelector("[data-ds-check]").click();
    const res = w.querySelector(".ds-result");
    return { ok: true, correct: /Correct:/.test(res.textContent), cyr: /[А-Яа-яЁё]/.test(w.textContent) || /[А-Яа-яЁё]/.test(res.textContent) };
  });
  check(enDs.ok && enDs.correct && enDs.cyr === false, "EN: учебное задание с датасетом — ответ на английском, Correct");

  await page.evaluate(() => { location.hash = "#/templates"; });
  await page.waitForTimeout(350);
  const enTpl = await page.evaluate(() => ({
    titles: [...document.querySelectorAll(".tm-t")].map((x) => x.textContent),
    bodies: [...document.querySelectorAll(".tm-body code")],
    cyr: [...document.querySelectorAll(".tm-t, .tm-h, .tm-body code")].some((x) => /[А-Яа-яЁё]/.test(x.textContent)),
    note: !!document.querySelector(".i18n-note"),
    copy: document.querySelector(".copy-btn") ? document.querySelector(".copy-btn").textContent : "",
  }));
  check(enTpl.titles.length === 6 && /Metric contract/.test(enTpl.titles[0]) && /Lifecycle program brief/.test(enTpl.titles[5]), "EN: 6 шаблонов с английскими названиями");
  check(enTpl.cyr === false && !enTpl.note && /Copy/.test(enTpl.copy), "EN: тела шаблонов на английском, плашки нет");

  await page.evaluate(() => { location.hash = "#/practice"; });
  await page.waitForTimeout(350);
  const enPr = await page.evaluate(() => {
    const model = document.querySelector("#pr-model");
    const out = document.querySelector("#practiceOut");
    document.querySelector("#pr-segment").value = "Admins of mid-size accounts";
    document.querySelector("#pr-segment").dispatchEvent(new Event("input"));
    document.querySelector("[data-prub=problem]").click();
    return {
      model0: model.options[0].textContent,
      goal0: document.querySelector("#pr-goal").options[0].textContent,
      rubric: [...document.querySelectorAll("#prRubric .check")].map((l) => l.textContent),
      score: document.querySelector("#prScore").textContent,
      missing: document.querySelector("#prMissing").textContent,
      draftCyr: /[А-Яа-яЁё]/.test(out.textContent),
      draft: out.textContent,
      note: !!document.querySelector(".i18n-note"),
      modelValue: model.value,
    };
  });
  check(/B2C subscription/.test(enPr.model0) && /Activation/.test(enPr.goal0), "EN: селекты практикума на английском");
  check(enPr.rubric.length === 9 && /Problem and context/.test(enPr.rubric[0]), "EN: рубрика самопроверки на английском");
  check(/1 of 9/.test(enPr.score) && /Missing:/.test(enPr.missing), "EN: счёт и подсказка рубрики на английском");
  check(enPr.draftCyr === false && /Admins of mid-size accounts/.test(enPr.draft) && !enPr.note, "EN: черновик программы и ввод на английском, плашки нет");

  await page.evaluate(() => { location.hash = "#/glossary"; });
  await page.waitForTimeout(350);
  const enGloss = await page.evaluate(() => {
    const grid = document.querySelector("#glossGrid");
    const items = [...document.querySelectorAll(".gloss-item")];
    const chips = [...document.querySelectorAll("#glossCats button")].map((b) => b.textContent);
    document.querySelector("#glossSearch").value = "holdout";
    document.querySelector("#glossSearch").dispatchEvent(new Event("input"));
    const filtered = [...document.querySelectorAll(".gloss-item")].map((x) => x.textContent);
    return {
      count: items.length,
      cyr: /[А-Яа-яЁё]/.test(grid.textContent),
      chips: chips.slice(0, 5),
      note: !!document.querySelector(".i18n-note"),
      filtered: filtered.length,
      hit: filtered.some((t) => /Holdout/i.test(t)),
    };
  });
  check(enGloss.count === 80, "EN: глоссарий — 80 терминов");
  check(enGloss.cyr === false && !enGloss.note, "EN: глоссарий переведён, плашки о русском контенте нет");
  check(enGloss.chips.includes("All") && enGloss.chips.includes("Metrics"), "EN: категории глоссария переведены");
  check(enGloss.filtered >= 1 && enGloss.filtered <= 5 && enGloss.hit, "EN: поиск по глоссарию находит английский термин");

  await page.evaluate(() => { location.hash = "#/exam"; });
  await page.waitForTimeout(350);
  const enExamIntro = await page.evaluate(() => ({
    h1: document.querySelector("h1").textContent,
    lead: document.querySelector(".mod-lead").textContent,
    note: !!document.querySelector(".i18n-note"),
  }));
  check(/Exam/i.test(enExamIntro.h1) && /holdout/i.test(enExamIntro.lead) && !enExamIntro.note, "EN: экзамен — интро переведено, плашки нет");
  await page.click("#examStart");
  await page.waitForTimeout(250);
  const enExamQ1 = await page.evaluate(() => ({
    stem: document.querySelector(".qt") ? document.querySelector(".qt").textContent : "",
    opts: [...document.querySelectorAll(".exam-opt")].map((b) => b.textContent).join(" "),
  }));
  check(/[A-Za-z]{4,}/.test(enExamQ1.stem) && !/[А-Яа-яЁё]/.test(enExamQ1.stem + " " + enExamQ1.opts), "EN: вопрос и варианты экзамена на английском");
  for (let i = 0; i < 28; i++) {
    await page.click(".exam-opt");
    if (i < 27) await page.click("#examNext"); else await page.click("#examSubmit");
    await page.waitForTimeout(20);
  }
  await page.waitForTimeout(300);
  const enExamRes = await page.evaluate(() => {
    const review = document.querySelector(".exam-review");
    return {
      rows: review ? review.querySelectorAll(".r").length : 0,
      cyr: review ? /[А-Яа-яЁё]/.test(review.textContent) : true,
      msg: (document.querySelector(".exam-result p") || {}).textContent || "",
    };
  });
  check(enExamRes.rows === 28 && enExamRes.cyr === false, "EN: разбор экзамена — 28 строк на английском");
  check(/Level|Go back to the modules/i.test(enExamRes.msg), "EN: сообщение результата переведено");

  // Fallback for future modules: drop the content of one module in the live object and re-render it.
  await page.evaluate(() => { location.hash = "#/overview"; });
  await page.waitForTimeout(250);
  await page.evaluate(() => { delete window.COURSE_CONTENT_EN.modules.leadership.content; location.hash = "#/module/leadership"; });
  await page.waitForTimeout(350);
  const enFallback = await page.evaluate(() => ({
    note: (document.querySelector(".i18n-note") || {}).textContent || "",
    content: document.querySelector("#moduleProse").textContent,
  }));
  check(/not translated yet/.test(enFallback.note), "EN: модуль без content в языковом файле помечается как непереведённый (fallback)");
  check(/[А-Яа-яЁё]/.test(enFallback.content), "EN: fallback показывает русский оригинал без падения");
  check(errors.length === 0, "EN: JS-ошибок 0");

  await page.click("#langBtn");
  await page.waitForTimeout(250);
  const ruBack = await page.evaluate(() => ({
    htmlLang: document.documentElement.lang,
    side: document.querySelector(".side-progress-top span").textContent.trim(),
    label: document.querySelector("#langBtn").textContent.trim(),
  }));
  check(ruBack.htmlLang === "ru" && ruBack.label === "EN" && /Прогресс курса/i.test(ruBack.side), "RU: возврат языка восстанавливает русский интерфейс");
  await context.close();
}

await browser.close();
server.close();

if (failures.length) {
  console.error(`\nСмоук упал: ${failures.length} проблем(ы).`);
  process.exit(1);
}
console.log("\nСмоук пройден: 21 маршрут × 2 ширины, 16 лабораторий, 0 JS-ошибок, без горизонтального скролла.");
