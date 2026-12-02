import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const cli = fileURLToPath(new URL("../node_modules/@playwright/test/cli.js", import.meta.url));
const args = process.argv.slice(2);

function run(...options) {
  return spawnSync(
    process.execPath,
    [cli, "test", "--config=playwright.themes.config.ts", ...args, ...options],
    { stdio: "inherit" },
  ).status === 0;
}

// Frame timings must reflect one browser rather than competing Playwright workers.
const performancePassed = run("--grep", "@perf", "--workers=1");
const behaviorPassed = run("--grep-invert", "@visual|@perf");
if (!behaviorPassed || !performancePassed) process.exitCode = 1;
