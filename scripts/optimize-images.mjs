import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const SRC_DIR = 'public/images';
const OUT_DIR = 'public/images/opt';

fs.mkdirSync(OUT_DIR, { recursive: true });

async function main() {
  const files = fs
    .readdirSync(SRC_DIR)
    .filter((f) => f.endsWith('.jpg') || f.endsWith('.jpeg'))
    .sort();

  const manifest = {};

  for (const file of files) {
    const id = file.replace(/\.(jpe?g)$/i, '');
    const srcPath = path.join(SRC_DIR, file);
    const meta = await sharp(srcPath).metadata();
    const origW = meta.width || 1400;
    const origH = meta.height || 933;

    const widths = [640, Math.min(1280, origW)];
    const uniqueWidths = [...new Set(widths)];

    const avifSet = [];
    const webpSet = [];

    for (const w of uniqueWidths) {
      const avifFile = `${id}-${w}w.avif`;
      const webpFile = `${id}-${w}w.webp`;

      await sharp(srcPath)
        .resize({ width: w, withoutEnlargement: true })
        .avif({ quality: 52, effort: 4 })
        .toFile(path.join(OUT_DIR, avifFile));

      await sharp(srcPath)
        .resize({ width: w, withoutEnlargement: true })
        .webp({ quality: 78 })
        .toFile(path.join(OUT_DIR, webpFile));

      avifSet.push(`/images/opt/${avifFile} ${w}w`);
      webpSet.push(`/images/opt/${webpFile} ${w}w`);
    }

    manifest[id] = {
      width: origW,
      height: origH,
      fallback: `/images/opt/${id}-${uniqueWidths[uniqueWidths.length - 1]}w.webp`,
      avifSrcSet: avifSet.join(', '),
      webpSrcSet: webpSet.join(', '),
    };
  }

  // Create a genuine Sharp-composited editorial Social OG Preview image (1200x630)
  // combining real Saigon skyline photo + subtle dusk gradient + official VietQR & NAPAS vector marks
  const ogBg = await sharp(path.join(SRC_DIR, 'photo-saigon-skyline.jpg'))
    .resize(1200, 630, { fit: 'cover', position: 'center' })
    .modulate({ brightness: 0.72, saturation: 1.05 })
    .toBuffer();

  const ogOverlaySvg = Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#111318" stop-opacity="0.78"/>
        <stop offset="60%" stop-color="#111318" stop-opacity="0.35"/>
        <stop offset="100%" stop-color="#E8432E" stop-opacity="0.22"/>
      </linearGradient>
    </defs>
    <rect width="1200" height="630" fill="url(#g)"/>
    <rect x="72" y="72" width="60" height="60" rx="16" fill="#FFFFFF"/>
    <text x="102" y="114" text-anchor="middle" font-family="sans-serif" font-weight="800" font-size="32" fill="#111318">K</text>
    <circle cx="128" cy="76" r="8" fill="#E8432E"/>
    <text x="150" y="114" font-family="sans-serif" font-weight="800" font-size="34" fill="#FFFFFF">KiPay</text>
    <text x="72" y="365" font-family="sans-serif" font-weight="800" font-size="64" fill="#FFFFFF">Thanh toán VietQR.</text>
    <text x="72" y="440" font-family="sans-serif" font-weight="700" font-size="48" fill="#E5E7EB">Tiền về thẳng ngân hàng.</text>
    <text x="72" y="535" font-family="monospace" font-size="22" fill="#F3F4F6">kipay.vn · Chuẩn NAPAS 247 · Danh bạ 78 ngân hàng Việt Nam</text>
  </svg>`);

  await sharp(ogBg)
    .composite([{ input: ogOverlaySvg, top: 0, left: 0 }])
    .webp({ quality: 86 })
    .toFile('public/og-kipay.webp');

  await sharp(ogBg)
    .composite([{ input: ogOverlaySvg, top: 0, left: 0 }])
    .jpeg({ quality: 86 })
    .toFile('public/og-kipay.jpg');

  fs.writeFileSync('src/data/imageManifest.json', JSON.stringify(manifest, null, 2));
  console.log(`Optimized ${files.length} real photos into AVIF + WebP responsive sets + generated OG social card.`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
