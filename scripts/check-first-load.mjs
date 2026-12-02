import { readFileSync } from "node:fs";
import { gzipSync } from "node:zlib";
import { transform } from "lightningcss";

function manifest(name) {
  return JSON.parse(readFileSync(`.next/${name}.json`, "utf8"));
}

function gzipBytes(files) {
  return [...new Set(files)]
    .filter((file) => file.endsWith(".js"))
    .reduce((sum, file) => sum + gzipSync(readFileSync(`.next/${file}`)).length, 0);
}

const app = manifest("app-build-manifest");
const build = manifest("build-manifest");
const dynamic = manifest("react-loadable-manifest");
const startup = new Set([...app.pages["/page"], ...build.rootMainFiles]);
const baseline = 212_744;
const bytes = gzipBytes(startup);
const kb = (bytes) => (bytes / 1000).toFixed(2);

console.log(`First-load JS /: ${kb(bytes)} kB gzip / 220 kB (baseline ${kb(baseline)}, delta ${kb(bytes - baseline)} kB)`);
if (bytes > 220_000 || bytes - baseline > 4_000) process.exitCode = 1;

function lazyFiles(key) {
  if (!dynamic[key]) throw new Error(`Build manifest is missing ${key}`);
  return dynamic[key].files.filter((file) => !startup.has(file));
}

const sharedMotion = lazyFiles("themes/load-motion.ts -> @/components/motion/variants/alternate");
const graphics = { neon: "neon-glitch", film: "film-gate", aurora: "aurora-field" };
for (const theme of ["editorial", "neon", "film", "brutalist", "aurora"]) {
  const filename = `src/themes/css/${theme}.css`;
  const { code } = transform({ filename, code: readFileSync(filename), minify: true });
  const graphic = graphics[theme]
    ? lazyFiles(`themes/graphics/index.tsx -> ./${graphics[theme]}`)
    : [];
  const scramble = theme === "neon"
    ? lazyFiles("components/motion/variants/alternate.ts -> ./neon-scramble")
    : [];
  const lazyBytes = gzipBytes([...sharedMotion, ...graphic, ...scramble]);

  console.log(`${theme}: CSS ${kb(code.length)} / 14 kB, graphics ${kb(gzipBytes(graphic))} kB gzip, lazy JS ${kb(lazyBytes)} / 35 kB gzip`);
  if (code.length > 14_000 || lazyBytes > 35_000) process.exitCode = 1;
}
