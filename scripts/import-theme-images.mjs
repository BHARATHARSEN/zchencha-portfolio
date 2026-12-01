import { execFileSync } from "node:child_process";
import { mkdir, readdir, writeFile } from "node:fs/promises";
import { homedir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const input = resolve(process.argv[2] ?? join(homedir(), "Documents/Generated Images/Portfolio Prompt Pack/outputs"));
const themes = {
  CIN: "cinematic", EDI: "editorial", NEO: "neon", FLM: "film", BRU: "brutalist", AUR: "aurora",
};
const slots = { HERO: "hero", ABOUT: "about", G1: "gallery-1", G2: "gallery-2", G3: "gallery-3", G4: "gallery-4", OG: "og" };

let files;
try {
  files = await readdir(input);
} catch (error) {
  if (error.code !== "ENOENT") throw error;
  console.log(`Image source folder is absent: ${input}`);
  process.exit(0);
}

const selected = new Map();
for (const file of files.sort()) {
  const match = /^(CIN|EDI|NEO|FLM|BRU|AUR)-(HERO|ABOUT|G[1-4]|OG)_v(\d+)\.png$/i.exec(file);
  if (!match) continue;
  const [, rawTheme, rawSlot, rawVersion] = match;
  const theme = rawTheme.toUpperCase();
  const slot = rawSlot.toUpperCase();
  const id = `${theme}-${slot}`;
  const version = Number(rawVersion);
  if ((selected.get(id)?.version ?? -1) < version) {
    selected.set(id, { version, file, theme: themes[theme], slot: slots[slot] });
  }
}
if (!selected.size) process.exit(0);

const sharp = await import("sharp").then(({ default: sharp }) => sharp, (error) => {
  if (error.code !== "ERR_MODULE_NOT_FOUND" || process.platform !== "darwin") throw error;
  return null;
});
const generated = {};
for (const [id, { file, theme, slot }] of [...selected].sort()) {
  const extension = sharp ? "webp" : "jpg";
  const url = `/images/themes/${theme}/${slot}.${extension}`;
  const output = join(root, "public", url);
  const source = join(input, file);
  await mkdir(dirname(output), { recursive: true });
  if (sharp) {
    await sharp(source).rotate().resize(2400, 2400, { fit: "inside", withoutEnlargement: true })
      .webp({ quality: 82 }).toFile(output);
  } else {
    execFileSync("sips", ["-s", "format", "jpeg", "-s", "formatOptions", "82", "-Z", "2400", source, "--out", output]);
  }
  generated[id] = url;
}
await writeFile(join(root, "src/data/theme-images.generated.json"), JSON.stringify(generated, null, 2) + "\n");
console.log(`Imported ${Object.keys(generated).length} image slots.`);
