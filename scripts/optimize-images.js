/* Image optimization script using sharp (ESM)
 * Generates WebP variants at multiple widths for snapshots
 */

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import sharp from "sharp";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const SRC_DIR = path.join(__dirname, "..", "src", "Snapshots");
const OUT_DIR = path.join(__dirname, "..", "public", "images");
const widths = [480, 768, 1200];

async function ensureDir(dir) {
  await fs.promises.mkdir(dir, { recursive: true });
}

function basenameNoExt(filename) {
  return filename.replace(/\.[^.]+$/, "");
}

async function processImage(file) {
  const srcPath = path.join(SRC_DIR, file);
  const base = basenameNoExt(file);

  for (const w of widths) {
    const outPath = path.join(OUT_DIR, `${base}-${w}.webp`);
    await sharp(srcPath)
      .resize({ width: w, withoutEnlargement: true })
      .webp({ quality: 80 })
      .toFile(outPath);
    console.log("Generated:", outPath);
  }
}

async function main() {
  await ensureDir(OUT_DIR);
  const files = await fs.promises.readdir(SRC_DIR);
  const images = files.filter((f) => /\.(png|jpg|jpeg)$/i.test(f));
  for (const file of images) {
    try {
      await processImage(file);
    } catch (e) {
      console.error("Error processing", file, e.message);
    }
  }
  console.log("Done.");
}

main();
