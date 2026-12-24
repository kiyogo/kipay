import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { chromium } from 'playwright-core';
import sharp from 'sharp';

const BASE = process.env.KP_APP_URL || 'http://localhost:5173';
const TMP_REC = '/tmp/kp-cdp-focused';
const OUT_DIR = path.resolve('public/videos');
fs.mkdirSync(TMP_REC, { recursive: true });
fs.mkdirSync(OUT_DIR, { recursive: true });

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
    window.__kpGlide = (x, y, scale = 1) => {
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
    await page.evaluate(([px, py]) => window.__kpGlide?.(px, py, 1), [sx + (tx - sx) * e, sy + (ty - sy) * e]);
    await page.waitForTimeout(16);
  }
  curXY = { x: tx, y: ty };
}

async function clickLocator(page, locator, { pauseAfter = 1200, moveMs = 500 } = {}) {
  await locator.waitFor({ state: 'visible', timeout: 4000 });
  const box = await locator.boundingBox();
  if (!box) return false;
  const tx = box.x + box.width / 2;
  const ty = box.y + box.height / 2;
  await glideTo(page, tx, ty, moveMs);
  await page.evaluate(([px, py]) => {
    window.__kpGlide?.(px, py, 0.86);
    window.__kpPulse?.(px, py);
  }, [tx, ty]);
  await page.waitForTimeout(85);
  await locator.click({ force: true }).catch(() => {});
  await page.waitForTimeout(85);
  await page.evaluate(([px, py]) => window.__kpGlide?.(px, py, 1), [tx, ty]);
  await page.waitForTimeout(pauseAfter);
  return true;
}

async function waitImagesReady(page) {
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all(
      Array.from(document.querySelectorAll('img')).map((img) =>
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

async function recordClip(browser, { id, url, run }) {
  const recDir = path.join(TMP_REC, id);
  fs.rmSync(recDir, { recursive: true, force: true });
  fs.mkdirSync(recDir, { recursive: true });
  const context = await browser.newContext({
    viewport: { width: 1280, height: 720 },
    deviceScaleFactor: 1,
    colorScheme: 'light',
  });
  const page = await context.newPage();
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
    try { await cdp.send('Page.screencastFrameAck', { sessionId }); } catch {}
  });
  await cdp.send('Page.startScreencast', { format: 'png', everyNthFrame: 1, maxWidth: 1280, maxHeight: 720 });

  const tStart = Date.now() / 1000;
  await page.waitForTimeout(350);
  await run(page);
  await page.waitForTimeout(700);
  const tEnd = Date.now() / 1000;

  await cdp.send('Page.stopScreencast').catch(() => {});
  await page.waitForTimeout(140);
  await context.close();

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
  execFileSync('ffmpeg', [
    '-y', '-f', 'concat', '-safe', '0', '-i', listPath,
    '-vf', 'scale=1280:720:flags=lanczos:out_color_matrix=bt709:out_range=tv,fps=30,format=yuv420p',
    '-fps_mode', 'cfr', '-r', '30',
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '21', '-profile:v', 'high',
    '-x264-params', 'colorprim=bt709:transfer=bt709:colormatrix=bt709:fullrange=off',
    '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709', '-color_range', 'tv',
    '-bsf:v', 'h264_metadata=colour_primaries=1:transfer_characteristics=1:matrix_coefficients=1:video_full_range_flag=0',
    '-movflags', '+faststart', '-an', outMp4,
  ], { stdio: 'ignore' });

  const posterSrc = frames[Math.min(frames.length - 1, Math.floor(frames.length * 0.58))].file;
  await sharp(posterSrc).webp({ quality: 84, effort: 4 }).toFile(outPoster);
  const szKb = Math.round(fs.statSync(outMp4).size / 1024);
  const dur = execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'default=noprint_wrappers=1:nokey=1', outMp4], { encoding: 'utf8' }).trim();
  console.log(`OK demo-${id}.mp4 (${frames.length}f, ${Number(dur).toFixed(2)}s, ${szKb}KB)`);
  fs.rmSync(recDir, { recursive: true, force: true });
}

const execPath = ['/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser'].find((p) => fs.existsSync(p));
const browser = await chromium.launch(execPath ? { executablePath: execPath, args: ['--no-sandbox', '--force-color-profile=srgb'] } : { args: ['--no-sandbox', '--force-color-profile=srgb'] });

const ONLY = new Set(process.argv.slice(2));
const want = (id) => ONLY.size === 0 || ONLY.has(id);

try {
  // 1. Standee QR layouts ONLY
  if (want('standee-qr')) await recordClip(browser, {
    id: 'standee-qr',
    url: '/showcase/standee',
    run: async (page) => {
      await clickLocator(page, page.getByRole('button', { name: 'Gọn nhẹ' }), { pauseAfter: 1200 });
      await clickLocator(page, page.getByRole('button', { name: 'Chỉ mã QR' }), { pauseAfter: 1200 });
      await clickLocator(page, page.getByRole('button', { name: 'Bản in quầy' }), { pauseAfter: 1400 });
      await clickLocator(page, page.getByRole('button', { name: 'Đầy đủ' }), { pauseAfter: 1200 });
    },
  });

  // 2. Standee QR bank switcher ONLY
  if (want('standee-banks')) await recordClip(browser, {
    id: 'standee-banks',
    url: '/showcase/standee',
    run: async (page) => {
      const bankBtns = page.locator('section').first().locator('button:has(img)');
      await clickLocator(page, bankBtns.nth(1), { pauseAfter: 1200 });
      await clickLocator(page, bankBtns.nth(2), { pauseAfter: 1200 });
      await clickLocator(page, bankBtns.nth(3), { pauseAfter: 1200 });
      await clickLocator(page, bankBtns.nth(0), { pauseAfter: 1100 });
    },
  });

  // 3. NAPAS 247 direct A2A flow ONLY
  if (want('napas-flow')) await recordClip(browser, {
    id: 'napas-flow',
    url: '/showcase/napas-flow',
    run: async (page) => {
      await page.waitForTimeout(800);
      await clickLocator(page, page.getByRole('button', { name: /Chuyển mạch NAPAS 247/i }), { pauseAfter: 1800 });
      await clickLocator(page, page.getByRole('button', { name: /Ghi có tài khoản bán hàng/i }), { pauseAfter: 2000 });
      await clickLocator(page, page.getByRole('button', { name: /Khách quét mã VietQR/i }), { pauseAfter: 1200 });
    },
  });

  // 4. Webhook HMAC-SHA256 verification code ONLY (all 4 languages are REAL HMAC verify!)
  if (want('webhook-code')) await recordClip(browser, {
    id: 'webhook-code',
    url: '/showcase/webhook-code',
    run: async (page) => {
      await page.waitForTimeout(700);
      await clickLocator(page, page.getByRole('button', { name: 'Python', exact: true }), { pauseAfter: 1400 });
      await clickLocator(page, page.getByRole('button', { name: 'PHP', exact: true }), { pauseAfter: 1300 });
      await clickLocator(page, page.getByRole('button', { name: 'Go', exact: true }), { pauseAfter: 1300 });
      await clickLocator(page, page.getByRole('button', { name: /Copy/i }), { pauseAfter: 1200 });
    },
  });

  // 5. Webhook Hub single-event dispatch ONLY (payment.succeeded)
  if (want('webhook-dispatch')) await recordClip(browser, {
    id: 'webhook-dispatch',
    url: '/showcase/webhook-hub',
    run: async (page) => {
      await page.waitForTimeout(800);
      await clickLocator(page, page.getByRole('button', { name: 'Gửi lại sự kiện' }), { pauseAfter: 2200 });
      await glideTo(page, 880, 320, 620);
      await page.waitForTimeout(1000);
      await glideTo(page, 880, 480, 620);
      await page.waitForTimeout(1100);
    },
  });

  // 6. E-invoice & K80 Thermal Receipt ONLY
  if (want('einvoice-receipt')) await recordClip(browser, {
    id: 'einvoice-receipt',
    url: '/showcase/einvoice-receipt',
    run: async (page) => {
      await glideTo(page, 640, 290, 600);
      await page.waitForTimeout(1100);
      await glideTo(page, 640, 430, 600);
      await page.waitForTimeout(1100);
      await clickLocator(page, page.getByRole('button', { name: /In phiếu/i }), { pauseAfter: 2200 });
    },
  });

  // 7. VietQR bank switch group 1 ONLY (VCB -> MB -> BIDV -> TCB)
  if (want('vietqr-switch-1')) await recordClip(browser, {
    id: 'vietqr-switch-1',
    url: '/showcase/bank-switch',
    run: async (page) => {
      await clickLocator(page, page.getByRole('button', { name: /MBBank/i }), { pauseAfter: 1100 });
      await clickLocator(page, page.getByRole('button', { name: /BIDV/i }), { pauseAfter: 1100 });
      await clickLocator(page, page.getByRole('button', { name: /Techcombank/i }), { pauseAfter: 1100 });
      await clickLocator(page, page.getByRole('button', { name: /Vietcombank/i }), { pauseAfter: 1100 });
    },
  });

  // 8. VietQR bank switch group 2 ONLY (ACB -> VPBank -> TPBank -> VIB)
  if (want('vietqr-switch-2')) await recordClip(browser, {
    id: 'vietqr-switch-2',
    url: '/showcase/bank-switch',
    run: async (page) => {
      await clickLocator(page, page.getByRole('button', { name: /ACB/i }), { pauseAfter: 1100 });
      await clickLocator(page, page.getByRole('button', { name: /VPBank/i }), { pauseAfter: 1100 });
      await clickLocator(page, page.getByRole('button', { name: /TPBank/i }), { pauseAfter: 1100 });
      await clickLocator(page, page.getByRole('button', { name: /VIB/i }), { pauseAfter: 1100 });
    },
  });

  // 9. Soundbox voice alerts group 1 ONLY
  if (want('soundbox-1')) await recordClip(browser, {
    id: 'soundbox-1',
    url: '/showcase/soundbox',
    run: async (page) => {
      await clickLocator(page, page.getByRole('button', { name: /50\.000/i }), { pauseAfter: 1400 });
      await clickLocator(page, page.getByRole('button', { name: /280\.000/i }), { pauseAfter: 1400 });
      await clickLocator(page, page.getByRole('button', { name: /115\.000/i }), { pauseAfter: 1300 });
    },
  });

  // 10. Soundbox voice alerts group 2 ONLY
  if (want('soundbox-2')) await recordClip(browser, {
    id: 'soundbox-2',
    url: '/showcase/soundbox',
    run: async (page) => {
      await clickLocator(page, page.getByRole('button', { name: /480\.000/i }), { pauseAfter: 1500 });
      await clickLocator(page, page.getByRole('button', { name: /680\.000/i }), { pauseAfter: 1500 });
      await clickLocator(page, page.getByRole('button', { name: /115\.000/i }), { pauseAfter: 1200 });
    },
  });

  // 11. POS counter order build + live QR ONLY
  if (want('pos-build-order')) await recordClip(browser, {
    id: 'pos-build-order',
    url: '/showcase/pos-counter',
    run: async (page) => {
      await clickLocator(page, page.getByRole('button', { name: 'Thêm Trà đào cam sả' }), { pauseAfter: 1000 });
      await clickLocator(page, page.getByRole('button', { name: 'Thêm Matcha sữa yến mạch' }), { pauseAfter: 1000 });
      await clickLocator(page, page.getByRole('button', { name: 'Thêm Cà phê sữa đá' }), { pauseAfter: 1100 });
      await clickLocator(page, page.getByRole('button', { name: 'Bớt Cà phê sữa đá' }), { pauseAfter: 1100 });
    },
  });

  // 12. POS counter confirm payment receipt ONLY
  if (want('pos-confirm-paid')) await recordClip(browser, {
    id: 'pos-confirm-paid',
    url: '/showcase/pos-counter',
    run: async (page) => {
      await glideTo(page, 930, 320, 620);
      await page.waitForTimeout(1000);
      await clickLocator(page, page.getByRole('button', { name: /Xác nhận đã nhận tiền/i }), { pauseAfter: 2500 });
    },
  });

  // 13. Checkout method selector (multi-method hosted gateway) ONLY
  if (want('gw-methods')) await recordClip(browser, {
    id: 'gw-methods',
    url: '/showcase/fashion',
    run: async (page) => {
      await clickLocator(page, page.getByText(/Thẻ Visa/i).first(), { pauseAfter: 1100 });
      await clickLocator(page, page.getByText(/Ví KIPAY/i).first(), { pauseAfter: 1100 });
      await clickLocator(page, page.getByText(/Thẻ cào/i).first(), { pauseAfter: 1100 });
      await clickLocator(page, page.getByText(/Chuyển khoản VietQR/i).first(), { pauseAfter: 1200 });
    },
  });
} finally {
  await browser.close();
  fs.rmSync(TMP_REC, { recursive: true, force: true });
}
