import { test, expect } from "@playwright/test";
import { projects, site, socials, videos } from "../src/data/site";
test("@regression click every card, social profile and section link", async ({
  page,
  context,
  isMobile,
}) => {
  test.setTimeout(60000);
  page.setDefaultTimeout(7000);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await context.route(/^https:\/\/(?!localhost)/, (r) =>
    r.fulfill({ body: "Destination" }),
  );
  await page.goto("/");
  for (const id of [
    "about",
    "videos",
    "projects",
    "gallery",
    "socials",
    "contact",
  ]) {
    if (isMobile)
      await page.getByRole("button", { name: "Open navigation menu" }).click();
    await page
      .locator(
        (isMobile ? ".mobile-menu nav" : ".nav-inner nav") +
          ' a[href="#' +
          id +
          '"]',
      )
      .click();
    await expect(page).toHaveURL(new RegExp("#" + id + "$"));
  }
  for (const v of videos) {
    const card = page.locator(".video-card").filter({ hasText: v.title });
    await card.click();
    const dialog = page.getByRole("dialog");
    await expect(dialog.getByRole("heading")).toHaveText(v.title);
    await page.keyboard.press("Escape");
    await expect(card).toBeFocused();
  }
  for (const item of await page.locator(".gallery-item").all()) {
    await item.click();
    const image = page.locator(".lightbox-image");
    const first = await image.getAttribute("alt");
    await page.keyboard.press("ArrowRight");
    await expect(image).not.toHaveAttribute("alt", first!);
    await page.getByLabel("Previous image").click();
    await expect(image).toHaveAttribute("alt", first!);
    await page.getByLabel("Close gallery").click();
  }
  for (const { href } of socials) {
    const link = page
      .locator("#socials a")
      .and(page.locator('[href="' + href + '"]'));
    await expect(link).toHaveAttribute("rel", "noopener noreferrer");
    const popup = context.waitForEvent("page", { timeout: 5000 });
    await link.click();
    const tab = await popup;
    await tab.waitForURL(href);
    await tab.close();
  }
  await expect(page.getByRole("link", { name: "Say hello" })).toHaveAttribute(
    "href",
    "mailto:" + site.email,
  );
  for (const p of projects) {
    await page.locator('.project-row[href="' + p.href + '"]').click();
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(p.name);
    await page.getByRole("link", { name: "Selected work" }).click();
    await expect(page).toHaveURL(/#projects$/);
  }
});

test("@regression click every remaining navigation, CTA and dialog control", async ({
  page,
  context,
  isMobile,
  browserName,
}) => {
  test.setTimeout(60000);
  page.setDefaultTimeout(7000);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await context.route(/^https:\/\/(?!localhost)/, (route) =>
    route.fulfill({ body: "Profile destination" }),
  );
  await page.goto("/");
  async function openMenu() {
    await page.getByRole("button", { name: "Open navigation menu" }).click();
    await expect(page.locator("#mobile-menu")).toBeVisible();
  }
  // The first test exercises a real popup for each unique social destination.
  // Record the click handoff for repeated controls without opening dozens of tabs.
  await page.evaluate(() => {
    document.addEventListener("click", (event) => {
      const link = (event.target as Element).closest<HTMLAnchorElement>(
        'a[target="_blank"]',
      );
      if (!link) return;
      event.preventDefault();
      document.documentElement.dataset.externalIntent =
        link.getAttribute("href")!;
    });
  });
  async function clickExternal(link: import("@playwright/test").Locator) {
    const href = await link.getAttribute("href");
    expect(socials.some((profile) => profile.href === href)).toBe(true);
    await expect(link).toHaveAttribute("target", "_blank");
    await expect(link).toHaveAttribute("rel", "noopener noreferrer");
    await page.evaluate(
      () => delete document.documentElement.dataset.externalIntent,
    );
    await link.click();
    await expect(page.locator("html")).toHaveAttribute(
      "data-external-intent",
      href!,
    );
  }
  if (isMobile) {
    await openMenu();
    await page.getByRole("button", { name: "Close navigation menu" }).click();
    await expect(page.locator("#mobile-menu")).toBeHidden();
    await openMenu();
    for (const link of await page.locator("#mobile-menu .social-icons a").all())
      await clickExternal(link);
    await page.locator("#mobile-menu .button").click();
    await expect(page).toHaveURL(/#contact$/);
    await expect(page.locator("#mobile-menu")).toBeHidden();
  }
  for (const link of await page
    .locator('main a[target="_blank"], footer a[target="_blank"]')
    .all())
    await clickExternal(link);
  for (const link of await page
    .locator('a[href^="#"]:not(#mobile-menu a):visible')
    .all()) {
    const href = await link.getAttribute("href");
    if (href === "#main") await link.focus();
    await link.click();
    await expect(page).toHaveURL(new RegExp(href + "$"));
    await expect(page.locator(href!)).toBeInViewport();
  }
  // Capture the external-protocol handoff so testing never opens a mail client.
  await page.evaluate(() => {
    document.addEventListener("click", (e) => {
      const a = (e.target as Element).closest('a[href^="mailto:"]');
      if (a) {
        e.preventDefault();
        document.documentElement.dataset.mailIntent = a.getAttribute("href")!;
      }
    });
  });
  for (const link of await page.locator('a[href^="mailto:"]').all()) {
    await page.evaluate(
      () => delete document.documentElement.dataset.mailIntent,
    );
    await link.click();
    await expect(page.locator("html")).toHaveAttribute(
      "data-mail-intent",
      "mailto:" + site.email,
    );
  }
  if (browserName === "chromium") {
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  }
  await page.getByRole("button", { name: "Copy email" }).click();
  await expect(page.getByRole("status")).toHaveText(/Copied|Copy this address/);
  if (browserName === "chromium") {
    await expect
      .poll(() => page.evaluate(() => navigator.clipboard.readText()))
      .toBe(site.email);
  }
  for (const v of videos) {
    await page.locator(".video-card").filter({ hasText: v.title }).click();
    await clickExternal(page.locator("dialog[open] a"));
    await page.getByRole("button", { name: "Close video details" }).click();
    await expect(page.locator("dialog[open]")).toHaveCount(0);
  }
  await page.locator(".gallery-item").first().click();
  const before = await page.locator(".lightbox-image").getAttribute("alt");
  await page.getByRole("button", { name: "Next image" }).click();
  await expect(page.locator(".lightbox-image")).not.toHaveAttribute(
    "alt",
    before!,
  );
  await page.keyboard.press("Escape");
  await page.goto(projects[0].href);
  for (let index = 0; index < projects.length; index++) {
    await page.getByRole("link", { name: /Next project/ }).click();
    await expect(page).toHaveURL(
      new RegExp(projects[(index + 1) % projects.length].href + "$"),
    );
  }
  await page.goto("/missing-frame");
  await page.getByRole("link", { name: "Return home" }).click();
  await expect(page).toHaveURL("/");
});
