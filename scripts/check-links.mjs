#!/usr/bin/env node
// Проверка внешних ссылок из README, контента модулей, интерфейса и шаблонов.
// Падает при 404/410/5xx и сетевых ошибках; 403/429 и бот-защита известных сайтов — предупреждение.
import { readFileSync, readdirSync } from "node:fs";

const files = ["README.md", ".github/ISSUE_TEMPLATE/config.yml"];
for (const dir of ["assets"]) {
  for (const f of readdirSync(dir)) if (f.endsWith(".js")) files.push(`${dir}/${f}`);
}

const urlRe = /https?:\/\/[^\s"'<>)\]]+/g;
const found = new Map();
for (const f of files) {
  const text = readFileSync(f, "utf8").replace(/&amp;/g, "&");
  for (const raw of text.match(urlRe) || []) {
    const url = raw.replace(/[.,;:]+$/, "");
    if (/^https?:\/\/(127\.0\.0\.1|localhost)\b/.test(url)) continue;
    if (/^https?:\/\/(www\.)?example\.(com|org)\b/.test(url)) continue;
    // пространства имён XML/SVG — не ссылки для чтения
    if (/^http:\/\/www\.w3\.org\/(2000\/svg|1999\/xlink|1999\/xhtml|XML\/1998\/namespace)$/.test(url)) continue;
    if (!found.has(url)) found.set(url, new Set());
    found.get(url).add(f);
  }
}

const urls = [...found.keys()].sort();
console.log(`Найдено внешних ссылок: ${urls.length}`);

const UA = "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36 crm-course-link-check";
const failures = [];
const warnings = [];
// Сайты, которые отдают роботам 400/403/404 даже на валидные страницы (бот-защита, гео-фильтр):
// предупреждаем, не валим сборку. FTC с IP GitHub-раннеров отвечает 404, хотя страницы живые.
const BOT_PROTECTED = [/^https?:\/\/(www\.)?w3\.org\//, /^https?:\/\/(business\.)?whatsapp\.com\//, /^https?:\/\/(www\.)?ftc\.gov\//];
const BOT_PROTECTED_STATUSES = new Set([400, 403, 404, 429]);

async function probe(url) {
  let lastErr = "";
  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 15000);
      let res;
      try {
        res = await fetch(url, { method: "HEAD", redirect: "follow", signal: ctrl.signal, headers: { "user-agent": UA, accept: "text/html,application/xhtml+xml,*/*" } });
      } catch {
        res = null;
      }
      if (!res || res.status >= 400) {
        // часть сайтов не поддерживает HEAD — пробуем GET
        const ctrl2 = new AbortController();
        const timer2 = setTimeout(() => ctrl2.abort(), 20000);
        const res2 = await fetch(url, { method: "GET", redirect: "follow", signal: ctrl2.signal, headers: { "user-agent": UA, accept: "text/html,application/xhtml+xml,*/*" } });
        clearTimeout(timer2);
        clearTimeout(timer);
        if (res2.status === 403 || res2.status === 429) return { status: res2.status, warn: true };
        if (BOT_PROTECTED_STATUSES.has(res2.status) && BOT_PROTECTED.some((re) => re.test(url))) return { status: res2.status, warn: true };
        if (res2.status >= 400) return { status: res2.status };
        return { status: res2.status };
      }
      clearTimeout(timer);
      if (res.status === 403 || res.status === 429) return { status: res.status, warn: true };
      return { status: res.status };
    } catch (e) {
      lastErr = e && e.message ? e.message : String(e);
      if (attempt < 2) await new Promise((r) => setTimeout(r, 2000));
    }
  }
  return { error: lastErr || "network error" };
}

const queue = urls.slice();
async function worker() {
  while (queue.length) {
    const url = queue.shift();
    const r = await probe(url);
    const where = [...found.get(url)].join(", ");
    if (r.error) {
      failures.push(`✗ ${url} — ${r.error} (${where})`);
    } else if (r.warn) {
      warnings.push(`⚠ ${url} — HTTP ${r.status} (бот-защита, гео-фильтр или лимит; проверить вручную)`);
    } else if (r.status >= 400) {
      failures.push(`✗ ${url} — HTTP ${r.status} (${where})`);
    } else {
      console.log(`✓ ${r.status} ${url}`);
    }
  }
}
await Promise.all(Array.from({ length: 4 }, worker));

for (const w of warnings) console.warn(w);
if (warnings.length) console.warn(`Предупреждений (бот-защита/403/429): ${warnings.length} — не считаются ошибкой.`);
if (failures.length) {
  for (const f of failures) console.error(f);
  console.error(`Битых ссылок: ${failures.length}`);
  process.exit(1);
}
console.log(`Все ссылки доступны: ${urls.length}, предупреждений: ${warnings.length}`);
