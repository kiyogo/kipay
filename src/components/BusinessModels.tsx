import { useState } from 'react';
import { ArrowRight, Briefcase, Check, Sparkles } from 'lucide-react';
import { BUSINESS_MODELS } from '../data/kipayData';

interface BusinessModelsProps {
  onOpenModal: (context?: string) => void;
}

export function BusinessModels({ onOpenModal }: BusinessModelsProps) {
  const [activeId, setActiveId] = useState(BUSINESS_MODELS[0].id);
  const current = BUSINESS_MODELS.find((m) => m.id === activeId) ?? BUSINESS_MODELS[0];

  return (
    <section id="mo-hinh" className="border-b border-[#E6E2D8] bg-[#FAF9F6] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-[#FF542E]">
              <Briefcase className="h-3.5 w-3.5" />
              GIẢI PHÁP THEO MÔ HÌNH
            </div>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0C0F14] sm:text-4xl">
              Dù bạn vận hành mô hình nào,{' '}
              <span className="text-[#667080]">KiPay đều khớp nhịp tức thì.</span>
            </h2>
          </div>

          {/* Model Tabs */}
          <div className="flex flex-wrap gap-2">
            {BUSINESS_MODELS.map((model) => {
              const active = model.id === activeId;
              return (
                <button
                  key={model.id}
                  type="button"
                  onClick={() => setActiveId(model.id)}
                  className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                    active
                      ? 'bg-[#0C0F14] text-white shadow-xs'
                      : 'border border-[#E6E2D8] bg-white text-[#4A5362] hover:border-[#0C0F14] hover:text-[#0C0F14]'
                  }`}
                >
                  {model.tag}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Showcase Card */}
        <div className="mt-10 grid items-center gap-8 overflow-hidden rounded-3xl border border-[#E6E2D8] bg-white p-5 shadow-xs sm:p-10 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#0EA66C]/10 px-3 py-1 text-xs font-bold text-[#0EA66C]">
              <Sparkles className="h-3.5 w-3.5" />
              {current.metrics}
            </div>

            <h3 className="mt-4 text-2xl font-extrabold tracking-tight text-[#0C0F14] sm:text-3xl">
              {current.title}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-[#525B69] sm:text-base">
              {current.summary}
            </p>

            <ul className="mt-6 space-y-3">
              {current.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-[#1E2430]">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0C0F14] text-white">
                    <Check className="h-3 w-3 stroke-[3]" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <button
                type="button"
                onClick={() => onOpenModal(`Tư vấn giải pháp ${current.tag}`)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#0C0F14] px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-[#FF542E]"
              >
                Nhận tư vấn cho mô hình này
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Right Live Preview Feed */}
          <div className="min-w-0 lg:col-span-5">
            <div className="rounded-2xl border border-[#E6E2D8] bg-[#FAF9F6] p-5">
              <div className="flex items-center justify-between border-b border-[#E6E2D8] pb-3">
                <span className="font-mono text-xs font-bold text-[#0C0F14]">{current.mockTitle}</span>
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold text-[#0EA66C]">
                  <span className="h-2 w-2 rounded-full bg-[#0EA66C] animate-pulse" />
                  LIVE
                </span>
              </div>

              <div className="mt-4 space-y-3">
                {current.mockRows.map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between gap-3 rounded-xl border border-[#E6E2D8] bg-white px-4 py-3.5 shadow-2xs"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-xs font-bold text-[#0C0F14]">{row.label}</p>
                      <span className="mt-1 inline-block rounded-md bg-[#0EA66C]/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#0EA66C]">
                        {row.status}
                      </span>
                    </div>
                    <span className="shrink-0 font-mono text-sm font-extrabold tabular-nums text-[#0C0F14]">
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex items-center justify-between rounded-xl bg-[#0C0F14] px-4 py-3 text-xs text-[#C6CCD6]">
                <span>Tự động hóa 100%</span>
                <span className="font-mono font-bold text-[#FF8566]">0 thao tác thủ công</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
