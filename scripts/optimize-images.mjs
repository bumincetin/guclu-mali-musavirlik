/**
 * One-off image preparation. Source photos live in `assets/source/` (not
 * served); optimized derivatives are written to `public/images/`.
 *
 *   npm run images
 *
 * - selma-cetin.jpg : portrait crop (4:5) from the podium photo, max 1200px
 * - ekip.jpg        : team photo, max 1200px wide
 * - og-fallback.jpg : 1200x630 social preview base
 */
import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const SRC = path.resolve("assets/source");
const OUT = path.resolve("public/images");
await mkdir(OUT, { recursive: true });

const q = { quality: 78, mozjpeg: true };

// Podium photo: 4032x3024. Keep Selma (left third) and the flags for context.
await sharp(path.join(SRC, "profileselma.jpg"))
  .rotate()
  .extract({ left: 520, top: 0, width: 2420, height: 3024 })
  .resize({ width: 1200, height: 1500, fit: "cover", position: "centre" })
  .jpeg(q)
  .toFile(path.join(OUT, "selma-cetin.jpg"));

// Tighter crop used in small avatar-like placements.
await sharp(path.join(SRC, "profileselma.jpg"))
  .rotate()
  .extract({ left: 700, top: 1000, width: 1700, height: 1700 })
  .resize({ width: 600, height: 600, fit: "cover" })
  .jpeg(q)
  .toFile(path.join(OUT, "selma-cetin-square.jpg"));

await sharp(path.join(SRC, "selmazeynepesra.jpg"))
  .rotate()
  .resize({ width: 1200, height: 1600, fit: "cover" })
  .jpeg(q)
  .toFile(path.join(OUT, "ekip.jpg"));

// Wide social preview base (the OG route draws text over it).
await sharp(path.join(SRC, "profileselma.jpg"))
  .rotate()
  .resize({ width: 1200, height: 630, fit: "cover", position: "left" })
  .jpeg({ quality: 70, mozjpeg: true })
  .toFile(path.join(OUT, "og-fallback.jpg"));

console.log("Images written to public/images/");
