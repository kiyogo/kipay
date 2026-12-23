import { RealPhoto } from './RealPhoto';

/**
 * Multi-layered art-directed visual composites using Sharp-optimized AVIF/WebP real photography,
 * official VietQR & NAPAS 247 vectors, and official bank/platform logos.
 * Zero AI-generated photography, zero nested borders, exact width/height for zero CLS.
 */

export function HeroComposite() {
  return (
    <div className="relative mx-auto max-w-2xl lg:max-w-none lg:-mr-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 -z-10 rounded-[48px] bg-[radial-gradient(circle_at_75%_25%,rgba(232,67,46,0.14),rgba(246,244,239,0.7)_48%,transparent_75%)]"
      />

      <div className="relative overflow-hidden rounded-[36px] shadow-[0_36px_80px_-28px_rgba(17,19,24,0.28)]">
        <RealPhoto
          id="photo-checkout-smile"
          alt="Thanh toán trực tiếp tại quầy cửa hàng"
          priority
          sizes="(max-width: 1024px) 100vw, 58vw"
          className="aspect-[16/11] w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#111318]/30 via-transparent to-[#E8432E]/10"
        />
      </div>

      {/* Real official VietQR tilted naturally breaking lower-left edge */}
      <div className="relative z-10 -mt-20 ml-3 w-44 -rotate-3 rounded-2xl bg-white p-2.5 shadow-[0_28px_60px_-14px_rgba(17,19,24,0.3)] transition-transform duration-500 hover:rotate-0 sm:absolute sm:-bottom-10 sm:left-5 sm:mt-0 sm:ml-0 sm:w-48 lg:-bottom-12 lg:-left-10 lg:w-52">
        <img
          src="/images/vietqr-official-sample.svg"
          alt="Mã VietQR chuẩn NAPAS 247"
          width={540}
          height={640}
          className="h-auto w-full rounded-xl"
        />
      </div>

      {/* Real bank logos floating clean top-right */}
      <div className="hidden items-center gap-4 rounded-full bg-white/95 px-5 py-3 shadow-[0_20px_44px_-12px_rgba(17,19,24,0.2)] sm:absolute sm:-top-6 sm:right-6 sm:flex">
        <img src="/logos/banks-opt/mb.webp" alt="MB Bank" width={64} height={24} className="h-6 w-auto object-contain" />
        <img src="/logos/banks-opt/vcb.webp" alt="Vietcombank" width={64} height={24} className="h-6 w-auto object-contain" />
        <img src="/logos/banks-opt/acb.webp" alt="ACB" width={64} height={24} className="h-6 w-auto object-contain" />
      </div>

      {/* Real coffee bar inset breaking lower-right edge */}
      <div className="hidden overflow-hidden rounded-2xl shadow-[0_24px_48px_-12px_rgba(17,19,24,0.34)] ring-4 ring-white md:absolute md:-right-4 md:-bottom-9 md:block md:w-44">
        <RealPhoto
          id="photo-barista-pour"
          alt="Phục vụ cà phê tại quầy"
          sizes="200px"
          className="aspect-[4/3] w-full object-cover"
        />
      </div>
    </div>
  );
}

export function SaigonCafeComposite() {
  return (
    <div className="relative pb-10 sm:pr-8">
      <div className="overflow-hidden rounded-[34px] shadow-[0_32px_70px_-24px_rgba(17,19,24,0.26)]">
        <RealPhoto
          id="photo-saigon-cafe"
          alt="Quán cà phê Sài Gòn buổi tối"
          sizes="(max-width: 1024px) 100vw, 60vw"
          className="aspect-[16/10] w-full object-cover"
        />
      </div>

      <div className="absolute right-0 bottom-0 w-36 rotate-2 overflow-hidden rounded-2xl shadow-2xl ring-4 ring-white sm:w-48">
        <RealPhoto
          id="photo-barista-pour"
          alt="Pha chế cà phê tại quầy"
          sizes="220px"
          className="aspect-[4/3] w-full object-cover"
        />
      </div>

      <div className="absolute top-5 left-5 flex items-center gap-3 rounded-full bg-white/95 px-4 py-2 shadow-lg">
        <img src="/logos/vietqr-official.svg" alt="VietQR" width={60} height={18} className="h-4 w-auto" />
        <img src="/logos/banks-opt/vcb.webp" alt="Vietcombank" width={54} height={20} className="h-5 w-auto object-contain" />
        <img src="/logos/banks-opt/tcb.webp" alt="Techcombank" width={54} height={16} className="h-4 w-auto object-contain" />
      </div>
    </div>
  );
}

export function WarehouseCommerceComposite() {
  return (
    <div className="relative pb-10 sm:pl-8">
      <div className="overflow-hidden rounded-[34px] shadow-[0_32px_70px_-24px_rgba(17,19,24,0.24)]">
        <RealPhoto
          id="photo-packaging"
          alt="Kho vận và xử lý đơn thương mại điện tử"
          sizes="(max-width: 1024px) 100vw, 60vw"
          className="aspect-[16/10] w-full object-cover"
        />
      </div>

      <div className="absolute bottom-2 left-0 flex items-center gap-4 rounded-2xl bg-white/95 px-5 py-3.5 shadow-[0_22px_48px_-12px_rgba(17,19,24,0.24)]">
        <img src="/logos/integrations/woocommerce.svg" alt="WooCommerce" width={28} height={28} className="h-7 w-7 object-contain" />
        <img src="/logos/integrations/shopify.svg" alt="Shopify" width={28} height={28} className="h-7 w-7 object-contain" />
        <img src="/logos/integrations/wordpress.svg" alt="WordPress" width={28} height={28} className="h-7 w-7 object-contain" />
        <img src="/logos/integrations/googlesheets.svg" alt="Google Sheets" width={24} height={24} className="h-6 w-6 object-contain" />
      </div>

      <div className="hidden w-28 rotate-3 rounded-2xl bg-white p-1.5 shadow-xl sm:absolute sm:-top-5 sm:right-5 sm:block">
        <img
          src="/images/vietqr-official-sample.svg"
          alt="VietQR mẫu"
          width={540}
          height={640}
          className="h-auto w-full rounded-xl"
        />
      </div>
    </div>
  );
}

export function DeveloperFlowComposite() {
  return (
    <div className="relative pb-8 sm:pr-6">
      <div className="overflow-hidden rounded-[34px] shadow-[0_32px_70px_-24px_rgba(17,19,24,0.24)]">
        <RealPhoto
          id="photo-code-laptop"
          alt="Lập trình viên tích hợp API thanh toán"
          sizes="(max-width: 1024px) 100vw, 60vw"
          className="aspect-[16/10] w-full object-cover"
        />
      </div>

      <div className="absolute right-0 bottom-0 flex flex-wrap items-center gap-3.5 rounded-2xl bg-[#111318]/95 px-5 py-3.5 shadow-2xl">
        <img src="/logos/integrations/nodedotjs.svg" alt="Node.js" width={24} height={24} className="h-6 w-6 object-contain" />
        <img src="/logos/integrations/php.svg" alt="PHP" width={24} height={24} className="h-6 w-6 object-contain" />
        <img src="/logos/integrations/python.svg" alt="Python" width={24} height={24} className="h-6 w-6 object-contain" />
        <img src="/logos/integrations/go.svg" alt="Go" width={24} height={24} className="h-6 w-6 object-contain" />
        <img src="/logos/integrations/telegram.svg" alt="Telegram" width={24} height={24} className="h-6 w-6 object-contain" />
        <img src="/logos/integrations/n8n.svg" alt="n8n" width={24} height={24} className="h-6 w-6 object-contain" />
      </div>
    </div>
  );
}

export function BankingSecurityComposite() {
  return (
    <div className="relative pb-12 sm:pr-10">
      <div className="relative overflow-hidden rounded-[36px] shadow-[0_36px_80px_-28px_rgba(17,19,24,0.32)]">
        <RealPhoto
          id="photo-arch-glass"
          alt="Kiến trúc tháp tài chính ngân hàng"
          sizes="(max-width: 1024px) 100vw, 60vw"
          className="aspect-[16/11] w-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#111318]/70 via-transparent to-transparent"
        />
        <div className="absolute bottom-6 left-6 flex items-center gap-4">
          <img
            src="/logos/vietqr-official.svg"
            alt="VietQR"
            width={78}
            height={24}
            className="h-6 w-auto brightness-0 invert"
          />
          <img
            src="/logos/napas247-official.svg"
            alt="NAPAS 247"
            width={78}
            height={16}
            className="h-4 w-auto brightness-0 invert"
          />
        </div>
      </div>

      <div className="hidden w-52 overflow-hidden rounded-2xl shadow-2xl ring-4 ring-white sm:absolute sm:right-0 sm:bottom-0 sm:block">
        <RealPhoto
          id="photo-office"
          alt="Hạ tầng vận hành tối giản"
          sizes="240px"
          className="aspect-[16/10] w-full object-cover"
        />
      </div>
    </div>
  );
}
