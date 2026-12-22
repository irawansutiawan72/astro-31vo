#!/usr/bin/env node

import { readFile } from "node:fs/promises";
const BASE_URL = process.env.NUMATIK_CHECK_URL ?? "http://127.0.0.1:4173";
const ROUTES = {
  smp: [
    "/smp/numatik-gamez",
    "/smp/lkpd",
    "/smp/tugas-latihan-mandiri",
    "/smp/bank-soal",
    "/smp/buku-animasi",
    "/smp/tka",
  ],
  sd: [
    "/sd/numatik-gamez",
    "/sd/lkpd",
    "/sd/tugas-latihan-mandiri",
    "/sd/bank-soal",
    "/sd/buku-animasi",
    "/sd/tka",
  ],
  sma: [
    "/sma/numatik-gamez",
    "/sma/lkpd",
    "/sma/tugas-latihan-mandiri",
    "/sma/persiapan-ujian-mandiri-ptn",
    "/sma/buku-animasi",
    "/sma/tka",
  ],
};

const appSource = await readFile(new URL("../src/App.tsx", import.meta.url), "utf8");
const appRoutes = [];
for (const match of appSource.matchAll(/path=["']([^"']+)["']/g)) {
  const route = match[1];
  if (route.includes("*") || route.includes(":")) continue;
  appRoutes.push(route);
}

const legacyAppRoots = appRoutes.filter((route) =>
  /^\/(buku-animasi-matematika|tugas-latihan-mandiri|lkpd|tka|numatik-gamez|olimpiade|uji-mandiri|bank-soal|video-pembelajaran)(\/|$)/.test(route),
);
if (legacyAppRoots.length) {
  console.log(`App.tsx canonical mismatch candidates: ${legacyAppRoots.length}`);
  console.log(legacyAppRoots.slice(0, 40).join("\n"));
}

let chromium;
try {
  ({ chromium } = await import("playwright"));
} catch {
  console.error("Playwright belum tersedia. Jalankan: pnpm add -D playwright && pnpm exec playwright install chromium");
  process.exit(1);
}

const browser = await chromium.launch({ headless: true });
const failures = [];
let tested = 0;

function normalizeHref(href) {
  if (!href || !href.startsWith("/")) return null;
  return href.split("#")[0].split("?")[0];
}

try {
  for (const [grade, roots] of Object.entries(ROUTES)) {
    for (const root of roots) {
      const page = await browser.newPage();
      await page.addInitScript(({ grade }) => {
        localStorage.setItem("numatik_jenjang", grade);
      }, { grade });

      await page.goto(`${BASE_URL}${root}`, { waitUntil: "domcontentloaded", timeout: 30000 });
      await page.waitForTimeout(500);

      const hrefs = new Set();
      const collect = async () => {
        const found = await page.locator("a[href]").evaluateAll((links) =>
          links.map((link) => link.getAttribute("href")).filter(Boolean),
        );
        for (const href of found) {
          const normalized = normalizeHref(href);
          if (normalized && normalized.startsWith(`/${grade}/`)) hrefs.add(normalized);
        }
      };

      await collect();

      const expansionButtons = page.locator("button").filter({
        hasText: /Kelas|Bab|Topik|Materi|Sub|Pilih|Buka|Lihat|LKPD|TKA/i,
      });
      const buttonCount = Math.min(await expansionButtons.count(), 12);
      for (let index = 0; index < buttonCount; index++) {
        const button = expansionButtons.nth(index);
        if (!(await button.isVisible().catch(() => false))) continue;
        await button.click({ timeout: 3000 }).catch(() => {});
        await page.waitForTimeout(180);
        await collect();
      }

      if (hrefs.size === 0) {
        hrefs.add(root);
      }

      const hrefList = [...hrefs].slice(0, 120);
      console.log(`Checking ${grade}${root}: ${hrefList.length} links`);
      for (const href of hrefList) {
        const check = await browser.newPage();
        await check.addInitScript(({ grade }) => {
          localStorage.setItem("numatik_jenjang", grade);
        }, { grade });
        await check.goto(`${BASE_URL}${href}`, { waitUntil: "domcontentloaded", timeout: 30000 });
        await check.waitForTimeout(250);
        const body = await check.locator("body").innerText().catch(() => "");
        tested++;
        if (/Oops! Page not found|Halaman tidak ditemukan|Game tidak ditemukan|404/i.test(body)) {
          failures.push({ grade, root, href });
        }
        await check.close();
      }

      await page.close();
    }
  }
} finally {
  await browser.close();
}

console.log(`Checked ${tested} links.`);
if (failures.length) {
  console.error(`Failures (${failures.length}):`);
  for (const failure of failures) {
    console.error(`${failure.grade} ${failure.root} -> ${failure.href}`);
  }
  process.exit(1);
}
console.log("No NotFound pages found.");
