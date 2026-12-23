import { useState } from 'react';
import { ArrowRight, Calculator, Check, Tag } from 'lucide-react';
import { PRICING_PLANS } from '../data/kipayData';

interface PricingAndSavingsProps {
  onOpenModal: (context?: string) => void;
}

const formatVnd = (n: number) => new Intl.NumberFormat('vi-VN').format(Math.round(n)) + '\u00A0₫';

export function PricingAndSavings({ onOpenModal }: PricingAndSavingsProps) {
  const [yearly, setYearly] = useState(true);
  // Monthly bank transfer GMV in millions of VND (default 300 triệu / tháng)
  const [monthlyMillions, setMonthlyMillions] = useState(300);

  const monthlyGmv = monthlyMillions * 1_000_000;
  // Traditional gateway fee ~2.2% vs KiPay Growth fixed fee (159k/month yearly or 199k/month)
  const traditionalCost = monthlyGmv * 0.022;
  const kipayCost = monthlyMillions <= 100 ? 0 : yearly ? 159_000 : 199_000;
  const monthlySavings = Math.max(0, traditionalCost - kipayCost);
  const savingsPct = traditionalCost > 0 ? Math.round((monthlySavings / traditionalCost) * 100) : 0;

  return (
    <section id="bang-gia" className="border-b border-[#E6E2D8] bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header & Billing Toggle */}
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-[#FF542E]">
              <Tag className="h-3.5 w-3.5" />
              BẢNG GIÁ MINH BẠCH · 0% PHÍ PHẦN TRĂM
            </div>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0C0F14] sm:text-4xl">
              Chỉ trả phí gói cố định.{' '}
              <span className="text-[#667080]">Giữ trọn 100% doanh thu.</span>
            </h2>
            <p className="mt-3 text-base text-[#525B69]">
              Không thu phí ẩn, không trích phần trăm trên từng giao dịch, không hợp đồng ràng buộc.
            </p>
          </div>

          <div className="inline-flex items-center gap-1 rounded-full border border-[#E6E2D8] bg-[#FAF9F6] p-1">
            <button
              type="button"
              onClick={() => setYearly(false)}
              className={`cursor-pointer rounded-full px-4 py-2 text-xs font-bold transition-all ${
                !yearly ? 'bg-[#0C0F14] text-white' : 'text-[#5C6472] hover:text-[#0C0F14]'
              }`}
            >
              Thanh toán tháng
            </button>
            <button
              type="button"
              onClick={() => setYearly(true)}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition-all ${
                yearly ? 'bg-[#0C0F14] text-white' : 'text-[#5C6472] hover:text-[#0C0F14]'
              }`}
            >
              Thanh toán năm
              <span className="rounded-full bg-[#FF542E] px-2 py-0.5 text-[10px] text-white">
                -20%
              </span>
            </button>
          </div>
        </div>

        {/* 3 Pricing Tiers */}
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {PRICING_PLANS.map((plan) => {
            const price = yearly ? plan.yearlyPrice : plan.monthlyPrice;
            const isDark = Boolean(plan.featured);

            return (
              <div
                key={plan.id}
                className={`relative flex flex-col justify-between rounded-3xl p-7 transition-all ${
                  isDark
                    ? 'bg-[#0C0F14] text-[#FAF9F6] shadow-[0_24px_60px_-24px_rgba(12,15,20,0.4)] ring-1 ring-white/10'
                    : 'border border-[#E6E2D8] bg-[#FAF9F6] text-[#0C0F14]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-xl font-extrabold">{plan.name}</h3>
                    {plan.badge && (
                      <span className="rounded-full bg-[#FF542E] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-white">
                        {plan.badge}
                      </span>
                    )}
                  </div>
                  <p
                    className={`mt-2 text-xs leading-relaxed ${
                      isDark ? 'text-[#9BA3B2]' : 'text-[#5C6472]'
                    }`}
                  >
                    {plan.tagline}
                  </p>

                  {/* Price */}
                  <div className="mt-6 flex items-baseline gap-1.5 border-b border-current/10 pb-6">
                    <span className="font-mono text-4xl font-extrabold tracking-tight tabular-nums">
                      {price === 0 ? '0 ₫' : formatVnd(price)}
                    </span>
                    <span className={`text-xs ${isDark ? 'text-[#8E97A7]' : 'text-[#667080]'}`}>
                      / tháng
                    </span>
                  </div>

                  {/* Quota highlights */}
                  <div className="mt-5 space-y-2 rounded-2xl border border-current/10 bg-current/[0.03] p-3.5 text-xs">
                    <div className="font-bold">{plan.txQuota}</div>
                    <div className={isDark ? 'text-[#A3ACB9]' : 'text-[#525B69]'}>
                      {plan.bankLimit}
                    </div>
                  </div>

                  {/* Feature list */}
                  <ul className="mt-6 space-y-3 text-sm">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            isDark ? 'text-[#34D399]' : 'text-[#0EA66C]'
                          }`}
                        />
                        <span className={isDark ? 'text-[#D6DCE6]' : 'text-[#2E3542]'}>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenModal(`Đăng ký gói ${plan.name}`)}
                  className={`mt-8 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full px-5 py-3.5 text-sm font-bold transition-all ${
                    isDark
                      ? 'bg-[#FF542E] text-white hover:bg-[#E03E1A]'
                      : 'bg-[#0C0F14] text-white hover:bg-[#FF542E]'
                  }`}
                >
                  {plan.cta}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            );
          })}
        </div>

        {/* Interactive Fee Savings Calculator */}
        <div className="mt-12 rounded-3xl border border-[#E6E2D8] bg-[#FAF9F6] p-6 sm:p-8 lg:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-[#FF542E]">
                <Calculator className="h-3.5 w-3.5" />
                ƯỚC TÍNH CHI PHÍ TIẾT KIỆM
              </div>
              <h3 className="mt-2.5 text-2xl font-extrabold text-[#0C0F14]">
                Tiết kiệm đến <span className="text-[#0EA66C]">{savingsPct}%</span> so với cổng thu
                phí theo phần trăm
              </h3>
              <p className="mt-2 text-sm text-[#525B69]">
                Kéo thanh trượt theo doanh thu chuyển khoản hàng tháng để so sánh chi phí giữa cổng
                truyền thống (ước tính 2.2%) và KiPay VietQR trực tiếp.
              </p>

              <div className="mt-6">
                <div className="flex items-baseline justify-between">
                  <label
                    htmlFor="gmv-slider"
                    className="text-xs font-semibold uppercase tracking-wider text-[#5C6472]"
                  >
                    Doanh thu chuyển khoản / tháng
                  </label>
                  <span className="font-mono text-xl font-extrabold tabular-nums text-[#0C0F14]">
                    {monthlyMillions >= 1000
                      ? `${(monthlyMillions / 1000).toFixed(1)} tỷ ₫`
                      : `${monthlyMillions} triệu ₫`}
                  </span>
                </div>
                <input
                  id="gmv-slider"
                  type="range"
                  min={50}
                  max={2000}
                  step={50}
                  value={monthlyMillions}
                  onChange={(e) => setMonthlyMillions(Number(e.target.value))}
                  className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-full bg-[#DFDBD0] accent-[#FF542E]"
                />
                <div className="mt-2 flex justify-between font-mono text-[11px] text-[#788190]">
                  <span>50 triệu</span>
                  <span>500 triệu</span>
                  <span>1 tỷ</span>
                  <span>2 tỷ ₫</span>
                </div>
              </div>
            </div>

            <div className="grid gap-3.5 sm:grid-cols-3 lg:col-span-6">
              <div className="rounded-2xl border border-[#E6E2D8] bg-white p-4">
                <div className="font-mono text-[10px] uppercase tracking-wider text-[#788190]">
                  CỔNG PHÍ 2.2%
                </div>
                <div className="mt-2 font-mono text-lg font-bold tabular-nums text-[#5C6472] line-through">
                  {formatVnd(traditionalCost)}
                </div>
                <div className="mt-1 text-[11px] text-[#788190]">Mỗi tháng</div>
              </div>

              <div className="rounded-2xl border border-[#E6E2D8] bg-white p-4">
                <div className="font-mono text-[10px] uppercase tracking-wider text-[#FF542E]">
                  PHÍ GÓI KIPAY
                </div>
                <div className="mt-2 font-mono text-lg font-extrabold tabular-nums text-[#0C0F14]">
                  {formatVnd(kipayCost)}
                </div>
                <div className="mt-1 text-[11px] text-[#5C6472]">0% phí giao dịch</div>
              </div>

              <div className="rounded-2xl bg-[#0C0F14] p-4 text-white">
                <div className="font-mono text-[10px] uppercase tracking-wider text-[#34D399]">
                  TIẾT KIỆM / NĂM
                </div>
                <div className="mt-2 font-mono text-lg font-extrabold tabular-nums text-[#34D399]">
                  {formatVnd(monthlySavings * 12)}
                </div>
                <div className="mt-1 text-[11px] text-[#9BA3B2]">Tiền về thẳng ngân hàng</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
