#!/usr/bin/env node
import { chromium } from "playwright";

const BASE_URL = process.env.HOME_BASE_URL ?? "http://127.0.0.1:4179";
const THEMES = ["light", "pastel", "sunset", "forest", "dark", "ocean"];

function luminance(color) {
  const channels = color.slice(0, 3).map((channel) => {
    const value = channel / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
}

function contrastRatio(foreground, background) {
  const first = luminance(foreground);
  const second = luminance(background);
  return (Math.max(first, second) + 0.05) / (Math.min(first, second) + 0.05);
}

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage();
const failures = [];
const results = [];

try {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(`${BASE_URL}/`, { waitUntil: "domcontentloaded" });
  await page.locator(".wh-home:visible").first().waitFor();
  const meteorPreview = page.locator(".wh-meteor-preview:visible").first();
  await meteorPreview.scrollIntoViewIfNeeded();
  await meteorPreview.getByText("PESAWAT TEMBAK METEOR", { exact: true }).waitFor({ state: "visible" });
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.addStyleTag({ content: "*, *::before, *::after { transition: none !important; animation: none !important; }" });

  for (const theme of THEMES) {
    await page.evaluate((name) => {
      const html = document.documentElement;
      html.setAttribute("data-theme", name);
      html.classList.remove("light-mode", "theme-ocean", "theme-forest", "theme-sunset", "theme-pastel");
      if (name !== "dark" && name !== "ocean") html.classList.add("light-mode");
      if (["ocean", "forest", "sunset", "pastel"].includes(name)) html.classList.add(`theme-${name}`);
    }, theme);
    await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))));
    const audit = await page.evaluate(() => {
      const items = [];
      for (const root of document.querySelectorAll(".wh-home")) {
        if (!root.getClientRects().length) continue;
        const themeBackground = getComputedStyle(root).getPropertyValue("--wh-bg").trim().match(/^#([a-f\d]{6})$/i);
        const backgroundFallback = themeBackground
          ? [
              Number.parseInt(themeBackground[1].slice(0, 2), 16),
              Number.parseInt(themeBackground[1].slice(2, 4), 16),
              Number.parseInt(themeBackground[1].slice(4, 6), 16),
              1,
            ]
          : [255, 255, 255, 1];
        const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
        let textNode;
        while ((textNode = walker.nextNode())) {
          const text = textNode.textContent?.trim();
          const element = textNode.parentElement;
          if (!text || !element || element.closest('[aria-hidden="true"]')) continue;
          const style = getComputedStyle(element);
          const foreground = style.color.match(/rgba?\(([^)]+)\)/);
          if (!foreground) continue;
          const chain = [];
          for (let current = element; current; current = current.parentElement) {
            chain.unshift(getComputedStyle(current).backgroundColor);
          }
          let background = [...backgroundFallback];
          for (const value of chain) {
            const match = value.match(/rgba?\(([^)]+)\)/);
            if (!match) continue;
            const channels = match[1].replaceAll("/", " ").split(/[,\s]+/).filter(Boolean).map(Number);
            if (channels.length < 3 || channels.slice(0, 3).some(Number.isNaN)) continue;
            const alpha = channels.length > 3 && !Number.isNaN(channels[3]) ? channels[3] : 1;
            background = [
              channels[0] * alpha + background[0] * (1 - alpha),
              channels[1] * alpha + background[1] * (1 - alpha),
              channels[2] * alpha + background[2] * (1 - alpha),
              1,
            ];
          }
          const channels = foreground[1].replaceAll("/", " ").split(/[,\s]+/).filter(Boolean).map(Number);
          if (channels.length < 3 || channels.slice(0, 3).some(Number.isNaN)) continue;
          const alpha = channels.length > 3 && !Number.isNaN(channels[3]) ? channels[3] : 1;
          const textColor = [
            channels[0] * alpha + background[0] * (1 - alpha),
            channels[1] * alpha + background[1] * (1 - alpha),
            channels[2] * alpha + background[2] * (1 - alpha),
            1,
          ];
          const fontSize = Number.parseFloat(style.fontSize);
          const fontWeight = Number.parseInt(style.fontWeight, 10) || 400;
          const minimum = fontSize >= 24 || (fontSize >= 18.66 && fontWeight >= 700) ? 3 : 4.5;
          items.push({
            text: text.slice(0, 80),
            selector: `${element.tagName.toLowerCase()}${element.className && typeof element.className === "string" ? `.${element.className.trim().replaceAll(/\s+/g, ".")}` : ""}`,
            foreground: textColor,
            background,
            minimum,
          });
        }
      }
      return items;
    });

    let minimumRatio = Number.POSITIVE_INFINITY;
    for (const item of audit) {
      const ratio = contrastRatio(item.foreground, item.background);
      minimumRatio = Math.min(minimumRatio, ratio);
      if (ratio + 0.01 < item.minimum) {
        failures.push({ theme, ratio: ratio.toFixed(2), minimum: item.minimum, text: item.text, selector: item.selector });
      }
    }
    results.push({ theme, checked: audit.length, minimum: minimumRatio.toFixed(2), failures: failures.filter((entry) => entry.theme === theme).length });
  }
} finally {
  await browser.close();
}

console.log("| Tema | Teks diperiksa | Rasio minimum | Gagal |");
console.log("| --- | ---: | ---: | ---: |");
for (const result of results) {
  console.log(`| ${result.theme} | ${result.checked} | ${result.minimum}:1 | ${result.failures} |`);
}
if (failures.length) {
  console.error("\nElemen dengan kontras di bawah ambang:");
  for (const failure of failures) {
    console.error(`- ${failure.theme}: ${failure.ratio}:1 (perlu ${failure.minimum}:1) — ${failure.selector}: ${failure.text}`);
  }
  process.exitCode = 1;
}
