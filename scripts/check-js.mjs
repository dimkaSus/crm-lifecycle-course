#!/usr/bin/env node
// Синтаксическая проверка всех JS-файлов курса: node --check по assets/*.js
import { readdirSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { join } from "node:path";

const dir = "assets";
const files = readdirSync(dir).filter((f) => f.endsWith(".js")).sort();
if (!files.length) {
  console.error("Не найдено ни одного файла в assets/*.js");
  process.exit(1);
}
let failed = 0;
for (const f of files) {
  const res = spawnSync(process.execPath, ["--check", join(dir, f)], { encoding: "utf8" });
  if (res.status !== 0) {
    failed++;
    console.error(`✗ ${f}`);
    console.error(res.stderr || res.stdout);
  } else {
    console.log(`✓ ${f}`);
  }
}
if (failed) {
  console.error(`Синтаксис сломан в ${failed} файл(ах) из ${files.length}`);
  process.exit(1);
}
console.log(`node --check: ок, файлов: ${files.length}`);
