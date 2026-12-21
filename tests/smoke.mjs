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

await browser.close();
server.close();

if (failures.length) {
  console.error(`\nСмоук упал: ${failures.length} проблем(ы).`);
  process.exit(1);
}
console.log("\nСмоук пройден: 21 маршрут × 2 ширины, 16 лабораторий, 0 JS-ошибок, без горизонтального скролла.");
