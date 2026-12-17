/** Writes src/config/imageSizes.json: public image path → [width, height]. */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const publicDir = path.join(root, "public");
const sizes = {};

const dirs = ["images", "fotos", "fotosTargetes", "fotosVino", "logo"];
for (const dir of dirs) {
  const files = fs.readdirSync(path.join(publicDir, dir), { recursive: true }).sort();
  for (const file of files) {
    if (!/\.(webp|jpe?g|png)$/i.test(file)) continue;
    const rel = `${dir}/${file}`;
    const meta = await sharp(path.join(publicDir, rel)).metadata();
    // EXIF orientations 5–8 are shown rotated by 90 degrees.
    const turned = (meta.orientation ?? 1) >= 5;
    sizes[`/${rel}`] = turned ? [meta.height, meta.width] : [meta.width, meta.height];
  }
}

fs.writeFileSync(path.join(root, "src/config/imageSizes.json"), `${JSON.stringify(sizes)}\n`);
console.log("image sizes", Object.keys(sizes).length);
