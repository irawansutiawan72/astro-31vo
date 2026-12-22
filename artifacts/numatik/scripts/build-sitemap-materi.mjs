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
  "/materi",
  "/sd",
  "/smp",
  "/sma",
  "/tugas-latihan-mandiri",
  "/olimpiade",
  "/lkpd",
  "/tka",
  "/bank-soal",
  "/uji-mandiri",
  "/video-pembelajaran",
  "/numatik-gamez",
  "/numatik-gamez/umum",
  "/exam-browser",
  "/game",
  "/ruang-untuk-guru/numatik-game",
];
const EXCLUDED_PATHS = ["/bank-soal"];
const GROUP_LABELS = {
  games: "Layar game",
  interactive: "Latihan dan ujian interaktif",
  unverified: "Rute tanpa teks penjelasan terverifikasi",
};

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

function classifyExcludedRoute(routePath) {
  if (
    routePath === "/numatik-gamez/umum" ||
    routePath.startsWith("/numatik-gamez/umum/")
  ) {
    return routePath === "/numatik-gamez/umum" ? null : "games";
  }
  if (routePath.startsWith("/game/")) return "games";
  if (routePath === "/ruang-untuk-guru/numatik-game" || routePath.startsWith("/ruang-untuk-guru/numatik-game/")) {
    return "games";
  }
  if (
    routePath === "/tugas-latihan-mandiri" ||
    routePath.startsWith("/tugas-latihan-mandiri/") ||
    routePath === "/exam-browser" ||
    routePath.startsWith("/exam-browser/") ||
    routePath === "/tka" ||
    routePath.startsWith("/tka/")
  ) {
    return "interactive";
  }
  if (
    routePath === "/lkpd" ||
    routePath.startsWith("/lkpd/")
  ) {
    return "interactive";
  }
  return "unverified";
}

function collectSeoRoutes(value, routes = new Set()) {
  if (Array.isArray(value)) {
    for (const item of value) collectSeoRoutes(item, routes);
  } else if (value && typeof value === "object") {
    if (typeof value.route === "string" && value.route.startsWith("/")) {
      routes.add(value.route);
    }
    if (typeof value.href === "string" && value.href.startsWith("/")) {
      routes.add(value.href);
    }
    for (const nested of Object.values(value)) collectSeoRoutes(nested, routes);
  }
  return routes;
}

function toFinalRoute(routePath) {
  if (
    routePath.startsWith("/sd/") ||
    routePath.startsWith("/smp/") ||
    routePath.startsWith("/sma/") ||
    routePath === "/materi" ||
    routePath.startsWith("/materi/")
  ) return routePath;

  const specialMappings = [
    ["/buku-animasi-matematika/sd", "/sd/buku-animasi"],
    ["/tka/sd", "/sd/tka"],
    ["/lkpd/sd", "/sd/lkpd"],
    ["/bank-soal/sd", "/sd/bank-soal"],
    ["/uji-mandiri/sd", "/sd/uji-mandiri"],
    ["/tugas-latihan-mandiri/sd", "/sd/tugas-latihan-mandiri"],
    ["/numatik-gamez/sd", "/sd/numatik-gamez"],
  ];
  for (const [oldPrefix, newPrefix] of specialMappings) {
    if (routePath === oldPrefix) return newPrefix;
    if (routePath.startsWith(`${oldPrefix}/`)) {
      return `${newPrefix}${routePath.slice(oldPrefix.length)}`;
    }
  }

  const mappings = [
    ["/sd/tka", "/sd/tka"],
    ["/sd/numatik-gamez", "/sd/numatik-gamez"],
    ["/sma/numatik-gamez", "/sma/numatik-gamez"],
    ["/sd/buku-animasi", "/sd/buku-animasi"],
    ["/buku-animasi-matematika", "/smp/buku-animasi"],
    ["/sd/tugas-latihan-mandiri", "/sd/tugas-latihan-mandiri"],
    ["/tugas-latihan-mandiri", "/smp/tugas-latihan-mandiri"],
    ["/sd/lkpd", "/sd/lkpd"],
    ["/lkpd", "/smp/lkpd"],
    ["/sd/bank-soal", "/sd/bank-soal"],
    ["/bank-soal", "/smp/bank-soal"],
    ["/sd/uji-mandiri", "/sd/uji-mandiri"],
    ["/uji-mandiri", "/smp/uji-mandiri"],
    ["/sma/tka", "/sma/tka"],
    ["/tka", "/smp/tka"],
    ["/olimpiade", "/smp/olimpiade"],
    ["/video-pembelajaran", "/smp/video-pembelajaran"],
    ["/numatik-gamez", "/smp/numatik-gamez"],
  ];
  for (const [oldPrefix, newPrefix] of mappings) {
    if (routePath === oldPrefix) return newPrefix;
    if (routePath.startsWith(`${oldPrefix}/`)) {
      return `${newPrefix}${routePath.slice(oldPrefix.length)}`;
    }
  }
  if (routePath === "/sma/kokurikuler") return "/sma/kokurikuler";
  if (routePath.startsWith("/sma/kokurikuler/")) {
    return `/sma/kokurikuler${routePath.slice("/sma/kokurikuler".length)}`;
  }
  return null;
}

function isVerifiedTextRoute(routePath, seoRoutes) {
  if (routePath.includes(":") || routePath.includes("*")) return false;
  if (routePath.startsWith("/materi/") && seoRoutes.has(routePath)) return true;
  if (
    routePath === "/sd/buku-animasi" ||
    routePath === "/smp/buku-animasi" ||
    routePath === "/sma/buku-animasi" ||
    routePath === "/sd/tka" ||
    routePath === "/smp/tka" ||
    routePath === "/sma/tka" ||
    routePath === "/sma/persiapan-ujian-mandiri-ptn" ||
    routePath === "/sma/intensif-utbk-snbt" ||
    routePath === "/sd/tugas-latihan-mandiri" ||
    routePath === "/smp/tugas-latihan-mandiri" ||
    routePath === "/sma/tugas-latihan-mandiri" ||
    routePath === "/sd/lkpd" ||
    routePath === "/smp/lkpd" ||
    routePath === "/sma/lkpd" ||
    routePath === "/sd/bank-soal" ||
    routePath === "/smp/bank-soal" ||
    routePath === "/sd/uji-mandiri" ||
    routePath === "/smp/uji-mandiri" ||
    routePath === "/sd/olimpiade" ||
    routePath === "/smp/olimpiade" ||
    routePath === "/sma/olimpiade" ||
    routePath === "/sd/video-pembelajaran" ||
    routePath === "/smp/video-pembelajaran" ||
    routePath === "/sma/video-pembelajaran" ||
    routePath === "/smp/numatik-gamez" ||
    routePath === "/sma/numatik-gamez" ||
    routePath === "/sd/numatik-gamez" ||
    routePath === "/smp/kokurikuler" ||
    routePath === "/sma/kokurikuler" ||
    routePath === "/sd/kokurikuler"
  ) return true;

  if (
    routePath.startsWith("/sd/buku-animasi/") ||
    routePath.startsWith("/smp/buku-animasi/") ||
    routePath.startsWith("/sma/buku-animasi/")
  ) return true;

  if (
    routePath.startsWith("/smp/numatik-gamez/") ||
    routePath.startsWith("/sd/numatik-gamez/") ||
    routePath.startsWith("/sma/numatik-gamez/")
  ) return false;

  return false;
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

function writeReport(beforeCount, keptRoutes, excludedRoutes) {
  console.log(`Sitemap-materi: ${beforeCount} alamat sebelum penyaringan.`);
  console.log(`Sitemap-materi: ${keptRoutes.length} alamat setelah penyaringan.`);
  for (const group of ["games", "interactive", "unverified"]) {
    const routes = excludedRoutes
      .filter(({ group: routeGroup }) => routeGroup === group)
      .map(({ route }) => route);
    console.log(`${GROUP_LABELS[group]} dikeluarkan (${routes.length}):`);
    if (routes.length) console.log(routes.join("\n"));
  }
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
  const content = JSON.parse(contentText);
  const { siteUrl } = content;
  const extractedPaths = extractRoutePaths(sourceFile);
  const seoRoutes = collectSeoRoutes(content);
  const explicitMaterialRoutes = (content.materiHubs ?? [])
    .map((hub) => hub.route)
    .filter((route) => typeof route === "string" && route.startsWith("/materi/"));
  const beforePaths = [...new Set(
    [...extractedPaths, ...explicitMaterialRoutes]
      .map(toFinalRoute)
      .filter((route) => route && !route.includes(":") && !route.includes("*"))
  )].sort((a, b) => a.localeCompare(b));
  const keptRoutes = beforePaths.filter((route) =>
    isVerifiedTextRoute(route, seoRoutes),
  );
  const excludedRoutes = beforePaths
    .filter((route) => !keptRoutes.includes(route))
    .map((route) => ({
      route,
      group: classifyExcludedRoute(route),
    }));
  writeReport(beforePaths.length, keptRoutes, excludedRoutes);
  const paths = keptRoutes;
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
