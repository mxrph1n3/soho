/**
 * Downloads a premium hookah hero image (Unsplash License).
 * Run: node scripts/fetch-hero-hookah-image.mjs
 */
import { writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const outDir = join(__dirname, "..", "public", "images");

// Hookah on wooden table — warm lounge mood (Unsplash / BLXWuBBhI8A)
const SOURCE_URL =
  "https://images.unsplash.com/photo-1685345729575-7f059204c0cd?w=2400&q=85&auto=format&fit=crop";

const res = await fetch(SOURCE_URL);
if (!res.ok) {
  throw new Error(`Download failed: ${res.status} ${res.statusText}`);
}

const buffer = Buffer.from(await res.arrayBuffer());
writeFileSync(join(outDir, "hero-hookah-source.jpg"), buffer);

try {
  const sharp = (await import("sharp")).default;
  await sharp(buffer)
    .resize(2400, null, { withoutEnlargement: true, fit: "inside" })
    .webp({ quality: 85 })
    .toFile(join(outDir, "hero-hookah.webp"));
  console.log("Saved public/images/hero-hookah.webp");
} catch {
  writeFileSync(join(outDir, "hero-hookah.webp"), buffer);
  console.log("sharp not found — copied JPG as hero-hookah.webp fallback");
  console.log("Install sharp and re-run for proper WebP: npm i -D sharp");
}
