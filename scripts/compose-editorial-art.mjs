import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { chromium } from 'playwright-core';

const OUT_DIR = 'public/images';
const OPT_DIR = 'public/images/opt';
fs.mkdirSync(OPT_DIR, { recursive: true });

async function ensureQrSpecimens() {
  const specs = [
    {
      file: '/tmp/qr-vcb.svg',
      url: 'https://img.vietqr.io/image/970436-0000000000-compact2.png?amount=200000&addInfo=KIPAY%20DEMO&accountName=KIPAY%20DEMO',
    },
    {
      file: '/tmp/qr-mb.svg',
      url: 'https://img.vietqr.io/image/970422-0000000000-compact2.png?amount=150000&addInfo=KIPAY%20DEMO&accountName=KIPAY%20DEMO',
    },
    {
      file: '/tmp/qr-acb.svg',
      url: 'https://img.vietqr.io/image/970416-0000000000-compact2.png?amount=500000&addInfo=KIPAY%20DEMO&accountName=KIPAY%20DEMO',
    },
  ];
  for (const s of specs) {
    const res = await fetch(s.url);
    if (!res.ok) throw new Error(`QR fetch failed ${s.url}: ${res.status}`);
    fs.writeFileSync(s.file, Buffer.from(await res.arrayBuffer()));
  }
}

// Rotation-invariant PCA + 4-edge trimmed-least-squares screen quad & alpha mask detector
async function detectExactScreenMaskAndQuad(inputPath, opts) {
  const { data, info } = await sharp(inputPath).raw().toBuffer({ resolveWithObject: true });
  const W = info.width;
  const H = info.height;
  const ch = info.channels;

  const mask = new Uint8Array(W * H);
  const x0 = Math.floor(W * opts.roi[0]);
  const x1 = Math.floor(W * opts.roi[1]);
  const y0 = Math.floor(H * opts.roi[2]);
  const y1 = Math.floor(H * opts.roi[3]);

  for (let y = y0; y < y1; y++) {
    for (let x = x0; x < x1; x++) {
      const idx = (y * W + x) * ch;
      const r = data[idx], g = data[idx + 1], b = data[idx + 2];
      const lum = 0.299 * r + 0.587 * g + 0.114 * b;
      const sat = Math.max(r, g, b) - Math.min(r, g, b);
      if (lum >= opts.thresh && sat <= opts.maxSat) {
        mask[y * W + x] = 255;
      }
    }
  }

  // Largest 4-connected component = phone screen
  const visited = new Uint8Array(W * H);
  let bestComp = [];
  const queue = new Int32Array(W * H);
  for (let y = y0; y < y1; y++) {
    for (let x = x0; x < x1; x++) {
      const p = y * W + x;
      if (!mask[p] || visited[p]) continue;
      let head = 0, tail = 0;
      queue[tail++] = p;
      visited[p] = 1;
      const comp = [];
      while (head < tail) {
        const cur = queue[head++];
        comp.push(cur);
        const cx = cur % W;
        const cy = (cur - cx) / W;
        if (cx > x0 && mask[cur - 1] && !visited[cur - 1]) { visited[cur - 1] = 1; queue[tail++] = cur - 1; }
        if (cx + 1 < x1 && mask[cur + 1] && !visited[cur + 1]) { visited[cur + 1] = 1; queue[tail++] = cur + 1; }
        if (cy > y0 && mask[cur - W] && !visited[cur - W]) { visited[cur - W] = 1; queue[tail++] = cur - W; }
        if (cy + 1 < y1 && mask[cur + W] && !visited[cur + W]) { visited[cur + W] = 1; queue[tail++] = cur + W; }
      }
      if (comp.length > bestComp.length) bestComp = comp;
    }
  }

  const cleanMask = new Uint8Array(W * H);
  let mx = 0, my = 0;
  for (const p of bestComp) {
    cleanMask[p] = 255;
    const x = p % W;
    const y = (p - x) / W;
    mx += x;
    my += y;
  }
  mx /= bestComp.length;
  my /= bestComp.length;

  // Compute PCA major axis (long axis of phone pointing downward: vy > 0)
  let sxx = 0, sxy = 0, syy = 0;
  for (const p of bestComp) {
    const dx = (p % W) - mx;
    const dy = ((p - (p % W)) / W) - my;
    sxx += dx * dx;
    sxy += dx * dy;
    syy += dy * dy;
  }
  const angle = 0.5 * Math.atan2(2 * sxy, sxx - syy);
  // Major eigenvector = (cos a, sin a); ensure it points downward (y > 0) = screen +V axis
  let vx = Math.cos(angle), vy = Math.sin(angle);
  if (vy < 0) { vx = -vx; vy = -vy; }
  // Minor eigenvector perpendicular pointing right (x > 0) = screen +U axis
  let ux = vy, uy = -vx;
  if (ux < 0) { ux = -ux; uy = -uy; }

  // Project boundary pixels into local rotated coordinates (u, v)
  const boundary = [];
  let minU = 1e9, maxU = -1e9, minV = 1e9, maxV = -1e9;
  for (const p of bestComp) {
    const x = p % W;
    const y = (p - x) / W;
    const isEdge =
      x === 0 || x === W - 1 || y === 0 || y === H - 1 ||
      !cleanMask[p - 1] || !cleanMask[p + 1] || !cleanMask[p - W] || !cleanMask[p + W];
    if (!isEdge) continue;
    const dx = x - mx, dy = y - my;
    const u = dx * ux + dy * uy;
    const v = dx * vx + dy * vy;
    if (u < minU) minU = u;
    if (u > maxU) maxU = u;
    if (v < minV) minV = v;
    if (v > maxV) maxV = v;
    boundary.push([u, v]);
  }

  // Bucket boundary pixels along v (for left/right edges) and along u (for top/bottom edges)
  const spanU = maxU - minU;
  const spanV = maxV - minV;
  const bins = 80;
  const leftBins = new Map(), rightBins = new Map(), topBins = new Map(), botBins = new Map();

  for (const [u, v] of boundary) {
    const nv = (v - minV) / spanV;
    const nu = (u - minU) / spanU;
    if (nv >= opts.lrRange[0] && nv <= opts.lrRange[1]) {
      const k = Math.floor(nv * bins);
      if (!leftBins.has(k) || u < leftBins.get(k)[0]) leftBins.set(k, [u, v]);
      if (!rightBins.has(k) || u > rightBins.get(k)[0]) rightBins.set(k, [u, v]);
    }
    if (nu >= opts.tbRange[0] && nu <= opts.tbRange[1]) {
      const k = Math.floor(nu * bins);
      if (!topBins.has(k) || v < topBins.get(k)[1]) topBins.set(k, [u, v]);
      if (!botBins.has(k) || v > botBins.get(k)[1]) botBins.set(k, [u, v]);
    }
  }

  function fitLine(pts, uAsFuncOfV) {
    let cur = pts.slice();
    let a = 0, b = 0;
    for (let iter = 0; iter < 5; iter++) {
      let n = cur.length, sx = 0, sy = 0, sxx2 = 0, sxy2 = 0;
      for (const [u, v] of cur) {
        const ind = uAsFuncOfV ? v : u;
        const dep = uAsFuncOfV ? u : v;
        sx += ind; sy += dep; sxx2 += ind * ind; sxy2 += ind * dep;
      }
      const denom = n * sxx2 - sx * sx || 1;
      a = (n * sxy2 - sx * sy) / denom;
      b = (sy - a * sx) / n;
      if (iter < 4 && cur.length > 14) {
        cur.sort((p1, p2) => {
          const e1 = Math.abs((uAsFuncOfV ? p1[0] : p1[1]) - (a * (uAsFuncOfV ? p1[1] : p1[0]) + b));
          const e2 = Math.abs((uAsFuncOfV ? p2[0] : p2[1]) - (a * (uAsFuncOfV ? p2[1] : p2[0]) + b));
          return e1 - e2;
        });
        cur = cur.slice(0, Math.floor(cur.length * 0.78));
      }
    }
    return { a, b };
  }

  const L = fitLine(Array.from(leftBins.values()), true);
  const R = fitLine(Array.from(rightBins.values()), true);
  const T = fitLine(Array.from(topBins.values()), false);
  const B = fitLine(Array.from(botBins.values()), false);

  function intersectUV(vert, horiz) {
    const u = (vert.a * horiz.b + vert.b) / (1 - vert.a * horiz.a);
    const v = horiz.a * u + horiz.b;
    // Transform back from local (u, v) -> image (x, y)
    return [mx + u * ux + v * vx, my + u * uy + v * vy];
  }

  const quad = {
    tl: intersectUV(L, T),
    tr: intersectUV(R, T),
    br: intersectUV(R, B),
    bl: intersectUV(L, B),
  };

  // Alpha mask PNG
  const rgba = Buffer.alloc(W * H * 4);
  for (let i = 0; i < W * H; i++) {
    rgba[i * 4] = 255;
    rgba[i * 4 + 1] = 255;
    rgba[i * 4 + 2] = 255;
    rgba[i * 4 + 3] = cleanMask[i];
  }
  const maskBuf = await sharp(rgba, { raw: { width: W, height: H, channels: 4 } })
    .blur(0.7)
    .png()
    .toBuffer();

  return { W, H, quad, maskDataUri: `data:image/png;base64,${maskBuf.toString('base64')}` };
}

function solveHomographyMatrix3d(w, h, quad) {
  const src = [
    [0, 0],
    [w, 0],
    [w, h],
    [0, h],
  ];
  const dst = [quad.tl, quad.tr, quad.br, quad.bl];

  const A = [];
  const b = [];
  for (let i = 0; i < 4; i++) {
    const [x, y] = src[i];
    const [u, v] = dst[i];
    A.push([x, y, 1, 0, 0, 0, -u * x, -u * y]);
    b.push(u);
    A.push([0, 0, 0, x, y, 1, -v * x, -v * y]);
    b.push(v);
  }
  const n = 8;
  for (let i = 0; i < n; i++) {
    let maxRow = i;
    for (let k = i + 1; k < n; k++) if (Math.abs(A[k][i]) > Math.abs(A[maxRow][i])) maxRow = k;
    [A[i], A[maxRow]] = [A[maxRow], A[i]];
    [b[i], b[maxRow]] = [b[maxRow], b[i]];
    for (let k = i + 1; k < n; k++) {
      const f = A[k][i] / A[i][i];
      for (let j = i; j < n; j++) A[k][j] -= f * A[i][j];
      b[k] -= f * b[i];
    }
  }
  const x = new Array(n).fill(0);
  for (let i = n - 1; i >= 0; i--) {
    let sum = b[i];
    for (let j = i + 1; j < n; j++) sum -= A[i][j] * x[j];
    x[i] = sum / A[i][i];
  }
  const [h11, h12, h13, h21, h22, h23, h31, h32] = x;
  return `matrix3d(${[
    h11, h21, 0, h31,
    h12, h22, 0, h32,
    0, 0, 1, 0,
    h13, h23, 0, 1,
  ].map((v) => Number(v.toFixed(8))).join(',')})`;
}

async function renderPhoneComposite(browser, cfg) {
  const { W, H, quad, maskDataUri } = await detectExactScreenMaskAndQuad(cfg.inputPath, cfg.detect);
  console.log(`PCA Quad for ${cfg.outName}:`, Object.fromEntries(Object.entries(quad).map(([k, v]) => [k, v.map((n) => Math.round(n))])));

  const screenW = 390;
  const screenH = 844;
  const mat3d = solveHomographyMatrix3d(screenW, screenH, quad);

  const bgB64 = fs.readFileSync(cfg.inputPath).toString('base64');
  const qrB64 = fs.readFileSync(cfg.qrPath).toString('base64');
  const bankLogoB64 = fs.readFileSync(cfg.bankLogoPath).toString('base64');
  const vietqrSvgB64 = fs.readFileSync('public/logos/vietqr-official.svg').toString('base64');
  const napasSvgB64 = fs.readFileSync('public/logos/napas247-official.svg').toString('base64');

  const html = `<!doctype html>
<html><head><meta charset="utf-8"><style>
* { box-sizing: border-box; margin: 0; padding: 0; }
body { width: ${W}px; height: ${H}px; overflow: hidden; background: #000; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; }
.stage { position: relative; width: ${W}px; height: ${H}px; }
.base-photo { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
.screen-mask {
  position: absolute; inset: 0; width: ${W}px; height: ${H}px;
  -webkit-mask-image: url(${maskDataUri});
  mask-image: url(${maskDataUri});
  -webkit-mask-size: 100% 100%;
  mask-size: 100% 100%;
  mix-blend-mode: multiply;
}
.screen-ui {
  position: absolute; top: 0; left: 0;
  width: ${screenW}px; height: ${screenH}px;
  transform-origin: 0 0;
  transform: ${mat3d};
  background: #ffffff;
  padding: ${cfg.topPad}px 24px 32px;
  display: flex; flex-direction: column; justify-content: space-between;
  color: #111318;
}
.top-bar { display: flex; align-items: center; justify-content: space-between; }
.brand { display: flex; align-items: center; gap: 8px; font-weight: 800; font-size: 20px; letter-spacing: -0.03em; }
.brand-dot { width: 10px; height: 10px; border-radius: 99px; background: #E53924; }
.badge { font-family: monospace; font-size: 12px; color: #4F5664; font-weight: 700; letter-spacing: 0.04em; }
.title-block { margin-top: 8px; text-align: center; }
.title-main { font-size: 17px; font-weight: 700; letter-spacing: -0.02em; color: #111318; }
.title-sub { margin-top: 3px; font-size: 12px; color: #5C6370; }
.qr-card {
  margin: 10px auto 0;
  width: 100%;
  background: #ffffff;
  border: 1.5px solid #ECEAE4;
  border-radius: 22px;
  padding: 12px 12px 8px;
}
.qr-img { width: 100%; height: auto; display: block; }
.bank-row {
  display: flex; align-items: center; justify-content: space-between;
  padding: 14px 16px; border-radius: 16px; background: #F5F3EE;
}
.bank-logo { height: 26px; width: auto; object-fit: contain; }
.bin-txt { font-family: monospace; font-size: 13px; font-weight: 700; color: #111318; }
.foot-marks { display: flex; align-items: center; justify-content: center; gap: 14px; }
</style></head>
<body>
  <div class="stage">
    <img class="base-photo" src="data:image/jpeg;base64,${bgB64}" />
    <div class="screen-mask">
      <div class="screen-ui">
        <div>
          <div class="top-bar">
            <div class="brand"><span class="brand-dot"></span>KiPay</div>
            <div class="badge">VIETQR DEMO</div>
          </div>
          <div class="title-block">
            <div class="title-main">Quét mã chuyển khoản</div>
            <div class="title-sub">Tiền về thẳng tài khoản ngân hàng</div>
          </div>
          <div class="qr-card">
            <img class="qr-img" src="data:image/svg+xml;base64,${qrB64}" />
          </div>
        </div>
        <div>
          <div class="bank-row">
            <img class="bank-logo" src="data:image/webp;base64,${bankLogoB64}" />
            <div class="bin-txt">BIN ${cfg.bin}</div>
          </div>
          <div class="foot-marks" style="margin-top:14px">
            <img src="data:image/svg+xml;base64,${vietqrSvgB64}" style="height:20px;width:auto" />
            <img src="data:image/svg+xml;base64,${napasSvgB64}" style="height:12px;width:auto" />
          </div>
        </div>
      </div>
    </div>
  </div>
</body></html>`;

  const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
  await page.setContent(html, { waitUntil: 'load' });
  await page.waitForTimeout(200);
  const rawPng = await page.screenshot({ type: 'png' });
  await page.close();

  let pipe = sharp(rawPng);
  if (cfg.crop) pipe = pipe.extract(cfg.crop);
  if (cfg.grade) pipe = pipe.modulate(cfg.grade);
  const jpgOut = path.join(OUT_DIR, `${cfg.outName}.jpg`);
  await pipe.jpeg({ quality: 92, mozjpeg: true }).toFile(jpgOut);
  console.log(`Saved composite artwork: ${jpgOut}`);
}

async function optimizeNewArtworksIntoManifest() {
  const ids = [
    'art-hero-iphone-vietqr',
    'art-dark-phone-vietqr',
    'art-studio-phone-vietqr',
    'art-saigon-bluehour',
    'art-vn-cafe-counter',
  ];
  const manifestPath = 'src/data/imageManifest.json';
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));

  for (const id of ids) {
    const src = path.join(OUT_DIR, `${id}.jpg`);
    const meta = await sharp(src).metadata();
    const widths = [640, 1280];
    const avifParts = [];
    const webpParts = [];

    for (const w of widths) {
      const avifFile = path.join(OPT_DIR, `${id}-${w}w.avif`);
      const webpFile = path.join(OPT_DIR, `${id}-${w}w.webp`);
      await sharp(src).resize({ width: w, withoutEnlargement: true }).avif({ quality: 62, effort: 5 }).toFile(avifFile);
      await sharp(src).resize({ width: w, withoutEnlargement: true }).webp({ quality: 84, effort: 5 }).toFile(webpFile);
      avifParts.push(`/images/opt/${id}-${w}w.avif ${w}w`);
      webpParts.push(`/images/opt/${id}-${w}w.webp ${w}w`);
    }

    manifest[id] = {
      width: meta.width,
      height: meta.height,
      fallback: `/images/opt/${id}-1280w.webp`,
      avifSrcSet: avifParts.join(', '),
      webpSrcSet: webpParts.join(', '),
    };
  }
  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2));
  console.log('Updated src/data/imageManifest.json with 5 new editorial artworks!');
}

async function main() {
  await ensureQrSpecimens();

  const browser = await chromium.launch({
    executablePath: '/usr/bin/google-chrome',
    headless: true,
    args: ['--no-sandbox', '--disable-dev-shm-usage'],
  });

  try {
    // 1. Sunlit iPhone 15 Pro Hero (Mollie/Apple cinema shot!)
    await renderPhoneComposite(browser, {
      inputPath: 'public/images/photo-hand-iphone-sunlit.jpg',
      qrPath: '/tmp/qr-vcb.svg',
      bankLogoPath: 'public/logos/banks-opt/vcb.webp',
      bin: '970436',
      outName: 'art-hero-iphone-vietqr',
      topPad: 76,
      detect: { thresh: 185, maxSat: 35, roi: [0.42, 0.66, 0.18, 0.82], lrRange: [0.18, 0.78], tbRange: [0.22, 0.78] },
      crop: { left: 0, top: 72, width: 1400, height: 788 },
      grade: { brightness: 1.02, saturation: 1.06 },
    });

    // 2. Obsidian Dark Studio Angled Phone (Revolut Business dark luxury shot!)
    await renderPhoneComposite(browser, {
      inputPath: 'public/images/photo-hand-phone-dark.jpg',
      qrPath: '/tmp/qr-mb.svg',
      bankLogoPath: 'public/logos/banks-opt/mb.webp',
      bin: '970422',
      outName: 'art-dark-phone-vietqr',
      topPad: 38,
      detect: { thresh: 180, maxSat: 35, roi: [0.42, 0.65, 0.14, 0.66], lrRange: [0.16, 0.72], tbRange: [0.22, 0.76] },
      crop: { left: 160, top: 80, width: 1080, height: 720 },
      grade: { brightness: 1.0, saturation: 1.05 },
    });

    // 3. Minimalist Warm Champagne Studio Phone (Mollie editorial shot!)
    await renderPhoneComposite(browser, {
      inputPath: 'public/images/photo-hand-phone-studio.jpg',
      qrPath: '/tmp/qr-acb.svg',
      bankLogoPath: 'public/logos/banks-opt/acb.webp',
      bin: '970416',
      outName: 'art-studio-phone-vietqr',
      topPad: 42,
      detect: { thresh: 245, maxSat: 12, roi: [0.34, 0.68, 0.04, 0.80], lrRange: [0.12, 0.56], tbRange: [0.18, 0.78] },
      grade: { brightness: 1.0, saturation: 1.02 },
    });

    // 4. Film-graded Saigon Blue-Hour River Skyline
    await sharp('public/images/photo-saigon-bluehour.jpg')
      .modulate({ brightness: 0.90, saturation: 0.72 })
      .jpeg({ quality: 92, mozjpeg: true })
      .toFile(path.join(OUT_DIR, 'art-saigon-bluehour.jpg'));

    // 5. Film-graded Vietnamese Modern Cafe Counter
    await sharp('public/images/photo-vn-cafe-counter.jpg')
      .modulate({ brightness: 1.03, saturation: 0.96 })
      .jpeg({ quality: 92, mozjpeg: true })
      .toFile(path.join(OUT_DIR, 'art-vn-cafe-counter.jpg'));

    await optimizeNewArtworksIntoManifest();
  } finally {
    await browser.close();
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
