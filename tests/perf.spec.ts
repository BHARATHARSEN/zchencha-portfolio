import { test, expect } from "./fixtures";

test("@perf wheel frame time and layout stability", async ({ page, theme }, info) => {
  test.skip(!info.project.name.startsWith("desktop-chromium"));
  await page.addInitScript(() => {
    let shifts = 0;
    let tasks = 0;
    const frames: number[] = [];
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries() as (PerformanceEntry & {
        hadRecentInput: boolean;
        value: number;
      })[]) {
        if (!entry.hadRecentInput) shifts += entry.value;
      }
    }).observe({ type: "layout-shift", buffered: true });
    new PerformanceObserver((list) => {
      tasks += list.getEntries().filter(({ duration }) => duration > 50).length;
    }).observe({ type: "longtask" });
    Object.assign(window, {
      zcPerf: {
        sample: () => {
          frames.length = 0;
          tasks = 0;
          const start = performance.now();
          let last = start;
          const sample = (time: number) => {
            if (time > last) frames.push(time - last);
            last = time;
            if (time - start < 6000) requestAnimationFrame(sample);
          };
          requestAnimationFrame(sample);
        },
        measure: () => ({ shifts, tasks, frames: [...frames] }),
      },
    });
  });
  type Metrics = {
    sample: () => void;
    measure: () => { shifts: number; tasks: number; frames: number[] };
  };
  const measure = () =>
    page.evaluate(() =>
      (window as unknown as { zcPerf: Metrics }).zcPerf.measure(),
    );
  await page.goto("/");
  await expect(page.locator("[data-motion-ready]")).toBeVisible();
  await expect(
    page.getByRole("button", { name: /Change site theme/ }),
  ).toBeVisible();
  const load = (await measure()).shifts;
  await page.mouse.move(720, 500);
  await page.evaluate(() =>
    (window as unknown as { zcPerf: Metrics }).zcPerf.sample(),
  );
  for (let step = 0; step < 120; step++) {
    const start = Date.now();
    await page.mouse.wheel(0, 120);
    await new Promise((resolve) =>
      setTimeout(resolve, Math.max(0, 50 - (Date.now() - start))),
    );
  }
  const { frames, tasks } = await measure();
  expect(frames.length).toBeGreaterThan(60);
  const p95 = frames.sort((a, b) => a - b)[Math.floor(frames.length * 0.95)];
  const beforeSwitch = (await measure()).shifts;
  await page.getByRole("button", { name: /Change site theme/ }).click();
  const next = theme === "editorial" ? "aurora" : "editorial";
  await page.locator(`input[name=theme][value=${next}]`).press("Space");
  await expect(page.locator("html")).toHaveAttribute("data-theme", next);
  await expect
    .poll(() =>
      page
        .locator(".theme-fade")
        .evaluate((node) => getComputedStyle(node).opacity),
    )
    .toBe("0");
  const switched = (await measure()).shifts - beforeSwitch;
  info.annotations.push({
    type: "performance",
    description: `p95 ${p95.toFixed(2)} ms; ${tasks} long tasks; CLS ${load.toFixed(4)} / ${switched.toFixed(4)}`,
  });
  expect(p95).toBeLessThanOrEqual(theme === "cinematic" ? 20 : 28);
  if (theme === "cinematic") expect(tasks).toBeLessThanOrEqual(2);
  expect(load).toBeLessThan(0.02);
  expect(switched).toBeLessThan(0.02);
});
