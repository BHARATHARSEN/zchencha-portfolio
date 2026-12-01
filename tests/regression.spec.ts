import { expect, test } from '@playwright/test';

test('BUG-1 @regression desktop wheel scroll moves the page', async ({ page, browserName }) => {
  test.skip(browserName !== 'chromium' || (await page.evaluate(() => matchMedia('(max-width: 1023px)').matches)));
  await page.goto('/');
  await page.mouse.wheel(0, 2400);
  await expect.poll(() => page.evaluate(() => window.scrollY), { timeout: 4_000 }).toBeGreaterThan(1000);
});

test('BUG-4 @regression no interactive link points to a placeholder', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('a[href="#"]')).toHaveCount(0);
});
