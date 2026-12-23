import fs from 'node:fs';

const ORIGIN = 'https://kipay.vn';
const today = new Date().toISOString().slice(0, 10);
const banksData = JSON.parse(fs.readFileSync('src/data/realBanks.json', 'utf8'));

const staticPaths = [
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
];

const bankPaths = banksData.banks.map((b) => `/ngan-hang/${b.code.toLowerCase()}`);
const allPaths = [...staticPaths, ...bankPaths];

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allPaths
  .map(
    (p) => `  <url>
    <loc>${ORIGIN}${p}</loc>
    <lastmod>${today}</lastmod>
  </url>`,
  )
  .join('\n')}
</urlset>
`;

fs.writeFileSync('public/sitemap.xml', xml);
fs.writeFileSync(
  'public/robots.txt',
  `User-agent: *\nAllow: /\n\nSitemap: ${ORIGIN}/sitemap.xml\n`,
);
console.log(`Generated public/sitemap.xml (${allPaths.length} URLs) and public/robots.txt`);
