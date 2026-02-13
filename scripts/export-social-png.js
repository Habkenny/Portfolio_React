/* Export social share images from SVG to PNG (ESM)
 * og-image: 1200x630, twitter-image: 1200x600, profile: 512x512
 */
import path from "path";
import fs from "fs";
import sharp from "sharp";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PUBLIC_DIR = path.join(__dirname, "..", "public");

async function exportPng(inputSvg, outputPng, width, height) {
  const inputPath = path.join(PUBLIC_DIR, inputSvg);
  const outputPath = path.join(PUBLIC_DIR, outputPng);
  if (!fs.existsSync(inputPath)) {
    console.error("Missing input SVG:", inputPath);
    return;
  }
  await sharp(inputPath)
    .resize(width, height, { fit: "cover" })
    .png({ quality: 90 })
    .toFile(outputPath);
  console.log("Exported:", outputPath);
}

async function main() {
  await exportPng("og-image.svg", "og-image.png", 1200, 630);
  await exportPng("twitter-image.svg", "twitter-image.png", 1200, 600);
  await exportPng("profile.svg", "profile.png", 512, 512);
  console.log("All social images exported.");
}

main();
