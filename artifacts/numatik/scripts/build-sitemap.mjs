#!/usr/bin/env node
import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const APP_FILE = path.join(ROOT, "src", "App.tsx");
const PUBLIC_DIR = path.join(ROOT, "public");
const SITEMAP_FILE = path.join(PUBLIC_DIR, "sitemap.xml");
const SITE_URL = "https://numatik.app";
const INFO_PATHS = new Set([
  "/tentang-aplikasi",
  "/biografi",
  "/referensi",
  "/kritik-saran",
  "/kebijakan-privasi",
]);
const EXCLUDED_PATHS = new Set([
  "/video-pembelajaran",
  "/pengaturan",
  "/donasi",
  "/tugas-latihan-mandiri/lingkaran/kaitan-bangun-datar",
]);

function isWithin(pathname, basePath) {
  return pathname === basePath || pathname.startsWith(`${basePath}/`);
}

function resolvePageFile(specifier) {
  const basePath = path.resolve(ROOT, "src", specifier);
  return [".tsx", ".ts", ".jsx", ".js", ""]
    .map((extension) => basePath + extension)
    .find((filePath) => existsSync(filePath));
}

function isQuestionPage(source) {
  return /\bQUESTIONS_BY_LANG\b|\b(?:const|let|var)\s+(?:questions|soal(?:[A-Z]\w*)?)\s*(?::[^=;]+)?=/i.test(source);
}

function isPlaceholder(componentName, source) {
  return /(?:Navigate|Redirect|ComingSoon|TryOut|ExamBrowser|SmaTopicMenuPage)/i.test(componentName)
    || /(?:segera hadir|segera disiapkan|coming soon)/i.test(source);
}

function escapeXml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

async function main() {
  const appSource = await readFile(APP_FILE, "utf8");
  const componentFiles = new Map();
  const lazyImport = /const\s+(\w+)\s*=\s*lazy\(\s*\(\)\s*=>\s*import\(\s*["']([^"']+)["']\s*\)/g;
  const directImport = /import\s+(\w+)\s+from\s+["'](\.\/[^"']+)["']/g;

  for (const [, componentName, specifier] of appSource.matchAll(lazyImport)) {
    componentFiles.set(componentName, specifier);
  }
  for (const [, componentName, specifier] of appSource.matchAll(directImport)) {
    componentFiles.set(componentName, specifier);
  }

  const routes = [...appSource.matchAll(/<Route\s+path=["']([^"']+)["'][^>]*element=\{<(\w+)/g)]
    .map(([, pathname, componentName]) => ({ pathname, componentName }))
    .filter(({ pathname }) => !pathname.includes(":") && !pathname.includes("*"));
  const sitemapPaths = new Set(["/", ...INFO_PATHS]);

  for (const { pathname, componentName } of routes) {
    if (EXCLUDED_PATHS.has(pathname)) continue;

    const isBookPage = isWithin(pathname, "/buku-animasi-matematika");
    const isSmaBookPage = isWithin(pathname, "/ruang-untuk-guru/sma/buku-animasi");
    const isPracticeLeaf = isWithin(pathname, "/tugas-latihan-mandiri")
      && pathname.split("/").filter(Boolean).length >= 3;
    const isSmaPracticePage = isWithin(pathname, "/ruang-untuk-guru/sma/tugas-tugas-latihan-mandiri");
    const isInfoPage = INFO_PATHS.has(pathname);

    if (!isBookPage && !isSmaBookPage && !isPracticeLeaf && !isSmaPracticePage && !isInfoPage) continue;

    const specifier = componentFiles.get(componentName);
    if (!specifier) {
      throw new Error(`Missing App.tsx import for sitemap route ${pathname} (${componentName})`);
    }

    const sourcePath = resolvePageFile(specifier);
    if (!sourcePath) {
      throw new Error(`Cannot resolve App.tsx import for sitemap route ${pathname}: ${specifier}`);
    }

    const source = await readFile(sourcePath, "utf8");
    if (isPlaceholder(componentName, source)) continue;
    if (isSmaPracticePage && !isQuestionPage(source)) continue;

    sitemapPaths.add(pathname);
  }

  const sortedPaths = [...sitemapPaths].sort((left, right) => {
    if (left === "/") return -1;
    if (right === "/") return 1;
    return left.localeCompare(right);
  });
  const entries = sortedPaths
    .map((pathname) => `  <url><loc>${escapeXml(`${SITE_URL}${pathname}`)}</loc></url>`)
    .join("\n");
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`;

  await mkdir(PUBLIC_DIR, { recursive: true });
  await writeFile(SITEMAP_FILE, sitemap, "utf8");
  console.log(`Wrote ${sortedPaths.length} URLs to ${path.relative(ROOT, SITEMAP_FILE)}.`);
}

main().catch((error) => {
  console.error("build-sitemap failed:", error);
  process.exitCode = 1;
});
