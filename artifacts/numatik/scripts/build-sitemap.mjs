#!/usr/bin/env node
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const PUBLIC_DIR = path.join(ROOT, "public");
const SITEMAP_FILE = process.env.SEO_SITEMAP_FILE ?? path.join(PUBLIC_DIR, "sitemap-utama.xml");
const CONTENT_FILE = process.env.SEO_CONTENT_FILE ?? path.join(ROOT, "src", "data", "seoContent.json");
const INFO_PATHS = [
  "/tentang-aplikasi",
  "/kebijakan-privasi",
  "/kontak",
  "/biografi",
  "/referensi",
];
const EXCLUDED_KEYS = new Set(["route", "href", "practiceHref", "src", "alt"]);
const EXCLUDED_ROOT_KEYS = new Set(["description", "slug", "title"]);

function escapeXml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

function countWords(value) {
  return value.trim().split(/\s+/).filter(Boolean).length;
}

function contentWordCount(page) {
  const strings = [];
  const collect = (value, key = "", isRoot = false) => {
    if (typeof value === "string") {
      if (!EXCLUDED_KEYS.has(key) && !(isRoot && EXCLUDED_ROOT_KEYS.has(key))) strings.push(value);
      return;
    }
    if (Array.isArray(value)) {
      value.forEach((item) => collect(item));
      return;
    }
    if (value && typeof value === "object") {
      Object.entries(value).forEach(([childKey, childValue]) => collect(childValue, childKey, isRoot));
    }
  };
  collect(page, "", true);
  return countWords(strings.join(" "));
}

async function main() {
  const content = JSON.parse(await readFile(CONTENT_FILE, "utf8"));
  const pages = [
    content.homepage,
    ...content.materiHubs,
    content.featureIndex,
    ...content.features,
    ...(content.practiceGuides ?? []),
  ];
  const eligiblePaths = pages
    .filter((page) => contentWordCount(page) >= 250)
    .map((page) => page.route);
  const sitemapPaths = [...new Set(["/", ...INFO_PATHS, ...eligiblePaths])].sort((a, b) => {
    if (a === "/") return -1;
    if (b === "/") return 1;
    return a.localeCompare(b);
  });
  const urls = sitemapPaths
    .map((pathname) => `  <url><loc>${escapeXml(new URL(pathname.replace(/^\//, ""), `${content.siteUrl}/`).toString())}</loc></url>`)
    .join("\n");
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  await mkdir(path.dirname(SITEMAP_FILE), { recursive: true });
  await writeFile(SITEMAP_FILE, sitemap, "utf8");
  console.log(`Wrote ${sitemapPaths.length} URLs to ${path.relative(ROOT, SITEMAP_FILE)}.`);
  for (const page of pages) {
    console.log(`${page.route}: ${contentWordCount(page)} words`);
  }
}

main().catch((error) => {
  console.error("build-sitemap failed:", error);
  process.exitCode = 1;
});
