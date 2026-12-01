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

const dynamic = manifest("react-loadable-manifest");
const graphics = Object.entries(dynamic).filter(([key]) => key.startsWith("themes/graphics/index.tsx -> "));
for (const [key, { files }] of graphics) {
  const name = key.split("./").at(-1);
  const size = gzipBytes(files.filter((file) => file.endsWith(".js")));
  console.log(`Graphics ${name}: ${(size / 1000).toFixed(2)} kB gzip / 35 kB`);
  if (size > 35_000) process.exitCode = 1;
}
