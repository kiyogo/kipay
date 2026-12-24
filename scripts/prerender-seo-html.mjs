import fs from 'node:fs';
import path from 'node:path';

const DIST_DIR = process.argv[2] || 'dist';
const ORIGIN = 'https://kipay.vn';
const OG_IMAGE = `${ORIGIN}/og-kipay-v2.jpg`;

const template = fs.readFileSync(path.join(DIST_DIR, 'index.html'), 'utf8');
const sitemapXml = fs.readFileSync(path.join('public', 'sitemap.xml'), 'utf8');
const urls = [...sitemapXml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);

// Load all 78 official Vietnamese banks from realBanks.json for accurate bank names & BINs
const realBanksRaw = JSON.parse(fs.readFileSync('src/data/realBanks.json', 'utf8'));
const bankMap = new Map();
for (const b of realBanksRaw.banks || []) {
  bankMap.set(String(b.code).toLowerCase(), b);
}

const STATIC_META = {
  '/san-pham': {
    title: 'Hệ sinh thái sản phẩm thanh toán | KiPay',
    description: 'Khám phá 14 sản phẩm thanh toán gồm Loa thông báo, Cổng thanh toán, Máy POS, Phần mềm POS, Phần mềm kế toán, Hóa đơn điện tử và VietQR.',
  },
  '/san-pham/loa-thong-bao': {
    title: 'Loa thông báo chuyển khoản | KiPay',
    description: 'Loa thông báo đọc to số tiền ngay khi khách chuyển khoản mã VietQR thành công tại quầy cà phê, nhà hàng và cửa hàng bán lẻ.',
  },
  '/san-pham/cong-thanh-toan': {
    title: 'Cổng thanh toán hợp nhất | KiPay',
    description: 'Trang thanh toán hợp nhất VietQR, thẻ ATM nội địa NAPAS, thẻ quốc tế Visa, Mastercard, JCB và ví điện tử trên một màn hình.',
  },
  '/san-pham/may-pos': {
    title: 'Máy POS quẹt thẻ và mã VietQR | KiPay',
    description: 'Thiết bị máy POS cầm tay hỗ trợ quẹt thẻ ngân hàng, hiển thị mã VietQR động và in biên lai rõ mã tham chiếu.',
  },
  '/san-pham/phan-mem-pos': {
    title: 'Phần mềm POS bán hàng | KiPay',
    description: 'Phần mềm POS quản lý bàn, giỏ hàng, tính tiền, in hóa đơn và sinh mã VietQR động khớp từng đơn hàng.',
  },
  '/san-pham/phan-mem-ke-toan': {
    title: 'Phần mềm kế toán và đối soát | KiPay',
    description: 'Tự động phân loại khoản thu theo mã giao dịch, tách sổ từng quầy và xuất bảng đối soát ngân hàng cuối ngày.',
  },
  '/san-pham/payment-link': {
    title: 'Liên kết thanh toán Payment Link | KiPay',
    description: 'Tạo đường dẫn thu tiền nhanh kèm mã VietQR đúng số tiền gửi qua Zalo, Messenger hoặc email mà không cần website.',
  },
  '/san-pham/standee-qr': {
    title: 'Màn hình và bảng mã QR để quầy | KiPay',
    description: 'Bảng standee mica và màn hình phụ hiển thị mã VietQR sắc nét, rõ tên tài khoản và logo ngân hàng tại quầy.',
  },
  '/san-pham/hoa-don-dien-tu': {
    title: 'Hóa đơn điện tử gắn giao dịch | KiPay',
    description: 'Liên kết dữ liệu đơn hàng, mã tham chiếu ngân hàng và biên nhận điện tử thống nhất cho bán hàng và kế toán.',
  },
  '/san-pham/vietqr': {
    title: 'Chuẩn mã VietQR EMVCo | KiPay',
    description: 'Tạo mã VietQR động điền sẵn số tiền và nội dung chuyển khoản giúp khách quét nhanh bằng ứng dụng ngân hàng.',
  },
  '/san-pham/chuyen-khoan-napas-247': {
    title: 'Chuyển khoản nhanh NAPAS 247 | KiPay',
    description: 'Nhận chuyển khoản nhanh liên ngân hàng 24/7 theo chuẩn NAPAS 247 trực tiếp về tài khoản ngân hàng của bạn.',
  },
  '/san-pham/qr-tai-quay': {
    title: 'Thanh toán mã QR tại quầy | KiPay',
    description: 'Hiển thị mã VietQR theo từng đơn hàng tại quầy quán cà phê, nhà hàng và cửa hàng bán lẻ.',
  },
  '/san-pham/qr-truc-tuyen': {
    title: 'Thanh toán mã QR trực tuyến | KiPay',
    description: 'Gắn trang thanh toán mã VietQR vào website bán hàng, WooCommerce, Shopify và ứng dụng trực tuyến.',
  },
  '/san-pham/quan-ly-dong-tien': {
    title: 'Tổ chức mã giao dịch và dòng tiền | KiPay',
    description: 'Phân tách mã giao dịch theo từng bàn, từng quầy và từng chi nhánh để đối chiếu chuyển khoản rõ ràng.',
  },
  '/cach-hoat-dong': {
    title: 'Cách hoạt động của KiPay | KiPay',
    description: 'Tìm hiểu quy trình 4 bước từ tạo mã VietQR, khách quét bằng app ngân hàng đến tiền về thẳng tài khoản.',
  },
  '/giai-phap': {
    title: 'Giải pháp thanh toán cho 10 ngành nghề | KiPay',
    description: 'Giải pháp thanh toán mã QR phù hợp cho quán cà phê, nhà hàng, bán lẻ, thời trang, khách sạn và thương mại điện tử.',
  },
  '/giai-phap/quan-ca-phe': {
    title: 'Giải pháp thanh toán cho Quán cà phê | KiPay',
    description: 'Thu tiền nhanh gọn tại quầy cà phê bằng mã VietQR điền sẵn số tiền và mã bàn giờ cao điểm.',
  },
  '/giai-phap/nha-hang': {
    title: 'Giải pháp thanh toán cho Nhà hàng và quán ăn | KiPay',
    description: 'Tạo mã QR theo từng bàn và từng hóa đơn giúp nhà hàng thu tiền nhanh và đối soát rõ ràng.',
  },
  '/giai-phap/ban-le': {
    title: 'Giải pháp thanh toán cho Cửa hàng bán lẻ | KiPay',
    description: 'Nhận chuyển khoản mã QR tại quầy thu ngân cửa hàng bán lẻ về thẳng tài khoản ngân hàng.',
  },
  '/giai-phap/thoi-trang': {
    title: 'Giải pháp thanh toán cho Cửa hàng thời trang | KiPay',
    description: 'Trang thanh toán mã QR gọn gàng cho cửa hàng thời trang và bán hàng trực tuyến.',
  },
  '/giai-phap/spa-lam-dep': {
    title: 'Giải pháp thanh toán cho Spa và làm đẹp | KiPay',
    description: 'Thu tiền dịch vụ và đặt lịch hẹn nhanh chóng bằng mã VietQR tại quầy lễ tân spa.',
  },
  '/giai-phap/thuong-mai-dien-tu': {
    title: 'Giải pháp thanh toán cho Bán hàng trực tuyến | KiPay',
    description: 'Tích hợp mã VietQR vào quy trình đặt hàng trực tuyến giúp khách chuyển khoản chính xác mã đơn.',
  },
  '/giai-phap/khach-san-homestay': {
    title: 'Giải pháp thanh toán cho Khách sạn và lưu trú | KiPay',
    description: 'Nhận đặt cọc phòng và thanh toán lưu trú qua mã VietQR rõ ràng theo từng mã đặt phòng.',
  },
  '/giai-phap/giao-duc': {
    title: 'Giải pháp thanh toán cho Giáo dục và đào tạo | KiPay',
    description: 'Thu học phí minh bạch với mã VietQR điền sẵn mã học viên và số tiền chính xác.',
  },
  '/giai-phap/giao-nhan-van-tai': {
    title: 'Giải pháp thanh toán cho Giao nhận và vận tải | KiPay',
    description: 'Hỗ trợ thu hộ tiền hàng không tiền mặt bằng mã VietQR khi giao nhận đơn hàng.',
  },
  '/giai-phap/phan-mem-saas': {
    title: 'Giải pháp thanh toán cho Phần mềm và dịch vụ số | KiPay',
    description: 'Kết nối API tạo mã VietQR và xác thực webhook cho nền tảng phần mềm và dịch vụ trực tuyến.',
  },
  '/ngan-hang': {
    title: 'Danh bạ 78 ngân hàng Việt Nam hỗ trợ VietQR | KiPay',
    description: 'Tra cứu mã BIN, mã SWIFT, logo chính thức và tạo mã VietQR mẫu cho 78 ngân hàng tại Việt Nam.',
  },
  '/vietqr': {
    title: 'VietQR Studio | Tạo mã VietQR miễn phí cho 78 ngân hàng | KiPay',
    description: 'Chọn từ 78 ngân hàng Việt Nam, tùy chỉnh 4 mẫu hiển thị VietQR và xem trực tiếp ảnh mã QR chuẩn công khai.',
  },
  '/tich-hop': {
    title: 'Tích hợp nền tảng bán hàng và công nghệ | KiPay',
    description: 'Tham khảo các phương án kết nối KiPay với WooCommerce, Shopify, WordPress, Telegram, Discord và hệ thống riêng.',
  },
  '/tich-hop/thuong-mai-dien-tu': {
    title: 'Tích hợp thương mại điện tử | KiPay',
    description: 'Gắn thanh toán mã VietQR vào WooCommerce, Shopify và website thương mại điện tử.',
  },
  '/tich-hop/thong-bao-tu-dong': {
    title: 'Tích hợp thông báo giao dịch tự động | KiPay',
    description: 'Kết nối thông báo trạng thái đơn hàng qua Telegram, Discord, Google Sheets và n8n.',
  },
  '/tich-hop/cong-nghe-backend': {
    title: 'Tích hợp công nghệ Backend và API | KiPay',
    description: 'Tài liệu tích hợp chuẩn REST JSON và chữ ký HMAC-SHA256 cho Node.js, Python, PHP, Go và Laravel.',
  },
  '/tai-lieu': {
    title: 'Tài liệu kỹ thuật và API thanh toán | KiPay',
    description: 'Hướng dẫn chuẩn URL VietQR, tra cứu mã BIN ngân hàng và xác thực chữ ký HMAC-SHA256.',
  },
  '/tai-lieu/ma-bin-ngan-hang': {
    title: 'Bảng tra cứu mã BIN và SWIFT ngân hàng Việt Nam | KiPay',
    description: 'Tra cứu đầy đủ mã BIN NAPAS và mã SWIFT của 78 ngân hàng Việt Nam cho nhà phát triển.',
  },
  '/tai-lieu/kiem-tra-chu-ky-webhook': {
    title: 'Hướng dẫn xác thực chữ ký Webhook HMAC-SHA256 | KiPay',
    description: 'Tài liệu kỹ thuật kiểm tra tính toàn vẹn dữ liệu webhook bằng chuẩn RFC 2104 HMAC-SHA256.',
  },
  '/kien-thuc': {
    title: 'Kiến thức thanh toán VietQR và NAPAS 247 | KiPay',
    description: 'Tổng hợp bài viết ngắn gọn, dễ hiểu về chuẩn mã VietQR, chuyển khoản 247 và đối soát đơn hàng.',
  },
  '/hoi-dap': {
    title: 'Câu hỏi thường gặp về KiPay | KiPay',
    description: 'Giải đáp minh bạch các câu hỏi về luồng tiền chuyển khoản, chuẩn VietQR và danh bạ 78 ngân hàng.',
  },
  '/bao-mat': {
    title: 'Bảo mật và nguyên tắc minh bạch | KiPay',
    description: 'Nguyên tắc bảo mật, không giữ hộ tiền và chuẩn xác thực kỹ thuật công khai trên KiPay.',
  },
  '/ve-kipay': {
    title: 'Về KiPay | Giới thiệu thương hiệu thanh toán VietQR',
    description: 'Thông tin giới thiệu thương hiệu KiPay, định hướng sản phẩm và cam kết minh bạch thông tin.',
  },
  '/nhan-dien-thuong-hieu': {
    title: 'Nhận diện thương hiệu KiPay | Logo và bảng màu',
    description: 'Tài nguyên logo chính thức, bảng màu thương hiệu và hướng dẫn sử dụng nhận diện KiPay.',
  },
  '/lien-he': {
    title: 'Liên hệ KiPay | Kênh hỗ trợ chính thức',
    description: 'Thông tin kênh liên hệ chính thức của đội ngũ phát triển KiPay tại kipay.vn.',
  },
  '/tim-kiem': {
    title: 'Tìm kiếm trên KiPay | KiPay',
    description: 'Tìm nhanh ngân hàng, giải pháp ngành nghề, tài liệu kỹ thuật và bài viết trên kipay.vn.',
  },
  '/so-do-trang': {
    title: 'Sơ đồ website kipay.vn | KiPay',
    description: 'Danh sách toàn bộ các trang sản phẩm, giải pháp, danh bạ 78 ngân hàng và tài liệu trên kipay.vn.',
  },
};

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function resolveMeta(routePath) {
  if (STATIC_META[routePath]) return STATIC_META[routePath];
  if (routePath.startsWith('/ngan-hang/')) {
    const code = routePath.replace('/ngan-hang/', '').toLowerCase();
    const b = bankMap.get(code);
    if (b) {
      return {
        title: `${b.shortName} (BIN ${b.bin}) | Tạo mã VietQR | KiPay`,
        description: `Thông tin mã BIN ${b.bin}, tên đầy đủ ${b.name} và công cụ tạo mã VietQR chuẩn NAPAS 247 cho ${b.shortName}.`,
      };
    }
  }
  if (routePath.startsWith('/kien-thuc/')) {
    const slug = routePath.replace('/kien-thuc/', '').replace(/-/g, ' ');
    return {
      title: `Kiến thức thanh toán: ${slug} | KiPay`,
      description: `Bài viết hướng dẫn chi tiết về ${slug} và chuẩn thanh toán mã VietQR tại Việt Nam trên KiPay.`,
    };
  }
  return {
    title: 'KiPay | Thanh toán mã QR về thẳng ngân hàng',
    description: 'KiPay giúp quán cà phê, cửa hàng bán lẻ và website bán hàng tại Việt Nam tạo mã VietQR chuẩn NAPAS 247.',
  };
}

let written = 0;
for (const loc of urls) {
  const routePath = loc.replace(ORIGIN, '') || '/';
  if (routePath === '/') continue;

  const { title, description } = resolveMeta(routePath);
  const canonicalUrl = `${ORIGIN}${routePath}`;
  const safeTitle = escapeHtml(title);
  const safeDesc = escapeHtml(description);

  let html = template
    .replace(/<title>.*?<\/title>/s, `<title>${safeTitle}</title>`)
    .replace(/<meta\s+name="description"\s+content="[^"]*"\s*\/>/s, `<meta name="description" content="${safeDesc}" />`)
    .replace(/<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/s, `<meta property="og:title" content="${safeTitle}" />`)
    .replace(/<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/s, `<meta property="og:description" content="${safeDesc}" />`)
    .replace(/<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/s, `<meta property="og:url" content="${canonicalUrl}" />`)
    .replace(/<meta\s+property="og:image:alt"\s+content="[^"]*"\s*\/>/s, `<meta property="og:image:alt" content="${safeTitle}" />`)
    .replace(/<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/s, `<meta name="twitter:title" content="${safeTitle}" />`)
    .replace(/<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/s, `<meta name="twitter:description" content="${safeDesc}" />`)
    .replace(/<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/s, `<link rel="canonical" href="${canonicalUrl}" />`)
    .replace(/<link\s+rel="alternate"\s+hreflang="vi-VN"\s+href="[^"]*"\s*\/>/s, `<link rel="alternate" hreflang="vi-VN" href="${canonicalUrl}" />`)
    .replace(/<link\s+rel="alternate"\s+hreflang="x-default"\s+href="[^"]*"\s*\/>/s, `<link rel="alternate" hreflang="x-default" href="${canonicalUrl}" />`);

  // Ensure OG image is always present
  if (!html.includes(OG_IMAGE)) {
    html = html.replace('</head>', `    <meta property="og:image" content="${OG_IMAGE}" />\n  </head>`);
  }

  const outFile = path.join(DIST_DIR, routePath.replace(/^\/+/, ''), 'index.html');
  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, html, 'utf8');
  written++;
}

console.log(`PRERENDERED ${written} static SEO HTML pages in ${DIST_DIR}`);
