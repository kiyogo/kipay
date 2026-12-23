import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const SRC_SHOWCASE = '/tmp/kipay-showcase-shots';
const SRC_DEV_SHOTS = '/home/ngson/.gemini/antigravity/brain/fdb88ae9-d0b8-497e-923d-c9ba8b219ca8/browser_sandbox/screenshots';
const OUT_DIR = 'public/images/screens';
fs.mkdirSync(OUT_DIR, { recursive: true });

async function exportScreen(id, inputPath, extractOpts, widths = [640, 1280]) {
  const meta = await sharp(inputPath).metadata();
  const region = extractOpts
    ? extractOpts(meta.width, meta.height)
    : { left: 0, top: 0, width: meta.width, height: meta.height };

  const buf = await sharp(inputPath).extract(region).png().toBuffer();
  const outMeta = await sharp(buf).metadata();

  const avifParts = [];
  const webpParts = [];
  for (const w of widths) {
    const targetW = Math.min(w, outMeta.width);
    const avifFile = path.join(OUT_DIR, `${id}-${w}w.avif`);
    const webpFile = path.join(OUT_DIR, `${id}-${w}w.webp`);
    await sharp(buf).resize({ width: targetW, withoutEnlargement: true }).avif({ quality: 72, effort: 3 }).toFile(avifFile);
    await sharp(buf).resize({ width: targetW, withoutEnlargement: true }).webp({ quality: 90, effort: 4 }).toFile(webpFile);
    avifParts.push(`/images/screens/${id}-${w}w.avif ${w}w`);
    webpParts.push(`/images/screens/${id}-${w}w.webp ${w}w`);
  }

  console.log(`Exported ${id} (${outMeta.width}x${outMeta.height})`);
  return {
    width: outMeta.width,
    height: outMeta.height,
    fallback: `/images/screens/${id}-${widths[widths.length - 1]}w.webp`,
    avifSrcSet: avifParts.join(', '),
    webpSrcSet: webpParts.join(', '),
  };
}

async function main() {
  const manifestPath = 'src/data/imageManifest.json';
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));

  // 1-7: Full desktop real KiPay screens (trimmed of right scrollbar)
  manifest['ui-dashboard'] = await exportScreen('ui-dashboard', `${SRC_SHOWCASE}/dashboard.png`, (w, h) => ({ left: 0, top: 0, width: w - 34, height: h }));
  manifest['ui-cafe'] = await exportScreen('ui-cafe', `${SRC_SHOWCASE}/cafe.png`, (w, h) => ({ left: 0, top: 0, width: w - 34, height: h }));
  manifest['ui-restaurant'] = await exportScreen('ui-restaurant', `${SRC_SHOWCASE}/restaurant.png`, (w, h) => ({ left: 0, top: 0, width: w - 34, height: h }));
  manifest['ui-fashion'] = await exportScreen('ui-fashion', `${SRC_SHOWCASE}/fashion.png`, (w, h) => ({ left: 0, top: 0, width: w - 34, height: h }));
  manifest['ui-hotel'] = await exportScreen('ui-hotel', `${SRC_SHOWCASE}/hotel.png`, (w, h) => ({ left: 0, top: 0, width: w - 34, height: h }));
  manifest['ui-ecommerce'] = await exportScreen('ui-ecommerce', `${SRC_SHOWCASE}/ecommerce.png`, (w, h) => ({ left: 0, top: 0, width: w - 34, height: h }));

  // 8-9: Tight isolated cards (VietQR card + Green Paid Success card) — clean standalone cards without page outer gray margin
  manifest['ui-cafe-qr'] = await exportScreen(
    'ui-cafe-qr',
    `${SRC_SHOWCASE}/cafe.png`,
    (w, h) => ({
      left: Math.floor(w * 0.415),
      top: Math.floor(h * 0.105),
      width: Math.floor(w * 0.49),
      height: Math.floor(h * 0.835),
    }),
    [480, 960],
  );

  manifest['ui-paid-card'] = await exportScreen(
    'ui-paid-card',
    `${SRC_SHOWCASE}/paid.png`,
    (w, h) => ({
      left: Math.floor(w * 0.415),
      top: Math.floor(h * 0.105),
      width: Math.floor(w * 0.49),
      height: Math.floor(h * 0.68),
    }),
    [480, 960],
  );

  // 10-11: Crisp mobile phone screens (Kiyo Coffee QR + Bếp Phố MB Bank)
  manifest['ui-cafe-mobile'] = await exportScreen(
    'ui-cafe-mobile',
    `${SRC_SHOWCASE}/mobile-cafe.png`,
    (w, h) => ({ left: 0, top: 0, width: w - 30, height: h }),
    [400, 750],
  );

  manifest['ui-restaurant-mobile'] = await exportScreen(
    'ui-restaurant-mobile',
    `${SRC_SHOWCASE}/mobile-restaurant.png`,
    (w, h) => ({ left: 0, top: 0, width: w - 30, height: h }),
    [400, 750],
  );

  // 12-13: Real KiPay /developer API v1 & /lookup search screens
  manifest['ui-api'] = await exportScreen(
    'ui-api',
    `${SRC_DEV_SHOTS}/step_10_shot_1.png`,
    (w, h) => ({ left: 0, top: 0, width: w - 12, height: Math.floor(h * 0.86) }),
  );

  manifest['ui-lookup'] = await exportScreen(
    'ui-lookup',
    `${SRC_DEV_SHOTS}/step_22_shot_1.png`,
    (w, h) => ({
      left: Math.floor(w * 0.10),
      top: Math.floor(h * 0.11),
      width: Math.floor(w * 0.80),
      height: Math.floor(h * 0.34),
    }),
    [640, 1024],
  );

  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2));
  console.log('ALL 12 STANDALONE KIPAY UI SCREEN ASSETS EXPORTED!');
}

main().catch((e) => { console.error(e); process.exit(1); });
