import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const BANKS_IN = 'public/logos/banks';
const BANKS_OUT = 'public/logos/banks-opt';
const FONTS_OUT = 'public/fonts';

fs.mkdirSync(BANKS_OUT, { recursive: true });
fs.mkdirSync(FONTS_OUT, { recursive: true });

async function optimizeBankLogos() {
  const files = fs.readdirSync(BANKS_IN).filter((f) => f.endsWith('.png'));
  let beforeBytes = 0;
  let afterBytes = 0;

  for (const file of files) {
    const src = path.join(BANKS_IN, file);
    const base = file.replace(/\.png$/i, '');
    const dest = path.join(BANKS_OUT, `${base}.webp`);
    beforeBytes += fs.statSync(src).size;

    await sharp(src)
      .resize({ height: 96, withoutEnlargement: true })
      .webp({ quality: 92, effort: 6, alphaQuality: 100 })
      .toFile(dest);

    afterBytes += fs.statSync(dest).size;
  }

  // Update src/data/realBanks.json logoPath -> /logos/banks-opt/*.webp
  const raw = JSON.parse(fs.readFileSync('src/data/realBanks.json', 'utf8'));
  for (const b of raw.banks) {
    b.logoPath = b.logoPath.replace('/logos/banks/', '/logos/banks-opt/').replace(/\.png$/i, '.webp');
  }
  fs.writeFileSync('src/data/realBanks.json', JSON.stringify(raw, null, 2));

  console.log(
    `Optimized ${files.length} bank logos: ${(beforeBytes / 1024).toFixed(0)} KiB -> ${(afterBytes / 1024).toFixed(0)} KiB (${Math.round((1 - afterBytes / beforeBytes) * 100)}% smaller)`,
  );
}

async function selfHostFonts() {
  const cssUrl =
    'https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap';
  const res = await fetch(cssUrl, {
    headers: {
      // Modern Chrome UA so Google Fonts returns optimal WOFF2 unicode-range subsets
      'User-Agent':
        'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
    },
  });
  if (!res.ok) throw new Error(`Font CSS fetch failed: ${res.status}`);
  const cssText = await res.text();

  // Keep only vietnamese & latin subsets (drop cyrillic/greek/latin-ext bloat not needed for Vietnamese site)
  const blocks = cssText.split(/(?=\/\*)/g).filter((b) => b.trim().startsWith('/*'));
  const keptBlocks = [];
  let count = 0;

  for (const block of blocks) {
    const subsetMatch = block.match(/\/\*\s*([a-z0-9-]+)\s*\*\//i);
    const subset = subsetMatch ? subsetMatch[1].toLowerCase() : '';
    if (!['vietnamese', 'latin'].includes(subset)) continue;

    const famMatch = block.match(/font-family:\s*'([^']+)'/);
    const wtMatch = block.match(/font-weight:\s*(\d+)/);
    const urlMatch = block.match(/url\((https:\/\/[^)]+\.woff2)\)/);
    if (!famMatch || !wtMatch || !urlMatch) continue;

    const famSlug = famMatch[1].toLowerCase().replace(/\s+/g, '-');
    const filename = `${famSlug}-${subset}-${wtMatch[1]}.woff2`;
    const filePath = path.join(FONTS_OUT, filename);

    const fontRes = await fetch(urlMatch[1]);
    if (!fontRes.ok) throw new Error(`WOFF2 fetch failed: ${urlMatch[1]}`);
    const buf = Buffer.from(await fontRes.arrayBuffer());
    fs.writeFileSync(filePath, buf);

    const localized = block.replace(urlMatch[1], `/fonts/${filename}`);
    keptBlocks.push(localized.trim());
    count++;
  }

  const outCss = `/* Self-hosted SIL OFL-1.1 WOFF2 subsets (Vietnamese + Latin) for zero external render-blocking */\n${keptBlocks.join('\n\n')}\n`;
  fs.writeFileSync('src/fonts.css', outCss);
  console.log(`Self-hosted ${count} WOFF2 font files into ${FONTS_OUT} and wrote src/fonts.css`);
}

await optimizeBankLogos();
await selfHostFonts();
