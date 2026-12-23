import fs from 'node:fs';
import lighthouse from 'lighthouse';
import { chromium } from 'playwright-core';

const URL = 'http://127.0.0.1:4173/';

async function runAudit(formFactor) {
  const browser = await chromium.launch({
    executablePath: '/usr/bin/google-chrome',
    headless: true,
    args: ['--no-sandbox', '--disable-dev-shm-usage', '--remote-debugging-port=9222'],
  });

  try {
    const result = await lighthouse(
      URL,
      {
        port: 9222,
        output: 'json',
        logLevel: 'error',
        onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'],
        formFactor,
        throttling:
          formFactor === 'desktop'
            ? {
                rttMs: 40,
                throughputKbps: 10240,
                cpuSlowdownMultiplier: 1,
                requestLatencyMs: 0,
                downloadThroughputKbps: 0,
                uploadThroughputKbps: 0,
              }
            : undefined,
        screenEmulation:
          formFactor === 'desktop'
            ? { mobile: false, width: 1440, height: 900, deviceScaleFactor: 1, disabled: false }
            : { mobile: true, width: 390, height: 844, deviceScaleFactor: 2, disabled: false },
        throttlingMethod: 'simulate',
      },
    );

    const lhr = result.lhr;
    const scores = {
      performance: Math.round((lhr.categories.performance.score || 0) * 100),
      accessibility: Math.round((lhr.categories.accessibility.score || 0) * 100),
      bestPractices: Math.round((lhr.categories['best-practices'].score || 0) * 100),
      seo: Math.round((lhr.categories.seo.score || 0) * 100),
      lcpMs: Math.round(lhr.audits['largest-contentful-paint']?.numericValue || 0),
      cls: Number((lhr.audits['cumulative-layout-shift']?.numericValue || 0).toFixed(4)),
      tbtMs: Math.round(lhr.audits['total-blocking-time']?.numericValue || 0),
    };

    const failingAudits = Object.values(lhr.audits)
      .filter((a) => a.score !== null && a.score < 0.9 && a.scoreDisplayMode !== 'informative')
      .map((a) => ({ id: a.id, title: a.title, score: a.score, displayValue: a.displayValue }))
      .slice(0, 12);

    return { formFactor, scores, failingAudits };
  } finally {
    await browser.close();
  }
}

async function main() {
  const desktop = await runAudit('desktop');
  const mobile = await runAudit('mobile');
  const out = { auditedAt: new Date().toISOString(), url: URL, desktop, mobile };
  fs.mkdirSync('visual-qa', { recursive: true });
  fs.writeFileSync('visual-qa/lighthouse-report.json', JSON.stringify(out, null, 2));
  console.log('LIGHTHOUSE DESKTOP:', desktop.scores);
  console.log('LIGHTHOUSE MOBILE:', mobile.scores);
  if (desktop.failingAudits.length) console.log('Desktop items to inspect:', desktop.failingAudits);
  if (mobile.failingAudits.length) console.log('Mobile items to inspect:', mobile.failingAudits);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
