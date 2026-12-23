import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { DeveloperFlowComposite } from '../components/CompositeArtwork';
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
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Asymmetric Hero */}
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-widest text-[#E8432E]">
              Hệ sinh thái mở
            </p>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-[#111318] sm:text-5xl lg:leading-[1.08]">
              19 công cụ phổ biến.
              <span className="mt-1 block text-[#8A909E]">Một chuẩn kết nối mở.</span>
            </h1>
            <p className="mt-5 text-sm leading-relaxed text-[#5C6270]">
              Tổng hợp các nền tảng bán hàng, kênh thông báo, ngôn ngữ lập trình và hạ tầng phổ
              biến có thể kết hợp với luồng thanh toán VietQR.
            </p>
            <div className="mt-8">
              <Link
                to="/tai-lieu"
                className="inline-flex items-center gap-2 rounded-full bg-[#111318] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#E8432E]"
              >
                Xem tài liệu chuẩn kỹ thuật
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-7">
            <DeveloperFlowComposite />
          </div>
        </div>

        {/* Filter pills */}
        <div className="mt-20 flex flex-wrap gap-2">
          {GROUPS.map((g) => (
            <button
              key={g.key}
              type="button"
              onClick={() => setGroup(g.key)}
              className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                group === g.key
                  ? 'bg-[#111318] text-white'
                  : 'bg-[#F6F4EF] text-[#4C5361] hover:bg-[#EAE5DB]'
              }`}
            >
              {g.label}
            </button>
          ))}
        </div>

        {/* Open unboxed real SVG ecosystem gallery */}
        <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((item) => (
            <a
              key={item.name}
              href={item.url}
              target="_blank"
              rel="noreferrer"
              className="group flex items-start justify-between gap-4 rounded-3xl bg-[#FAF9F6] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#F3EFE6]"
            >
              <div className="flex items-start gap-4">
                <img
                  src={item.logo}
                  alt={item.name}
                  className="mt-0.5 h-8 w-8 shrink-0 object-contain transition-transform group-hover:scale-110"
                />
                <div>
                  <h2 className="text-base font-bold text-[#111318]">{item.name}</h2>
                  <p className="mt-1 text-xs leading-relaxed text-[#5C6270]">{item.note}</p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-[#A0A6B2] group-hover:text-[#E8432E]" />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
