import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright-core';

const BASE = 'http://127.0.0.1:4173';
const CHROME_PATH = '/usr/bin/google-chrome';

const ROUTES = [
  '/',
  '/san-pham',
  '/san-pham/vietqr',
  '/san-pham/chuyen-khoan-napas-247',
  '/san-pham/qr-tai-quay',
  '/san-pham/qr-truc-tuyen',
  '/san-pham/webhook-doi-soat',
  '/san-pham/quan-ly-dong-tien',
  '/cach-hoat-dong',
  '/giai-phap',
  '/giai-phap/quan-ca-phe',
  '/giai-phap/nha-hang',
  '/giai-phap/cua-hang-ban-le',
  '/giai-phap/thuong-mai-dien-tu',
  '/giai-phap/thoi-trang',
  '/giai-phap/khach-san-homestay',
  '/giai-phap/giao-duc-dao-tao',
  '/giai-phap/spa-lam-dep',
  '/giai-phap/logistics-van-tai',
  '/giai-phap/phan-mem-saas',
  '/ngan-hang',
  '/ngan-hang/vcb',
  '/ngan-hang/mb',
  '/ngan-hang/acb',
  '/vietqr',
  '/tich-hop',
  '/tich-hop/thuong-mai-dien-tu',
  '/tich-hop/thong-bao-tu-dong',
  '/tich-hop/cong-nghe-backend',
  '/tai-lieu',
  '/tai-lieu/ma-bin-ngan-hang',
  '/tai-lieu/kiem-tra-chu-ky-webhook',
  '/kien-thuc',
  '/kien-thuc/chuan-vietqr-emvco-la-gi',
  '/kien-thuc/napas-247-chuyen-khoan-truc-tiep',
  '/kien-thuc/ma-bin-ngan-hang-viet-nam',
  '/kien-thuc/bao-mat-webhook-hmac-sha256',
  '/hoi-dap',
  '/bao-mat',
  '/ve-kipay',
  '/nhan-dien-thuong-hieu',
  '/lien-he',
  '/tim-kiem',
  '/so-do-trang',
  '/duong-dan-khong-ton-tai-404',
];

const BREAKPOINTS = [320, 360, 375, 390, 414, 430, 768, 820, 1024, 1280, 1366, 1440, 1536, 1920, 2560];

const KEY_VISUAL_SHOTS = [
  { route: '/', name: 'home' },
  { route: '/san-pham', name: 'san-pham' },
  { route: '/giai-phap/quan-ca-phe', name: 'ind-cafe-fullbleed' },
  { route: '/giai-phap/nha-hang', name: 'ind-restaurant-panorama' },
  { route: '/giai-phap/thoi-trang', name: 'ind-fashion-lookbook' },
  { route: '/giai-phap/cua-hang-ban-le', name: 'ind-retail-asymmetric' },
  { route: '/giai-phap/thuong-mai-dien-tu', name: 'ind-ecommerce-dark' },
  { route: '/ngan-hang/vcb', name: 'bank-detail-vcb' },
  { route: '/vietqr', name: 'vietqr-studio' },
  { route: '/tai-lieu', name: 'docs' },
  { route: '/nhan-dien-thuong-hieu', name: 'brand-identity' },
  { route: '/tim-kiem', name: 'search' },
];

for (const sub of ['desktop', 'laptop', 'tablet', 'mobile', 'before', 'after', 'issues', 'final']) {
  fs.mkdirSync(path.join('visual-qa', sub), { recursive: true });
}

async function main() {
  const browser = await chromium.launch({
    executablePath: CHROME_PATH,
    headless: true,
    args: ['--no-sandbox', '--disable-dev-shm-usage'],
  });

  const report = {
    testedAt: new Date().toISOString(),
    routeChecks: [],
    responsiveChecks: [],
    interactions: {},
    summary: {
      totalRoutes: ROUTES.length,
      routesPassed: 0,
      consoleErrors: 0,
      brokenImages: 0,
      responsivePassed: 0,
    },
  };

  // 1. Audit ALL 45 routes at 1440x900
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();

  for (const route of ROUTES) {
    const consoleErrors = [];
    const failedLocalReqs = [];
    const onErr = (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    };
    const onPageErr = (err) => consoleErrors.push(String(err));
    const onReqFail = (req) => {
      if (req.url().startsWith(BASE)) failedLocalReqs.push(`${req.url()} (${req.failure()?.errorText})`);
    };

    page.on('console', onErr);
    page.on('pageerror', onPageErr);
    page.on('requestfailed', onReqFail);

    await page.goto(`${BASE}${route}`, { waitUntil: 'networkidle', timeout: 20000 }).catch(async () => {
      await page.goto(`${BASE}${route}`, { waitUntil: 'domcontentloaded', timeout: 20000 });
    });
    await page.waitForTimeout(350);

    // Scroll to bottom briefly to trigger lazy images & reveals
    await page.evaluate(async () => {
      window.scrollTo(0, document.body.scrollHeight);
    });
    await page.waitForTimeout(350);
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(200);

    const audit = await page.evaluate(() => {
      const imgs = Array.from(document.querySelectorAll('img'));
      const broken = imgs
        .filter((img) => {
          const src = img.getAttribute('src') || '';
          // Only strictly assert local assets or already-loaded external images
          return src.startsWith('/') && (!img.complete || img.naturalWidth === 0);
        })
        .map((img) => img.getAttribute('src'));

      const h1s = document.querySelectorAll('h1');
      const metaDesc = document.querySelector('meta[name="description"]')?.getAttribute('content') || '';
      const canonical = document.querySelector('link[rel="canonical"]')?.getAttribute('href') || '';
      const emptyLinks = Array.from(document.querySelectorAll('a'))
        .filter((a) => a.getAttribute('href') === '#' || a.getAttribute('href') === '')
        .map((a) => a.textContent?.trim());

      return {
        title: document.title,
        h1Count: h1s.length,
        h1Text: h1s[0]?.textContent?.trim().slice(0, 80) || '',
        metaDescLen: metaDesc.length,
        canonical,
        imgCount: imgs.length,
        brokenLocalImgs: broken,
        emptyLinks,
        overflowPx: Math.max(0, document.documentElement.scrollWidth - window.innerWidth),
      };
    });

    page.off('console', onErr);
    page.off('pageerror', onPageErr);
    page.off('requestfailed', onReqFail);

    const passed =
      consoleErrors.length === 0 &&
      failedLocalReqs.length === 0 &&
      audit.brokenLocalImgs.length === 0 &&
      audit.h1Count === 1 &&
      audit.metaDescLen > 15 &&
      audit.emptyLinks.length === 0 &&
      audit.overflowPx === 0;

    if (passed) report.summary.routesPassed++;
    report.summary.consoleErrors += consoleErrors.length;
    report.summary.brokenImages += audit.brokenLocalImgs.length;

    report.routeChecks.push({ route, passed, consoleErrors, failedLocalReqs, ...audit });
    if (!passed) {
      console.log(`[ROUTE FAIL] ${route}`, { consoleErrors, failedLocalReqs, audit });
    }
  }

  // 2. Capture Visual QA Screenshots across Laptop 1440, Desktop 1920, Tablet 768, Mobile 390
  for (const shot of KEY_VISUAL_SHOTS) {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(`${BASE}${shot.route}`, { waitUntil: 'networkidle', timeout: 15000 }).catch(() => {});
    await page.waitForTimeout(350);
    await page.screenshot({ path: `visual-qa/laptop/${shot.name}.png`, fullPage: false });

    if (shot.route === '/' || shot.route === '/giai-phap/quan-ca-phe' || shot.route === '/vietqr') {
      await page.setViewportSize({ width: 1920, height: 1080 });
      await page.waitForTimeout(250);
      await page.screenshot({ path: `visual-qa/desktop/${shot.name}.png`, fullPage: false });

      await page.setViewportSize({ width: 768, height: 1024 });
      await page.waitForTimeout(250);
      await page.screenshot({ path: `visual-qa/tablet/${shot.name}.png`, fullPage: false });

      await page.setViewportSize({ width: 390, height: 844 });
      await page.waitForTimeout(250);
      await page.screenshot({ path: `visual-qa/mobile/${shot.name}.png`, fullPage: false });
    }
  }

  // Capture Mega Menu open at 1440x900
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(`${BASE}/`, { waitUntil: 'networkidle' });
  await page.getByRole('button', { name: 'Giải pháp' }).click();
  await page.waitForTimeout(250);
  const megaOpen = await page.getByText('F&B & Dịch vụ trực tiếp').isVisible();
  await page.screenshot({ path: 'visual-qa/laptop/mega-menu-open.png', fullPage: false });
  await page.keyboard.press('Escape');
  await page.waitForTimeout(150);
  const megaClosedByEsc = !(await page.getByText('F&B & Dịch vụ trực tiếp').isVisible());
  report.interactions.megaMenu = { open: megaOpen, closedByEsc: megaClosedByEsc };

  // 3. Test Search, FAQ Accordion, Docs HMAC Tabs, Mobile Drawer
  await page.goto(`${BASE}/tim-kiem`, { waitUntil: 'networkidle' });
  await page.getByRole('searchbox').fill('970436');
  await page.waitForTimeout(200);
  report.interactions.searchBin970436 = await page.getByText('Vietcombank').first().isVisible();

  await page.goto(`${BASE}/hoi-dap`, { waitUntil: 'networkidle' });
  const faqBtn = page.getByRole('button', { name: /78 ngân hàng/i });
  await faqBtn.click();
  report.interactions.faqAccordion = (await faqBtn.getAttribute('aria-expanded')) === 'true';

  await page.goto(`${BASE}/tai-lieu`, { waitUntil: 'networkidle' });
  await page.getByRole('button', { name: 'Go' }).click();
  report.interactions.docsHmacTab = await page.getByText('crypto/hmac').isVisible();

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(`${BASE}/`, { waitUntil: 'networkidle' });
  await page.getByRole('button', { name: 'Mở menu' }).click();
  await page.waitForTimeout(200);
  const mobileDrawerVisible = await page.getByRole('link', { name: 'Mở VietQR Studio' }).first().isVisible();
  await page.screenshot({ path: 'visual-qa/mobile/mobile-drawer-open.png', fullPage: false });
  await page.getByRole('button', { name: 'Đóng menu' }).click();
  report.interactions.mobileDrawer = mobileDrawerVisible;

  // 4. Test ALL 15 Responsive Breakpoints (320px .. 2560px) on Home + Industry + Docs
  for (const width of BREAKPOINTS) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(`${BASE}/`, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(120);
    const overflowHome = await page.evaluate(() => Math.max(0, document.documentElement.scrollWidth - window.innerWidth));
    await page.goto(`${BASE}/tai-lieu`, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(120);
    const overflowDocs = await page.evaluate(() => Math.max(0, document.documentElement.scrollWidth - window.innerWidth));
    const ok = overflowHome === 0 && overflowDocs === 0;
    if (ok) report.summary.responsivePassed++;
    report.responsiveChecks.push({ width, overflowHome, overflowDocs, passed: ok });
  }

  // 5. Test prefers-reduced-motion & 200% zoom
  const rmCtx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  const rmPage = await rmCtx.newPage();
  await rmPage.goto(`${BASE}/san-pham`, { waitUntil: 'networkidle' });
  const rmOpacity = await rmPage.evaluate(() => {
    const el = document.querySelector('.reveal-base');
    return el ? getComputedStyle(el).opacity : '1';
  });
  report.interactions.reducedMotionImmediateOpacity = rmOpacity === '1';

  // 200% zoom simulation (720x450 CSS viewport)
  await rmPage.setViewportSize({ width: 720, height: 450 });
  await rmPage.goto(`${BASE}/`, { waitUntil: 'networkidle' });
  const zoomOverflow = await rmPage.evaluate(() => Math.max(0, document.documentElement.scrollWidth - window.innerWidth));
  report.interactions.zoom200NoOverflow = zoomOverflow === 0;
  await rmCtx.close();

  await ctx.close();
  await browser.close();

  fs.writeFileSync('visual-qa/qa-report.json', JSON.stringify(report, null, 2));
  console.log('\n=== VISUAL & E2E QA SUMMARY ===');
  console.log(`Routes: ${report.summary.routesPassed}/${report.summary.totalRoutes} PASS`);
  console.log(`Console errors: ${report.summary.consoleErrors}`);
  console.log(`Broken local images: ${report.summary.brokenImages}`);
  console.log(`Responsive 15 breakpoints (320..2560px): ${report.summary.responsivePassed}/${BREAKPOINTS.length} PASS`);
  console.log('Interactions:', report.interactions);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
