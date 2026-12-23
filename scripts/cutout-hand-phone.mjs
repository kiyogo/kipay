import fs from 'node:fs';
import sharp from 'sharp';

async function main() {
  const src = 'public/images/art-v5-phone-brown.jpg';
  const { data, info } = await sharp(src).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const W = info.width;
  const H = info.height;

  // Estimate vertical studio backdrop gradient per row from left/right border strips (x < 40 and x > W - 40)
  const bgR = new Float32Array(H);
  const bgG = new Float32Array(H);
  const bgB = new Float32Array(H);
  for (let y = 0; y < H; y++) {
    let sr = 0, sg = 0, sb = 0, cnt = 0;
    for (let x = 0; x < 40; x++) {
      const i1 = (y * W + x) * 4;
      const i2 = (y * W + (W - 1 - x)) * 4;
      sr += data[i1] + data[i2];
      sg += data[i1 + 1] + data[i2 + 1];
      sb += data[i1 + 2] + data[i2 + 2];
      cnt += 2;
    }
    bgR[y] = sr / cnt;
    bgG[y] = sg / cnt;
    bgB[y] = sb / cnt;
  }

  // Flood-fill from all 4 outer edges through pixels close to the row's studio beige color
  const isBg = new Uint8Array(W * H);
  const queue = new Int32Array(W * H);
  let head = 0, tail = 0;

  const isCloseToBg = (x, y) => {
    const i = (y * W + x) * 4;
    const dr = data[i] - bgR[y];
    const dg = data[i + 1] - bgG[y];
    const db = data[i + 2] - bgB[y];
    const dist = Math.sqrt(dr * dr + dg * dg + db * db);
    return dist < 44;
  };

  for (let x = 0; x < W; x++) {
    if (isCloseToBg(x, 0)) { isBg[x] = 1; queue[tail++] = x; }
    const bIdx = (H - 1) * W + x;
    if (isCloseToBg(x, H - 1)) { isBg[bIdx] = 1; queue[tail++] = bIdx; }
  }
  for (let y = 1; y < H - 1; y++) {
    const lIdx = y * W;
    if (isCloseToBg(0, y) && !isBg[lIdx]) { isBg[lIdx] = 1; queue[tail++] = lIdx; }
    const rIdx = y * W + (W - 1);
    if (isCloseToBg(W - 1, y) && !isBg[rIdx]) { isBg[rIdx] = 1; queue[tail++] = rIdx; }
  }

  while (head < tail) {
    const cur = queue[head++];
    const cx = cur % W;
    const cy = (cur - cx) / W;
    if (cx > 0 && !isBg[cur - 1] && isCloseToBg(cx - 1, cy)) { isBg[cur - 1] = 1; queue[tail++] = cur - 1; }
    if (cx + 1 < W && !isBg[cur + 1] && isCloseToBg(cx + 1, cy)) { isBg[cur + 1] = 1; queue[tail++] = cur + 1; }
    if (cy > 0 && !isBg[cur - W] && isCloseToBg(cx, cy - 1)) { isBg[cur - W] = 1; queue[tail++] = cur - W; }
    if (cy + 1 < H && !isBg[cur + W] && isCloseToBg(cx, cy + 1)) { isBg[cur + W] = 1; queue[tail++] = cur + W; }
  }

  // Erode foreground mask by 1px to eliminate beige fringe, then 3x3 smooth alpha anti-alias
  const fg = new Uint8Array(W * H);
  for (let y = 1; y < H - 1; y++) {
    for (let x = 1; x < W - 1; x++) {
      const p = y * W + x;
      if (!isBg[p] && !isBg[p - 1] && !isBg[p + 1] && !isBg[p - W] && !isBg[p + W]) {
        fg[p] = 255;
      }
    }
  }
  // Keep bottom row hand pixels intact
  for (let x = 1; x < W - 1; x++) {
    const p = (H - 1) * W + x;
    if (!isBg[p]) fg[p] = 255;
  }

  const out = Buffer.from(data);
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const p = y * W + x;
      if (y === 0 || y === H - 1 || x === 0 || x === W - 1) {
        out[p * 4 + 3] = fg[p];
        continue;
      }
      const avg =
        (fg[p - W - 1] + fg[p - W] * 2 + fg[p - W + 1] +
         fg[p - 1] * 2 + fg[p] * 4 + fg[p + 1] * 2 +
         fg[p + W - 1] + fg[p + W] * 2 + fg[p + W + 1]) >> 4;
      out[p * 4 + 3] = avg;
    }
  }

  // Tight horizontal trim around foreground subject while keeping clean bottom flush
  let minX = W, maxX = 0, minY = H, maxY = 0;
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      if (out[(y * W + x) * 4 + 3] > 20) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }
  const padX = 28;
  const padTop = 24;
  const crop = {
    left: Math.max(0, minX - padX),
    top: Math.max(0, minY - padTop),
    width: Math.min(W, maxX + padX) - Math.max(0, minX - padX),
    height: H - Math.max(0, minY - padTop),
  };

  const trimmed = await sharp(out, { raw: { width: W, height: H, channels: 4 } })
    .extract(crop)
    .png()
    .toBuffer();

  const tMeta = await sharp(trimmed).metadata();
  await sharp(trimmed).resize({ width: 960, withoutEnlargement: true }).webp({ quality: 92, alphaQuality: 100 }).toFile('public/images/opt/art-phone-hand-cutout-960w.webp');
  await sharp(trimmed).resize({ width: 540, withoutEnlargement: true }).webp({ quality: 90, alphaQuality: 100 }).toFile('public/images/opt/art-phone-hand-cutout-540w.webp');
  await sharp(trimmed).resize({ width: 960, withoutEnlargement: true }).avif({ quality: 72, effort: 3 }).toFile('public/images/opt/art-phone-hand-cutout-960w.avif');
  await sharp(trimmed).resize({ width: 540, withoutEnlargement: true }).avif({ quality: 72, effort: 3 }).toFile('public/images/opt/art-phone-hand-cutout-540w.avif');

  // Register in imageManifest.json
  const manifestPath = 'src/data/imageManifest.json';
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  manifest['art-phone-hand-cutout'] = {
    width: tMeta.width,
    height: tMeta.height,
    fallback: '/images/opt/art-phone-hand-cutout-960w.webp',
    avifSrcSet: '/images/opt/art-phone-hand-cutout-540w.avif 540w, /images/opt/art-phone-hand-cutout-960w.avif 960w',
    webpSrcSet: '/images/opt/art-phone-hand-cutout-540w.webp 540w, /images/opt/art-phone-hand-cutout-960w.webp 960w',
  };
  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2));

  // Save a quick preview on #F5EFE7 to inspect edge quality
  await sharp({
    create: { width: tMeta.width, height: tMeta.height, channels: 4, background: { r: 245, g: 239, b: 231, alpha: 1 } }
  })
    .composite([{ input: trimmed }])
    .png()
    .toFile('/tmp/cutout-verify.png');

  console.log('TRANSPARENT CUTOUT SAVED:', tMeta.width, 'x', tMeta.height);
}

main().catch((e) => { console.error(e); process.exit(1); });
