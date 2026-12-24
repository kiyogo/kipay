import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

/**
 * Usage:
 *   node scripts/apply-ai-image.mjs <key> <sourceImagePath>
 *
 * Optimizes an AI-generated image into:
 *   - public/images/<key>.jpg (max width 1400px, mozjpeg q92, 4:4:4)
 *   - public/images/opt/<key>-640w.{avif,webp}
 *   - public/images/opt/<key>-1280w.{avif,webp}
 * Measures highlight warmth (hiWarm) to catch unwanted yellow casts,
 * and updates src/data/imageManifest.json.
 */
const [, , key, srcPath] = process.argv;
if (!key || !srcPath) {
  console.error('Usage: node scripts/apply-ai-image.mjs <key> <sourceImagePath>');
  process.exit(1);
}
if (!fs.existsSync(srcPath)) {
  console.error(`Source file not found: ${srcPath}`);
  process.exit(1);
}

const outDir = 'public/images';
const optDir = 'public/images/opt';
const manifestPath = 'src/data/imageManifest.json';
fs.mkdirSync(outDir, { recursive: true });
fs.mkdirSync(optDir, { recursive: true });

const dstJpg = path.join(outDir, `${key}.jpg`);
const srcMeta = await sharp(srcPath).metadata();
const masterW = Math.min(1400, srcMeta.width || 1400);

await sharp(srcPath)
  .rotate()
  .resize({ width: masterW, withoutEnlargement: true })
  .jpeg({ quality: 92, mozjpeg: true, chromaSubsampling: '4:4:4' })
  .toFile(dstJpg);

const meta = await sharp(dstJpg).metadata();
for (const w of [640, 1280]) {
  const tw = Math.min(w, meta.width || w);
  await sharp(dstJpg)
    .resize({ width: tw, withoutEnlargement: true })
    .avif({ quality: 62, effort: 4 })
    .toFile(path.join(optDir, `${key}-${w}w.avif`));
  await sharp(dstJpg)
    .resize({ width: tw, withoutEnlargement: true })
    .webp({ quality: 84, effort: 4 })
    .toFile(path.join(optDir, `${key}-${w}w.webp`));
}

// Measure highlight neutral white balance check
const { data } = await sharp(dstJpg)
  .resize(200, 200, { fit: 'inside' })
  .removeAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });

let hiR = 0, hiG = 0, hiB = 0, hiN = 0;
for (let i = 0; i < data.length; i += 3) {
  const r = data[i], g = data[i + 1], b = data[i + 2];
  const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  const maxC = Math.max(r, g, b);
  const sat = (maxC - Math.min(r, g, b)) / Math.max(1, maxC);
  if (lum >= 180 && lum <= 249 && sat < 0.28) {
    hiR += r;
    hiG += g;
    hiB += b;
    hiN++;
  }
}
const hiWarm = hiN > 25 ? (hiR / hiN + hiG / hiN) / 2 - hiB / hiN : null;

const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
manifest[key] = {
  width: meta.width,
  height: meta.height,
  fallback: `/images/opt/${key}-1280w.webp`,
  avifSrcSet: `/images/opt/${key}-640w.avif 640w, /images/opt/${key}-1280w.avif 1280w`,
  webpSrcSet: `/images/opt/${key}-640w.webp 640w, /images/opt/${key}-1280w.webp 1280w`,
};
fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n');

const wbStatus = hiWarm === null ? 'n/a' : `${hiWarm.toFixed(1)} (${Math.abs(hiWarm) <= 8 ? 'NEUTRAL OK' : 'CHECK CAST'})`;
console.log(`APPLIED ${key}: ${meta.width}x${meta.height} | hiWarm=${wbStatus}`);
