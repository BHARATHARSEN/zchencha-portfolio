import { readFileSync } from "node:fs";
import { gzipSync } from "node:zlib";

const manifest = (name) => JSON.parse(readFileSync(`.next/${name}.json`, "utf8"));
const app = manifest("app-build-manifest");
const build = manifest("build-manifest");

const gzipBytes = (files) =>
  [...new Set(files)].reduce(
    (sum, file) => sum + gzipSync(readFileSync(`.next/${file}`)).length,
    0,
  );

const bytes = gzipBytes([...app.pages["/page"], ...build.rootMainFiles]);
console.log(`First-load JS /: ${(bytes / 1000).toFixed(2)} kB gzip / 220 kB`);
if (bytes > 220_000) process.exitCode = 1;
