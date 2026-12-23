import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const DIR = path.join(process.cwd(), 'public/logos/banks-opt');
const files = fs.readdirSync(DIR).filter((f) => f.endsWith('.webp'));

let cleaned = 0;
let alreadyTransparent = 0;

for (const file of files) {
  const full = path.join(DIR, file);
  const inputBuf = fs.readFileSync(full);
  const { data, info } = await sharp(inputBuf)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const { width, height } = info;
  const total = width * height;

  // Check if border pixels have opaque near-white background
  const isNearWhite = (idx) => {
    const o = idx * 4;
    const r = data[o], g = data[o + 1], b = data[o + 2], a = data[o + 3];
    if (a < 16) return true; // already transparent
    const maxC = Math.max(r, g, b);
    const minC = Math.min(r, g, b);
    // Pure white or subtle JPEG/WebP compression gray-white on outer matte
    return minC >= 232 && (maxC - minC) <= 18;
  };

  // BFS flood-fill starting ONLY from outer image edges so interior white text/shapes (e.g. MoMo) stay 100% opaque!
  const visited = new Uint8Array(total);
  const bgMask = new Uint8Array(total);
  const queue = new Int32Array(total);
  let head = 0;
  let tail = 0;

  const pushIfBg = (x, y) => {
    const idx = y * width + x;
    if (visited[idx]) return;
    if (isNearWhite(idx)) {
      visited[idx] = 1;
      bgMask[idx] = 1;
      queue[tail++] = idx;
    }
  };

  for (let x = 0; x < width; x++) {
    pushIfBg(x, 0);
    pushIfBg(x, height - 1);
  }
  for (let y = 0; y < height; y++) {
    pushIfBg(0, y);
    pushIfBg(width - 1, y);
  }

  let opaqueWhiteBgCount = 0;
  while (head < tail) {
    const idx = queue[head++];
    if (data[idx * 4 + 3] >= 16) opaqueWhiteBgCount++;
    const x = idx % width;
    const y = (idx - x) / width;
    if (x > 0) pushIfBg(x - 1, y);
    if (x + 1 < width) pushIfBg(x + 1, y);
    if (y > 0) pushIfBg(x, y - 1);
    if (y + 1 < height) pushIfBg(x, y + 1);
  }

  if (opaqueWhiteBgCount < 20) {
    alreadyTransparent++;
    continue;
  }

  // Zero out alpha on edge-connected background + anti-alias fringe pixels adjacent to bg
  const out = Buffer.from(data);
  for (let i = 0; i < total; i++) {
    if (bgMask[i]) {
      out[i * 4 + 3] = 0;
    }
  }

  // Soft 1-pass de-fringe on foreground pixels touching the removed white background
  for (let y = 1; y < height - 1; y++) {
    for (let x = 1; x < width - 1; x++) {
      const idx = y * width + x;
      if (bgMask[idx]) continue;
      const touchesBg =
        bgMask[idx - 1] ||
        bgMask[idx + 1] ||
        bgMask[idx - width] ||
        bgMask[idx + width];
      if (!touchesBg) continue;
      const o = idx * 4;
      const r = out[o], g = out[o + 1], b = out[o + 2], a = out[o + 3];
      const minC = Math.min(r, g, b);
      const maxC = Math.max(r, g, b);
      // Light gray/white anti-aliased halo pixel on border of dark/colored logo
      if (minC > 205 && (maxC - minC) < 28) {
        const lum = (r + g + b) / 3;
        const factor = Math.max(0, Math.min(1, (242 - lum) / 40));
        out[o + 3] = Math.round(a * factor);
      }
    }
  }

  // Re-save lossless/near-lossless WebP with full alpha and trim excess empty padding cleanly
  await sharp(out, { raw: { width, height, channels: 4 } })
    .webp({ quality: 92, alphaQuality: 100, effort: 5 })
    .toFile(full);
  cleaned++;
}

console.log(`Processed ${files.length} bank logos: cleaned=${cleaned}, alreadyTransparent=${alreadyTransparent}`);
