import { test as base } from "@playwright/test";
import { DEFAULT_THEME, type ThemeId } from "../src/themes/registry";

export const test = base.extend<{ theme: ThemeId }>({
  theme: [DEFAULT_THEME, { option: true }],
  page: async ({ page, theme }, run) => {
    await page.addInitScript((initial) => {
      try {
        if (!localStorage.getItem("zc-theme"))
          localStorage.setItem("zc-theme", initial);
      } catch {}
    }, theme);
    await run(page);
  },
});

export { expect } from "@playwright/test";
