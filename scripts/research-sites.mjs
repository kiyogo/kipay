import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright-core';

const CHROME_PATH = '/usr/bin/google-chrome';

const MANDATORY_SITES = [
  // Vietnam (7)
  { slug: 'sepay', region: 'VN', mandatory: true, url: 'https://sepay.vn/' },
  { slug: 'pay2s', region: 'VN', mandatory: true, url: 'https://pay2s.vn/' },
  { slug: 'payos', region: 'VN', mandatory: true, url: 'https://payos.vn/' },
  { slug: 'casso', region: 'VN', mandatory: true, url: 'https://casso.vn/' },
  { slug: 'vnpay', region: 'VN', mandatory: true, url: 'https://vnpay.vn/' },
  { slug: 'zalopay', region: 'VN', mandatory: true, url: 'https://zalopay.vn/' },
  { slug: 'momo-business', region: 'VN', mandatory: true, url: 'https://business.momo.vn/' },
  // Global (9)
  { slug: 'stripe', region: 'GLOBAL', mandatory: true, url: 'https://stripe.com/' },
  { slug: 'adyen', region: 'GLOBAL', mandatory: true, url: 'https://www.adyen.com/' },
  { slug: 'mollie', region: 'GLOBAL', mandatory: true, url: 'https://www.mollie.com/' },
  { slug: 'checkout', region: 'GLOBAL', mandatory: true, url: 'https://www.checkout.com/' },
  { slug: 'airwallex', region: 'GLOBAL', mandatory: true, url: 'https://www.airwallex.com/' },
  { slug: 'razorpay', region: 'GLOBAL', mandatory: true, url: 'https://razorpay.com/' },
  { slug: 'hitpay', region: 'GLOBAL', mandatory: true, url: 'https://hitpayapp.com/' },
  { slug: 'midtrans', region: 'GLOBAL', mandatory: true, url: 'https://midtrans.com/' },
  { slug: 'xendit', region: 'GLOBAL', mandatory: true, url: 'https://www.xendit.co/' },
];

const EXTRA_SITES = [
  // Vietnam extra (6)
  { slug: 'vietqr', region: 'VN', mandatory: false, url: 'https://vietqr.io/' },
  { slug: '9pay', region: 'VN', mandatory: false, url: 'https://9pay.vn/' },
  { slug: 'appotapay', region: 'VN', mandatory: false, url: 'https://appotapay.com/' },
  { slug: 'baokim', region: 'VN', mandatory: false, url: 'https://baokim.vn/' },
  { slug: 'onepay', region: 'VN', mandatory: false, url: 'https://onepay.vn/' },
  { slug: 'tingee', region: 'VN', mandatory: false, url: 'https://tingee.vn/' },
  // Global extra (16)
  { slug: 'polar', region: 'GLOBAL', mandatory: false, url: 'https://polar.sh/' },
  { slug: 'lemonsqueezy', region: 'GLOBAL', mandatory: false, url: 'https://www.lemonsqueezy.com/' },
  { slug: 'paddle', region: 'GLOBAL', mandatory: false, url: 'https://www.paddle.com/' },
  { slug: 'paystack', region: 'GLOBAL', mandatory: false, url: 'https://paystack.com/' },
  { slug: 'gocardless', region: 'GLOBAL', mandatory: false, url: 'https://gocardless.com/' },
  { slug: 'truelayer', region: 'GLOBAL', mandatory: false, url: 'https://truelayer.com/' },
  { slug: 'plaid', region: 'GLOBAL', mandatory: false, url: 'https://plaid.com/' },
  { slug: 'wise', region: 'GLOBAL', mandatory: false, url: 'https://wise.com/' },
  { slug: 'square', region: 'GLOBAL', mandatory: false, url: 'https://squareup.com/' },
  { slug: 'sumup', region: 'GLOBAL', mandatory: false, url: 'https://www.sumup.com/' },
  { slug: 'klarna', region: 'GLOBAL', mandatory: false, url: 'https://www.klarna.com/' },
  { slug: 'dlocal', region: 'GLOBAL', mandatory: false, url: 'https://www.dlocal.com/' },
  { slug: 'opn', region: 'GLOBAL', mandatory: false, url: 'https://www.opn.ooo/' },
  { slug: 'revolut-business', region: 'GLOBAL', mandatory: false, url: 'https://www.revolut.com/business/' },
  { slug: 'mercury', region: 'GLOBAL', mandatory: false, url: 'https://mercury.com/' },
  { slug: 'brex', region: 'GLOBAL', mandatory: false, url: 'https://www.brex.com/' },
];

const ALL_SITES = [...MANDATORY_SITES, ...EXTRA_SITES];

async function inspectSite(browser, site) {
  const refDir = path.join('design-research', 'references', site.slug);
  const shotDir = path.join('design-research', 'screenshots');
  fs.mkdirSync(refDir, { recursive: true });
  fs.mkdirSync(shotDir, { recursive: true });

  const record = {
    slug: site.slug,
    region: site.region,
    mandatory: site.mandatory,
    url: site.url,
    status: 'UNKNOWN',
    httpStatus: null,
    finalUrl: null,
    title: null,
    metrics: null,
    screenshots: [],
    note: '',
  };

  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    userAgent:
      'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
    locale: site.region === 'VN' ? 'vi-VN' : 'en-US',
  });
  const page = await context.newPage();
  page.setDefaultTimeout(16000);

  try {
    const resp = await page.goto(site.url, { waitUntil: 'domcontentloaded', timeout: 18000 });
    await page.waitForTimeout(2200);
    record.httpStatus = resp ? resp.status() : null;
    record.finalUrl = page.url();
    record.title = await page.title();

    // Detect bot challenge cleanly without attempting any bypass
    const challengeCheck = await page.evaluate(() => {
      const txt = (document.body?.innerText || '').toLowerCase();
      return (
        txt.includes('verify you are human') ||
        txt.includes('just a moment') ||
        txt.includes('attention required! | cloudflare') ||
        txt.includes('access denied')
      );
    });

    if (challengeCheck || (record.httpStatus && record.httpStatus >= 400)) {
      record.status = 'BLOCKED';
      record.note = challengeCheck
        ? 'Anti-bot / challenge page encountered (not bypassed)'
        : `HTTP ${record.httpStatus}`;
      await context.close();
      return record;
    }

    // Collect real DOM & visual typography telemetry
    record.metrics = await page.evaluate(() => {
      const bodyStyle = getComputedStyle(document.body);
      const h1 = document.querySelector('h1');
      const h1Style = h1 ? getComputedStyle(h1) : null;
      const header = document.querySelector('header, nav');
      const headerRect = header ? header.getBoundingClientRect() : null;
      const navLinks = header ? header.querySelectorAll('a, button').length : 0;
      const imgs = document.querySelectorAll('img').length;
      const svgs = document.querySelectorAll('svg').length;
      const sections = document.querySelectorAll('section').length;
      return {
        bgColor: bodyStyle.backgroundColor,
        bodyFont: bodyStyle.fontFamily,
        h1Text: h1?.innerText?.trim().replace(/\s+/g, ' ').slice(0, 100) || null,
        h1Font: h1Style?.fontFamily || null,
        h1Size: h1Style?.fontSize || null,
        headerHeight: headerRect ? Math.round(headerRect.height) : null,
        navControls: navLinks,
        imgCount: imgs,
        svgCount: svgs,
        sectionCount: sections,
        scrollHeight: document.documentElement.scrollHeight,
      };
    });

    // Laptop 1440x900 Hero
    const laptopHero = path.join(refDir, 'laptop-1440-hero.png');
    await page.screenshot({ path: laptopHero, fullPage: false });
    record.screenshots.push(laptopHero);
    fs.copyFileSync(laptopHero, path.join(shotDir, `${site.slug}-1440.png`));

    if (site.mandatory) {
      // Desktop 1920x1080 Hero + Full page (capped height safety)
      await page.setViewportSize({ width: 1920, height: 1080 });
      await page.waitForTimeout(600);
      const desktopHero = path.join(refDir, 'desktop-1920-hero.png');
      await page.screenshot({ path: desktopHero, fullPage: false });
      record.screenshots.push(desktopHero);

      const desktopFull = path.join(refDir, 'desktop-1920-full.png');
      await page.screenshot({ path: desktopFull, fullPage: true }).catch(() => {});
      if (fs.existsSync(desktopFull)) record.screenshots.push(desktopFull);

      // Footer capture at 1440x900
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
      await page.waitForTimeout(500);
      const footerShot = path.join(refDir, 'laptop-1440-footer.png');
      await page.screenshot({ path: footerShot, fullPage: false });
      record.screenshots.push(footerShot);

      // Tablet 768x1024
      await page.setViewportSize({ width: 768, height: 1024 });
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.waitForTimeout(500);
      const tabletShot = path.join(refDir, 'tablet-768.png');
      await page.screenshot({ path: tabletShot, fullPage: false });
      record.screenshots.push(tabletShot);
    }

    // Mobile 390x844
    await page.setViewportSize({ width: 390, height: 844 });
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(500);
    const mobileShot = path.join(refDir, 'mobile-390.png');
    await page.screenshot({ path: mobileShot, fullPage: false });
    record.screenshots.push(mobileShot);

    record.status = 'PASS';
  } catch (err) {
    record.status = 'FAILED';
    record.note = String(err.message || err).slice(0, 140);
  } finally {
    await context.close();
  }
  return record;
}

async function main() {
  const browser = await chromium.launch({
    executablePath: CHROME_PATH,
    headless: true,
    args: ['--no-sandbox', '--disable-dev-shm-usage'],
  });

  const results = [];
  const CONCURRENCY = 4;
  for (let i = 0; i < ALL_SITES.length; i += CONCURRENCY) {
    const batch = ALL_SITES.slice(i, i + CONCURRENCY);
    const batchRes = await Promise.all(batch.map((s) => inspectSite(browser, s)));
    for (const r of batchRes) {
      results.push(r);
      console.log(
        `[${r.status}] ${r.region.padEnd(6)} ${r.slug.padEnd(18)} HTTP=${r.httpStatus ?? '-'} imgs=${r.metrics?.imgCount ?? '-'} h1="${(r.metrics?.h1Text || '').slice(0, 45)}" ${r.note}`,
      );
    }
  }

  await browser.close();

  fs.mkdirSync('design-research', { recursive: true });
  fs.writeFileSync(
    'design-research/research-results.json',
    JSON.stringify({ capturedAt: new Date().toISOString(), total: results.length, results }, null, 2),
  );

  const passed = results.filter((r) => r.status === 'PASS').length;
  const mandatoryPassed = results.filter((r) => r.mandatory && r.status === 'PASS').length;
  console.log(`\nDONE: ${passed}/${results.length} sites captured (${mandatoryPassed}/${MANDATORY_SITES.length} mandatory).`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
