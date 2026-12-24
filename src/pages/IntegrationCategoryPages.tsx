import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { RealPhoto, type PhotoId } from '../components/RealPhoto';
import { DEMO_VIDEOS, DemoVideoGrid, type DemoVideoSpec } from '../components/DemoVideoPlayer';
import { REAL_PLATFORMS, type PlatformGroup } from '../data/realEcosystem';

interface CategoryConfig {
  path: string;
  title: string;
  headline: string;
  lead: string;
  group: Exclude<PlatformGroup, 'all'>;
  photo: PhotoId;
  photoAlt: string;
  snippetTitle: string;
  snippet: string;
  videos: DemoVideoSpec[];
}

const CONFIGS: Record<string, CategoryConfig> = {
  commerce: {
    path: '/tich-hop/thuong-mai-dien-tu',
    title: 'Tích hợp Thương mại điện tử',
    headline: 'Hiển thị mã VietQR động trên gian hàng trực tuyến.',
    lead: 'Tham chiếu cách nhúng chuẩn ảnh VietQR vào các nền tảng bán hàng phổ biến như WooCommerce, Shopify và WordPress.',
    group: 'commerce',
    photo: 'photo-u-warehouse-worker',
    photoAlt: 'Kho vận thương mại điện tử với kệ hàng gọn gàng',
    snippetTitle: 'HTML nhúng ảnh VietQR trên trang cảm ơn đơn hàng',
    snippet: `<img
  src="https://img.vietqr.io/image/970436-0000000000-compact2.png?amount=890000&addInfo=ORD2026881&accountName=KIPAY%20DEMO"
  alt="Mã VietQR thanh toán đơn ORD2026881"
  width="320"
  height="380"
/>`,
    videos: [DEMO_VIDEOS.qrOnline, DEMO_VIDEOS.paymentLink],
  },
  notify: {
    path: '/tich-hop/thong-bao-tu-dong',
    title: 'Tích hợp Thông báo',
    headline: 'Đẩy sự kiện giao dịch tới đúng kênh đội ngũ đang dùng.',
    lead: 'Kết hợp Webhook tiêu chuẩn với Telegram Bot, Discord Webhook, Google Sheets hoặc công cụ tự động hóa mã nguồn mở n8n.',
    group: 'notify',
    photo: 'art-v5-hero-sepay-fan',
    photoAlt: 'Màn hình thông báo và xác nhận thanh toán tự động KiPay',
    snippetTitle: 'Mẫu payload JSON chuẩn chuyển tiếp sang Telegram / n8n',
    snippet: `{
  "event": "bank.transfer.received",
  "bankBin": "970436",
  "amount": 200000,
  "description": "CF Q1 DON 104",
  "verifiedBy": "HMAC-SHA256"
}`,
    videos: [DEMO_VIDEOS.webhookHmac, DEMO_VIDEOS.webhookRetry],
  },
  backend: {
    path: '/tich-hop/cong-nghe-backend',
    title: 'Tích hợp Backend',
    headline: 'Tương thích chuẩn mở cho mọi ngăn xếp máy chủ hiện đại.',
    lead: 'Từ Node.js, PHP, Laravel, Python, FastAPI đến Go và Next.js, sử dụng trực tiếp API danh bạ 78 ngân hàng và thư viện mật mã học có sẵn.',
    group: 'dev',
    photo: 'photo-u-dev-laptop',
    photoAlt: 'Máy tính xách tay hiển thị mã nguồn API backend',
    snippetTitle: 'Tải danh bạ 78 ngân hàng Việt Nam chuẩn JSON',
    snippet: `const res = await fetch('https://api.vietqr.io/v2/banks');
const { data: banks } = await res.json();
// Mỗi mục có: code, shortName, name, bin, swift_code, logo`,
    videos: [DEMO_VIDEOS.apiBanks, DEMO_VIDEOS.webhookHmac],
  },
};

function IntegrationCategoryTemplate({ config }: { config: CategoryConfig }) {
  const items = REAL_PLATFORMS.filter((p) => p.group === config.group);

  return (
    <div className="bg-white py-12 lg:py-20">
      <SeoHead
        title={config.title}
        description={config.lead}
        path={config.path}
        breadcrumbs={[
          { name: 'Trang chủ', path: '/' },
          { name: 'Tích hợp', path: '/tich-hop' },
          { name: config.title, path: config.path },
        ]}
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">

        <div className="mt-8 grid items-center gap-12 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-6">
            <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-[#111318] sm:text-5xl lg:leading-[1.08]">
              {config.headline}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#4F5664]">{config.lead}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/tai-lieu"
                className="inline-flex items-center gap-2 rounded-[6px] bg-[#111318] px-6 py-3 text-sm font-semibold text-white hover:bg-[#E8432E]"
              >
                Xem tài liệu kỹ thuật <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/vietqr"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#111318]"
              >
                Mở VietQR Studio <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-6">
            <div className="overflow-hidden rounded-[6px]">
              <RealPhoto
                id={config.photo}
                alt={config.photoAlt}
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Official SVG Platform List */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <a
              key={item.name}
              href={item.url}
              target="_blank"
              rel="noreferrer"
              className="group flex items-start justify-between gap-4 rounded-[6px] border border-[#E2E8F0] bg-white p-6 transition-colors hover:border-[#1456C6]"
            >
              <div className="flex items-start gap-4">
                <img src={item.logo} alt={item.name} width={32} height={32} className="mt-0.5 h-8 w-8 object-contain" />
                <div>
                  <h2 className="text-base font-bold text-[#111318]">{item.name}</h2>
                  <p className="mt-1 text-xs leading-relaxed text-[#4F5664]">{item.note}</p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-[#6E7583]" />
            </a>
          ))}
        </div>

        {/* Clean Real Reference Snippet */}
        <div className="mt-14 overflow-hidden rounded-[6px] bg-[#111318] p-6 text-[#F3F4F6]">
          <p className="font-mono text-xs text-[#949AA7]">{config.snippetTitle}</p>
          <pre className="no-scrollbar mt-4 overflow-x-auto font-mono text-xs leading-6">
            <code>{config.snippet}</code>
          </pre>
        </div>
      </div>

      <DemoVideoGrid
        heading="Video thao tác thực tế"
        videos={config.videos}
      />
    </div>
  );
}

export function CommerceIntegrationsPage() {
  return <IntegrationCategoryTemplate config={CONFIGS.commerce} />;
}

export function NotifyIntegrationsPage() {
  return <IntegrationCategoryTemplate config={CONFIGS.notify} />;
}

export function BackendIntegrationsPage() {
  return <IntegrationCategoryTemplate config={CONFIGS.backend} />;
}
