import { DEFAULT_THEME, THEME_IDS, type ThemeId } from "./src/themes/registry";
import { defineConfig, devices, type PlaywrightTestOptions, type Project } from "@playwright/test";

const deviceProjects: Project<PlaywrightTestOptions & { theme?: ThemeId }>[] = [
    {
      name: "desktop-chromium",
      use: {
        ...devices["Desktop Chrome"],
        viewport: { width: 1440, height: 900 },
      },
    },
    {
      name: "desktop-webkit",
      use: {
        ...devices["Desktop Safari"],
        viewport: { width: 1440, height: 900 },
      },
    },
    { name: "mobile-chromium", use: { ...devices["Pixel 7"] } },
    { name: "mobile-webkit", use: { ...devices["iPhone 14"] } },
    {
      name: "reduced-motion",
      use: {
        ...devices["Desktop Chrome"],
        viewport: { width: 1440, height: 900 },
        reducedMotion: "reduce",
      },
    },
  ];

const projects = deviceProjects.flatMap((device) => THEME_IDS.map((theme) => ({
  ...device,
  name: theme === DEFAULT_THEME ? device.name : `${device.name}@${theme}`,
  use: { ...device.use, theme },
})));

export default defineConfig({
  testDir: "./tests",
  retries: 0,
  workers: 3,
  reporter: "list",
  use: { baseURL: "http://localhost:3100", trace: "on-first-retry" },
  projects: process.argv.some((arg) => arg === "--project" || arg.startsWith("--project="))
    ? projects
    : projects.filter(({ name }) => !name?.includes("@")),
  webServer: {
    command: "npm run build && npm run start -- -p 3100",
    url: "http://localhost:3100",
    reuseExistingServer: !process.env.CI,
    timeout: 180_000,
  },
});
