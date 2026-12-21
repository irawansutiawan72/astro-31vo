#!/usr/bin/env node
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const PUBLIC_DIR = path.join(ROOT, "public");
const APP_FILE = path.join(ROOT, "src", "App.tsx");
const CONTENT_FILE = path.join(ROOT, "src", "data", "seoContent.json");
const BASE_PATHS = [
  "/buku-animasi-matematika",
  "/tugas-latihan-mandiri",
  "/olimpiade",
  "/lkpd",
  "/tka",
  "/numatik-gamez/umum",
];
const EXCLUDED_PATHS = ["/bank-soal", "/game"];

function escapeXml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

function isInScope(routePath) {
  return BASE_PATHS.some(
    (basePath) => routePath === basePath || routePath.startsWith(`${basePath}/`),
  );
}

function isExcludedRoute(routePath, elementText) {
  const hasParameter = routePath.split("/").some((segment) => segment.startsWith(":"));
  const isWildcard = routePath.includes("*");
  const isRedirect = /\b(?:Navigate|[A-Za-z_$][\w$]*Redirect)\b/.test(elementText);
  const isExcludedPath = EXCLUDED_PATHS.some(
    (excludedPath) => routePath === excludedPath || routePath.startsWith(`${excludedPath}/`),
  );
  return hasParameter || isWildcard || isRedirect || isExcludedPath;
}

function getStringLiteral(attribute) {
  if (!attribute?.initializer) return undefined;
  if (ts.isStringLiteral(attribute.initializer)) return attribute.initializer.text;
  if (
    ts.isJsxExpression(attribute.initializer) &&
    attribute.initializer.expression &&
    ts.isStringLiteral(attribute.initializer.expression)
  ) {
    return attribute.initializer.expression.text;
  }
  return undefined;
}

function extractRoutePaths(sourceFile) {
  const routePaths = new Set();
  function visit(node) {
    if (ts.isJsxSelfClosingElement(node) || ts.isJsxElement(node)) {
      const openingElement = ts.isJsxElement(node) ? node.openingElement : node;
      if (openingElement.tagName.getText(sourceFile) === "Route") {
        const attributes = openingElement.attributes.properties;
        const pathAttribute = attributes.find(
          (attribute) =>
            ts.isJsxAttribute(attribute) && attribute.name.getText(sourceFile) === "path",
        );
        const elementAttribute = attributes.find(
          (attribute) =>
            ts.isJsxAttribute(attribute) && attribute.name.getText(sourceFile) === "element",
        );
        const routePath = getStringLiteral(pathAttribute);
        const elementText = elementAttribute?.initializer?.getText(sourceFile) ?? "";
        if (
          routePath &&
          isInScope(routePath) &&
          !isExcludedRoute(routePath, elementText)
        ) {
          routePaths.add(routePath);
        }
      }
    }
    ts.forEachChild(node, visit);
  }
  visit(sourceFile);
  return [...routePaths].sort((a, b) => a.localeCompare(b));
}

async function main() {
  const [appSource, contentText] = await Promise.all([
    readFile(APP_FILE, "utf8"),
    readFile(CONTENT_FILE, "utf8"),
  ]);
  const sourceFile = ts.createSourceFile(
    APP_FILE,
    appSource,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX,
  );
  const { siteUrl } = JSON.parse(contentText);
  const paths = extractRoutePaths(sourceFile);
  const routeUrls = paths
    .map(
      (pathname) =>
        `  <url><loc>${escapeXml(new URL(pathname.replace(/^\//, ""), `${siteUrl}/`).toString())}</loc></url>`,
    )
    .join("\n");
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routeUrls}\n</urlset>\n`;
  const sitemapIndex = `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <sitemap><loc>${escapeXml(new URL("sitemap-utama.xml", `${siteUrl}/`).toString())}</loc></sitemap>\n  <sitemap><loc>${escapeXml(new URL("sitemap-materi.xml", `${siteUrl}/`).toString())}</loc></sitemap>\n</sitemapindex>\n`;

  await mkdir(PUBLIC_DIR, { recursive: true });
  await Promise.all([
    writeFile(path.join(PUBLIC_DIR, "sitemap-materi.xml"), sitemap, "utf8"),
    writeFile(path.join(PUBLIC_DIR, "sitemap.xml"), sitemapIndex, "utf8"),
  ]);
  console.log(`Wrote ${paths.length} concrete routes to public/sitemap-materi.xml.`);
  console.log("Wrote sitemap index to public/sitemap.xml.");
}

main().catch((error) => {
  console.error("build-sitemap-materi failed:", error);
  process.exitCode = 1;
});
