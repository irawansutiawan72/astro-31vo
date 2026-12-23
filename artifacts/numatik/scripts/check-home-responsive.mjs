#!/usr/bin/env node
import { mkdir } from "node:fs/promises";
import { chromium } from "playwright";

const BASE_URL = process.env.HOME_BASE_URL ?? "http://127.0.0.1:4179";
const THEMES = ["light", "pastel", "sunset", "forest", "dark", "ocean"];
const WIDTHS = [1280, 768, 390];
const SCREENSHOT_DIR = "/tmp/numatik-home-screenshots";

await mkdir(SCREENSHOT_DIR, { recursive: true });
const browser = await chromium.launch({ headless: true });
const errors = [];
const snapshots = [];

try {
  for (const theme of THEMES) {
    for (const width of WIDTHS) {
      const page = await browser.newPage({ viewport: { width, height: 900 } });
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.goto(`${BASE_URL}/`, { waitUntil: "domcontentloaded" });
      await page.locator(".wh-home:visible").first().waitFor();
      await page.evaluate((name) => {
        const html = document.documentElement;
        html.setAttribute("data-theme", name);
        html.classList.remove("light-mode", "theme-ocean", "theme-forest", "theme-sunset", "theme-pastel");
        if (name !== "dark" && name !== "ocean") html.classList.add("light-mode");
        if (["ocean", "forest", "sunset", "pastel"].includes(name)) html.classList.add(`theme-${name}`);
      }, theme);
      const home = page.locator(".wh-home:visible").first();

      const layout = await page.evaluate(() => {
        const viewportWidth = document.documentElement.clientWidth;
        const horizontalOverflow = document.documentElement.scrollWidth > viewportWidth + 1;
        const clipped = [...document.querySelectorAll(".wh-home *")]
          .filter((element) => {
            if (element.closest(".wh-game-track") || element.closest('[hidden]')) return false;
            const rect = element.getBoundingClientRect();
            return rect.width > 0 && (rect.left < -1 || rect.right > viewportWidth + 1);
          })
          .map((element) => element.className?.baseVal ?? element.className ?? element.tagName);
        const targets = [...document.querySelectorAll(".wh-button, .wh-pills button, .wh-level-tabs button, .wh-carousel-arrow, .wh-level-link")]
          .filter((element) => element.getClientRects().length > 0)
          .filter((element) => !element.closest("[hidden]"))
          .filter((element) => {
            const rect = element.getBoundingClientRect();
            return rect.width < 44 || rect.height < 44;
          })
          .map((element) => element.textContent?.trim() || element.getAttribute("aria-label") || element.tagName);
        return { horizontalOverflow, clipped, undersizedTargets: targets };
      });

      if (layout.horizontalOverflow) errors.push(`${theme}/${width}: document has horizontal overflow`);
      for (const element of layout.clipped) errors.push(`${theme}/${width}: clipped element ${element}`);
      for (const target of layout.undersizedTargets) errors.push(`${theme}/${width}: touch target under 44px (${target})`);

      const tabs = home.locator(".wh-pills [role=tab]");
      const allCards = home.locator(".wh-game-card");
      const cardCount = await allCards.count();
      if (cardCount !== 14) errors.push(`${theme}/${width}: expected 14 game carousel cards, found ${cardCount}`);
      await tabs.nth(1).click();
      const sdSelected = await tabs.nth(1).getAttribute("aria-selected");
      const sdCardsVisible = await home.locator(".wh-game-card:not([hidden])").count();
      if (sdSelected !== "true" || sdCardsVisible !== 12) errors.push(`${theme}/${width}: SD filter did not reveal the expected cards`);
      await tabs.nth(2).click();
      const smpCardsVisible = await home.locator(".wh-game-card:not([hidden])").count();
      if (smpCardsVisible !== 12) errors.push(`${theme}/${width}: SMP filter did not reveal the expected cards`);
      await tabs.nth(3).click();
      const smaCardsVisible = await home.locator(".wh-game-card:not([hidden])").count();
      if (smaCardsVisible !== 12) errors.push(`${theme}/${width}: SMA filter did not reveal the expected cards`);
      await tabs.nth(0).click();
      await tabs.nth(0).focus();
      await page.keyboard.press("ArrowRight");
      if (await tabs.nth(1).getAttribute("aria-selected") !== "true") errors.push(`${theme}/${width}: filter keyboard navigation failed`);
      await tabs.nth(0).click();

      const track = home.locator(".wh-game-track");
      const scrollBefore = await track.evaluate((element) => element.scrollLeft);
      await home.locator(".wh-carousel-arrow--next").click();
      const scrollAfter = await track.evaluate((element) => element.scrollLeft);
      if (scrollAfter <= scrollBefore) errors.push(`${theme}/${width}: carousel next arrow did not scroll`);

      const levelTabs = home.locator(".wh-level-tabs [role=tab]");
      await levelTabs.nth(0).click();
      const visibleLevelPanels = await home.locator(".wh-level-panel:not([hidden])").count();
      if (visibleLevelPanels !== 1 || !(await home.locator(".wh-level-panel").nth(0).isVisible())) {
        errors.push(`${theme}/${width}: level tabs did not switch panels`);
      }
      await levelTabs.nth(0).focus();
      await page.keyboard.press("ArrowRight");
      if (await levelTabs.nth(1).getAttribute("aria-selected") !== "true") errors.push(`${theme}/${width}: level-tab keyboard navigation failed`);
      await home.locator(".wh-level-panel").nth(1).waitFor({ state: "visible" });
      await track.evaluate((element) => element.scrollTo({ left: 0 }));

      await page.evaluate(() => window.scrollTo(0, 0));
      await page.screenshot({
        path: `${SCREENSHOT_DIR}/${theme}-${width}.png`,
        fullPage: true,
        animations: "disabled",
      });
      snapshots.push(`${theme}-${width}`);
      await page.close();
    }
  }

  const routeContext = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const routePage = await routeContext.newPage();
  await routePage.goto(`${BASE_URL}/`, { waitUntil: "domcontentloaded" });
  await routePage.locator(".wh-home:visible").first().waitFor();
  const visibleHome = routePage.locator(".wh-home:visible").first();
  const routes = await visibleHome.locator(".wh-level-link, .wh-game-card[href], .wh-game-link-grid a").evaluateAll((anchors) =>
    [...new Set(anchors.map((anchor) => anchor.getAttribute("href")).filter(Boolean))],
  );
  await routePage.close();
  const routeFailures = [];
  for (const href of routes) {
    const page = await routeContext.newPage();
    try {
      await page.goto(new URL(href, BASE_URL).toString(), { waitUntil: "domcontentloaded" });
      await page.waitForFunction(() => {
        const text = document.body?.innerText ?? "";
        return /Oops!\s*Page not found|Page not found|Halaman tidak ditemukan/i.test(text) || (text.length > 10 && !text.includes("MEMUAT"));
      }, undefined, { timeout: 15000 });
      const body = await page.locator("body").innerText();
      if (/Oops!\s*Page not found|Page not found|Halaman tidak ditemukan/i.test(body)) routeFailures.push(href);
    } catch (error) {
      routeFailures.push(`${href} (${error instanceof Error ? error.message : String(error)})`);
    } finally {
      await page.close();
    }
  }
  await routeContext.close();
  if (routeFailures.length) errors.push(`Routes show a not-found page: ${routeFailures.join(", ")}`);
  console.log(`Checked ${snapshots.length} theme/viewport combinations; screenshots: ${SCREENSHOT_DIR}`);
  console.log(`Checked ${routes.length} unique school-level/game links.`);
  if (errors.length) {
    console.error(errors.map((error) => `- ${error}`).join("\n"));
    process.exitCode = 1;
  }
} finally {
  await browser.close();
}
