import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { chromium } from 'playwright-core';

const SRC_DEV_SHOTS = '/home/ngson/.gemini/antigravity/brain/fdb88ae9-d0b8-497e-923d-c9ba8b219ca8/browser_sandbox/screenshots';
const SRC_SHOWCASE = '/tmp/kipay-showcase-shots';
const OUT_DIR = 'public/images';
const OPT_DIR = 'public/images/opt';
fs.mkdirSync(OPT_DIR, { recursive: true });

// PCA rotation-invariant screen detector (proven sub-pixel accuracy on real phones)
async function detectExactScreenMaskAndQuad(inputPath, opts) {
  const { data, info } = await sharp(inputPath).raw().toBuffer({ resolveWithObject: true });
  const W = info.width, H = info.height, ch = info.channels;
  const mask = new Uint8Array(W * H);
  const x0 = Math.floor(W * opts.roi[0]), x1 = Math.floor(W * opts.roi[1]);
  const y0 = Math.floor(H * opts.roi[2]), y1 = Math.floor(H * opts.roi[3]);

  for (let y = y0; y < y1; y++) {
    for (let x = x0; x < x1; x++) {
      const idx = (y * W + x) * ch;
      const r = data[idx], g = data[idx + 1], b = data[idx + 2];
      const lum = 0.299 * r + 0.587 * g + 0.114 * b;
      const sat = Math.max(r, g, b) - Math.min(r, g, b);
      if (lum >= opts.thresh && sat <= opts.maxSat) mask[y * W + x] = 255;
    }
  }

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
        const cx = cur % W, cy = (cur - cx) / W;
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
    mx += p % W;
    my += (p - (p % W)) / W;
  }
  mx /= bestComp.length;
  my /= bestComp.length;

  let sxx = 0, sxy = 0, syy = 0;
  for (const p of bestComp) {
    const dx = (p % W) - mx, dy = ((p - (p % W)) / W) - my;
    sxx += dx * dx; sxy += dx * dy; syy += dy * dy;
  }
  const angle = 0.5 * Math.atan2(2 * sxy, sxx - syy);
  let vx = Math.cos(angle), vy = Math.sin(angle);
  if (vy < 0) { vx = -vx; vy = -vy; }
  let ux = vy, uy = -vx;
  if (ux < 0) { ux = -ux; uy = -uy; }

  const boundary = [];
  let minU = 1e9, maxU = -1e9, minV = 1e9, maxV = -1e9;
  for (const p of bestComp) {
    const x = p % W, y = (p - x) / W;
    const isEdge = x === 0 || x === W - 1 || y === 0 || y === H - 1 ||
      !cleanMask[p - 1] || !cleanMask[p + 1] || !cleanMask[p - W] || !cleanMask[p + W];
    if (!isEdge) continue;
    const dx = x - mx, dy = y - my;
    const u = dx * ux + dy * uy, v = dx * vx + dy * vy;
    if (u < minU) minU = u; if (u > maxU) maxU = u;
    if (v < minV) minV = v; if (v > maxV) maxV = v;
    boundary.push([u, v]);
  }

  const spanU = maxU - minU, spanV = maxV - minV, bins = 80;
  const leftBins = new Map(), rightBins = new Map(), topBins = new Map(), botBins = new Map();
  for (const [u, v] of boundary) {
    const nv = (v - minV) / spanV, nu = (u - minU) / spanU;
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
    let cur = pts.slice(), a = 0, b = 0;
    for (let iter = 0; iter < 5; iter++) {
      let n = cur.length, sx = 0, sy = 0, sxx2 = 0, sxy2 = 0;
      for (const [u, v] of cur) {
        const ind = uAsFuncOfV ? v : u, dep = uAsFuncOfV ? u : v;
        sx += ind; sy += dep; sxx2 += ind * ind; sxy2 += ind * dep;
      }
      const denom = n * sxx2 - sx * sx || 1;
      a = (n * sxy2 - sx * sy) / denom;
      b = (sy - a * sx) / n;
      if (iter < 4 && cur.length > 14) {
        cur.sort((p1, p2) => Math.abs((uAsFuncOfV ? p1[0] : p1[1]) - (a * (uAsFuncOfV ? p1[1] : p1[0]) + b)) - Math.abs((uAsFuncOfV ? p2[0] : p2[1]) - (a * (uAsFuncOfV ? p2[1] : p2[0]) + b)));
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
    return [mx + u * ux + v * vx, my + u * uy + v * vy];
  }

  const quad = { tl: intersectUV(L, T), tr: intersectUV(R, T), br: intersectUV(R, B), bl: intersectUV(L, B) };
  const rgba = Buffer.alloc(W * H * 4);
  for (let i = 0; i < W * H; i++) {
    rgba[i * 4] = 255; rgba[i * 4 + 1] = 255; rgba[i * 4 + 2] = 255; rgba[i * 4 + 3] = cleanMask[i];
  }
  const maskBuf = await sharp(rgba, { raw: { width: W, height: H, channels: 4 } }).blur(0.7).png().toBuffer();
  return { W, H, quad, maskDataUri: `data:image/png;base64,${maskBuf.toString('base64')}` };
}

function solveHomographyMatrix3d(w, h, quad) {
  const src = [[0, 0], [w, 0], [w, h], [0, h]];
  const dst = [quad.tl, quad.tr, quad.br, quad.bl];
  const A = [], b = [];
  for (let i = 0; i < 4; i++) {
    const [x, y] = src[i], [u, v] = dst[i];
    A.push([x, y, 1, 0, 0, 0, -u * x, -u * y]); b.push(u);
    A.push([0, 0, 0, x, y, 1, -v * x, -v * y]); b.push(v);
  }
  for (let i = 0; i < 8; i++) {
    let maxRow = i;
    for (let k = i + 1; k < 8; k++) if (Math.abs(A[k][i]) > Math.abs(A[maxRow][i])) maxRow = k;
    [A[i], A[maxRow]] = [A[maxRow], A[i]];
    [b[i], b[maxRow]] = [b[maxRow], b[i]];
    for (let k = i + 1; k < 8; k++) {
      const f = A[k][i] / A[i][i];
      for (let j = i; j < 8; j++) A[k][j] -= f * A[i][j];
      b[k] -= f * b[i];
    }
  }
  const x = new Array(8).fill(0);
  for (let i = 7; i >= 0; i--) {
    let sum = b[i];
    for (let j = i + 1; j < 8; j++) sum -= A[i][j] * x[j];
    x[i] = sum / A[i][i];
  }
  const [h11, h12, h13, h21, h22, h23, h31, h32] = x;
  return `matrix3d(${[h11, h21, 0, h31, h12, h22, 0, h32, 0, 0, 1, 0, h13, h23, 0, 1].map((v) => Number(v.toFixed(8))).join(',')})`;
}

async function renderHtmlToJpg(browser, html, W, H, outName, crop, grade) {
  const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
  await page.setContent(html, { waitUntil: 'load' });
  await page.waitForTimeout(200);
  const rawPng = await page.screenshot({ type: 'png' });
  await page.close();

  let pipe = sharp(rawPng);
  if (crop) pipe = pipe.extract(crop);
  if (grade) pipe = pipe.modulate(grade);
  const jpgOut = path.join(OUT_DIR, `${outName}.jpg`);
  await pipe.jpeg({ quality: 92, mozjpeg: true }).toFile(jpgOut);
  console.log(`Saved ${jpgOut}`);
}

async function renderRealAppIntoPhone(browser, cfg) {
  const { W, H, quad, maskDataUri } = await detectExactScreenMaskAndQuad(cfg.photoPath, cfg.detect);
  const mat3d = solveHomographyMatrix3d(390, 844, quad);
  const bgB64 = fs.readFileSync(cfg.photoPath).toString('base64');
  const screenB64 = fs.readFileSync(cfg.screenPngPath).toString('base64');

  const html = `<!doctype html><html><head><meta charset="utf-8"><style>
  *{box-sizing:border-box;margin:0;padding:0}
  body{width:${W}px;height:${H}px;overflow:hidden;background:#000}
  .stage{position:relative;width:${W}px;height:${H}px}
  .base{position:absolute;inset:0;width:100%;height:100%;display:block}
  .mask{position:absolute;inset:0;width:${W}px;height:${H}px;-webkit-mask-image:url(${maskDataUri});mask-image:url(${maskDataUri});-webkit-mask-size:100% 100%;mask-size:100% 100%;mix-blend-mode:multiply}
  .screen{position:absolute;top:0;left:0;width:390px;height:844px;transform-origin:0 0;transform:${mat3d};background:#fff;padding-top:${cfg.topPad}px;overflow:hidden}
  .screen img{width:100%;height:100%;object-fit:cover;object-position:top center;display:block}
  </style></head><body><div class="stage">
    <img class="base" src="data:image/jpeg;base64,${bgB64}" />
    <div class="mask"><div class="screen"><img src="data:image/png;base64,${screenB64}" /></div></div>
  </div></body></html>`;

  await renderHtmlToJpg(browser, html, W, H, cfg.outName, cfg.crop, cfg.grade);
}

async function cleanCropRight(inPath, outPath, trimPx = 28) {
  const m = await sharp(inPath).metadata();
  await sharp(inPath)
    .extract({ left: 0, top: 0, width: m.width - trimPx, height: m.height })
    .png()
    .toFile(outPath);
  return outPath;
}

async function main() {
  // Trim any hairline right-edge scrollbar from freshly captured 2x live KiPay showcase screenshots
  const sCafe = await cleanCropRight(`${SRC_SHOWCASE}/cafe.png`, '/tmp/kc-cafe.png', 28);
  const sPaid = await cleanCropRight(`${SRC_SHOWCASE}/paid.png`, '/tmp/kc-paid.png', 28);
  const sRest = await cleanCropRight(`${SRC_SHOWCASE}/restaurant.png`, '/tmp/kc-rest.png', 28);
  const sFashion = await cleanCropRight(`${SRC_SHOWCASE}/fashion.png`, '/tmp/kc-fashion.png', 28);
  const sHotel = await cleanCropRight(`${SRC_SHOWCASE}/hotel.png`, '/tmp/kc-hotel.png', 28);
  const sEcom = await cleanCropRight(`${SRC_SHOWCASE}/ecommerce.png`, '/tmp/kc-ecom.png', 28);
  const sDash = await cleanCropRight(`${SRC_SHOWCASE}/dashboard.png`, '/tmp/kc-dash.png', 32);

  const sMobCafe = await cleanCropRight(`${SRC_SHOWCASE}/mobile-cafe.png`, '/tmp/kc-mob-cafe.png', 28);
  const sMobPaid = await cleanCropRight(`${SRC_SHOWCASE}/mobile-paid.png`, '/tmp/kc-mob-paid.png', 28);
  const sMobRest = await cleanCropRight(`${SRC_SHOWCASE}/mobile-restaurant.png`, '/tmp/kc-mob-rest.png', 28);

  // Extract tight right-hand VietQR card from cafe.png and right-hand green success card from paid.png
  const mCafe = await sharp(sCafe).metadata();
  const sCafeQrCard = '/tmp/kc-cafe-qr-card.png';
  await sharp(sCafe)
    .extract({
      left: Math.floor(mCafe.width * 0.415),
      top: Math.floor(mCafe.height * 0.105),
      width: Math.floor(mCafe.width * 0.50),
      height: Math.floor(mCafe.height * 0.835),
    })
    .png()
    .toFile(sCafeQrCard);

  const mPaid = await sharp(sPaid).metadata();
  const sPaidCard = '/tmp/kc-paid-card.png';
  await sharp(sPaid)
    .extract({
      left: Math.floor(mPaid.width * 0.415),
      top: Math.floor(mPaid.height * 0.105),
      width: Math.floor(mPaid.width * 0.50),
      height: Math.floor(mPaid.height * 0.68),
    })
    .png()
    .toFile(sPaidCard);

  // Real KiPay /developer API v1 screenshot (captured live from localhost:5173/developer)
  const sApi = '/tmp/kc-api.png';
  const m10 = await sharp(`${SRC_DEV_SHOTS}/step_10_shot_1.png`).metadata();
  await sharp(`${SRC_DEV_SHOTS}/step_10_shot_1.png`)
    .extract({ left: 0, top: 0, width: m10.width - 10, height: Math.floor(m10.height * 0.86) })
    .png()
    .toFile(sApi);

  const browser = await chromium.launch({
    executablePath: '/usr/bin/google-chrome',
    headless: true,
    args: ['--no-sandbox', '--disable-dev-shm-usage'],
  });

  try {
    // 1. REAL SUNLIT HAND HOLDING IPHONE -> REAL KIYO COFFEE MOBILE VIETQR
    await renderRealAppIntoPhone(browser, {
      photoPath: 'public/images/photo-hand-iphone-sunlit.jpg',
      screenPngPath: sMobCafe,
      outName: 'art-v5-phone-sunlit',
      topPad: 50,
      detect: { thresh: 185, maxSat: 35, roi: [0.42, 0.66, 0.18, 0.82], lrRange: [0.18, 0.78], tbRange: [0.22, 0.78] },
      crop: { left: 0, top: 68, width: 1400, height: 788 },
      grade: { brightness: 1.02, saturation: 1.06 },
    });

    // 2. REAL DARK STUDIO ANGLED PHONE -> REAL GREEN "THANH TOÁN THÀNH CÔNG 115.000 Đ"
    await renderRealAppIntoPhone(browser, {
      photoPath: 'public/images/photo-hand-phone-dark.jpg',
      screenPngPath: sMobPaid,
      outName: 'art-v5-phone-dark',
      topPad: 22,
      detect: { thresh: 180, maxSat: 35, roi: [0.42, 0.65, 0.14, 0.66], lrRange: [0.16, 0.72], tbRange: [0.22, 0.76] },
      crop: { left: 160, top: 80, width: 1080, height: 720 },
      grade: { brightness: 1.0, saturation: 1.05 },
    });

    // 3. REAL CHAMPAGNE STUDIO PHONE -> REAL BẾP PHỐ MB BANK VIETQR
    await renderRealAppIntoPhone(browser, {
      photoPath: 'public/images/photo-hand-phone-studio.jpg',
      screenPngPath: sMobRest,
      outName: 'art-v5-phone-brown',
      topPad: 24,
      detect: { thresh: 245, maxSat: 12, roi: [0.34, 0.68, 0.04, 0.80], lrRange: [0.12, 0.56], tbRange: [0.18, 0.78] },
      grade: { brightness: 1.0, saturation: 1.02 },
    });

    const bCafe = fs.readFileSync(sCafe).toString('base64');
    const bCafeQrCard = fs.readFileSync(sCafeQrCard).toString('base64');
    const bPaidCard = fs.readFileSync(sPaidCard).toString('base64');
    const bRest = fs.readFileSync(sRest).toString('base64');
    const bFashion = fs.readFileSync(sFashion).toString('base64');
    const bHotel = fs.readFileSync(sHotel).toString('base64');
    const bEcom = fs.readFileSync(sEcom).toString('base64');
    const bDash = fs.readFileSync(sDash).toString('base64');
    const bMobCafe = fs.readFileSync(sMobCafe).toString('base64');
    const bApi = fs.readFileSync(sApi).toString('base64');

    const bgCafe = fs.readFileSync('public/images/art-vn-cafe-counter.jpg').toString('base64');
    const bgRest = fs.readFileSync('public/images/photo-restaurant.jpg').toString('base64');
    const bgShop = fs.readFileSync('public/images/photo-fashion.jpg').toString('base64');
    const bgHotel = fs.readFileSync('public/images/photo-hotel.jpg').toString('base64');
    const bgEcom = fs.readFileSync('public/images/photo-packaging.jpg').toString('base64');

    // 4. SEPAY-INSPIRED HERO FAN: DASHBOARD + KIYO COFFEE VIETQR + PAID SUCCESS CARD + MOBILE PHONE
    const heroFanHtml = `<!doctype html><html><head><meta charset="utf-8"><style>
    *{box-sizing:border-box;margin:0;padding:0}
    body{width:1440px;height:860px;overflow:hidden;position:relative;
      background:
        radial-gradient(640px 520px at 82% 20%, rgba(20,86,198,0.16), transparent 65%),
        radial-gradient(560px 440px at 20% 85%, rgba(242,101,34,0.15), transparent 65%),
        linear-gradient(135deg, #F8F4EE 0%, #EFE6DA 52%, #E8EEF9 100%);
    }
    .sheet{position:absolute;border-radius:26px;background:#fff;overflow:hidden;box-shadow:0 36px 80px -22px rgba(11,31,58,0.28), 0 8px 24px -8px rgba(11,31,58,0.12)}
    .sheet img{display:block;width:100%;height:auto}
    .s-dash{width:700px;top:64px;left:44px;transform:rotate(-8deg);z-index:2}
    .s-main{width:680px;top:116px;left:368px;transform:rotate(-4deg);z-index:4;box-shadow:0 48px 100px -20px rgba(11,31,58,0.34)}
    .s-paid{width:356px;bottom:42px;left:134px;transform:rotate(-3deg);z-index:5;border-radius:24px;box-shadow:0 34px 72px -16px rgba(11,31,58,0.30)}
    .s-phone{width:288px;top:154px;right:64px;transform:rotate(7deg);z-index:6;border-radius:38px;padding:10px;background:#0B1F3A;box-shadow:0 44px 90px -18px rgba(11,31,58,0.45)}
    .s-phone img{border-radius:28px;width:100%;height:auto;display:block}
    </style></head><body>
      <div class="sheet s-dash"><img src="data:image/png;base64,${bDash}" /></div>
      <div class="sheet s-main"><img src="data:image/png;base64,${bCafe}" /></div>
      <div class="sheet s-paid"><img src="data:image/png;base64,${bPaidCard}" /></div>
      <div class="sheet s-phone"><img src="data:image/png;base64,${bMobCafe}" /></div>
    </body></html>`;
    await renderHtmlToJpg(browser, heroFanHtml, 1440, 860, 'art-v5-hero-sepay-fan');

    // 5. DIAGONAL CHECKOUT METHODS (MỘC LINEN) + VIETQR CARD (KIYO COFFEE) ON WARM ESPRESSO BROWN
    const diagCheckoutHtml = `<!doctype html><html><head><meta charset="utf-8"><style>
    *{box-sizing:border-box;margin:0;padding:0}
    body{width:1400px;height:820px;overflow:hidden;position:relative;
      background:
        radial-gradient(620px 520px at 78% 18%, rgba(20,86,198,0.28), transparent 64%),
        radial-gradient(500px 420px at 16% 84%, rgba(242,101,34,0.24), transparent 64%),
        linear-gradient(135deg, #241811 0%, #1B1512 52%, #0B1F3A 100%);
    }
    .card{position:absolute;border-radius:26px;background:#fff;overflow:hidden;box-shadow:0 42px 96px -18px rgba(0,0,0,0.65)}
    .card img{display:block;width:100%;height:auto}
    .c1{width:790px;top:92px;left:64px;transform:rotate(-5.5deg);z-index:2}
    .c2{width:450px;top:116px;right:74px;transform:rotate(6.5deg);z-index:4;border-radius:26px}
    </style></head><body>
      <div class="card c1"><img src="data:image/png;base64,${bFashion}" /></div>
      <div class="card c2"><img src="data:image/png;base64,${bCafeQrCard}" /></div>
    </body></html>`;
    await renderHtmlToJpg(browser, diagCheckoutHtml, 1400, 820, 'art-v5-diagonal-checkout');

    // 6. REAL CAFE SCENE + KIYO COFFEE MOBILE PHONE + GREEN PAID CONFIRMATION CARD
    const cafeHumanHtml = `<!doctype html><html><head><meta charset="utf-8"><style>
    *{box-sizing:border-box;margin:0;padding:0}
    body{width:1400px;height:820px;overflow:hidden;position:relative;background:#1C140F}
    .bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:brightness(0.84) contrast(1.04)}
    .vignette{position:absolute;inset:0;background:linear-gradient(105deg, rgba(26,18,13,0.42) 0%, rgba(11,31,58,0.12) 48%, rgba(11,31,58,0.72) 100%)}
    .phone{position:absolute;right:78px;top:58px;width:332px;padding:11px;border-radius:42px;background:#0B1F3A;transform:rotate(5deg);box-shadow:0 46px 96px -16px rgba(0,0,0,0.65);z-index:4}
    .phone img{width:100%;height:auto;border-radius:32px;display:block}
    .paid-chip{position:absolute;right:374px;bottom:66px;width:334px;border-radius:24px;overflow:hidden;background:#fff;transform:rotate(-5deg);box-shadow:0 36px 76px -14px rgba(0,0,0,0.58);z-index:3}
    .paid-chip img{width:100%;height:auto;display:block}
    </style></head><body>
      <img class="bg" src="data:image/jpeg;base64,${bgCafe}" />
      <div class="vignette"></div>
      <div class="paid-chip"><img src="data:image/png;base64,${bPaidCard}" /></div>
      <div class="phone"><img src="data:image/png;base64,${bMobCafe}" /></div>
    </body></html>`;
    await renderHtmlToJpg(browser, cafeHumanHtml, 1400, 820, 'art-v5-cafe-human-kipay');

    // 7. REAL RESTAURANT + BẾP PHỐ (680.000 Đ · MB BANK VIETQR)
    const restHumanHtml = `<!doctype html><html><head><meta charset="utf-8"><style>
    *{box-sizing:border-box;margin:0;padding:0}
    body{width:1400px;height:860px;overflow:hidden;position:relative;background:#16100C}
    .bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:brightness(0.80)}
    .vignette{position:absolute;inset:0;background:linear-gradient(120deg, rgba(11,31,58,0.18) 0%, rgba(28,18,12,0.72) 100%)}
    .screen{position:absolute;right:64px;top:92px;width:660px;border-radius:26px;overflow:hidden;transform:rotate(4deg);box-shadow:0 46px 94px -16px rgba(0,0,0,0.68)}
    .screen img{width:100%;height:auto;display:block}
    </style></head><body>
      <img class="bg" src="data:image/jpeg;base64,${bgRest}" />
      <div class="vignette"></div>
      <div class="screen"><img src="data:image/png;base64,${bRest}" /></div>
    </body></html>`;
    await renderHtmlToJpg(browser, restHumanHtml, 1400, 860, 'art-v5-restaurant-kipay');

    // 8. REAL FASHION SHOP + MỘC LINEN (490.000 Đ · ĐA PHƯƠNG THỨC THANH TOÁN)
    const shopHumanHtml = `<!doctype html><html><head><meta charset="utf-8"><style>
    *{box-sizing:border-box;margin:0;padding:0}
    body{width:1400px;height:860px;overflow:hidden;position:relative;background:#1D1713}
    .bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:brightness(0.82)}
    .vignette{position:absolute;inset:0;background:linear-gradient(110deg, rgba(36,24,17,0.22) 0%, rgba(11,31,58,0.68) 100%)}
    .screen{position:absolute;right:60px;bottom:76px;width:660px;border-radius:26px;overflow:hidden;transform:rotate(-4deg);box-shadow:0 46px 94px -16px rgba(0,0,0,0.62)}
    .screen img{width:100%;height:auto;display:block}
    </style></head><body>
      <img class="bg" src="data:image/jpeg;base64,${bgShop}" />
      <div class="vignette"></div>
      <div class="screen"><img src="data:image/png;base64,${bFashion}" /></div>
    </body></html>`;
    await renderHtmlToJpg(browser, shopHumanHtml, 1400, 860, 'art-v5-shop-kipay');

    // 9. NEW! REAL RESORT + LÀNG BIỂN RESORT (ĐẶT CỌC 1.500.000 Đ · BIDV VIETQR)
    const hotelHumanHtml = `<!doctype html><html><head><meta charset="utf-8"><style>
    *{box-sizing:border-box;margin:0;padding:0}
    body{width:1280px;height:960px;overflow:hidden;position:relative;background:#0F1E2E}
    .bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:brightness(0.84)}
    .vignette{position:absolute;inset:0;background:linear-gradient(135deg, rgba(11,31,58,0.16) 0%, rgba(11,31,58,0.72) 100%)}
    .screen{position:absolute;right:52px;top:92px;width:650px;border-radius:26px;overflow:hidden;transform:rotate(4deg);box-shadow:0 46px 94px -16px rgba(0,0,0,0.65)}
    .screen img{width:100%;height:auto;display:block}
    </style></head><body>
      <img class="bg" src="data:image/jpeg;base64,${bgHotel}" />
      <div class="vignette"></div>
      <div class="screen"><img src="data:image/png;base64,${bHotel}" /></div>
    </body></html>`;
    await renderHtmlToJpg(browser, hotelHumanHtml, 1280, 960, 'art-v5-hotel-kipay');

    // 10. NEW! REAL FULFILLMENT WAREHOUSE + KIYO MART (320.000 Đ · TECHCOMBANK VIETQR)
    const ecomHumanHtml = `<!doctype html><html><head><meta charset="utf-8"><style>
    *{box-sizing:border-box;margin:0;padding:0}
    body{width:1400px;height:860px;overflow:hidden;position:relative;background:#161A22}
    .bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:brightness(0.80)}
    .vignette{position:absolute;inset:0;background:linear-gradient(110deg, rgba(11,31,58,0.18) 0%, rgba(11,31,58,0.74) 100%)}
    .screen{position:absolute;right:62px;top:86px;width:680px;border-radius:26px;overflow:hidden;transform:rotate(-4deg);box-shadow:0 46px 94px -16px rgba(0,0,0,0.68)}
    .screen img{width:100%;height:auto;display:block}
    </style></head><body>
      <img class="bg" src="data:image/jpeg;base64,${bgEcom}" />
      <div class="vignette"></div>
      <div class="screen"><img src="data:image/png;base64,${bEcom}" /></div>
    </body></html>`;
    await renderHtmlToJpg(browser, ecomHumanHtml, 1400, 860, 'art-v5-ecommerce-kipay');

    // 11. DIAGONAL REAL KIPAY API v1 + MERCHANT DASHBOARD ON DEEP LOGO NAVY (#0B1F3A)
    const apiDiagHtml = `<!doctype html><html><head><meta charset="utf-8"><style>
    *{box-sizing:border-box;margin:0;padding:0}
    body{width:1400px;height:820px;overflow:hidden;position:relative;
      background:
        radial-gradient(640px 520px at 20% 22%, rgba(20,86,198,0.42), transparent 64%),
        radial-gradient(540px 440px at 84% 80%, rgba(242,101,34,0.24), transparent 64%),
        #0B1F3A;
    }
    .s1{position:absolute;width:780px;top:58px;left:64px;border-radius:24px;overflow:hidden;transform:rotate(-4deg);box-shadow:0 48px 100px -18px rgba(0,0,0,0.65);z-index:2}
    .s1 img{width:100%;height:auto;display:block}
    .s2{position:absolute;width:720px;bottom:48px;right:56px;border-radius:24px;overflow:hidden;transform:rotate(4deg);box-shadow:0 44px 94px -16px rgba(0,0,0,0.66);z-index:4}
    .s2 img{width:100%;height:auto;display:block}
    </style></head><body>
      <div class="s1"><img src="data:image/png;base64,${bApi}" /></div>
      <div class="s2"><img src="data:image/png;base64,${bDash}" /></div>
    </body></html>`;
    await renderHtmlToJpg(browser, apiDiagHtml, 1400, 820, 'art-v5-api-diagonal');

    // Optimize all 11 context-matched artworks into AVIF + WebP and update src/data/imageManifest.json
    const ids = [
      'art-v5-phone-sunlit',
      'art-v5-phone-dark',
      'art-v5-phone-brown',
      'art-v5-hero-sepay-fan',
      'art-v5-diagonal-checkout',
      'art-v5-cafe-human-kipay',
      'art-v5-restaurant-kipay',
      'art-v5-shop-kipay',
      'art-v5-hotel-kipay',
      'art-v5-ecommerce-kipay',
      'art-v5-api-diagonal',
    ];
    const manifestPath = 'src/data/imageManifest.json';
    const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));

    for (const id of ids) {
      const src = path.join(OUT_DIR, `${id}.jpg`);
      const meta = await sharp(src).metadata();
      const avifParts = [], webpParts = [];
      for (const w of [640, 1280]) {
        const avifFile = path.join(OPT_DIR, `${id}-${w}w.avif`);
        const webpFile = path.join(OPT_DIR, `${id}-${w}w.webp`);
        await sharp(src).resize({ width: w, withoutEnlargement: true }).avif({ quality: 64, effort: 5 }).toFile(avifFile);
        await sharp(src).resize({ width: w, withoutEnlargement: true }).webp({ quality: 86, effort: 5 }).toFile(webpFile);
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
    console.log('ALL 11 CONTEXT-MATCHED REAL-PRODUCT ARTWORKS COMPOSITED & OPTIMIZED!');
  } finally {
    await browser.close();
  }
}

main().catch((e) => { console.error(e); process.exit(1); });
