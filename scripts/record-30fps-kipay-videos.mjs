import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { chromium } from 'playwright-core';
import sharp from 'sharp';

const BASE = process.env.KP_APP_URL || 'http://localhost:5173';
const API_BASE = process.env.KP_API_URL || 'http://localhost:4000';
const TMP_REC = '/tmp/kp-cdp-rec';
const OUT_DIR = path.resolve('public/videos');
fs.mkdirSync(TMP_REC, { recursive: true });
fs.mkdirSync(OUT_DIR, { recursive: true });

// Minimalist crisp macOS-style arrow cursor (no cartoon hand, no heavy rings)
async function injectArrowCursor(page) {
  await page.evaluate(() => {
    if (document.getElementById('kp-arrow-cursor')) return;
    const style = document.createElement('style');
    style.textContent = `
      html, body, * { cursor: none !important; }
      #kp-arrow-cursor {
        position: fixed; top: 0; left: 0; z-index: 2147483647;
        pointer-events: none; width: 20px; height: 24px;
        transform-origin: 2px 2px;
        transform: translate3d(640px, 360px, 0) scale(1);
        filter: drop-shadow(0 2px 4px rgba(11, 31, 58, 0.28));
        will-change: transform;
      }
      #kp-arrow-dot {
        position: fixed; top: 0; left: 0; z-index: 2147483646;
        pointer-events: none; width: 26px; height: 26px;
        border-radius: 999px;
        background: rgba(20, 86, 198, 0.14);
        border: 1.5px solid rgba(20, 86, 198, 0.45);
        opacity: 0;
        transform: translate3d(-100px, -100px, 0) scale(0.4);
      }
      @keyframes kpClickDot {
        0% { opacity: 0.85; transform: translate3d(var(--cx), var(--cy), 0) scale(0.4); }
        100% { opacity: 0; transform: translate3d(var(--cx), var(--cy), 0) scale(1.45); }
      }
    `;
    document.head.appendChild(style);
    const dot = document.createElement('div');
    dot.id = 'kp-arrow-dot';
    const cur = document.createElement('div');
    cur.id = 'kp-arrow-cursor';
    cur.innerHTML = `<svg width="20" height="24" viewBox="0 0 20 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M2.2 1.8L17.4 12.6L10.3 13.4L13.5 20.4L10.6 21.8L7.4 14.8L2.2 19.6V1.8Z" fill="#0B1F3A" stroke="#FFFFFF" stroke-width="1.6" stroke-linejoin="round"/>
    </svg>`;
    document.body.appendChild(dot);
    document.body.appendChild(cur);
    window.__kpCurPos = { x: 640, y: 360 };
    window.__kpGlide = (x, y, scale = 1) => {
      window.__kpCurPos = { x, y };
      cur.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${scale})`;
    };
    window.__kpPulse = (x, y) => {
      dot.style.setProperty('--cx', `${(x - 13).toFixed(1)}px`);
      dot.style.setProperty('--cy', `${(y - 13).toFixed(1)}px`);
      dot.style.animation = 'none';
      void dot.offsetWidth;
      dot.style.animation = 'kpClickDot 0.4s cubic-bezier(0.22, 1, 0.36, 1) forwards';
    };
  });
}

let curXY = { x: 640, y: 360 };
async function glideTo(page, tx, ty, durationMs = 520) {
  const sx = curXY.x;
  const sy = curXY.y;
  const steps = Math.max(12, Math.round(durationMs / 16));
  for (let i = 1; i <= steps; i++) {
    const t = i / steps;
    const e = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    const x = sx + (tx - sx) * e;
    const y = sy + (ty - sy) * e;
    await page.evaluate(([px, py]) => window.__kpGlide?.(px, py, 1), [x, y]);
    await page.waitForTimeout(16);
  }
  curXY = { x: tx, y: ty };
}

async function clickLocator(page, locator, { pauseAfter = 1050, moveMs = 500 } = {}) {
  try {
    await locator.waitFor({ state: 'visible', timeout: 3500 });
  } catch {
    return false;
  }
  const box = await locator.boundingBox();
  if (!box) return false;
  const tx = box.x + box.width / 2;
  const ty = box.y + box.height / 2;
  await glideTo(page, tx, ty, moveMs);
  await page.evaluate(
    ([px, py]) => {
      window.__kpGlide?.(px, py, 0.86);
      window.__kpPulse?.(px, py);
    },
    [tx, ty],
  );
  await page.waitForTimeout(85);
  await locator.click({ force: true }).catch(() => {});
  await page.waitForTimeout(85);
  await page.evaluate(([px, py]) => window.__kpGlide?.(px, py, 1), [tx, ty]);
  await page.waitForTimeout(pauseAfter);
  return true;
}

async function typeInto(page, locator, text, { pauseAfter = 550, charDelay = 55 } = {}) {
  const box = await locator.boundingBox();
  if (!box) return false;
  const tx = box.x + Math.min(box.width * 0.35, 160);
  const ty = box.y + box.height / 2;
  await glideTo(page, tx, ty, 460);
  await page.evaluate(
    ([px, py]) => {
      window.__kpGlide?.(px, py, 0.88);
      window.__kpPulse?.(px, py);
    },
    [tx, ty],
  );
  await page.waitForTimeout(75);
  await locator.click({ force: true }).catch(() => {});
  await page.evaluate(([px, py]) => window.__kpGlide?.(px, py, 1), [tx, ty]);
  await locator.fill('');
  for (const ch of text) {
    await page.keyboard.type(ch);
    await page.waitForTimeout(charDelay);
  }
  await page.waitForTimeout(pauseAfter);
  return true;
}

async function smoothScroll(page, toY, durationMs = 700) {
  await page.evaluate(
    ([target, dur]) =>
      new Promise((resolve) => {
        const start = window.scrollY;
        const t0 = performance.now();
        const step = (now) => {
          const p = Math.min(1, (now - t0) / dur);
          const e = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
          window.scrollTo(0, start + (target - start) * e);
          if (p < 1) requestAnimationFrame(step);
          else resolve();
        };
        requestAnimationFrame(step);
      }),
    [toY, durationMs],
  );
}

async function loginSession(email, password) {
  if (!email || !password) return null;
  const res = await fetch(`${API_BASE}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  if (!res.ok) throw new Error(`Auth login failed for ${email}: HTTP ${res.status}`);
  return res.json();
}

async function waitImagesReady(page) {
  await page.evaluate(async () => {
    await document.fonts.ready;
    const imgs = Array.from(document.querySelectorAll('img'));
    await Promise.all(
      imgs.map((img) =>
        img.complete
          ? Promise.resolve()
          : new Promise((resolve) => {
              img.addEventListener('load', resolve, { once: true });
              img.addEventListener('error', resolve, { once: true });
              setTimeout(resolve, 2500);
            }),
      ),
    );
  });
}

async function openCreatedCheckout(page) {
  const createBtn = page.getByRole('button', { name: /\+ Tạo đơn/i }).first();
  await clickLocator(page, createBtn, { pauseAfter: 900 });
  const firstCheckout = page
    .getByRole('link', { name: 'Checkout' })
    .or(page.getByText('Checkout', { exact: true }))
    .first();
  await clickLocator(page, firstCheckout, { pauseAfter: 120 });
  await page.waitForLoadState('networkidle').catch(() => {});
  await page.waitForTimeout(700);
  if (page.url().includes('/sandbox')) {
    const pathText = await page.evaluate(() => {
      const m = document.body.innerText.match(/\/checkout\/[A-Za-z0-9_-]+/);
      return m ? m[0] : null;
    });
    if (pathText) {
      await page.goto(BASE + pathText, { waitUntil: 'networkidle' });
    }
  }
  await waitImagesReady(page);
  await page.waitForFunction(
    () => !document.body.innerText.includes('00:00') || document.querySelectorAll('img').length > 2,
    { timeout: 4000 },
  ).catch(() => {});
  await page.waitForTimeout(700);
  await injectArrowCursor(page);
  curXY = { x: 640, y: 360 };
  await page.waitForTimeout(450);
}

async function recordRealVideo(browser, { id, url, auth, run }) {
  const recDir = path.join(TMP_REC, id);
  fs.rmSync(recDir, { recursive: true, force: true });
  fs.mkdirSync(recDir, { recursive: true });

  const context = await browser.newContext({
    viewport: { width: 1280, height: 720 },
    deviceScaleFactor: 1,
    colorScheme: 'light',
    reducedMotion: 'no-preference',
  });
  if (auth?.token && auth?.user) {
    await context.addInitScript(
      ({ token, user }) => {
        localStorage.setItem('kiyopay_session_token', token);
        localStorage.setItem('kiyopay_session_user', JSON.stringify(user));
      },
      auth,
    );
  }
  const page = await context.newPage();

  // Wait completely ready BEFORE starting screencast -> zero blank/flash frames
  await page.goto(BASE + url, { waitUntil: 'networkidle' });
  await waitImagesReady(page);
  await page.waitForTimeout(550);
  await injectArrowCursor(page);
  curXY = { x: 640, y: 360 };
  await page.waitForTimeout(200);

  const cdp = await context.newCDPSession(page);
  const frames = [];
  let idx = 0;
  cdp.on('Page.screencastFrame', async ({ data, metadata, sessionId }) => {
    const file = path.join(recDir, `f_${String(idx++).padStart(5, '0')}.png`);
    fs.writeFileSync(file, Buffer.from(data, 'base64'));
    frames.push({ file, ts: metadata.timestamp });
    try {
      await cdp.send('Page.screencastFrameAck', { sessionId });
    } catch {}
  });
  await cdp.send('Page.startScreencast', {
    format: 'png',
    everyNthFrame: 1,
    maxWidth: 1280,
    maxHeight: 720,
  });

  const tStart = Date.now() / 1000;
  await page.waitForTimeout(320);
  await run(page);
  await page.waitForTimeout(650);
  const tEnd = Date.now() / 1000;

  await cdp.send('Page.stopScreencast').catch(() => {});
  await page.waitForTimeout(140);
  await context.close();

  if (frames.length < 3) {
    throw new Error(`Too few frames captured for ${id}: ${frames.length}`);
  }

  const listPath = path.join(recDir, 'frames.txt');
  let listTxt = '';
  for (let i = 0; i < frames.length; i++) {
    const cur = frames[i];
    const nextTs = i < frames.length - 1 ? frames[i + 1].ts : Math.max(cur.ts + 0.55, tEnd);
    const dur = Math.max(0.033, Math.min(2.6, nextTs - cur.ts));
    listTxt += `file '${cur.file}'\nduration ${dur.toFixed(4)}\n`;
  }
  listTxt += `file '${frames[frames.length - 1].file}'\n`;
  fs.writeFileSync(listPath, listTxt);

  const outMp4 = path.join(OUT_DIR, `demo-${id}.mp4`);
  const outPoster = path.join(OUT_DIR, `demo-${id}.webp`);

  // Exact constant 30fps CFR + locked BT.709 / TV range metadata -> ZERO flicker or crossfade brightness shift
  execFileSync(
    'ffmpeg',
    [
      '-y',
      '-f', 'concat',
      '-safe', '0',
      '-i', listPath,
      '-vf', 'scale=1280:720:flags=lanczos:out_color_matrix=bt709:out_range=tv,fps=30,format=yuv420p',
      '-fps_mode', 'cfr',
      '-r', '30',
      '-c:v', 'libx264',
      '-preset', 'medium',
      '-crf', '21',
      '-profile:v', 'high',
      '-x264-params', 'colorprim=bt709:transfer=bt709:colormatrix=bt709:fullrange=off',
      '-color_primaries', 'bt709',
      '-color_trc', 'bt709',
      '-colorspace', 'bt709',
      '-color_range', 'tv',
      '-bsf:v', 'h264_metadata=colour_primaries=1:transfer_characteristics=1:matrix_coefficients=1:video_full_range_flag=0',
      '-movflags', '+faststart',
      '-an',
      outMp4,
    ],
    { stdio: 'ignore' },
  );

  const posterSrc = frames[Math.min(frames.length - 1, Math.floor(frames.length * 0.56))].file;
  await sharp(posterSrc).webp({ quality: 84, effort: 4 }).toFile(outPoster);

  const probe = execFileSync(
    'ffprobe',
    [
      '-v', 'error',
      '-select_streams', 'v:0',
      '-show_entries', 'stream=r_frame_rate,avg_frame_rate,width,height,color_space,color_primaries,color_transfer,duration',
      '-of', 'default=noprint_wrappers=1',
      outMp4,
    ],
    { encoding: 'utf8' },
  );
  const szKb = Math.round(fs.statSync(outMp4).size / 1024);
  console.log(`30FPS OK demo-${id}.mp4 (${frames.length}f, ${(tEnd - tStart).toFixed(1)}s, ${szKb}KB) | ${probe.trim().replaceAll('\n', ' | ')}`);
  fs.rmSync(recDir, { recursive: true, force: true });
}

const execCandidates = ['/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser'];
const executablePath = execCandidates.find((p) => fs.existsSync(p));
const browser = await chromium.launch(
  executablePath
    ? { executablePath, args: ['--no-sandbox', '--force-color-profile=srgb'] }
    : { args: ['--no-sandbox', '--force-color-profile=srgb'] },
);

const ONLY = new Set(process.argv.slice(2));
const want = (id) => ONLY.size === 0 || ONLY.has(id);

const merchantEmail = process.env.KP_MERCHANT_EMAIL || 'merchant@kiyo.vn';
const merchantPass = process.env.KP_MERCHANT_PASS || '';
const adminEmail = process.env.KP_ADMIN_EMAIL || 'admin@kiyo.vn';
const adminPass = process.env.KP_ADMIN_PASS || '';

try {
  let merchantAuth = null;
  let adminAuth = null;
  if ((want('merchant-overview') || want('merchant-api-webhook')) && merchantPass) {
    merchantAuth = await loginSession(merchantEmail, merchantPass);
  }
  if (want('admin-ledger') && adminPass) {
    adminAuth = await loginSession(adminEmail, adminPass);
  }

  // --- A. REAL CHECKOUT & GATEWAY ---
  if (want('gateway-vietqr')) await recordRealVideo(browser, {
    id: 'gateway-vietqr',
    url: '/sandbox',
    run: async (page) => {
      await openCreatedCheckout(page);
      const qrMethod = page.getByText(/Chuyển khoản VietQR/i).first();
      await clickLocator(page, qrMethod, { pauseAfter: 2100 });
      await glideTo(page, 840, 420, 620);
      await page.waitForTimeout(1000);
    },
  });

  if (want('checkout-card')) await recordRealVideo(browser, {
    id: 'checkout-card',
    url: '/sandbox',
    run: async (page) => {
      await openCreatedCheckout(page);
      const cardMethod = page.getByText(/Thẻ Visa/i).first();
      await clickLocator(page, cardMethod, { pauseAfter: 1800 });
      await glideTo(page, 820, 390, 640);
      await page.waitForTimeout(1200);
    },
  });

  if (want('checkout-wallet')) await recordRealVideo(browser, {
    id: 'checkout-wallet',
    url: '/sandbox',
    run: async (page) => {
      await openCreatedCheckout(page);
      const walletMethod = page.getByText(/Ví KIPAY/i).first();
      await clickLocator(page, walletMethod, { pauseAfter: 1600 });
      await glideTo(page, 780, 410, 600);
      await page.waitForTimeout(1100);
    },
  });

  // --- B. REAL DEVELOPER API & SANDBOX ---
  if (want('api-banks')) await recordRealVideo(browser, {
    id: 'api-banks',
    url: '/developer',
    run: async (page) => {
      const sendBtn = page.getByRole('button', { name: 'Gửi request' }).first();
      await clickLocator(page, sendBtn, { pauseAfter: 1600 });
      await clickLocator(page, page.getByText('/api/v1/payment-methods').first(), { pauseAfter: 800 });
      await clickLocator(page, sendBtn, { pauseAfter: 1500 });
    },
  });

  if (want('payment-link')) await recordRealVideo(browser, {
    id: 'payment-link',
    url: '/developer',
    run: async (page) => {
      await clickLocator(page, page.getByText('/api/v1/payment-links').first(), { pauseAfter: 850 });
      await clickLocator(page, page.getByRole('button', { name: 'Gửi request' }).first(), { pauseAfter: 1800 });
      await clickLocator(page, page.getByRole('button', { name: /Copy/i }).first(), { pauseAfter: 850 });
    },
  });

  if (want('webhook-hmac')) await recordRealVideo(browser, {
    id: 'webhook-hmac',
    url: '/developer',
    run: async (page) => {
      await clickLocator(page, page.getByRole('button', { name: 'Webhook', exact: true }).first(), { pauseAfter: 1400 });
      await clickLocator(page, page.getByRole('button', { name: /Copy/i }).first(), { pauseAfter: 900 });
      await clickLocator(page, page.getByRole('button', { name: 'Node / TS', exact: true }).first(), { pauseAfter: 1100 });
      await clickLocator(page, page.getByRole('button', { name: 'Python', exact: true }).first(), { pauseAfter: 1000 });
    },
  });

  if (want('api-transactions')) await recordRealVideo(browser, {
    id: 'api-transactions',
    url: '/developer',
    run: async (page) => {
      const sendBtn = page.getByRole('button', { name: 'Gửi request' }).first();
      await clickLocator(page, page.getByText('/api/v1/transactions').first(), { pauseAfter: 800 });
      await clickLocator(page, sendBtn, { pauseAfter: 1700 });
      await clickLocator(page, page.getByText('/api/v1/payments/{id}').first(), { pauseAfter: 750 });
      await clickLocator(page, sendBtn, { pauseAfter: 1500 });
    },
  });

  if (want('api-refund-reconcile')) await recordRealVideo(browser, {
    id: 'api-refund-reconcile',
    url: '/developer',
    run: async (page) => {
      const sendBtn = page.getByRole('button', { name: 'Gửi request' }).first();
      await clickLocator(page, page.getByText('/api/v1/reconciliation').first(), { pauseAfter: 850 });
      await clickLocator(page, sendBtn, { pauseAfter: 1650 });
      await clickLocator(page, page.getByText('/api/v1/refunds').first(), { pauseAfter: 850 });
      await clickLocator(page, sendBtn, { pauseAfter: 1500 });
    },
  });

  if (want('api-cancel-payment')) await recordRealVideo(browser, {
    id: 'api-cancel-payment',
    url: '/developer',
    run: async (page) => {
      const sendBtn = page.getByRole('button', { name: 'Gửi request' }).first();
      await clickLocator(page, page.getByText('/api/v1/payments').first(), { pauseAfter: 700 });
      await clickLocator(page, sendBtn, { pauseAfter: 1200 });
      await clickLocator(page, page.getByText('/api/v1/payments/{id}/cancel').first(), { pauseAfter: 850 });
      await clickLocator(page, sendBtn, { pauseAfter: 1600 });
    },
  });

  if (want('sdk-snippets')) await recordRealVideo(browser, {
    id: 'sdk-snippets',
    url: '/developer',
    run: async (page) => {
      await clickLocator(page, page.getByRole('button', { name: 'Node / TS', exact: true }).first(), { pauseAfter: 1250 });
      await clickLocator(page, page.getByRole('button', { name: 'PHP', exact: true }).first(), { pauseAfter: 1250 });
      await clickLocator(page, page.getByRole('button', { name: 'Python', exact: true }).first(), { pauseAfter: 1250 });
      await clickLocator(page, page.getByRole('button', { name: /Copy/i }).first(), { pauseAfter: 900 });
    },
  });

  if (want('cashflow-reconcile')) await recordRealVideo(browser, {
    id: 'cashflow-reconcile',
    url: '/sandbox',
    run: async (page) => {
      await clickLocator(page, page.getByRole('button', { name: /\+ Tạo đơn/i }).first(), { pauseAfter: 1000 });
      await clickLocator(page, page.getByRole('button', { name: 'Thành công', exact: true }).first(), { pauseAfter: 850 });
      await clickLocator(page, page.getByRole('button', { name: 'Chuyển thiếu', exact: true }).first(), { pauseAfter: 800 });
      await clickLocator(page, page.getByRole('button', { name: 'Chuyển trùng', exact: true }).first(), { pauseAfter: 800 });
      await clickLocator(page, page.getByRole('button', { name: 'Sai chữ ký 401', exact: true }).first(), { pauseAfter: 1000 });
    },
  });

  if (want('sandbox-edge-cases')) await recordRealVideo(browser, {
    id: 'sandbox-edge-cases',
    url: '/sandbox',
    run: async (page) => {
      await clickLocator(page, page.getByRole('button', { name: /\+ Tạo đơn/i }).first(), { pauseAfter: 1000 });
      await clickLocator(page, page.getByRole('button', { name: 'Chuyển thừa', exact: true }).first(), { pauseAfter: 850 });
      await clickLocator(page, page.getByRole('button', { name: 'Chuyển muộn', exact: true }).first(), { pauseAfter: 800 });
      await clickLocator(page, page.getByRole('button', { name: 'Thất bại', exact: true }).first(), { pauseAfter: 800 });
      await clickLocator(page, page.getByRole('button', { name: 'Hết hạn', exact: true }).first(), { pauseAfter: 950 });
    },
  });

  // --- C. REAL AUTHENTICATED PORTALS & LOOKUP ---
  if (want('merchant-overview') && merchantAuth) await recordRealVideo(browser, {
    id: 'merchant-overview',
    url: '/merchant',
    auth: merchantAuth,
    run: async (page) => {
      await glideTo(page, 460, 210, 620);
      await page.waitForTimeout(1050);
      await glideTo(page, 780, 210, 600);
      await page.waitForTimeout(850);
      await clickLocator(page, page.locator('aside button').filter({ hasText: /^Giao dịch$/ }).first(), { pauseAfter: 1500 });
      await glideTo(page, 620, 380, 650);
      await page.waitForTimeout(1100);
    },
  });

  if (want('merchant-api-webhook') && merchantAuth) await recordRealVideo(browser, {
    id: 'merchant-api-webhook',
    url: '/merchant',
    auth: merchantAuth,
    run: async (page) => {
      await clickLocator(page, page.locator('aside button').filter({ hasText: /^Ứng dụng$/ }).first(), { pauseAfter: 1100 });
      await clickLocator(page, page.locator('aside button').filter({ hasText: /Payment Links/i }).first(), { pauseAfter: 1150 });
      await clickLocator(page, page.locator('aside button').filter({ hasText: /^API$/ }).first(), { pauseAfter: 1100 });
      await clickLocator(page, page.locator('aside button').filter({ hasText: /^Webhook$/ }).first(), { pauseAfter: 1350 });
    },
  });

  if (want('admin-ledger') && adminAuth) await recordRealVideo(browser, {
    id: 'admin-ledger',
    url: '/admin',
    auth: adminAuth,
    run: async (page) => {
      await glideTo(page, 520, 200, 600);
      await page.waitForTimeout(1000);
      await clickLocator(page, page.locator('aside button').filter({ hasText: /Sổ cái kép/i }).first(), { pauseAfter: 1350 });
      await clickLocator(page, page.locator('aside button').filter({ hasText: /^Đối soát$/ }).first(), { pauseAfter: 1250 });
      await clickLocator(page, page.locator('aside button').filter({ hasText: /Kiểm toán/i }).first(), { pauseAfter: 1250 });
    },
  });

  if (want('lookup-tx')) await recordRealVideo(browser, {
    id: 'lookup-tx',
    url: '/lookup',
    run: async (page) => {
      const input = page.locator('input').first();
      await typeInto(page, input, 'KSHOP331341107B0', { pauseAfter: 450, charDelay: 48 });
      await clickLocator(page, page.getByRole('button', { name: /Tìm|Search/i }).first(), { pauseAfter: 1850 });
      await glideTo(page, 540, 310, 640);
      await page.waitForTimeout(1150);
    },
  });

  // --- D. EXISTING & NEW INTERACTIVE SHOWCASE SCENES ---
  if (want('qr-online')) await recordRealVideo(browser, {
    id: 'qr-online',
    url: '/showcase/cafe',
    run: async (page) => {
      await glideTo(page, 890, 310, 640);
      await page.waitForTimeout(950);
      const copyBtn = page.locator('button').filter({ has: page.locator('svg') }).last();
      await clickLocator(page, copyBtn, { pauseAfter: 1200 });
      await glideTo(page, 280, 520, 660);
      await page.waitForTimeout(950);
    },
  });

  if (want('showcase-dashboard')) await recordRealVideo(browser, {
    id: 'showcase-dashboard',
    url: '/showcase/dashboard',
    run: async (page) => {
      await glideTo(page, 250, 175, 620);
      await page.waitForTimeout(850);
      await glideTo(page, 640, 175, 620);
      await page.waitForTimeout(800);
      await smoothScroll(page, 220, 720);
      await page.waitForTimeout(950);
      await glideTo(page, 860, 440, 640);
      await page.waitForTimeout(900);
      await smoothScroll(page, 0, 700);
      await page.waitForTimeout(750);
    },
  });

  if (want('showcase-ecommerce')) await recordRealVideo(browser, {
    id: 'showcase-ecommerce',
    url: '/showcase/ecommerce',
    run: async (page) => {
      await glideTo(page, 900, 290, 660);
      await page.waitForTimeout(950);
      const copyBtn = page.locator('button').filter({ has: page.locator('svg') }).last();
      await clickLocator(page, copyBtn, { pauseAfter: 1200 });
      await glideTo(page, 310, 500, 640);
      await page.waitForTimeout(950);
    },
  });

  if (want('showcase-fashion')) await recordRealVideo(browser, {
    id: 'showcase-fashion',
    url: '/showcase/fashion',
    run: async (page) => {
      await clickLocator(page, page.getByText(/Thẻ Visa/i).first(), { pauseAfter: 950 });
      await clickLocator(page, page.getByText(/Ví KIPAY/i).first(), { pauseAfter: 950 });
      await clickLocator(page, page.getByText(/Thẻ cào/i).first(), { pauseAfter: 950 });
      await clickLocator(page, page.getByText(/Chuyển khoản VietQR/i).first(), { pauseAfter: 1050 });
    },
  });

  if (want('showcase-restaurant')) await recordRealVideo(browser, {
    id: 'showcase-restaurant',
    url: '/showcase/restaurant',
    run: async (page) => {
      await glideTo(page, 890, 310, 640);
      await page.waitForTimeout(950);
      const copyBtn = page.locator('button').filter({ has: page.locator('svg') }).last();
      await clickLocator(page, copyBtn, { pauseAfter: 1200 });
      await glideTo(page, 280, 480, 650);
      await page.waitForTimeout(900);
    },
  });

  if (want('showcase-hotel')) await recordRealVideo(browser, {
    id: 'showcase-hotel',
    url: '/showcase/hotel',
    run: async (page) => {
      await glideTo(page, 890, 310, 650);
      await page.waitForTimeout(1050);
      const copyBtn = page.locator('button').filter({ has: page.locator('svg') }).last();
      await clickLocator(page, copyBtn, { pauseAfter: 1150 });
      await glideTo(page, 290, 470, 660);
      await page.waitForTimeout(950);
    },
  });

  if (want('showcase-paid')) await recordRealVideo(browser, {
    id: 'showcase-paid',
    url: '/showcase/paid',
    run: async (page) => {
      await glideTo(page, 780, 260, 640);
      await page.waitForTimeout(1100);
      await glideTo(page, 340, 420, 660);
      await page.waitForTimeout(1000);
      await glideTo(page, 780, 480, 620);
      await page.waitForTimeout(1000);
    },
  });

  if (want('showcase-bank-switch')) await recordRealVideo(browser, {
    id: 'showcase-bank-switch',
    url: '/showcase/bank-switch',
    run: async (page) => {
      await clickLocator(page, page.getByRole('button', { name: /MBBank/i }).first(), { pauseAfter: 900 });
      await clickLocator(page, page.getByRole('button', { name: /BIDV/i }).first(), { pauseAfter: 900 });
      await clickLocator(page, page.getByRole('button', { name: /Techcombank/i }).first(), { pauseAfter: 900 });
      await clickLocator(page, page.getByRole('button', { name: /ACB/i }).first(), { pauseAfter: 850 });
      await clickLocator(page, page.getByRole('button', { name: /VPBank/i }).first(), { pauseAfter: 850 });
      await clickLocator(page, page.getByRole('button', { name: /Vietcombank/i }).first(), { pauseAfter: 900 });
    },
  });

  if (want('showcase-pos-counter')) await recordRealVideo(browser, {
    id: 'showcase-pos-counter',
    url: '/showcase/pos-counter',
    run: async (page) => {
      await clickLocator(page, page.getByRole('button', { name: 'Thêm Trà đào cam sả' }), { pauseAfter: 700 });
      await clickLocator(page, page.getByRole('button', { name: 'Thêm Matcha sữa yến mạch' }), { pauseAfter: 800 });
      await clickLocator(page, page.getByRole('button', { name: 'Thêm Cà phê sữa đá' }), { pauseAfter: 700 });
      await clickLocator(page, page.getByRole('button', { name: /Xác nhận đã nhận tiền/i }), { pauseAfter: 1700 });
    },
  });

  if (want('showcase-soundbox')) await recordRealVideo(browser, {
    id: 'showcase-soundbox',
    url: '/showcase/soundbox',
    run: async (page) => {
      await clickLocator(page, page.getByRole('button', { name: /280\.000/i }), { pauseAfter: 1100 });
      await clickLocator(page, page.getByRole('button', { name: /480\.000/i }), { pauseAfter: 1100 });
      await clickLocator(page, page.getByRole('button', { name: /680\.000/i }), { pauseAfter: 1100 });
      await clickLocator(page, page.getByRole('button', { name: /50\.000/i }), { pauseAfter: 1000 });
    },
  });

  if (want('showcase-webhook-hub')) await recordRealVideo(browser, {
    id: 'showcase-webhook-hub',
    url: '/showcase/webhook-hub',
    run: async (page) => {
      await clickLocator(page, page.getByRole('button', { name: 'payment.underpaid' }), { pauseAfter: 1450 });
      await clickLocator(page, page.getByRole('button', { name: 'payment.duplicate' }), { pauseAfter: 1450 });
      await clickLocator(page, page.getByRole('button', { name: 'payment.refunded' }), { pauseAfter: 1450 });
      await clickLocator(page, page.getByRole('button', { name: 'payment.succeeded' }), { pauseAfter: 1300 });
    },
  });

  if (want('showcase-reconcile-csv')) await recordRealVideo(browser, {
    id: 'showcase-reconcile-csv',
    url: '/showcase/reconcile-csv',
    run: async (page) => {
      await clickLocator(page, page.getByRole('button', { name: /Khớp lệnh/i }), { pauseAfter: 2000 });
      await clickLocator(page, page.getByRole('button', { name: /CSV/i }), { pauseAfter: 1500 });
    },
  });
} finally {
  await browser.close();
  fs.rmSync(TMP_REC, { recursive: true, force: true });
}
