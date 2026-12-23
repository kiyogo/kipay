import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { DeveloperFlowComposite } from '../components/CompositeArtwork';
import { SeoHead } from '../components/SeoHead';
import { REAL_PLATFORMS, type PlatformGroup } from '../data/realEcosystem';

const GROUPS: { key: PlatformGroup; label: string }[] = [
  { key: 'all', label: `Tất cả (${REAL_PLATFORMS.length})` },
  { key: 'commerce', label: 'Thương mại điện tử' },
  { key: 'notify', label: 'Thông báo & Tự động' },
  { key: 'dev', label: 'Ngôn ngữ & Framework' },
  { key: 'infra', label: 'Hạ tầng' },
];

export function IntegrationsPage() {
  const [group, setGroup] = useState<PlatformGroup>('all');

  const visible =
    group === 'all' ? REAL_PLATFORMS : REAL_PLATFORMS.filter((item) => item.group === group);

  return (
    <div className="bg-white py-14 lg:py-22">
      <SeoHead
        title="Hệ sinh thái 19 công cụ & nền tảng tích hợp"
        description="Tham chiếu các nền tảng thương mại điện tử, bot thông báo, ngôn ngữ lập trình và hạ tầng phổ biến tương thích chuẩn VietQR."
        path="/tich-hop"
        breadcrumbs={[
          { name: 'Trang chủ', path: '/' },
          { name: 'Tích hợp', path: '/tich-hop' },
        ]}
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-5">
            <p className="font-mono text-xs text-[#E8432E]">Hệ sinh thái chuẩn mở</p>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-[#111318] sm:text-5xl lg:leading-[1.08]">
              19 công cụ phổ biến.
              <span className="mt-1 block text-[#6E7583]">Một chuẩn kết nối mở.</span>
            </h1>
            <p className="mt-5 text-sm leading-relaxed text-[#4F5664]">
              Danh mục các nền tảng bán hàng, kênh thông báo, ngôn ngữ lập trình và hạ tầng máy chủ
              có thể kết hợp trực tiếp với chuẩn VietQR và Webhook HMAC-SHA256.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/tich-hop/thuong-mai-dien-tu"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#111318] hover:text-[#E8432E]"
              >
                TMĐT <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                to="/tich-hop/thong-bao-tu-dong"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#111318] hover:text-[#E8432E]"
              >
                Bot &amp; Tự động <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                to="/tich-hop/cong-nghe-backend"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#111318] hover:text-[#E8432E]"
              >
                Backend &amp; API <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-7">
            <DeveloperFlowComposite />
          </div>
        </div>

        <div className="mt-20 flex flex-wrap gap-2">
          {GROUPS.map((g) => (
            <button
              key={g.key}
              type="button"
              onClick={() => setGroup(g.key)}
              className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                group === g.key
                  ? 'bg-[#111318] text-white'
                  : 'bg-[#F6F4EF] text-[#373E4C] hover:bg-[#EDE9E0]'
              }`}
            >
              {g.label}
            </button>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((item) => (
            <a
              key={item.name}
              href={item.url}
              target="_blank"
              rel="noreferrer"
              className="group flex items-start justify-between gap-4 rounded-3xl bg-[#FAF9F6] p-6 transition-colors hover:bg-[#F3EFE6]"
            >
              <div className="flex items-start gap-4">
                <img
                  src={item.logo}
                  alt={item.name}
                  width={32}
                  height={32}
                  loading="lazy"
                  className="mt-0.5 h-8 w-8 shrink-0 object-contain transition-transform group-hover:scale-110"
                />
                <div>
                  <h2 className="text-base font-bold text-[#111318]">{item.name}</h2>
                  <p className="mt-1 text-xs leading-relaxed text-[#4F5664]">{item.note}</p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-[#6E7583] group-hover:text-[#E8432E]" />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
