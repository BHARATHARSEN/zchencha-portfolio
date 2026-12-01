import { test, expect } from "./fixtures";
import { navLinks, projects } from "../src/data/site";
for (const route of ["/", ...projects.map((p) => p.href)]) {
  test("@smoke route " + route, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (
        m.type() === "error" ||
        (/hydrat/i.test(m.text()) && m.type() === "warning")
      )
        errors.push(m.text());
    });
    page.on("response", (r) => {
      if (r.status() >= 400) errors.push(r.url());
    });
    page.on("requestfailed", (r) => errors.push(r.url()));
    expect((await page.goto(route))?.status()).toBe(200);
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page).toHaveTitle(/zchencha/);
    for (const meta of ["meta[name=description]", 'meta[property="og:title"]'])
      await expect(page.locator(meta)).toHaveAttribute("content", /.+/);
    if (route === "/") {
      for (const id of ["#home", ...navLinks.map(([, hash]) => hash)]) {
        const section = page.locator(id);
        await section.scrollIntoViewIfNeeded();
        await expect(section).toBeVisible();
      }
    }
    for (const img of await page.locator("main img").all()) {
      await img.scrollIntoViewIfNeeded();
      await expect(img).toHaveAttribute("alt", /.+/);
      await expect
        .poll(() => img.evaluate((el) => (el as HTMLImageElement).naturalWidth))
        .toBeGreaterThan(0);
    }
    expect(errors).toEqual([]);
  });
}
test("@smoke custom 404", async ({ page }) => {
  expect((await page.goto("/missing-frame"))?.status()).toBe(404);
  await expect(page).toHaveTitle(/Out of frame/);
  await expect(
    page.getByRole("heading", { name: "Out of frame." }),
  ).toBeVisible();
});

test("@smoke unknown work slug uses the 404", async ({ page }) => {
  expect((await page.goto("/work/unknown-sample"))?.status()).toBe(404);
  await expect(page).toHaveTitle(/Out of frame/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Out of frame.",
  );
});

test("@smoke static navigation works without JavaScript", async ({
  browser,
  baseURL,
}) => {
  const page = await browser.newPage({ javaScriptEnabled: false, baseURL });
  try {
    await page.goto("/");
    await expect(page.locator(".intro-curtain")).toBeHidden();
    await expect(page.locator(".route-curtain")).toBeHidden();
    await page.locator(".project-row").first().click();
    await expect(page).toHaveURL(projects[0].href);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      projects[0].name,
    );
  } finally {
    await page.close();
  }
});
