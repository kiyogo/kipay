import { ArrowRight } from 'lucide-react';
import { REAL_BANKS_META } from '../data/realEcosystem';

const HERO_BANKS = [
  { code: 'VCB', name: 'Vietcombank', src: '/logos/banks/vcb.png' },
  { code: 'MB', name: 'MB Bank', src: '/logos/banks/mb.png' },
  { code: 'ACB', name: 'ACB', src: '/logos/banks/acb.png' },
  { code: 'BIDV', name: 'BIDV', src: '/logos/banks/bidv.png' },
  { code: 'TCB', name: 'Techcombank', src: '/logos/banks/tcb.png' },
  { code: 'VPB', name: 'VPBank', src: '/logos/banks/vpb.png' },
];

export function HeroEditorial() {
  return (
    <section className="relative overflow-x-clip bg-white pt-6 pb-24 sm:pt-12 lg:pt-16 lg:pb-32">
      {/* Soft warm daylight wash behind hero visuals — zero grid lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-8%] h-[620px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(232,67,46,0.09)_0%,rgba(245,240,232,0.55)_42%,rgba(255,255,255,0)_72%)]"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-8">
          {/* Left: Ultra-minimal, confident Vietnamese typography */}
          <div className="min-w-0 lg:col-span-5">
            <div className="flex items-center gap-4">
              <img
                src="/logos/vietqr-official.svg"
                alt="VietQR"
                className="h-7 w-auto"
              />
              <span className="h-4 w-px bg-[#E2E4E9]" aria-hidden="true" />
              <img
                src="/logos/napas247-official.svg"
                alt="NAPAS 247"
                className="h-4 w-auto"
              />
            </div>

            <h1 className="mt-8 text-4xl font-extrabold tracking-tight text-[#111318] sm:text-5xl lg:text-[58px] lg:leading-[1.06]">
              Thanh toán VietQR.
              <span className="mt-1 block text-[#8A909E]">Tiền về thẳng ngân hàng.</span>
            </h1>

            <p className="mt-6 max-w-md text-base leading-relaxed text-[#525866] sm:text-lg">
              KiPay hướng đến tự động hóa xác nhận chuyển khoản theo chuẩn liên ngân hàng NAPAS 247
              cho website và cửa hàng tại Việt Nam.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-5">
              <a
                href="#thu-vietqr"
                className="inline-flex items-center gap-2 rounded-full bg-[#111318] px-7 py-3.5 text-sm font-semibold text-white transition-all hover:bg-[#E8432E]"
              >
                Tạo thử mã VietQR
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#ngan-hang"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#111318] transition-colors hover:text-[#E8432E]"
              >
                {REAL_BANKS_META.totalInRegistry} ngân hàng chuẩn VietQR
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            {/* Real official bank logos directly on open white — no boxes */}
            <div className="mt-14">
              <p className="text-xs font-medium text-[#8A909E]">
                Tương thích chuẩn chuyển khoản nhanh của các ngân hàng Việt Nam
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3">
                {HERO_BANKS.map((bank) => (
                  <img
                    key={bank.code}
                    src={bank.src}
                    alt={bank.name}
                    title={bank.name}
                    className="h-7 w-auto object-contain sm:h-8"
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right: Special unboxed asymmetric layered photography + real official VietQR */}
          <div className="relative min-w-0 lg:col-span-7 lg:pl-6">
            <div className="relative mx-auto max-w-2xl lg:max-w-none lg:-mr-10">
              {/* Main real human editorial photograph — edge-bleeding, soft organic radius */}
              <div className="overflow-hidden rounded-[34px] shadow-[0_32px_70px_-28px_rgba(17,19,24,0.28)]">
                <img
                  src="/images/photo-checkout-smile.jpg"
                  alt="Thanh toán trực tiếp tại quầy cửa hàng"
                  className="aspect-[16/11] w-full object-cover object-center"
                />
              </div>

              {/* Floating tilted REAL VietQR SVG breaking out of bottom-left of photo */}
              <div className="relative z-10 -mt-20 ml-3 w-44 -rotate-3 rounded-2xl bg-white p-2.5 shadow-[0_24px_50px_-14px_rgba(17,19,24,0.28)] sm:absolute sm:-bottom-12 sm:-left-10 sm:mt-0 sm:ml-0 sm:w-52">
                <img
                  src="/images/vietqr-official-sample.svg"
                  alt="Mã VietQR mẫu chuẩn NAPAS 247 từ img.vietqr.io"
                  className="h-auto w-full rounded-xl"
                />
              </div>

              {/* Floating real bank logo cluster perched asymmetrically top-right */}
              <div className="hidden items-center gap-4 rounded-full bg-white/95 px-5 py-3 shadow-[0_18px_40px_-12px_rgba(17,19,24,0.2)] backdrop-blur-md sm:absolute sm:-top-6 sm:right-6 sm:flex">
                <img src="/logos/banks/mb.png" alt="MB Bank" className="h-6 w-auto object-contain" />
                <img src="/logos/banks/vcb.png" alt="Vietcombank" className="h-6 w-auto object-contain" />
                <img src="/logos/banks/acb.png" alt="ACB" className="h-6 w-auto object-contain" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
