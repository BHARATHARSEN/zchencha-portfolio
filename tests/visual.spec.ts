import { test, expect } from "@playwright/test";
test.use({ reducedMotion: "reduce" });
test("@visual editorial sections and routes", async ({ page }, info) => {
  test.skip(
    !["desktop-chromium", "mobile-chromium"].includes(info.project.name),
  );
  await page.clock.setFixedTime(new Date("2026-11-30T12:00:00Z"));
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  for (const selector of [
    "#home",
    "#about",
    "#videos",
    "#projects",
    "#gallery",
    "#socials",
    "#contact",
    "footer",
  ]) {
    if (selector === "#about") {
      await page.addStyleTag({ content: ".topbar { visibility: hidden; }" });
    }
    const section = page.locator(selector);
    await expect(page.locator(".route-curtain:visible")).toHaveCount(0);
    await section.scrollIntoViewIfNeeded();
    await section.locator("img").evaluateAll(async (imgs) => {
      await Promise.all(
        imgs.map((img) => {
          const image = img as HTMLImageElement;
          image.loading = "eager";
          return image.decode();
        }),
      );
    });
    await expect(section).toHaveScreenshot(selector.replace("#", "") + ".png", {
      animations: "disabled",
      maxDiffPixelRatio: 0.02,
    });
  }
  for (const path of ["/work/sample-project-one", "/missing-frame"]) {
    await page.goto(path);
    await page.evaluate(() => document.fonts.ready);
    await expect(page).toHaveScreenshot(path.split("/").pop() + ".png", {
      animations: "disabled",
      maxDiffPixelRatio: 0.02,
    });
  }
});
