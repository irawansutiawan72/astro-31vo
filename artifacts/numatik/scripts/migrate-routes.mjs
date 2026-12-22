#!/usr/bin/env node
import { readFile, readdir, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const PREFIXES = [
  ["/ruang-untuk-guru/sma/buku-animasi", "/sma/buku-animasi"],
  ["/ruang-untuk-guru/sma/tugas-tugas-latihan-mandiri", "/sma/tugas-latihan-mandiri"],
  ["/ruang-untuk-guru/sma/lkpd", "/sma/lkpd"],
  ["/ruang-untuk-guru/sma/olimpiade", "/sma/olimpiade"],
  ["/ruang-untuk-guru/sma/intensif-utbk-snbt", "/sma/intensif-utbk-snbt"],
  ["/ruang-untuk-guru/sma/tes-kemampuan-akademik", "/sma/tka"],
  ["/ruang-untuk-guru/sma/persiapan-ujian-mandiri-ptn", "/sma/persiapan-ujian-mandiri-ptn"],
  ["/buku-animasi-matematika/sd", "/sd/buku-animasi"],
  ["/tugas-latihan-mandiri/sd", "/sd/tugas-latihan-mandiri"],
  ["/lkpd/sd", "/sd/lkpd"],
  ["/bank-soal/sd", "/sd/bank-soal"],
  ["/uji-mandiri/sd", "/sd/uji-mandiri"],
  ["/tka/sma-soal-asli-2025", "/sma/tka"],
  ["/ruang-untuk-guru/kokulikuler", "/sma/kokurikuler"],
  ["/lkpd/smp", "/smp/lkpd"],
  ["/bank-soal/smp", "/smp/bank-soal"],
  ["/tugas-latihan-mandiri/smp", "/smp/tugas-latihan-mandiri"],
  ["/uji-mandiri/smp", "/smp/uji-mandiri"],
  ["/numatik-gamez/sd", "/sd/numatik-gamez"],
  ["/numatik-gamez/sma", "/sma/numatik-gamez"],
  ["/tka/sd", "/sd/tka"],
  ["/ruang-untuk-guru/sd", "/ruang-untuk-guru"],
  ["/buku-animasi-matematika/sd", "/sd/buku-animasi"],
  ["/tugas-latihan-mandiri/sd", "/sd/tugas-latihan-mandiri"],
  ["/lkpd/sd", "/sd/lkpd"],
  ["/bank-soal/sd", "/sd/bank-soal"],
  ["/uji-mandiri/sd", "/sd/uji-mandiri"],
];

async function listFiles(directory) {
  const entries = await readdir(directory);
  const files = [];
  for (const entry of entries) {
    const fullPath = path.join(directory, entry);
    const info = await stat(fullPath);
    if (info.isDirectory()) {
      files.push(...await listFiles(fullPath));
    } else if (/\.(?:ts|tsx|json|mjs|js)$/.test(entry)) {
      files.push(fullPath);
    }
  }
  return files;
}

function replaceAtSegmentBoundary(text, oldPrefix, newPrefix) {
  if (oldPrefix === newPrefix) return { text, count: 0 };
  let count = 0;
  let result = "";
  let position = 0;
  while (position < text.length) {
    const index = text.indexOf(oldPrefix, position);
    if (index === -1) {
      result += text.slice(position);
      break;
    }
    result += text.slice(position, index);
    const end = index + oldPrefix.length;
    const next = text[end];
    if (next === undefined || next === "/" || next === "\"" || next === "'" || next === "`") {
      result += newPrefix;
      count++;
      position = end;
    } else {
      result += oldPrefix;
      position = end;
    }
  }
  return { text: result, count };
}

function replaceRoutesOutsideImports(text, prefixPairs) {
  const importPattern = /(import\s*\(\s*["'][^"']+["']\s*\)|from\s+["'][^"']+["']|import\s+["'][^"']+["'])/g;
  let result = "";
  let position = 0;
  let countByPrefix = new Map(prefixPairs.map(([oldPrefix]) => [oldPrefix, 0]));
  for (const match of text.matchAll(importPattern)) {
    const index = match.index ?? 0;
    let segment = text.slice(position, index);
    for (const [oldPrefix, newPrefix] of prefixPairs) {
      const replacement = replaceAtSegmentBoundary(segment, oldPrefix, newPrefix);
      segment = replacement.text;
      countByPrefix.set(oldPrefix, (countByPrefix.get(oldPrefix) ?? 0) + replacement.count);
    }
    result += segment + match[0];
    position = index + match[0].length;
  }
  let tail = text.slice(position);
  for (const [oldPrefix, newPrefix] of prefixPairs) {
    const replacement = replaceAtSegmentBoundary(tail, oldPrefix, newPrefix);
    tail = replacement.text;
    countByPrefix.set(oldPrefix, (countByPrefix.get(oldPrefix) ?? 0) + replacement.count);
  }
  result += tail;
  return { text: result, countByPrefix };
}

async function main() {
  const files = [
    ...await listFiles(path.join(ROOT, "src")),
    ...await listFiles(path.join(ROOT, "scripts")),
  ];
  const changed = [];
  for (const file of files) {
    if (
      file === fileURLToPath(import.meta.url) ||
      file.endsWith("/src/lib/routePrefix.ts") ||
      file.endsWith("/src/lib/resolveJenjangPath.ts") ||
      file.endsWith("/src/data/menuConfig.ts") ||
      file.endsWith("/src/App.tsx")
    ) continue;
    let text = await readFile(file, "utf8");
    const result = replaceRoutesOutsideImports(text, PREFIXES);
    text = result.text;
    const counts = result.countByPrefix;
    const total = [...counts.values()].reduce((sum, count) => sum + count, 0);
    if (total > 0) {
      await writeFile(file, text, "utf8");
      changed.push({ file: path.relative(ROOT, file), counts, total });
    }
  }

  for (const item of changed) {
    const detail = [...item.counts.entries()]
      .filter(([, count]) => count > 0)
      .map(([prefix, count]) => `${prefix}=${count}`)
      .join(", ");
    console.log(`${item.file}: ${item.total} replacement(s) (${detail})`);
  }
  console.log(`Changed ${changed.length} file(s); ${changed.reduce((sum, item) => sum + item.total, 0)} replacement(s) total.`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
