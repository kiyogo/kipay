import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { chromium } from 'playwright-core';
import sharp from 'sharp';

const SCENES = [
  { id: 'gateway-vietqr', duration: 9.0, posterAt: 5.9 },
  { id: 'gateway-card-wallet', duration: 8.5, posterAt: 1.4 },
  { id: 'webhook-hmac', duration: 9.0, posterAt: 6.2 },
  { id: 'webhook-retry', duration: 8.5, posterAt: 6.8 },
  { id: 'api-banks', duration: 8.5, posterAt: 5.0 },
  { id: 'payment-link', duration: 8.5, posterAt: 5.6 },
  { id: 'qr-online', duration: 8.5, posterAt: 3.5 },
  { id: 'cashflow-reconcile', duration: 8.5, posterAt: 5.0 },
];

const FPS = 24;
const OUT_DIR = path.resolve('public/videos');
const STUDIO_HTML = path.resolve('/tmp/kipay-video-studio/scenes.html');
fs.mkdirSync(OUT_DIR, { recursive: true });

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.css': 'text/css',
  '.js': 'application/javascript',
};

const server = http.createServer((req, res) => {
  const urlPath = (req.url || '/').split('?')[0];
  if (urlPath === '/' || urlPath === '/scenes.html') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    return res.end(fs.readFileSync(STUDIO_HTML));
  }
  const filePath = path.join(path.resolve('public'), decodeURIComponent(urlPath));
  if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
    return res.end(fs.readFileSync(filePath));
  }
  res.writeHead(404);
  res.end('not found');
});

await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const port = server.address().port;
const baseUrl = `http://127.0.0.1:${port}/scenes.html`;

const execCandidates = ['/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser'];
const executablePath = execCandidates.find((p) => fs.existsSync(p));
const browser = await chromium.launch(
  executablePath ? { executablePath, args: ['--no-sandbox'] } : { args: ['--no-sandbox'] },
);

const onlyArg = process.argv.slice(2);
const targets = onlyArg.length ? SCENES.filter((s) => onlyArg.includes(s.id)) : SCENES;

try {
  const context = await browser.newContext({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 });
  const page = await context.newPage();

  for (const sc of targets) {
    const outMp4 = path.join(OUT_DIR, `demo-${sc.id}.mp4`);
    const outPoster = path.join(OUT_DIR, `demo-${sc.id}.webp`);
    const totalFrames = Math.round(sc.duration * FPS);
    const posterFrame = Math.round(sc.posterAt * FPS);

    await page.goto(`${baseUrl}?scene=${encodeURIComponent(sc.id)}`, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(120);

    const ff = spawn('ffmpeg', [
      '-y',
      '-f', 'image2pipe',
      '-vcodec', 'png',
      '-r', String(FPS),
      '-i', 'pipe:0',
      '-c:v', 'libx264',
      '-pix_fmt', 'yuv420p',
      '-preset', 'medium',
      '-crf', '22',
      '-movflags', '+faststart',
      outMp4,
    ], { stdio: ['pipe', 'ignore', 'pipe'] });

    let ffErr = '';
    ff.stderr.on('data', (d) => { ffErr += d.toString(); });

    const donePromise = new Promise((resolve, reject) => {
      ff.on('close', (code) => {
        if (code === 0) resolve();
        else reject(new Error(`ffmpeg exited ${code}: ${ffErr.slice(-500)}`));
      });
    });

    for (let i = 0; i < totalFrames; i++) {
      const t = i / FPS;
      await page.evaluate((sec) => window.__seekTo(sec), t);
      const buf = await page.screenshot({ type: 'png' });
      if (i === posterFrame) {
        await sharp(buf).webp({ quality: 84, effort: 4 }).toFile(outPoster);
      }
      if (!ff.stdin.write(buf)) {
        await new Promise((res) => ff.stdin.once('drain', res));
      }
    }
    ff.stdin.end();
    await donePromise;

    const szKb = Math.round(fs.statSync(outMp4).size / 1024);
    console.log(`RENDERED demo-${sc.id}.mp4 (${totalFrames} frames, ${sc.duration}s, ${szKb} KB)`);
  }
} finally {
  await browser.close();
  server.close();
}
