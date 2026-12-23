#!/usr/bin/env node
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";
import { getPublicFeatureImagePaths } from "./public-feature-images.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT_DIR = process.env.SEO_STATIC_OUT_DIR ?? path.join(ROOT, "dist", "public");
const CONTENT_FILE = process.env.SEO_CONTENT_FILE ?? path.join(ROOT, "src", "data", "seoContent.json");
const AVAILABLE_FEATURE_IMAGE_PATHS = new Set(getPublicFeatureImagePaths(path.join(ROOT, "public")));
const STATIC_INFO_LINKS = [
  { title: "Tentang Aplikasi", href: "/tentang-aplikasi" },
  { title: "Kontak", href: "/kontak" },
  { title: "Kebijakan Privasi", href: "/kebijakan-privasi" },
  { title: "Biografi", href: "/biografi" },
  { title: "Sumber Referensi", href: "/referensi" },
];

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function renderLinks(links) {
  if (!links?.length) return "";
  return `<nav aria-label="Tautan terkait"><ul>${links
    .map((link) => {
      const label = link.label ?? link.title;
      if (!label || label.trim().toLowerCase() === "undefined") {
        throw new Error(`Link has an empty or undefined label: ${link.href}`);
      }
      return `<li><a href="${escapeHtml(link.href)}">${escapeHtml(label)}</a></li>`;
    })
    .join("")}</ul></nav>`;
}

function assertValidGeneratedLinkText(html) {
  const linkTextPattern = /<a\b[^>]*>([^<]*)<\/a>/gi;
  for (const match of html.matchAll(linkTextPattern)) {
    const label = match[1].replace(/&(?:amp|lt|gt|quot|#39);/g, "").trim();
    if (!label || label.toLowerCase() === "undefined") {
      throw new Error("Generated static page contains an empty or undefined link label.");
    }
  }
}

function assertValidStaticEmailLinks(html) {
  for (const match of html.matchAll(/([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/g)) {
    const email = match[1];
    const mailtoPattern = new RegExp(`<a\\b[^>]*href=["']mailto:${email.replaceAll(".", "\\.")}["'][^>]*>${email}</a>`, "i");
    if (!mailtoPattern.test(html)) {
      throw new Error(`Static page email is not rendered as a plain mailto link: ${email}`);
    }
  }
}

function renderStaticInfoFooter() {
  return `<footer><nav aria-label="Informasi NUMATIK"><ul>${STATIC_INFO_LINKS
    .map(({ title, href }) => `<li><a href="${href}">${title}</a></li>`)
    .join("")}</ul></nav></footer>`;
}

function renderHomeAdditions(home) {
  const gameSection = home.sections.find((section) => section.title === "Game seru");
  const game3d = gameSection?.subgroups
    ?.find((subgroup) => subgroup.title === "Game 3D")
    ?.items ?? [];
  const carouselGames = [
    ["Numatik City Rider", "/ruang-untuk-guru/numatik-game/city-ride", "Jelajahi kota 3D dengan motor, temukan lima peti, dan jawab tantangan matematika."],
    ["Numatik World", "/smp/numatik-gamez/umum/numatik-world", "Jelajahi pulau 3D, lompat, kumpulkan kristal, dan jawab soal matematika."],
    ["Numatik Strike", "/smp/numatik-gamez/umum/numatik-strike", "Masuki arena 3D, bidik target dengan tepat, dan jawab soal matematika."],
    ["Pesawat Tembak Meteor", "/lkpd/bilangan-bulat/pesawat-tembak-meteor", "Terbangkan pesawat, tembak meteor, dan jawab soal matematika."],
    ["Galaksi Tempur", "/smp/numatik-gamez/umum/asteroid-blaster", "Tembak pesawat musuh dan jawab pertanyaan matematika."],
    ["Flappy Rocket", "/smp/numatik-gamez/umum/flappy-rocket", "Terbangkan roket melewati gerbang neon dan jawab soal bonus."],
    ["Shot Tank", "/smp/numatik-gamez/umum/tembak-tank", "Arahkan meriam dan hancurkan target dengan jawaban matematika."],
    ["Space Impact Math", "/smp/numatik-gamez/umum/space-impact", "Tembak pesawat musuh berlabel jawaban benar dan kumpulkan power-up."],
    ["Turtle Run Math", "/smp/numatik-gamez/umum/dino-run", "Loncat dan tiarap menghindari rintangan, lalu jawab soal untuk bonus skor."],
    ["Tetris Numatik", "/smp/numatik-gamez/umum/tetris", "Susun blok warna-warni, kumpulkan skor tertinggi, dan naiki level."],
    ["Meteor Pantul Numatik", "/numatik-gamez/bilangan-bulat/penjumlahan/meteor-pantul", "Pantulkan meteor dengan pesawatmu dan hancurkan kristal asteroid."],
    ["Zum Math", "/numatik-gamez/umum/zuma-math", "Tembak bola warna untuk membuat kluster dan jawab soal matematika."],
    ["Spider Math", "/numatik-gamez/umum/pacman-math", "Jelajahi labirin, ambil jawaban benar, dan hindari hantu."],
  ];
  const features = [
    { title: "Buku Animasi", path: "buku-animasi" },
    { title: "LKPD", path: "lkpd" },
    { title: "Tugas-Latihan Mandiri", path: "tugas-latihan-mandiri" },
    { title: "Tes Kemampuan Akademik", path: "tka" },
    { title: "Olimpiade Matematika", path: "olimpiade" },
  ];
  const gradeShortcuts = (path) => `<nav aria-label="Pilih jenjang"><span>Pilih jenjang:</span><ul>${["sd", "smp", "sma"]
    .map((level) => `<li><a href="/${level}/${path}">${level.toUpperCase()}</a></li>`)
    .join("")}</ul></nav>`;
  const featureShortcuts = features
    .map(({ title, path }) => `<section><h3>${escapeHtml(title)}</h3>${gradeShortcuts(path)}</section>`)
    .join("");
  const gameMaterialLinks = gradeShortcuts("numatik-gamez");
  const game3dLinks = game3d
    .map((game) => `<li><a href="${escapeHtml(game.href)}">${escapeHtml(game.title)}</a> — ${escapeHtml(game.description)}</li>`)
    .join("");
  const game2dLinks = carouselGames
    .map(([title, href, description]) => `<li><a href="${escapeHtml(href)}">${escapeHtml(title)}</a> — ${escapeHtml(description)}</li>`)
    .join("");
  const featuredMenus = [
    { title: "Olimpiade Matematika", path: "olimpiade", levels: ["sd", "smp", "sma"] },
    { title: "Intensif UTBK-SNBT", path: "intensif-utbk-snbt", levels: ["sma"] },
    { title: "Persiapan Ujian Mandiri PTN", path: "persiapan-ujian-mandiri-ptn", levels: ["sma"] },
    { title: "Tes Kemampuan Akademik", path: "tka", levels: ["sd", "smp", "sma"] },
  ].map(({ title, path, levels }) => `<article><h3>${escapeHtml(title)}</h3><nav aria-label="Pilih jenjang"><ul>${levels
    .map((level) => `<li><a href="/${level}/${path}">${level.toUpperCase()}</a></li>`)
    .join("")}</ul></nav></article>`)
    .join("");

  return `<section><p>Main sambil belajar</p><h2>Game seru, pemahaman makin tajam</h2><p>Game matematika jadi selingan belajar yang menyenangkan. Pilih permainan sesuai minat dan nikmati tantangan yang membuat pemahamanmu makin tajam.</p><section><h3>Game 3D</h3><ul>${game3dLinks}</ul></section><section><p>Numatik Gamez</p><h2>Numatik Gamez</h2><p>${escapeHtml(gameSection?.description ?? "")}</p><h3>Game 2D</h3><ul>${game2dLinks}</ul></section></section><section><h2>Fitur pembelajaran</h2>${featureShortcuts}</section><section><h2>Menu andalan</h2>${featuredMenus}</section>`;
}

function renderHome(home, features) {
  const sections = home.sections
    .filter((section) => section.title !== "Game seru")
    .map((section) => {
      if (section.subgroups) {
        const subgroups = section.subgroups
          .map((subgroup) => `<section><h3>${escapeHtml(subgroup.title)}</h3><ul>${subgroup.items
            .map((item) => `<li><a href="${escapeHtml(item.href)}">${escapeHtml(item.title)}</a> — ${escapeHtml(item.description)}</li>`)
            .join("")}</ul></section>`)
          .join("");
        return `<section><h2>${escapeHtml(section.title)}</h2><p>${escapeHtml(section.description)}</p>${subgroups}</section>`;
      }
      const items = section.title === "Fitur utama"
        ? section.items
        : section.title === "Panduan lengkap"
        ? [
            ...section.items,
            ...features.map((feature) => ({
              title: feature.title,
              href: feature.route,
              description: feature.description,
            })),
          ]
        : section.items;
      return `<section><h2>${escapeHtml(section.title)}</h2><p>${escapeHtml(section.description)}</p><ul>${items
        .map((item) => `<li>${item.href ? `<a href="${escapeHtml(item.href)}">${escapeHtml(item.title)}</a>` : `<strong>${escapeHtml(item.title)}</strong>`} — ${escapeHtml(item.description)}</li>`)
        .join("")}</ul></section>`;
    })
    .join("");
  const links = home.footer.links
    .map(({ title, href }) => `<li><a href="${escapeHtml(href)}">${escapeHtml(title)}</a></li>`)
    .join("");
  return `<main class="seo-static-page"><h1>${escapeHtml(home.h1)}</h1><p class="seo-static-lead">${escapeHtml(home.lead)}</p>${renderHomeAdditions(home)}${sections}<section><h2>${escapeHtml(home.footer.title)}</h2><p>${escapeHtml(home.footer.description)}</p><p>${escapeHtml(home.footer.biographySentence)} <a href="/biografi">Biografi</a></p><nav aria-label="Informasi NUMATIK"><ul>${links}</ul></nav><p>Kontak: <a href="mailto:${escapeHtml(home.footer.email)}">${escapeHtml(home.footer.email)}</a></p><p>${escapeHtml(home.footer.copyright)}</p></section></main>`;
}

function renderHub(hub) {
  const sections = hub.sections
    .map((section) => `<section><h2>${escapeHtml(section.title)}</h2>${section.paragraphs
      .map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`)
      .join("")}</section>`)
    .join("");
  return `<main class="seo-static-page"><h1>${escapeHtml(hub.h1)}</h1><p class="seo-static-lead">${escapeHtml(hub.intro)}</p>${sections}<section><h2>Jelajahi fitur terkait</h2>${renderLinks(hub.links)}</section></main>${renderStaticInfoFooter()}`;
}

function renderFeatureIndex(index, features) {
  const sections = index.sections
    .map((section) => `<section><h2>${escapeHtml(section.title)}</h2>${section.paragraphs
      .map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`)
      .join("")}</section>`)
    .join("");
  const cards = features
    .map((feature) => `<article><h3><a href="${escapeHtml(feature.route)}">${escapeHtml(feature.title)}</a></h3><p>${escapeHtml(feature.description)}</p></article>`)
    .join("");
  return `<main class="seo-static-page"><h1>${escapeHtml(index.h1)}</h1><p class="seo-static-lead">${escapeHtml(index.intro)}</p>${sections}<section><h2>Jelajahi halaman fitur</h2>${cards}</section></main>${renderStaticInfoFooter()}`;
}

function renderFeature(feature) {
  const lists = (items) => `<ul>${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`;
  const steps = (items) => `<ol>${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ol>`;
  const exampleSteps = feature.example.steps.map((step) => `<li>${escapeHtml(step)}</li>`).join("");
  const images = feature.images
    .filter(({ src }) => AVAILABLE_FEATURE_IMAGE_PATHS.has(src))
    .map(({ src, alt, caption }) => `<figure class="my-6 overflow-hidden rounded-xl border border-border bg-card/70"><img src="${escapeHtml(src)}" alt="${escapeHtml(alt)}" loading="lazy" decoding="async" class="h-auto w-full object-contain" /><figcaption class="px-4 py-3 text-sm text-muted-foreground">${escapeHtml(caption)}</figcaption></figure>`)
    .join("");
  const related = feature.relatedLinks
    .map(({ title, href, description }) => `<li><a href="${escapeHtml(href)}">${escapeHtml(title)}</a> — ${escapeHtml(description)}</li>`)
    .join("");
  return `<main class="seo-static-page"><a class="seo-back-link" href="/fitur">← Semua fitur</a><h1>${escapeHtml(feature.h1)}</h1><p class="seo-static-lead">${escapeHtml(feature.intro)}</p>${images}<section><h2>Konsep dan manfaat</h2>${lists(feature.takeaways)}</section><section><h2>Cara menggunakan</h2>${steps(feature.steps)}</section><section><h2>Contoh dan langkah</h2><p>${escapeHtml(feature.example.prompt)}</p><ol>${exampleSteps}</ol><p>${escapeHtml(feature.example.result)}</p></section><section><h2>Tips belajar</h2>${lists(feature.tips)}</section><section><h2>Kesalahan yang perlu dihindari</h2>${lists(feature.commonMistakes)}</section><section><h2>Coba fitur terkait</h2><p><a href="${escapeHtml(feature.primaryLink.href)}">${escapeHtml(feature.primaryLink.title)}</a></p><ul>${related}</ul></section></main>${renderStaticInfoFooter()}`;
}

function renderPracticeGuide(guide) {
  const lists = (items) => `<ul>${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`;
  const steps = (items) => `<ol>${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ol>`;
  const exampleSteps = guide.example.steps.map((step) => `<li>${escapeHtml(step)}</li>`).join("");
  const actionLabel = escapeHtml(guide.actionLabel ?? "Mulai berlatih");
  const actionHeading = escapeHtml(guide.actionHeading ?? "Mulai berlatih");
  const related = guide.relatedLinks
    .map(({ title, href, description }) => `<li><a href="${escapeHtml(href)}">${escapeHtml(title)}</a> — ${escapeHtml(description)}</li>`)
    .join("");
  return `<main class="seo-static-page"><h1>${escapeHtml(guide.h1)}</h1><p class="seo-static-lead">${escapeHtml(guide.intro)}</p><section><h2>Konsep dan manfaat</h2>${lists(guide.takeaways)}</section><section><h2>Cara menggunakan</h2>${steps(guide.steps)}</section><section><h2>Contoh dan langkah</h2><p>${escapeHtml(guide.example.prompt)}</p><ol>${exampleSteps}</ol><p>${escapeHtml(guide.example.result)}</p></section><section><h2>Tips belajar</h2>${lists(guide.tips)}</section><section><h2>Kesalahan yang perlu dihindari</h2>${lists(guide.commonMistakes)}</section><section><h2>Materi terkait</h2><p><a href="${escapeHtml(guide.primaryLink.href)}">${escapeHtml(guide.primaryLink.title)}</a></p><ul>${related}</ul></section><section><h2>${actionHeading}</h2><p><a href="${escapeHtml(guide.practiceHref)}">${actionLabel}</a></p></section></main>${renderStaticInfoFooter()}`;
}

function renderInformationPage(page) {
  const sections = page.sections
    .map((section) => {
      const paragraphs = (section.paragraphs ?? [])
        .map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`)
        .join("");
      const items = section.items?.length
        ? `<ul>${section.items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`
        : "";
      const faqs = section.faqs?.length
        ? `<div>${section.faqs.map((faq) => `<div><h3>${escapeHtml(faq.question)}</h3><p>${escapeHtml(faq.answer)}</p></div>`).join("")}</div>`
        : "";
      return `<section><h2>${escapeHtml(section.title)}</h2>${paragraphs}${items}${faqs}${renderLinks(section.links)}</section>`;
    })
    .join("");
  return `<main class="seo-static-page"><h1>${escapeHtml(page.h1)}</h1><p class="seo-static-lead">${escapeHtml(page.intro)}</p>${sections}</main>${renderStaticInfoFooter()}`;
}

function renderPrivacyPolicy(page) {
  const keyPoints = `<section><h2>${escapeHtml(page.keyPointsTitle)}</h2><ul>${page.keyPoints
    .map((point) => `<li>${escapeHtml(point)}</li>`)
    .join("")}</ul></section>`;
  const sections = page.sections
    .map((section) => `<section><h2>${escapeHtml(section.title)}</h2><p>${escapeHtml(section.body)}</p>${renderLinks(section.links)}</section>`)
    .join("");
  const faq = `<section><h2>${escapeHtml(page.faqTitle)}</h2>${page.faq
    .map((item) => `<div><h3>${escapeHtml(item.question)}</h3><p>${escapeHtml(item.answer)}</p></div>`)
    .join("")}</section>`;
  return `<main class="seo-static-page"><h1>${escapeHtml(page.title)}</h1><p>${escapeHtml(page.effectiveSince)}</p><p class="seo-static-lead">${escapeHtml(page.intro)}</p>${keyPoints}${sections}${faq}<p>${escapeHtml(page.contactLabel)}: <a href="mailto:numatik.app@gmail.com">numatik.app@gmail.com</a></p></main>${renderStaticInfoFooter()}`;
}

function assertPracticeGuideReactRoutes(guides, appSource) {
  if (!guides.length) return;
  const routeDeclaration = '<Route path="/panduan/:slug" element={isNativeApp ? <NotFound /> : <PracticeGuidePage />} />';
  if (!appSource.includes(routeDeclaration)) {
    throw new Error(`Practice guides need a React route: ${routeDeclaration}`);
  }

  const seenRoutes = new Set();
  for (const guide of guides) {
    if (guide.route !== `/panduan/${guide.slug}` || seenRoutes.has(guide.route)) {
      throw new Error(`Practice guide "${guide.slug}" has no unique React route counterpart at /panduan/:slug.`);
    }
    if (!guide.practiceHref?.startsWith("/") || guide.practiceHref.startsWith("/panduan/")) {
      throw new Error(`Practice guide "${guide.slug}" needs its original interactive practice route in practiceHref.`);
    }
    seenRoutes.add(guide.route);
  }
}

function assertContactReactRoute(contactPage, appSource) {
  const routeDeclaration = '<Route path="/kontak" element={isNativeApp ? <NotFound /> : <ContactPage />} />';
  if (contactPage.route !== "/kontak" || !appSource.includes(routeDeclaration)) {
    throw new Error(`Contact information needs a web-only React route: ${routeDeclaration}`);
  }
}

async function importTypeScriptSource(source) {
  const transpiled = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
    reportDiagnostics: true,
  });
  const errors = (transpiled.diagnostics ?? []).filter(
    (diagnostic) => diagnostic.category === ts.DiagnosticCategory.Error,
  );
  if (errors.length) {
    throw new Error(ts.formatDiagnosticsWithColorAndContext(errors, {
      getCurrentDirectory: () => ROOT,
      getCanonicalFileName: (fileName) => fileName,
      getNewLine: () => "\n",
    }));
  }
  return import(`data:text/javascript;base64,${Buffer.from(transpiled.outputText).toString("base64")}`);
}

function setMeta(html, key, value, attribute = "name") {
  const escapedValue = escapeHtml(value);
  const tag = new RegExp(`<meta\\s+${attribute}="${key}"[^>]*>`, "i");
  const next = `<meta ${attribute}="${key}" content="${escapedValue}" />`;
  return tag.test(html)
    ? html.replace(tag, next)
    : html.replace("</head>", `  ${next}\n  </head>`);
}

function normalizeCanonicalRoute(routePath) {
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
    if (routePath.startsWith(`${oldPrefix}/`)) return `${newPrefix}${routePath.slice(oldPrefix.length)}`;
  }
  if (routePath.startsWith("/sd/") || routePath.startsWith("/smp/") || routePath.startsWith("/sma/")) {
    return routePath;
  }
  const mappings = [
    ["/buku-animasi-matematika", "/smp/buku-animasi"],
    ["/tugas-latihan-mandiri", "/smp/tugas-latihan-mandiri"],
    ["/lkpd", "/smp/lkpd"],
    ["/tka", "/smp/tka"],
    ["/olimpiade", "/smp/olimpiade"],
    ["/numatik-gamez", "/smp/numatik-gamez"],
    ["/uji-mandiri", "/smp/uji-mandiri"],
    ["/bank-soal", "/smp/bank-soal"],
    ["/video-pembelajaran", "/smp/video-pembelajaran"],
  ];
  for (const [oldPrefix, newPrefix] of mappings) {
    if (routePath === oldPrefix) return newPrefix;
    if (routePath.startsWith(`${oldPrefix}/`)) return `${newPrefix}${routePath.slice(oldPrefix.length)}`;
  }
  return routePath;
}

function buildHtml(template, page, content, siteUrl) {
  const canonicalRoute = normalizeCanonicalRoute(page.route);
  let html = template.replace(
    /<div id="root"><\/div>/,
    `<div id="root">${content}</div>`,
  );
  if (!html.includes(`<div id="root">${content}</div>`)) {
    throw new Error("Cannot locate #root in the Vite index template.");
  }
  html = html.replace(/<html\b[^>]*>/i, (openingTag) => {
    const attributes = openingTag.slice(5, -1).replace(/\s+lang=(?:"[^"]*"|'[^']*')/i, "");
    return `<html${attributes} lang="id">`;
  });
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(page.title)}</title>`);
  html = setMeta(html, "description", page.description);
  html = setMeta(html, "robots", "index,follow");
  html = setMeta(html, "og:title", page.title, "property");
  html = setMeta(html, "og:description", page.description, "property");
  html = setMeta(html, "og:type", "website", "property");
  html = setMeta(html, "og:url", new URL(canonicalRoute.replace(/^\//, ""), `${siteUrl}/`).toString(), "property");
  html = setMeta(html, "og:image", new URL("/logo-numatik.png", siteUrl).toString(), "property");
  html = setMeta(html, "og:locale", "id_ID", "property");
  html = setMeta(html, "twitter:card", "summary_large_image");
  html = setMeta(html, "twitter:title", page.title);
  html = setMeta(html, "twitter:description", page.description);
  html = setMeta(html, "twitter:image", new URL("/logo-numatik.png", siteUrl).toString());
  const shouldNoIndex =
    page.route.startsWith("/numatik-gamez/umum/") ||
    page.route.startsWith("/game/") ||
    page.route.startsWith("/ruang-untuk-guru/numatik-game/") ||
    page.route === "/exam-browser" ||
    page.route.startsWith("/exam-browser/") ||
    /^\/tka\/(?:try-out-|paket-|soal-asli-|sma-soal-asli-)/.test(page.route);
  if (shouldNoIndex) {
    html = setMeta(html, "robots", "noindex");
  }
  const canonical = `<link rel="canonical" href="${escapeHtml(new URL(canonicalRoute.replace(/^\//, ""), `${siteUrl}/`).toString())}" />`;
  const canonicalPattern = /<link\s+rel="canonical"[^>]*>/i;
  html = canonicalPattern.test(html)
    ? html.replace(canonicalPattern, canonical)
    : html.replace("</head>", `  ${canonical}\n  </head>`);
  return html;
}

async function writePage(template, page, content, siteUrl) {
  const canonicalRoute = normalizeCanonicalRoute(page.route);
  const relativePath = canonicalRoute === "/"
    ? "index.html"
    : path.join(canonicalRoute.replace(/^\/+|\/+$/g, ""), "index.html");
  const output = path.join(OUT_DIR, relativePath);
  const html = buildHtml(template, page, content, siteUrl);
  assertValidGeneratedLinkText(html);
  assertValidStaticEmailLinks(html);
  await mkdir(path.dirname(output), { recursive: true });
  await writeFile(output, html, "utf8");
  return relativePath;
}

async function main() {
  const [template, contentText, appSource, privacySource, contactSource] = await Promise.all([
    readFile(path.join(OUT_DIR, "index.html"), "utf8"),
    readFile(CONTENT_FILE, "utf8"),
    readFile(path.join(ROOT, "src", "App.tsx"), "utf8"),
    readFile(path.join(ROOT, "src", "data", "privacyPolicy.ts"), "utf8"),
    readFile(path.join(ROOT, "src", "data", "contactPage.ts"), "utf8"),
  ]);
  const [privacyModule, contactModule] = await Promise.all([
    importTypeScriptSource(privacySource),
    importTypeScriptSource(contactSource),
  ]);
  const content = JSON.parse(contentText);
  const practiceGuides = content.practiceGuides ?? [];
  assertPracticeGuideReactRoutes(practiceGuides, appSource);
  assertContactReactRoute(content.informationPages.contact, appSource);
  const created = [await writePage(template, content.homepage, renderHome(content.homepage, content.features), content.siteUrl)];
  for (const hub of content.materiHubs) {
    created.push(await writePage(template, hub, renderHub(hub), content.siteUrl));
  }
  created.push(await writePage(template, content.featureIndex, renderFeatureIndex(content.featureIndex, content.features), content.siteUrl));
  for (const feature of content.features) {
    created.push(await writePage(template, feature, renderFeature(feature), content.siteUrl));
  }
  for (const guide of practiceGuides) {
    created.push(await writePage(template, guide, renderPracticeGuide(guide), content.siteUrl));
  }
  created.push(await writePage(template, content.informationPages.about, renderInformationPage(content.informationPages.about), content.siteUrl));
  const contactPage = {
    ...content.informationPages.contact,
    ...contactModule.contactPageTranslations.id,
  };
  created.push(await writePage(template, contactPage, renderInformationPage(contactPage), content.siteUrl));
  const privacyPolicy = privacyModule.privacyPolicyTranslations.id;
  const privacyPage = {
    route: "/kebijakan-privasi",
    title: privacyPolicy.title,
    description: "Kebijakan Privasi NUMATIK menjelaskan data yang diproses, layanan pihak ketiga, cookie, dan pilihan pengguna.",
  };
  created.push(await writePage(template, privacyPage, renderPrivacyPolicy(privacyPolicy), content.siteUrl));
  console.log(`Generated ${created.length} static pages: ${created.join(", ")}`);
}

main().catch((error) => {
  console.error("generate-static-pages failed:", error);
  process.exitCode = 1;
});
