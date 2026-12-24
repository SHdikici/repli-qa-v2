import assert from "node:assert/strict";
import { readFileSync, writeFileSync } from "node:fs";
import { routeQuestion } from "../router.js";

const catalog = JSON.parse(readFileSync(new URL("../catalog.json", import.meta.url), "utf8"));
const golden = JSON.parse(readFileSync(new URL("./golden_eval.json", import.meta.url), "utf8"));

assert.ok(catalog.items.length >= 20, "Katalogda en az 20 kayıt olmalı");
assert.ok(golden.length >= 25, "Golden eval en az 25 soru olmalı");

let pass = 0;
const rows = [];
const t0 = performance.now();
for (const g of golden) {
  const res = routeQuestion(g.q, catalog);
  const ok = res.item.id === g.expectedId;
  if (ok) pass++;
  rows.push(`| ${g.q} | \`${g.expectedId}\` | \`${res.item.id}\` | ${res.stage} | ${res.score} | ${ok ? "PASS" : "FAIL"} |`);
}
const ms = (performance.now() - t0).toFixed(2);
const acc = ((pass / golden.length) * 100).toFixed(1);
const report = [
  "# eval_report.md — repli-qa v2 Golden Eval",
  "",
  `- Katalog boyutu: **${catalog.items.length} kayıt + 1 fallback**`,
  `- Soru sayısı: **${golden.length}**`,
  `- Doğruluk: **${pass} / ${golden.length} (%${acc})**`,
  `- Toplam süre: **${ms} ms** (maliyet: **0 TL / token**)`,
  "",
  "| Soru | Beklenen | Seçilen | Aşama | Skor | Sonuç |",
  "| --- | --- | --- | --- | --- | --- |",
  ...rows,
  "",
].join("\n");
writeFileSync(new URL("../eval_report.md", import.meta.url), report, "utf8");
console.log(`Golden eval v2: ${pass}/${golden.length} (%${acc}) in ${ms} ms`);
assert.equal(pass, golden.length, "Tüm golden eval soruları geçmeli");
