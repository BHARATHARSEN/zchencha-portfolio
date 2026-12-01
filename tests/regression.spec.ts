import { expect, test } from "@playwright/test";

test("BUG-1 @regression desktop wheel scroll moves the page", async ({
  page,
  isMobile,
}, info) => {
  test.skip(isMobile || info.project.name === "reduced-motion");
  await page.goto("/");
  await expect(page.locator("html")).toHaveClass(/lenis/);
  await page.mouse.wheel(0, 2400);
  await expect
    .poll(() => page.evaluate(() => window.scrollY), { timeout: 4_000 })
    .toBeGreaterThan(1000);
});

test("BUG-4 @regression no interactive link points to a placeholder", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator('a[href="#"], a[href=""]')).toHaveCount(0);
  for (const link of await page.locator('a[target="_blank"]').all())
    await expect(link).toHaveAttribute("rel", /(?:^|\s)noopener(?:\s|$)/);
});

test("@regression BUG-2 anchored content and responsive document bounds", async ({
  page,
}) => {
  await page.goto("/");
  for (const width of [390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await expect
      .poll(() =>
        page.evaluate(() => document.documentElement.scrollWidth - innerWidth),
      )
      .toBeLessThanOrEqual(1);
  }
  await page.evaluate(() =>
    window.scrollTo(0, document.documentElement.scrollHeight),
  );
  await expect
    .poll(() =>
      page
        .locator("main [data-reveal]")
        .evaluateAll((headings) =>
          headings.every(
            (heading) => Number(getComputedStyle(heading).opacity) >= 0.99,
          ),
        ),
    )
    .toBe(true);
  for (const id of [
    "home",
    "about",
    "videos",
    "projects",
    "gallery",
    "socials",
    "contact",
  ]) {
    const target = page.locator("#" + id);
    await target.scrollIntoViewIfNeeded();
    await expect(target.getByRole("heading").first()).toBeVisible();
  }
});
test("@regression BUG-6 reduced motion leaves every section in flow", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator("html")).not.toHaveClass(/lenis/);
  await expect(
    page.locator(".pin-spacer,.custom-cursor,.intro-curtain:visible"),
  ).toHaveCount(0);
  await expect(page.locator(".marquee-track")).toHaveCSS("transform", "none");
});
test("@regression desktop pins and reel travel", async ({
  page,
  isMobile,
}, info) => {
  test.skip(isMobile || info.project.name === "reduced-motion");
  await page.goto("/");
  await expect(page.locator(".pin-spacer")).toHaveCount(4);
  const stage = page.locator(".video-stage");
  await stage.evaluate((el) =>
    scrollTo(0, scrollY + el.getBoundingClientRect().top + innerWidth),
  );
  await expect
    .poll(() =>
      page
        .locator(".video-track")
        .evaluate((el) => new DOMMatrix(getComputedStyle(el).transform).m41),
    )
    .toBeLessThan(-100);
});
test("@regression mobile navigation traps focus and restores the toggle", async ({
  page,
  isMobile,
}) => {
  test.skip(!isMobile);
  await page.goto("/");
  await page.keyboard.press("Escape");
  const toggle = page.getByRole("button", { name: "Open navigation menu" });
  await toggle.click();
  await page.keyboard.press("Shift+Tab");
  await expect
    .poll(() =>
      page
        .locator("#mobile-menu")
        .evaluate((el) => el.contains(document.activeElement)),
    )
    .toBeTruthy();
  await page.keyboard.press("Escape");
  await expect(toggle).toBeFocused();
  await toggle.click();
  await page
    .getByRole("navigation", { name: "Mobile navigation" })
    .getByRole("link", { name: "Socials" })
    .click();
  await expect(page).toHaveURL(/#socials$/);
  await expect(page.locator("#socials h2")).toBeInViewport();
  await expect(page.locator("#mobile-menu")).toBeHidden();
  await expect(page.locator(".custom-cursor")).toHaveCount(0);
  await expect(page.locator(".pin-spacer")).toHaveCount(0);
});
test("@regression clipboard confirms the copied sample address", async ({
  page,
  context,
  browserName,
}) => {
  test.skip(browserName !== "chromium");
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/");
  await page.getByRole("button", { name: "Copy email" }).click();
  await expect(
    page.getByRole("status").filter({ hasText: "Copied" }),
  ).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    "hello@example.com",
  );
});

test("@regression desktop nav lands below the header after forward and reverse jumps", async ({
  page,
  isMobile,
}, info) => {
  test.skip(isMobile || info.project.name === "reduced-motion");
  await page.goto("/");
  await expect(page.locator(".intro-curtain")).toBeHidden();
  for (const id of [
    "about",
    "videos",
    "projects",
    "gallery",
    "socials",
    "contact",
    "about",
  ]) {
    const link = page.locator('.nav-inner nav a[href="#' + id + '"]');
    await link.focus();
    await link.click();
    await expect
      .poll(() =>
        page
          .locator("#" + id)
          .evaluate((el) => Math.abs(el.getBoundingClientRect().top - 72)),
      )
      .toBeLessThan(69);
    const heading = page.locator("#" + id + " h2");
    await expect(heading).toBeInViewport();
    await expect
      .poll(() =>
        heading.evaluate((element) =>
          Number(getComputedStyle(element).opacity),
        ),
      )
      .toBeGreaterThanOrEqual(0.99);
  }
});

test("@regression mobile reel track responds to horizontal scroll", async ({
  page,
  isMobile,
}) => {
  test.skip(!isMobile);
  await page.goto("/");
  const track = page.locator(".video-viewport");
  await track.evaluate((el) =>
    el.scrollTo({ left: el.clientWidth, behavior: "instant" }),
  );
  await expect
    .poll(() => track.evaluate((el) => el.scrollLeft))
    .toBeGreaterThan(100);
});
test("@regression native back and forward restore the project route", async ({
  page,
}) => {
  await page.goto("/");
  await page.locator(".project-row").first().click();
  await expect(page).toHaveURL(/\/work\/sample-project-one$/);
  await expect.poll(() => page.evaluate(() => scrollY)).toBeLessThan(2);
  await page.goBack();
  await expect(page.locator("#projects")).toBeVisible();
  await page.goForward();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "The Open Frame",
  );
});

test("@regression header follows wheel direction and preserves the native cursor", async ({
  page,
  isMobile,
}, info) => {
  test.skip(isMobile || info.project.name === "reduced-motion");
  await page.goto("/");
  await page.locator(".intro-curtain").waitFor({ state: "hidden" });
  await page.mouse.move(400, 480);
  await page.mouse.wheel(0, 1200);
  await expect(page.locator(".topbar")).toHaveClass(/nav-hidden/);
  await page.mouse.wheel(0, -1000);
  await expect(page.locator(".topbar")).not.toHaveClass(/nav-hidden/);
  await expect(page.locator("body")).not.toHaveCSS("cursor", "none");
});

test("@regression home exposes all six approved profiles in each directory", async ({
  page,
}) => {
  const { socials } = await import("../src/data/site");
  await page.goto("/");
  for (const area of ["#socials", "#contact", "footer"]) {
    const links = page.locator(area).locator("a[data-social]");
    expect(
      await links.evaluateAll((nodes) =>
        nodes.map((node) => node.getAttribute("href")),
      ),
    ).toEqual(socials.map(({ href }) => href));
    for (const profile of socials.filter(({ placeholder }) => placeholder)) {
      await expect(links.filter({ hasText: profile.label })).toBeVisible();
    }
  }
});

test("@regression the route curtain clears on direct load and after a project link", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator(".route-curtain:visible")).toHaveCount(0);
  await page.locator(".project-row").first().click();
  await expect(page).toHaveURL(/\/work\/sample-project-one$/);
  await expect(page.locator(".route-curtain:visible")).toHaveCount(0);
  await expect(page.getByRole("heading", { level: 1 })).toBeInViewport();
  await page.goBack();
  await expect(page).toHaveURL("/");
  await expect.poll(() => page.evaluate(() => scrollY)).toBeLessThan(2);
  await expect(page.locator(".route-curtain:visible")).toHaveCount(0);
});

test("@regression desktop gallery remeasures at wide and narrow desktop sizes", async ({
  page,
  isMobile,
}, info) => {
  test.skip(isMobile || info.project.name === "reduced-motion");
  await page.goto("/");
  const gallery = page.locator(".gallery-stage");
  await expect(gallery.locator("xpath=..")).toHaveClass(/pin-spacer/);
  for (const width of [1440, 1024]) {
    await page.setViewportSize({ width, height: 900 });
    await expect
      .poll(async () => {
        await gallery.evaluate((element) => {
          const bounds = element.parentElement!.getBoundingClientRect();
          window.scrollTo(0, scrollY + bounds.bottom - element.clientHeight);
        });
        return gallery
          .locator(".gallery-caption")
          .first()
          .evaluate((element) => Number(getComputedStyle(element).opacity));
      })
      .toBeGreaterThan(0.9);
    await expect(page.locator(".pin-spacer")).toHaveCount(4);
  }
});
