import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { chromium } from 'playwright-core';
import sharp from 'sharp';

const BASE = 'http://127.0.0.1:4173';
const OUT_DIR = path.resolve('public/videos');
const FPS = 20;
const INTERVAL_MS = Math.round(1000 / FPS);
fs.mkdirSync(OUT_DIR, { recursive: true });

async function injectCursor(page) {
  await page.evaluate(() => {
    if (document.getElementById('kp-rec-cursor')) return;
    const style = document.createElement('style');
    style.textContent = `
      #kp-rec-cursor {
        position: fixed; top: 0; left: 0; z-index: 2147483647;
        pointer-events: none; width: 30px; height: 34px;
        filter: drop-shadow(0 5px 10px rgba(11,31,58,0.28));
        transform: translate(640px, 360px);
        transition: transform 0.04s linear;
      }
      #kp-rec-ripple {
        position: fixed; top: 0; left: 0; z-index: 2147483646;
        pointer-events: none; width: 42px; height: 42px;
        border-radius: 999px; border: 3px solid #1456C6;
        background: rgba(20,86,198,0.18); opacity: 0;
        transform: translate(-100px, -100px) scale(0.3);
      }
      @keyframes kpRipple {
        0% { opacity: 0.95; transform: translate(var(--rx), var(--ry)) scale(0.3); }
        100% { opacity: 0; transform: translate(var(--rx), var(--ry)) scale(1.65); }
      }
    `;
    document.head.appendChild(style);
    const cur = document.createElement('div');
    cur.id = 'kp-rec-cursor';
    cur.innerHTML = `<svg width="30" height="34" viewBox="0 0 32 36" fill="none"><path d="M11 4.5C11 3.12 12.12 2 13.5 2C14.88 2 16 3.12 16 4.5V15.5L23.2 17.6C25.1 18.15 26.2 20.05 25.8 22L24.1 29.8C23.6 32.1 21.6 33.7 19.2 33.7H12.3C9.6 33.7 7.1 32.2 5.9 29.8L2.6 23.1C2 21.9 2.4 20.4 3.6 19.7C4.7 19 6.1 19.3 6.9 20.3L9.5 23.5V4.5H11Z" fill="white" stroke="#0B1F3A" stroke-width="2" stroke-linejoin="round"/></svg>`;
    const rip = document.createElement('div');
    rip.id = 'kp-rec-ripple';
    document.body.appendChild(rip);
    document.body.appendChild(cur);
    window.__kpMove = (x, y) => { cur.style.transform = `translate(${x}px, ${y}px)`; };
    window.__kpClick = (x, y) => {
      rip.style.setProperty('--rx', `${x - 12}px`);
      rip.style.setProperty('--ry', `${y - 12}px`);
      rip.style.animation = 'none';
      void rip.offsetWidth;
      rip.style.animation = 'kpRipple 0.45s ease-out forwards';
    };
  });
}

let lastPos = { x: 640, y: 360 };
async function smoothMove(page, tx, ty, steps = 14) {
  const sx = lastPos.x, sy = lastPos.y;
  for (let i = 1; i <= steps; i++) {
    const t = i / steps;
    const e = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    const cx = sx + (tx - sx) * e;
    const cy = sy + (ty - sy) * e;
    await page.evaluate(([x, y]) => window.__kpMove && window.__kpMove(x, y), [cx, cy]);
    await page.waitForTimeout(28);
  }
  lastPos = { x: tx, y: ty };
}

async function moveAndClick(page, locator, { delayAfter = 650 } = {}) {
  const box = await locator.boundingBox();
  if (!box) return false;
  const tx = Math.round(box.x + box.width / 2);
  const ty = Math.round(box.y + box.height / 2);
  await smoothMove(page, tx, ty, 12);
  await page.evaluate(([x, y]) => window.__kpClick && window.__kpClick(x, y), [tx, ty]);
  await locator.click({ force: false }).catch(() => locator.click({ force: true }));
  await page.waitForTimeout(delayAfter);
  return true;
}

async function typeHuman(page, locator, text) {
  await moveAndClick(page, locator, { delayAfter: 180 });
  await locator.fill('');
  for (const ch of text) {
    await locator.type(ch, { delay: 75 });
  }
  await page.waitForTimeout(450);
}

async function recordScenario(browser, { id, url, run, waitBefore = 400, maxMs = 9500 }) {
  const context = await browser.newContext({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 });
  const page = await context.newPage();
  await page.goto(BASE + url, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(waitBefore);
  await injectCursor(page);
  // Hide embedded <video> cards during recording to avoid recursive video-inside-video capture
  await page.evaluate(() => {
    document.querySelectorAll('video').forEach((v) => {
      const sec = v.closest('section');
      if (sec) sec.style.display = 'none';
      else v.style.display = 'none';
    });
  });
  lastPos = { x: 640, y: 360 };

  const outMp4 = path.join(OUT_DIR, `demo-${id}.mp4`);
  const outPoster = path.join(OUT_DIR, `demo-${id}.webp`);
  const frames = [];
  let stop = false;

  const captureLoop = (async () => {
    const start = Date.now();
    while (!stop && Date.now() - start < maxMs) {
      const t0 = Date.now();
      try {
        const buf = await page.screenshot({ type: 'png' });
        frames.push(buf);
      } catch {
        break;
      }
      const spent = Date.now() - t0;
      const wait = Math.max(0, INTERVAL_MS - spent);
      if (wait > 0) await new Promise((r) => setTimeout(r, wait));
    }
  })();

  await run(page);
  stop = true;
  await captureLoop;

  // Save middle-ish frame as poster
  const posterBuf = frames[Math.min(frames.length - 1, Math.floor(frames.length * 0.55))];
  if (posterBuf) {
    await sharp(posterBuf).webp({ quality: 84, effort: 4 }).toFile(outPoster);
  }

  // Encode frames to crisp H.264 MP4
  const actualFps = Math.max(10, Math.min(24, Math.round(frames.length / Math.max(1, (maxMs / 1000) * 0.72))));
  const ff = spawn('ffmpeg', [
    '-y',
    '-f', 'image2pipe',
    '-vcodec', 'png',
    '-r', String(14),
    '-i', 'pipe:0',
    '-vf', 'fps=24,format=yuv420p',
    '-c:v', 'libx264',
    '-preset', 'medium',
    '-crf', '22',
    '-movflags', '+faststart',
    outMp4,
  ], { stdio: ['pipe', 'ignore', 'pipe'] });

  let ffErr = '';
  ff.stderr.on('data', (d) => { ffErr += d.toString(); });
  const done = new Promise((resolve, reject) => {
    ff.on('close', (code) => (code === 0 ? resolve() : reject(new Error(`ffmpeg ${code}: ${ffErr.slice(-400)}`))));
  });
  for (const buf of frames) {
    if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r));
  }
  ff.stdin.end();
  await done;

  const szKb = Math.round(fs.statSync(outMp4).size / 1024);
  console.log(`RECORDED REAL demo-${id}.mp4 (${frames.length} raw frames, ${szKb} KB)`);
  await context.close();
}

const execCandidates = ['/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser'];
const executablePath = execCandidates.find((p) => fs.existsSync(p));
const browser = await chromium.launch(
  executablePath ? { executablePath, args: ['--no-sandbox'] } : { args: ['--no-sandbox'] },
);

const ONLY = new Set(process.argv.slice(2));
const shouldRun = (id) => ONLY.size === 0 || ONLY.has(id);

try {
  // 1. REAL /san-pham/cong-thanh-toan -> live kipay-original CheckoutPage
  if (shouldRun('gateway-vietqr')) await recordScenario(browser, {
    id: 'gateway-vietqr',
    url: '/san-pham/cong-thanh-toan',
    maxMs: 11000,
    run: async (page) => {
      const stage = page.locator('.kp-original-host').first();
      await stage.scrollIntoViewIfNeeded();
      await page.waitForTimeout(550);
      await page.evaluate(() => window.scrollBy({ top: -70, behavior: 'instant' }));
      await page.waitForTimeout(450);

      // Click Kiyo Coffee store switcher button
      const kiyoBtn = page.getByRole('button', { name: /Kiyo Coffee/i }).first();
      if (await kiyoBtn.count()) await moveAndClick(page, kiyoBtn, { delayAfter: 700 });

      // Click VietQR option inside the real CheckoutPage
      const qrOpt = stage.getByText(/Chuyển khoản VietQR|VietQR/i).first();
      if (await qrOpt.count()) await moveAndClick(page, qrOpt, { delayAfter: 1600 });

      // Click back or switch to Bếp Phố
      const bepPho = page.getByRole('button', { name: /Bếp Phố/i }).first();
      if (await bepPho.count()) await moveAndClick(page, bepPho, { delayAfter: 1100 });
      await page.waitForTimeout(800);
    },
  });

  // 2. REAL /san-pham/payment-link
  if (shouldRun('payment-link')) await recordScenario(browser, {
    id: 'payment-link',
    url: '/san-pham/payment-link',
    maxMs: 9500,
    run: async (page) => {
      await page.waitForTimeout(400);
      const inputs = page.locator('input[type="text"]');
      if ((await inputs.count()) >= 2) {
        await typeHuman(page, inputs.nth(0), 'DH2026');
        await typeHuman(page, inputs.nth(1), '490000');
      }
      const copyBtn = page.getByRole('button', { name: /Sao chép đường dẫn/i }).first();
      if (await copyBtn.count()) await moveAndClick(page, copyBtn, { delayAfter: 1400 });
    },
  });

  // 3. REAL /vietqr (VietQR Studio)
  if (shouldRun('qr-online')) await recordScenario(browser, {
    id: 'qr-online',
    url: '/vietqr',
    maxMs: 10000,
    run: async (page) => {
      await page.waitForTimeout(450);
      const mbBtn = page.locator('button[title*="MB"]').first();
      if (await mbBtn.count()) await moveAndClick(page, mbBtn, { delayAfter: 900 });
      const amtBtn = page.getByRole('button', { name: /500\.000/i }).first();
      if (await amtBtn.count()) await moveAndClick(page, amtBtn, { delayAfter: 900 });
      const acbBtn = page.locator('button[title*="ACB"]').first();
      if (await acbBtn.count()) await moveAndClick(page, acbBtn, { delayAfter: 1200 });
      await page.waitForTimeout(600);
    },
  });

  // 4. REAL /san-pham/webhook-doi-soat
  if (shouldRun('webhook-hmac')) await recordScenario(browser, {
    id: 'webhook-hmac',
    url: '/san-pham/webhook-doi-soat',
    maxMs: 9500,
    run: async (page) => {
      const codeSec = page.locator('section.bg-\\[\\#0B1F3A\\]').first();
      await codeSec.scrollIntoViewIfNeeded();
      await page.waitForTimeout(550);
      await page.evaluate(() => window.scrollBy({ top: -40, behavior: 'instant' }));
      await page.waitForTimeout(450);
      const copyBtns = codeSec.getByRole('button', { name: /Sao chép/i });
      if ((await copyBtns.count()) >= 1) await moveAndClick(page, copyBtns.nth(0), { delayAfter: 900 });
      if ((await copyBtns.count()) >= 2) await moveAndClick(page, copyBtns.nth(1), { delayAfter: 1100 });
      await page.waitForTimeout(650);
    },
  });

  // 5. REAL /ngan-hang
  if (shouldRun('api-banks')) await recordScenario(browser, {
    id: 'api-banks',
    url: '/ngan-hang',
    maxMs: 10000,
    run: async (page) => {
      await page.waitForTimeout(450);
      const search = page.locator('input[type="search"]').first();
      if (await search.count()) await typeHuman(page, search, 'vietcombank');
      await page.waitForTimeout(600);
      const vcbLink = page.locator('a[href="/ngan-hang/vcb"]').first();
      if (await vcbLink.count()) await moveAndClick(page, vcbLink, { delayAfter: 1600 });
      await page.waitForTimeout(700);
    },
  });

  // 6. REAL /san-pham/quan-ly-dong-tien
  if (shouldRun('cashflow-reconcile')) await recordScenario(browser, {
    id: 'cashflow-reconcile',
    url: '/san-pham/quan-ly-dong-tien',
    maxMs: 9500,
    run: async (page) => {
      await page.waitForTimeout(450);
      const q3 = page.getByRole('button', { name: 'Q3', exact: true }).first();
      if (await q3.count()) await moveAndClick(page, q3, { delayAfter: 650 });
      const ban = page.getByRole('button', { name: 'BAN', exact: true }).first();
      if (await ban.count()) await moveAndClick(page, ban, { delayAfter: 650 });
      const orderInput = page.locator('input[aria-label="Số đơn hàng"]').first();
      if (await orderInput.count()) await typeHuman(page, orderInput, '205');
      const copyBtn = page.getByRole('button', { name: /Sao chép mã/i }).first();
      if (await copyBtn.count()) await moveAndClick(page, copyBtn, { delayAfter: 1100 });
      await page.waitForTimeout(500);
    },
  });
} finally {
  await browser.close();
}
