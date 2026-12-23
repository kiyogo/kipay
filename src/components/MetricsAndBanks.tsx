import { useState } from 'react';
import { ArrowUpRight, Building2, CheckCircle2 } from 'lucide-react';
import { VIETNAM_BANKS, type BankCategory } from '../data/kipayData';

interface MetricsAndBanksProps {
  onOpenModal: (context?: string) => void;
}

const STATS = [
  {
    value: '35+',
    label: 'Ngân hàng hỗ trợ chuẩn NAPAS 247',
    detail: 'Kết nối trực tiếp Open API & Tài khoản định danh VA',
  },
  {
    value: '< 2.4s',
    label: 'Tốc độ xác nhận & bắn Webhook',
    detail: 'Độ trễ trung bình đo trên toàn bộ giao dịch realtime',
  },
  {
    value: '99.99%',
    label: 'Độ ổn định hạ tầng đa vùng',
    detail: 'Cơ chế tự động chuyển tuyến failover khi ngân hàng bảo trì',
  },
  {
    value: '0%',
    label: 'Phí phần trăm theo giá trị đơn',
    detail: 'Tiền về thẳng tài khoản bạn, chỉ tính gói định mức minh bạch',
  },
];

const BANK_FILTERS: { key: BankCategory; label: string }[] = [
  { key: 'all', label: 'Tất cả ngân hàng' },
  { key: 'openapi', label: 'Open API trực tiếp' },
  { key: 'va', label: 'Tài khoản định danh VA' },
  { key: 'sme', label: 'Cá nhân & HKD' },
];

export function MetricsAndBanks({ onOpenModal }: MetricsAndBanksProps) {
  const [filter, setFilter] = useState<BankCategory>('all');

  const visibleBanks = VIETNAM_BANKS.filter((bank) => bank.categories.includes(filter));

  return (
    <>
      {/* 4-Column Architectural Hairline Metrics Strip (Stripe + Xendit) */}
      <section className="border-b border-[#E6E2D8] bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid divide-y divide-[#E6E2D8] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {STATS.map((stat, idx) => (
              <div
                key={stat.label}
                className={`py-8 sm:px-6 lg:py-10 ${idx === 0 ? 'lg:pl-0' : ''} ${
                  idx === STATS.length - 1 ? 'lg:pr-0' : ''
                }`}
              >
                <div className="font-mono text-3xl font-bold tracking-tight tabular-nums text-[#0C0F14] sm:text-4xl">
                  {stat.value}
                </div>
                <div className="mt-2 text-sm font-bold text-[#1A202B]">{stat.label}</div>
                <p className="mt-1 text-xs leading-relaxed text-[#616A78]">{stat.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Supported Vietnam Banks Section (SePay + Pay2S inspired, KiPay editorial grid) */}
      <section id="ngan-hang" className="border-b border-[#E6E2D8] bg-[#FAF9F6] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-[#FF542E]">
                <Building2 className="h-3.5 w-3.5" />
                MẠNG LƯỚI NGÂN HÀNG VIỆT NAM
              </div>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0C0F14] sm:text-4xl">
                Kết nối linh hoạt với mọi ngân hàng phổ biến tại Việt Nam.
              </h2>
              <p className="mt-3 text-base text-[#525B69]">
                Hỗ trợ đồng bộ từ tài khoản cá nhân, hộ kinh doanh đến tài khoản doanh nghiệp định danh
                (Virtual Account) chuẩn NAPAS 247 — không cần đổi ngân hàng bạn đang dùng.
              </p>
            </div>

            {/* Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {BANK_FILTERS.map((item) => {
                const active = filter === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setFilter(item.key)}
                    className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                      active
                        ? 'bg-[#0C0F14] text-white shadow-xs'
                        : 'border border-[#E6E2D8] bg-white text-[#4A5362] hover:border-[#0C0F14] hover:text-[#0C0F14]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Bank Cards Grid */}
          <div className="mt-10 grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4">
            {visibleBanks.map((bank) => (
              <div
                key={bank.code}
                className="group relative flex flex-col justify-between rounded-2xl border border-[#E6E2D8] bg-white p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0C0F14]/30 hover:shadow-md"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl font-mono text-xs font-extrabold text-white shadow-2xs"
                      style={{ backgroundColor: bank.color }}
                    >
                      {bank.code}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-[#0C0F14]">{bank.name}</p>
                      <p className="truncate text-[11px] text-[#667080]">{bank.tag}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[#F2EFE9] pt-2.5 text-[11px]">
                  <span className="inline-flex items-center gap-1 font-medium text-[#0EA66C]">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Ổn định
                  </span>
                  <span className="font-mono font-semibold text-[#5C6472]">~{bank.latency}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom note & CTA */}
          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#E6E2D8] bg-[#F2EFE9]/70 px-6 py-4 sm:flex-row sm:items-center">
            <p className="text-sm text-[#3F4756]">
              Và hơn <strong className="text-[#0C0F14]">19+ ngân hàng thương mại &amp; ví điện tử</strong>{' '}
              khác hỗ trợ quét thanh toán qua chuẩn <strong className="text-[#0C0F14]">VietQR NAPAS 247</strong>.
            </p>
            <button
              type="button"
              onClick={() => onOpenModal('Kiểm tra hỗ trợ ngân hàng doanh nghiệp')}
              className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 text-sm font-bold text-[#0C0F14] transition-colors hover:text-[#FF542E]"
            >
              Yêu cầu kết nối ngân hàng riêng
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
