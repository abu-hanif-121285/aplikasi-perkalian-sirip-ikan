import { chromium } from "@playwright/test";
import fs from "node:fs/promises";

await fs.mkdir("artifacts", { recursive: true });
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({
  viewport: { width: 1440, height: 1000 },
  deviceScaleFactor: 1,
  reducedMotion: "reduce",
});
page.on("pageerror", (error) => console.error("PAGE ERROR:", error.message));
await page.goto("http://localhost:5173", { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(1400);
await page.screenshot({
  path: "artifacts/dashboard-desktop.png",
  fullPage: true,
});
await page.getByRole("button", { name: "Coba Simulasi", exact: true }).click();
await page
  .getByRole("heading", { name: "Lihat polanya. Pahami perkaliannya." })
  .waitFor();
await page.waitForTimeout(800);
await page.screenshot({
  path: "artifacts/simulator-desktop.png",
  fullPage: true,
});
await page.setViewportSize({ width: 390, height: 844 });
await page.goto("http://localhost:5173/#beranda", { waitUntil: "networkidle" });
await page.waitForTimeout(1400);
await page.locator(".adventure-card").last().scrollIntoViewIfNeeded();
await page.waitForTimeout(600);
await page.evaluate(() => window.scrollTo(0, 0));
await page.waitForTimeout(400);
await page.screenshot({
  path: "artifacts/dashboard-mobile.png",
  fullPage: true,
});
console.log(
  "Screenshots captured. Mobile widths:",
  await page.evaluate(() => ({
    viewport: innerWidth,
    page: document.documentElement.scrollWidth,
  })),
);
await page.goto("http://localhost:5173/#simulasi", {
  waitUntil: "networkidle",
});
await page.waitForTimeout(800);
await page.screenshot({
  path: "artifacts/simulator-mobile.png",
  fullPage: true,
});
await browser.close();
