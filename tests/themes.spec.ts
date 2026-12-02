import { test, expect } from "./fixtures";
import { THEME_IDS } from "../src/themes/registry";

const picker = (page: import("@playwright/test").Page) =>
  page.getByRole("button", { name: /Change site theme/ });

test.describe("theme controls", () => {
  test.beforeEach(({}, info) => {
    test.skip(info.project.name.includes("@"));
  });

  test("switcher keyboard and focus", async ({ page, browserName }, info) => {
    await page.goto("/");
    await expect(picker(page)).toBeVisible();
    for (let count = 0; count < 60; count++) {
      await page.keyboard.press(browserName === "webkit" ? "Alt+Tab" : "Tab");
      if (
        await picker(page).evaluate(
          (button) => button === document.activeElement,
        )
      )
        break;
    }
    await expect(picker(page)).toBeFocused();
    await page.keyboard.press("Enter");
    const dialog = page.getByRole("dialog", { name: "Site theme" });
    await expect(
      dialog.getByRole("radio", { name: /Cinematic/ }),
    ).toBeFocused();
    if (info.project.name.startsWith("mobile")) {
      await expect(dialog.locator(".theme-handle")).toBeVisible();
    }
    await page.keyboard.press("ArrowDown");
    await expect(page.locator("html")).toHaveAttribute(
      "data-theme",
      "editorial",
    );
    await expect(
      dialog.getByRole("radio", { name: /Editorial/ }),
    ).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(picker(page)).toBeFocused();
    await page.keyboard.press("Alt+t");
    await expect(dialog).toBeVisible();
    await dialog.getByRole("button", { name: "Close theme panel" }).focus();
    await page.keyboard.press("Alt+t");
    await expect(dialog).toBeHidden();
  });

  test("persists on reload, navigation and history", async ({ page }) => {
    await page.goto("/");
    await picker(page).click();
    await page.getByRole("radio", { name: /Neon/ }).press("Enter");
    await expect(page.locator("html")).toHaveAttribute("data-theme", "neon");
    await page.reload();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "neon");
    await page.locator(".project-row").first().click();
    await expect(page).toHaveURL(/\/work\/sample-project-one$/);
    await expect(page.locator("html")).toHaveAttribute("data-theme", "neon");
    await page.goBack();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "neon");
  });

  test("valid query wins and invalid query falls back to storage", async ({
    page,
  }) => {
    await page.goto("/?theme=film&motion=calm");
    await expect(page.locator("html")).toHaveAttribute("data-theme", "film");
    await expect(page.locator("html")).toHaveAttribute(
      "data-intensity",
      "calm",
    );
    expect(await page.evaluate(() => localStorage.getItem("zc-theme"))).toBe(
      "film",
    );
    await page.goto("/?theme=bogus");
    await expect(page.locator("html")).toHaveAttribute("data-theme", "film");
  });

  test("stored theme paints before hydration", async ({ page }) => {
    await page.route("**/_next/static/**/*.js", (route) => route.abort());
    await page.addInitScript(() => {
      localStorage.setItem("zc-theme", "editorial");
      document.addEventListener(
        "DOMContentLoaded",
        () => {
          document.body.dataset.firstTheme =
            document.documentElement.dataset.theme;
          document.body.dataset.firstBackground = getComputedStyle(
            document.body,
          ).backgroundColor;
        },
        { once: true },
      );
    });
    await page.goto("/");
    await expect(page.locator("body")).toHaveAttribute(
      "data-first-theme",
      "editorial",
    );
    await expect(page.locator("body")).toHaveAttribute(
      "data-first-background",
      "rgb(244, 241, 234)",
    );
  });

  test("rebuild stays bounded and preserves section position", async ({
    page,
  }, info) => {
    test.skip(info.project.name !== "desktop-chromium");
    await page.goto("/");
    await expect(page.locator("[data-motion-ready]")).toBeVisible();
    const html = page.locator("html");
    const baseline = await html.getAttribute("data-triggers");
    const cdp = await page.context().newCDPSession(page);
    const section = page.locator("#projects");
    await section.scrollIntoViewIfNeeded();
    const original = (await section.boundingBox())!.y;
    await picker(page).click();
    await expect(page.getByRole("radio", { name: /Cinematic/ })).toBeFocused();
    async function choose(id: (typeof THEME_IDS)[number]) {
      await page.locator(`input[name=theme][value=${id}]`).press("Space");
      await expect(html).toHaveAttribute("data-theme", id);
      await expect
        .poll(() =>
          page
            .locator(".theme-fade")
            .evaluate((node) => getComputedStyle(node).opacity),
        )
        .toBe("0");
      await expect(page.locator(".pin-spacer")).toHaveCount(4);
      expect(await page.locator(".custom-cursor").count()).toBeLessThanOrEqual(
        1,
      );
    }
    await cdp.send("HeapProfiler.collectGarbage");
    const { usedSize: before } = await cdp.send("Runtime.getHeapUsage");
    for (const id of [
      ...THEME_IDS.slice(1),
      ...THEME_IDS.slice(1, -1),
      "cinematic",
    ] as const)
      await choose(id);
    await page.keyboard.press("Escape");
    await expect(html).toHaveAttribute("data-triggers", baseline!);
    expect(Math.abs((await section.boundingBox())!.y - original)).toBeLessThan(
      120,
    );
    const y = await page.evaluate(() => scrollY);
    await page.mouse.move(700, 500);
    await page.mouse.wheel(0, 650);
    await expect
      .poll(() => page.evaluate(() => scrollY))
      .toBeGreaterThan(y + 80);
    await cdp.send("HeapProfiler.collectGarbage");
    const { usedSize: after } = await cdp.send("Runtime.getHeapUsage");
    info.annotations.push({
      type: "rebuild",
      description: `${baseline} → ${await html.getAttribute("data-triggers")} triggers; heap Δ ${after - before} B`,
    });
    expect(after - before).toBeLessThan(5_000_000);
  });
});

test("OS reduced motion keeps the picker available and no pins", async ({
  page,
}, info) => {
  test.skip(!info.project.name.startsWith("reduced-motion"));
  await page.goto("/");
  await picker(page).click();
  await expect(page.getByRole("radio", { name: "Full" })).toBeDisabled();
  await expect(page.locator(".pin-spacer")).toHaveCount(0);
  await expect(page.locator(".custom-cursor")).toHaveCount(0);
});

test.describe("theme visual checks", () => {
  test.use({ reducedMotion: "reduce" });

  test("@visual themed home, about, gallery and 404", async ({
    page,
    theme,
  }, info) => {
    test.skip(
      theme === "cinematic" ||
        !/^(desktop|mobile)-chromium@/.test(info.project.name),
    );
    await page.clock.setFixedTime(new Date("2026-11-30T12:00:00Z"));
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    for (const name of ["home", "about", "gallery"]) {
      if (name === "about") {
        await page.addStyleTag({ content: ".topbar { visibility: hidden; }" });
      }
      const section = page.locator("#" + name);
      await section.scrollIntoViewIfNeeded();
      await section.locator("img").evaluateAll(async (images) => {
        await Promise.all(
          images.map(async (image) => {
            const img = image as HTMLImageElement;
            img.loading = "eager";
            await img.decode();
          }),
        );
      });
      await expect(section).toHaveScreenshot(`${theme}-${name}.png`, {
        animations: "disabled",
        maxDiffPixelRatio: 0.02,
      });
    }
    await page.goto("/missing-frame");
    await page.evaluate(() => document.fonts.ready);
    await expect(page).toHaveScreenshot(`${theme}-missing-frame.png`, {
      animations: "disabled",
      maxDiffPixelRatio: 0.02,
    });
  });
});

test("route frames clear within the transition budget", async ({
  page,
  theme,
}, info) => {
  test.skip(!info.project.name.startsWith("desktop-chromium"));
  const { MOTION_PRESETS } = await import("../src/themes/presets");
  const sharp = (await import("sharp")).default;
  await page.goto("/");
  const row = page.locator(".project-row").first();
  await row.scrollIntoViewIfNeeded();
  const curtainColor = await page.locator("html").evaluate((html) => {
    const sample = document.createElement("span");
    sample.style.color = "var(--curtain-bg)";
    html.append(sample);
    const rgb = getComputedStyle(sample).color.match(/\d+/g)!.map(Number);
    sample.remove();
    return rgb;
  });
  const client = await page.context().newCDPSession(page);
  const frames: { data: string; time: number }[] = [];
  client.on("Page.screencastFrame", ({ data, metadata, sessionId }) => {
    frames.push({ data, time: (metadata.timestamp ?? 0) * 1000 });
    void client.send("Page.screencastFrameAck", { sessionId });
  });
  await page.evaluate(() => {
    // The compositor may deliver an older frame after the DOM mutation.
    // Mark the same paint as the destination, above the curtain, in two pixels
    // of the downscaled screencast. Exclude those pixels from the calculation.
    const marker = document.createElement("span");
    marker.style.cssText =
      "position:fixed;top:0;left:0;width:16px;height:16px;background:#16ff89;z-index:2147483647;pointer-events:none";
    marker.setAttribute("aria-hidden", "true");
    const measure = () => {
      const data = document.documentElement.dataset;
      const curtain = document.querySelector<HTMLElement>(".route-curtain")!;
      if (!curtain.hidden) data.wipeStart ??= String(Date.now());
      if (curtain.hidden && data.wipeStart) data.wipeEnd ??= String(Date.now());
      if (
        !data.wipeHeading &&
        document.querySelector("h1")?.textContent?.trim() === "The Open Frame"
      ) {
        data.wipeHeading = String(Date.now());
        document.body.append(marker);
      }
    };
    new MutationObserver(measure).observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["hidden"],
    });
  });
  await client.send("Page.startScreencast", {
    format: "png",
    maxWidth: 180,
    maxHeight: 114,
    everyNthFrame: 1,
  });
  try {
    await row.click();
    await expect(
      page.getByRole("heading", { name: "The Open Frame" }),
    ).toBeInViewport();
    await expect(page.locator(".route-curtain")).toBeHidden();
    await page.evaluate(
      () =>
        new Promise<void>((resolve) =>
          requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
        ),
    );
  } finally {
    await client.send("Page.stopScreencast");
  }
  const [start, end, heading] = await page
    .locator("html")
    .evaluate(({ dataset }) =>
      [dataset.wipeStart, dataset.wipeEnd, dataset.wipeHeading].map(Number),
    );
  expect(frames.length).toBeGreaterThan(5);
  expect([start, end, heading].every(Number.isFinite)).toBe(true);
  let max = 0;
  let arrived = 0;
  let worstFrame: Buffer | undefined;
  for (const frame of frames.filter(({ time }) => time <= end + 34)) {
    const png = Buffer.from(frame.data, "base64");
    const { data: pixels, info: image } = await sharp(png)
      .removeAlpha()
      .raw()
      .toBuffer({ resolveWithObject: true });
    const painted = [22, 255, 137].every(
      (channel, index) => Math.abs(channel - pixels[index]) <= 4,
    );
    if (!painted) continue;
    arrived++;
    let matching = 0;
    let total = 0;
    for (let y = 0; y < image.height; y++) {
      for (let x = 0; x < image.width; x++) {
        if (x < 3 && y < 3) continue;
        const index = (y * image.width + x) * 3;
        total++;
        if (
          curtainColor.every(
            (channel, offset) =>
              Math.abs(channel - pixels[index + offset]) <= 1,
          )
        )
          matching++;
      }
    }
    const coverage = matching / total;
    if (coverage > max) {
      max = coverage;
      worstFrame = png;
    }
  }
  expect(arrived).toBeGreaterThan(0);
  if (max > 0.9 && worstFrame) {
    await info.attach("dark-arrival-frame", {
      body: worstFrame,
      contentType: "image/png",
    });
  }
  const duration = Math.round(end - start);
  info.annotations.push({
    type: "curtain",
    description: `${duration} ms; arrival ${(max * 100).toFixed(1)}% background`,
  });
  expect(max).toBeLessThanOrEqual(0.9);
  const preset = MOTION_PRESETS[theme].route;
  expect(duration).toBeLessThanOrEqual((preset.out + preset.in) * 1000 + 100);
});
