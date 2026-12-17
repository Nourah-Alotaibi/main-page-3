import { chromium } from "playwright-core";
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";

const baseURL = process.env.BASE_URL || "http://127.0.0.1:5183/";
const pages = JSON.parse(readFileSync("../Pages.json", "utf8"));
const browser = await chromium.launch({
  channel: process.env.BROWSER || "chrome",
});
const errors = [];
try {
  const page = await browser.newPage({
    baseURL,
    viewport: { width: 1440, height: 960 },
  });
  page.setDefaultTimeout(7000);
  page.on("pageerror", (e) => errors.push(page.url() + " " + e.message));
  page.on("response", (r) => {
    if (r.url().startsWith(baseURL) && r.status() >= 400) errors.push(r.url());
  });
  const el = (selector) => page.locator(selector).first();
  const click = (selector) => el(selector).click();
  async function visit(path) {
    const result = await page.goto(path, {
      waitUntil: "domcontentloaded",
      timeout: 30000,
    });
    assert.equal(result.status(), 200, path);
    await el("#root > *").waitFor({ state: "attached" });
  }
  for (const { Path, Language, Title } of pages) {
    await visit(Path);
    if (Path === "project.html")
      assert((await page.title()).endsWith("• البوابة الداخلية للموظفين"));
    else assert.equal(await page.title(), Title);
    assert.equal(
      await el("html").getAttribute("dir"),
      Language === "ar" ? "rtl" : "ltr",
    );
    assert((await el("body").innerText()).trim().length > 10, Path);
  }
  console.log("Loaded", pages.length, "pages");
  await visit("/");
  await click(".home-dashboard summary");
  assert(await el(".home-charts").isHidden());
  await click(".home-dashboard summary");
  assert.equal(await el(".task-rings b").textContent(), "20");
  await click(".sidebar-toggle");
  assert(await el("body.sidebar-collapsed").count());
  await click(".sidebar-toggle");
  await el(".sidebar__search input").fill("التعاميم");
  assert(await el(".nav__item.is-hidden").count());
  await click(".topbar a[lang=en]");
  await page.waitForURL("**/index-3-en.html");
  await page.setViewportSize({ width: 390, height: 844 });
  await click(".menu-btn");
  await el("body.nav-open").waitFor();
  await page.keyboard.press("Escape");
  await el("body.nav-open").waitFor({ state: "detached" });
  await page.setViewportSize({ width: 1440, height: 960 });
  await visit("announcement.html");
  await click("[data-rsvp]");
  assert.equal(await el("[data-rsvp]").getAttribute("aria-pressed"), "true");
  await visit("circular.html");
  await click('[data-zoom="10"]');
  assert.equal(await el("[data-zoom-label]").textContent(), "110%");
  await visit("manager.html");
  await click("#bell");
  await click("#read-all");
  assert(await el("#bell-n").evaluate((n) => n.hidden));
  await click("#bell");
  const total = Number(await el("#appr-total").innerText());
  await click(".arow > button");
  await click(".arow.open .ok-btn");
  assert.equal(Number(await el("#appr-total").innerText()), total - 1);
  await click("#collapse");
  assert(await el("#appr-box").isHidden());
  await visit("employee.html");
  await click("#btn-in");
  assert(await el("#btn-out").isEnabled());
  await click("#btn-out");
  assert(await el("#btn-out").isDisabled());
  const before = await el("#task-count").innerText();
  await click("#tasks input[type=checkbox]");
  assert.notEqual(await el("#task-count").innerText(), before);
  await visit("requests/NotificationsCenter.html");
  await page.getByText("تعليم الكل كمقروء", { exact: true }).click();
  assert.equal(await page.locator(".unread-dot:visible").count(), 0);
  await visit("requests/RequestBug.html");
  await page.getByText("حفظ كمسودة", { exact: true }).click();
  assert(await el("#action-toast").isVisible());
  await visit("portfolio.html");
  await click('a[href*="project.html?id="]');
  await page.waitForURL("**/project.html?id=*");
  await el("#root main").waitFor();
  assert.deepEqual(errors, []);
  console.log("Portal interaction checks passed");
} finally {
  await browser.close();
}
