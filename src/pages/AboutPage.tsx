import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { RealPhoto } from '../components/RealPhoto';
import { SeoHead } from '../components/SeoHead';
import { REAL_BANKS_META } from '../data/realEcosystem';

const EVIDENCE_LEDGER = [
  {
    id: 'EV-001',
    title: 'Danh bạ & Logo 78 ngân hàng Việt Nam',
    source: 'https://api.vietqr.io/v2/banks',
    label: 'api.vietqr.io/v2/banks',
    detail: `Tải đồng bộ ngày ${REAL_BANKS_META.fetchedAt.slice(0, 10)} — gồm đầy đủ tên pháp lý, mã BIN, mã SWIFT và 78 tệp logo PNG lưu cục bộ tại public/logos/banks/.`,
  },
  {
    id: 'EV-002',
    title: 'Ảnh VietQR chuẩn NAPAS 247',
    source: 'https://www.vietqr.io',
    label: 'img.vietqr.io / vietqr.io',
    detail: 'Biểu tượng vector VietQR, NAPAS 247 và trình sinh ảnh QR trong VietQR Studio sử dụng trực tiếp chuẩn công khai img.vietqr.io.',
  },
  {
    id: 'EV-003',
    title: 'Logo nền tảng & công cụ lập trình',
    source: 'https://simpleicons.org',
    label: 'simpleicons.org (SVG chính thức)',
    detail: '19 biểu tượng thương hiệu chuẩn SVG (WooCommerce, Shopify, WordPress, Telegram, Discord, Node.js, PHP, Python, Go, Nginx...) lưu cục bộ tại public/logos/integrations/.',
  },
  {
    id: 'EV-004',
    title: '19 ảnh chụp thương mại thực tế (AVIF & WebP)',
    source: 'https://unsplash.com',
    label: 'unsplash.com',
    detail: 'Toàn bộ ảnh chụp được kiểm tra trực tiếp bằng mắt, tối ưu bằng Sharp thành bộ ảnh responsive AVIF/WebP — không dùng ảnh nhiếp ảnh do AI tạo.',
  },
  {
    id: 'EV-005',
    title: 'Kho mã nguồn công khai & Hồ sơ kiểm chứng',
    source: 'https://github.com/kiyogo/kipay',
    label: 'github.com/kiyogo/kipay',
    detail: 'Hồ sơ kiểm chứng đầy đủ lưu tại docs/content-evidence.json, docs/asset-evidence.json và docs/unverified-content.md trong kho công khai.',
  },
];

export function AboutPage() {
  return (
    <div className="bg-white pb-24">
      <SeoHead
        title="Về KiPay & Bảng nguồn kiểm chứng"
        description="Nguyên tắc minh bạch dữ liệu và toàn bộ danh mục nguồn công khai sử dụng trên trang giới thiệu KiPay (kipay.vn)."
        path="/ve-kipay"
        breadcrumbs={[
          { name: 'Trang chủ', path: '/' },
          { name: 'Về KiPay', path: '/ve-kipay' },
        ]}
      />

      <section className="mx-auto max-w-7xl px-5 pt-8 sm:px-8">
        <div className="relative overflow-hidden rounded-[40px]">
          <RealPhoto
            id="photo-saigon-skyline"
            alt="Thành phố Hồ Chí Minh lúc hoàng hôn"
            priority
            sizes="100vw"
            className="aspect-[16/9] min-h-[300px] w-full object-cover sm:aspect-[21/9]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#111318]/80 via-[#111318]/25 to-transparent"
          />
          <div className="absolute right-7 bottom-7 left-7 sm:right-12 sm:bottom-12 sm:left-12">
            <p className="font-mono text-xs uppercase tracking-widest text-white/80">Về KiPay</p>
            <h1 className="mt-2 max-w-2xl text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              Giao diện thanh toán rõ ràng, trung thực từng dữ liệu.
            </h1>
          </div>
        </div>
      </section>

      <section className="mx-auto mt-16 max-w-7xl px-5 sm:px-8 lg:mt-24">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-6">
            <h2 className="text-3xl font-extrabold tracking-tight text-[#111318]">
              Mọi thông tin đều có thể kiểm chứng.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#4F5664] sm:text-base">
              Phiên bản hiện tại là trang giới thiệu sản phẩm của <strong>KiPay</strong> tại tên
              miền <span className="font-mono text-[#111318]">kipay.vn</span>. Website tuân thủ
              nguyên tắc không dùng số liệu tự bịa, không gắn chứng nhận chưa có và dẫn rõ nguồn
              công khai cho từng dữ liệu hiển thị.
            </p>
            <div className="mt-6 flex flex-wrap gap-5">
              <Link
                to="/nhan-dien-thuong-hieu"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#111318] hover:text-[#E8432E]"
              >
                Xem nhận diện thương hiệu <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/so-do-trang"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#4F5664] hover:text-[#111318]"
              >
                Sơ đồ toàn trang <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
          <div className="min-w-0 lg:col-span-6">
            <div className="overflow-hidden rounded-[32px] shadow-xl">
              <RealPhoto
                id="photo-team"
                alt="Đội ngũ phát triển phần mềm"
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto mt-20 max-w-5xl px-5 sm:px-8">
        <p className="font-mono text-xs text-[#E8432E]">Bảng nguồn kiểm chứng</p>
        <h2 className="mt-2 text-2xl font-extrabold text-[#111318] sm:text-3xl">
          Toàn bộ nguồn dữ liệu &amp; tài nguyên trên kipay.vn
        </h2>

        <div className="mt-10 space-y-4">
          {EVIDENCE_LEDGER.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between gap-4 rounded-3xl bg-[#F6F4EF] p-6 sm:flex-row sm:items-center"
            >
              <div className="flex items-start gap-4">
                <span className="font-mono text-xs font-bold text-[#C93320]">{item.id}</span>
                <div>
                  <h3 className="text-base font-bold text-[#111318]">{item.title}</h3>
                  <p className="mt-1 max-w-2xl text-xs leading-relaxed text-[#4F5664]">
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
