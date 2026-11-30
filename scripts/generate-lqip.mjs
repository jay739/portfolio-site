/**
 * Generate 24px blur placeholders for the static images the site renders.
 *
 * Writes src/data/lqip.json, a map of public path to a base64 data URI, which
 * components pass to next/image as blurDataURL. Checked in so the build never
 * has to run sharp, and so the placeholders are identical across machines.
 *
 * Images under public/images/gallery are deliberately skipped: those are
 * generated at runtime and live on a bind mount, so their placeholder belongs
 * in the gallery manifest rather than here.
 *
 * Run with: node scripts/generate-lqip.mjs
 */
import { readdir, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const DIRS = ["public/images/projects", "public/images/profile"];
const OUT = "src/data/lqip.json";
const EXT = /\.(png|jpe?g|webp|avif)$/i;

const map = {};
for (const dir of DIRS) {
  let entries = [];
  try {
    entries = await readdir(dir);
  } catch {
    console.warn(`skipped missing ${dir}`);
    continue;
  }
  for (const name of entries.filter((f) => EXT.test(f))) {
    const file = path.join(dir, name);
    const buf = await sharp(file)
      .resize(24, 24, { fit: "inside" })
      .webp({ quality: 40 })
      .toBuffer();
    map[`/${path.relative("public", file).split(path.sep).join("/")}`] =
      `data:image/webp;base64,${buf.toString("base64")}`;
  }
}

await mkdir(path.dirname(OUT), { recursive: true });
const sorted = Object.fromEntries(Object.entries(map).sort());
await writeFile(OUT, `${JSON.stringify(sorted, null, 2)}\n`, "utf8");

const bytes = Object.values(sorted).reduce((n, v) => n + v.length, 0);
console.log(
  `wrote ${OUT}: ${Object.keys(sorted).length} placeholders, ${(bytes / 1024).toFixed(1)} KB total`,
);
