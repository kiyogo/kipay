import { ArrowUpRight } from 'lucide-react';
import { REAL_BANKS_META } from '../data/realEcosystem';

const EVIDENCE_LEDGER = [
  {
    index: '01',
    title: 'Danh bạ & Logo 78 ngân hàng Việt Nam',
    source: 'https://api.vietqr.io/v2/banks',
    label: 'api.vietqr.io/v2/banks',
    detail: `Tải đồng bộ ngày ${REAL_BANKS_META.fetchedAt.slice(0, 10)} — gồm đầy đủ tên pháp lý, mã BIN, mã SWIFT và 78 tệp logo PNG lưu cục bộ tại public/logos/banks/.`,
  },
  {
    index: '02',
    title: 'Ảnh VietQR chuẩn NAPAS 247',
    source: 'https://www.vietqr.io',
    label: 'img.vietqr.io / vietqr.io',
    detail: 'Biểu tượng vector VietQR, NAPAS 247 và trình sinh ảnh QR trong VietQR Studio đều sử dụng trực tiếp chuẩn công khai img.vietqr.io.',
  },
  {
    index: '03',
    title: 'Logo nền tảng & công cụ lập trình',
    source: 'https://simpleicons.org',
    label: 'simpleicons.org (SVG chính thức)',
    detail: '19 biểu tượng thương hiệu chuẩn SVG (WooCommerce, Shopify, WordPress, Telegram, Discord, Node.js, PHP, Python, Go, Nginx...) lưu cục bộ tại public/logos/integrations/.',
  },
  {
    index: '04',
    title: 'Ảnh chụp thực tế thương mại',
    source: 'https://unsplash.com',
    label: 'unsplash.com',
    detail: 'Toàn bộ 13 ảnh chụp (Sài Gòn, quán cà phê, cửa hàng, kho vận, văn phòng, đội ngũ lập trình) là ảnh chụp thật từ Unsplash, không dùng ảnh AI tạo một lần.',
  },
  {
    index: '05',
    title: 'Kho mã nguồn công khai KiPay',
    source: 'https://github.com/kiyogo/kipay',
    label: 'github.com/kiyogo/kipay',
    detail: 'Toàn bộ mã nguồn trang giới thiệu kipay.vn được lưu trữ công khai tại GitHub.',
  },
];

export function AboutPage() {
  return (
    <div className="bg-white pb-24">
      {/* Full-bleed Saigon Skyline opening */}
      <section className="mx-auto max-w-7xl px-5 pt-8 sm:px-8">
        <div className="relative overflow-hidden rounded-[40px]">
          <img
            src="/images/photo-saigon-skyline.jpg"
            alt="Thành phố Hồ Chí Minh lúc hoàng hôn"
            className="aspect-[16/9] min-h-[300px] w-full object-cover sm:aspect-[21/9]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#111318]/80 via-[#111318]/25 to-transparent"
          />
          <div className="absolute right-7 bottom-7 left-7 sm:right-12 sm:bottom-12 sm:left-12">
            <p className="font-mono text-xs uppercase tracking-widest text-white/75">Về KiPay</p>
            <h1 className="mt-2 max-w-2xl text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              Xây dựng giao diện thanh toán rõ ràng, trung thực dữ liệu.
            </h1>
          </div>
        </div>
      </section>

      {/* Editorial Team Split */}
      <section className="mx-auto mt-16 max-w-7xl px-5 sm:px-8 lg:mt-24">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-6">
            <h2 className="text-3xl font-extrabold tracking-tight text-[#111318]">
              Mọi thông tin đều có thể kiểm chứng.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#5C6270] sm:text-base">
              Phiên bản hiện tại là trang giới thiệu sản phẩm của <strong>KiPay</strong> tại tên
              miền <span className="font-mono text-[#111318]">kipay.vn</span>. Chúng tôi giữ nguyên
              tắc không đưa vào số liệu tự bịa, không dùng đánh giá khách hàng ảo và dẫn rõ nguồn
              công khai cho từng dữ liệu hiển thị.
            </p>
          </div>
          <div className="min-w-0 lg:col-span-6">
            <div className="overflow-hidden rounded-[32px] shadow-xl">
              <img
                src="/images/photo-team.jpg"
                alt="Đội ngũ phát triển phần mềm"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Complete Verifiable Evidence Ledger */}
      <section className="mx-auto mt-20 max-w-5xl px-5 sm:px-8">
        <p className="font-mono text-xs uppercase tracking-widest text-[#E8432E]">
          Bảng nguồn kiểm chứng
        </p>
        <h2 className="mt-2 text-2xl font-extrabold text-[#111318] sm:text-3xl">
          Toàn bộ nguồn dữ liệu &amp; tài nguyên trên kipay.vn
        </h2>

        <div className="mt-10 space-y-4">
          {EVIDENCE_LEDGER.map((item) => (
            <div
              key={item.index}
              className="flex flex-col justify-between gap-4 rounded-3xl bg-[#F6F4EF] p-6 sm:flex-row sm:items-center"
            >
              <div className="flex items-start gap-4">
                <span className="font-mono text-xs font-bold text-[#E8432E]">{item.index}</span>
                <div>
                  <h3 className="text-base font-bold text-[#111318]">{item.title}</h3>
                  <p className="mt-1 max-w-2xl text-xs leading-relaxed text-[#5C6270]">
                    {item.detail}
                  </p>
                </div>
              </div>
              <a
                href={item.source}
                target="_blank"
                rel="noreferrer"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white px-4 py-2 font-mono text-xs font-semibold text-[#111318] transition-colors hover:bg-[#111318] hover:text-white"
              >
                {item.label}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
