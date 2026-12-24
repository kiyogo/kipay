import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { chromium } from 'playwright-core';
import sharp from 'sharp';

const BASE = 'http://localhost:5173';
const TMP_REC = '/tmp/kp-cdp-rec';
const OUT_DIR = path.resolve('public/videos');
fs.rmSync(TMP_REC, { recursive: true, force: true });
fs.mkdirSync(TMP_REC, { recursive: true });
fs.mkdirSync(OUT_DIR, { recursive: true });

// Minimalist crisp macOS-style arrow cursor (NO ugly cartoon hand, NO harsh rings)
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
        pointer-events: none; width: 28px; height: 28px;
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
      dot.style.setProperty('--cx', `${(x - 14).toFixed(1)}px`);
      dot.style.setProperty('--cy', `${(y - 14).toFixed(1)}px`);
      dot.style.animation = 'none';
      void dot.offsetWidth;
      dot.style.animation = 'kpClickDot 0.4s cubic-bezier(0.22, 1, 0.36, 1) forwards';
    };
  });
}

let curXY = { x: 640, y: 360 };
async function glideTo(page, tx, ty, durationMs = 540) {
  const sx = curXY.x, sy = curXY.y;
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

async function clickLocator(page, locator, { pauseAfter = 1200, moveMs = 540 } = {}) {
  const box = await locator.boundingBox();
  if (!box) return false;
  const tx = box.x + box.width / 2;
  const ty = box.y + box.height / 2;
  await glideTo(page, tx, ty, moveMs);
  await page.evaluate(([px, py]) => {
    window.__kpGlide?.(px, py, 0.86);
    window.__kpPulse?.(px, py);
  }, [tx, ty]);
  await page.waitForTimeout(90);
  await locator.click({ force: true }).catch(() => {});
  await page.waitForTimeout(90);
  await page.evaluate(([px, py]) => window.__kpGlide?.(px, py, 1), [tx, ty]);
  await page.waitForTimeout(pauseAfter);
  return true;
}

async function recordRealVideo(browser, { id, url, run }) {
  const recDir = path.join(TMP_REC, id);
  fs.mkdirSync(recDir, { recursive: true });
  const context = await browser.newContext({
    viewport: { width: 1280, height: 720 },
    deviceScaleFactor: 1,
    colorScheme: 'light',
    reducedMotion: 'no-preference',
  });
  const page = await context.newPage();

  // Wait for page completely ready BEFORE starting screencast (zero blank/flash frames!)
  await page.goto(BASE + url, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(500);
  await injectArrowCursor(page);
  curXY = { x: 640, y: 360 };
  await page.waitForTimeout(180);

  // Start lossless PNG CDP screencast with real compositor timestamps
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

  // Trigger a clean first frame & run real user actions
  const tStart = Date.now() / 1000;
  await page.waitForTimeout(300);
  await run(page);
  await page.waitForTimeout(700);
  const tEnd = Date.now() / 1000;

  await cdp.send('Page.stopScreencast').catch(() => {});
  await page.waitForTimeout(150);
  await context.close();

  if (frames.length < 3) {
    throw new Error(`Too few frames captured for ${id}: ${frames.length}`);
  }

  // Build exact real-time ffmpeg concat playlist so playback speed matches real interaction 1:1
  const listPath = path.join(recDir, 'frames.txt');
  let listTxt = '';
  for (let i = 0; i < frames.length; i++) {
    const cur = frames[i];
    const nextTs = i < frames.length - 1 ? frames[i + 1].ts : Math.max(cur.ts + 0.5, tEnd);
    const dur = Math.max(0.033, Math.min(2.5, nextTs - cur.ts));
    listTxt += `file '${cur.file}'\nduration ${dur.toFixed(4)}\n`;
  }
  // ffmpeg concat requires repeating last file path
  listTxt += `file '${frames[frames.length - 1].file}'\n`;
  fs.writeFileSync(listPath, listTxt);

  const outMp4 = path.join(OUT_DIR, `demo-${id}.mp4`);
  const outPoster = path.join(OUT_DIR, `demo-${id}.webp`);

  // Encode exact constant 30fps CFR, bt709 color-locked, ZERO brightness/gamma jump!
  execFileSync('ffmpeg', [
    '-y',
    '-f', 'concat',
    '-safe', '0',
    '-i', listPath,
    '-vf', 'scale=1280:720:flags=lanczos,fps=30,format=yuv420p',
    '-fps_mode', 'cfr',
    '-r', '30',
    '-c:v', 'libx264',
    '-preset', 'medium',
    '-crf', '20',
    '-profile:v', 'high',
    '-color_primaries', 'bt709',
    '-color_trc', 'bt709',
    '-colorspace', 'bt709',
    '-movflags', '+faststart',
    '-an',
    outMp4,
  ], { stdio: 'ignore' });

  // Crisp poster frame from mid-interaction
  const posterSrc = frames[Math.min(frames.length - 1, Math.floor(frames.length * 0.58))].file;
  await sharp(posterSrc).webp({ quality: 86, effort: 4 }).toFile(outPoster);

  const probe = execFileSync('ffprobe', [
    '-v', 'error', '-show_entries', 'format=duration:stream=r_frame_rate,avg_frame_rate,width,height',
    '-of', 'default=noprint_wrappers=1', outMp4,
  ], { encoding: 'utf8' });
  const szKb = Math.round(fs.statSync(outMp4).size / 1024);
  const meta = probe.trim().split('\n').join(' | ');
  console.log(`30FPS DONE demo-${id}.mp4 (${frames.length} cdp frames, ${(tEnd - tStart).toFixed(1)}s, ${szKb} KB) | ${meta}`);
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

try {
  // 1. REAL Gateway Checkout inside localhost:5173/sandbox -> clicks real + Tạo đơn -> opens real Checkout page in same tab!
  if (want('gateway-vietqr')) await recordRealVideo(browser, {
    id: 'gateway-vietqr',
    url: '/sandbox',
    run: async (page) => {
      const createBtn = page.getByRole('button', { name: /\+ Tạo đơn/i }).first();
      await clickLocator(page, createBtn, { pauseAfter: 900 });
      const firstCheckout = page.getByRole('link', { name: 'Checkout' }).or(page.getByText('Checkout', { exact: true })).first();
      await clickLocator(page, firstCheckout, { pauseAfter: 100 });
      // Wait if Checkout navigated in-tab or opened popup
      await page.waitForLoadState('networkidle').catch(() => {});
      await page.waitForTimeout(1000);
      if (page.url().includes('/sandbox')) {
        // Fallback: read the created checkout path straight from the log bar
        const pathText = await page.evaluate(() => {
          const m = document.body.innerText.match(/\/checkout\/[A-Za-z0-9_-]+/);
          return m ? m[0] : null;
        });
        if (pathText) {
          await page.goto(BASE + pathText, { waitUntil: 'networkidle' });
          await page.waitForTimeout(600);
        }
      }
      await injectArrowCursor(page);
      curXY = { x: 640, y: 360 };
      await page.waitForTimeout(700);
      const qrMethod = page.getByText(/Chuyển khoản VietQR/i).first();
      if (await qrMethod.count()) {
        await clickLocator(page, qrMethod, { pauseAfter: 2400 });
      }
      await glideTo(page, 850, 430, 650);
      await page.waitForTimeout(1300);
    },
  });

  // 2. REAL API Developer Portal — POST /api/v1/payments + GET /api/v1/payment-methods
  if (want('api-banks')) await recordRealVideo(browser, {
    id: 'api-banks',
    url: '/developer',
    run: async (page) => {
      const sendBtn = page.getByRole('button', { name: 'Gửi request' }).first();
      await clickLocator(page, sendBtn, { pauseAfter: 1800 });
      const methodsBtn = page.getByText('/api/v1/payment-methods').first();
      await clickLocator(page, methodsBtn, { pauseAfter: 900 });
      await clickLocator(page, sendBtn, { pauseAfter: 1600 });
    },
  });

  // 3. REAL Webhook Docs & Copy inside localhost:5173/developer
  if (want('webhook-hmac')) await recordRealVideo(browser, {
    id: 'webhook-hmac',
    url: '/developer',
    run: async (page) => {
      const whTab = page.getByRole('button', { name: 'Webhook', exact: true }).first();
      await clickLocator(page, whTab, { pauseAfter: 1500 });
      const copyBtn = page.getByRole('button', { name: /Copy/i }).first();
      await clickLocator(page, copyBtn, { pauseAfter: 1000 });
      const nodeTab = page.getByRole('button', { name: 'Node / TS', exact: true }).first();
      await clickLocator(page, nodeTab, { pauseAfter: 1100 });
      const pyTab = page.getByRole('button', { name: 'Python', exact: true }).first();
      await clickLocator(page, pyTab, { pauseAfter: 1000 });
    },
  });

  // 4. REAL Payment Link API inside localhost:5173/developer
  if (want('payment-link')) await recordRealVideo(browser, {
    id: 'payment-link',
    url: '/developer',
    run: async (page) => {
      const plBtn = page.getByText('/api/v1/payment-links').first();
      await clickLocator(page, plBtn, { pauseAfter: 900 });
      const sendBtn = page.getByRole('button', { name: 'Gửi request' }).first();
      await clickLocator(page, sendBtn, { pauseAfter: 1900 });
      const copyBtn = page.getByRole('button', { name: /Copy/i }).first();
      await clickLocator(page, copyBtn, { pauseAfter: 900 });
    },
  });

  // 5. REAL Online QR / Showcase VietQR from localhost:5173/showcase/api
  if (want('qr-online')) await recordRealVideo(browser, {
    id: 'qr-online',
    url: '/showcase/api',
    run: async (page) => {
      await glideTo(page, 890, 320, 700);
      await page.waitForTimeout(1000);
      const copyIcons = page.locator('button').filter({ has: page.locator('svg') });
      const cnt = await copyIcons.count();
      if (cnt >= 2) {
        await clickLocator(page, copyIcons.nth(cnt - 1), { pauseAfter: 1300 });
      }
      await glideTo(page, 260, 560, 680);
      await page.waitForTimeout(900);
    },
  });

  // 6. REAL Sandbox Simulator Events inside localhost:5173/sandbox
  if (want('cashflow-reconcile')) await recordRealVideo(browser, {
    id: 'cashflow-reconcile',
    url: '/sandbox',
    run: async (page) => {
      const createBtn = page.getByRole('button', { name: /\+ Tạo đơn/i }).first();
      await clickLocator(page, createBtn, { pauseAfter: 1200 });
      const okBtn = page.getByRole('button', { name: 'Thành công', exact: true }).first();
      await clickLocator(page, okBtn, { pauseAfter: 950 });
      const underBtn = page.getByRole('button', { name: 'Chuyển thiếu', exact: true }).first();
      await clickLocator(page, underBtn, { pauseAfter: 900 });
      const dupBtn = page.getByRole('button', { name: 'Chuyển trùng', exact: true }).first();
      await clickLocator(page, dupBtn, { pauseAfter: 900 });
      const sigErrBtn = page.getByRole('button', { name: 'Sai chữ ký 401', exact: true }).first();
      await clickLocator(page, sigErrBtn, { pauseAfter: 1100 });
    },
  });
} finally {
  await browser.close();
  fs.rmSync(TMP_REC, { recursive: true, force: true });
}
