/**
 * Art-directed multi-layered visual composites combining:
 * - Real commercial photography (Unsplash)
 * - Real official Vietnamese bank PNG logos (api.vietqr.io)
 * - Real official VietQR & NAPAS 247 vector SVGs (img.vietqr.io)
 * - Real official platform SVG icons (Simple Icons)
 * - Optical depth lighting, angled overlays, and organic negative-space overlap
 * ZERO nested card boxes, ZERO one-shot AI image clutter.
 */

export function HeroComposite() {
  return (
    <div className="relative mx-auto max-w-2xl lg:max-w-none lg:-mr-10">
      {/* Subtle warm editorial sunbeam glow behind composite */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 -z-10 rounded-[48px] bg-[radial-gradient(circle_at_75%_25%,rgba(232,67,46,0.16),rgba(246,244,239,0.7)_48%,transparent_75%)] blur-xl"
      />

      {/* Main real human boutique checkout photo with soft asymmetric rounding */}
      <div className="relative overflow-hidden rounded-[36px] shadow-[0_36px_80px_-28px_rgba(17,19,24,0.3)]">
        <img
          src="/images/photo-checkout-smile.jpg"
          alt="Thanh toán trực tiếp tại quầy cửa hàng"
          className="aspect-[16/11] w-full object-cover object-center"
        />
        {/* Subtle cinematic warm bottom vignette for legibility of floating pieces */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#111318]/35 via-transparent to-[#E8432E]/10"
        />
      </div>

      {/* Layered Element 1: Real official VietQR SVG tilted organically breaking lower-left edge */}
      <div className="relative z-10 -mt-20 ml-3 w-44 -rotate-3 rounded-2xl bg-white p-2.5 shadow-[0_28px_60px_-14px_rgba(17,19,24,0.32)] transition-transform duration-500 hover:rotate-0 sm:absolute sm:-bottom-12 sm:-left-10 sm:mt-0 sm:ml-0 sm:w-52">
        <img
          src="/images/vietqr-official-sample.svg"
          alt="Mã VietQR chuẩn NAPAS 247"
          className="h-auto w-full rounded-xl"
        />
      </div>

      {/* Layered Element 2: Frosted glass real bank logo cluster perched top-right */}
      <div className="hidden items-center gap-4 rounded-full bg-white/92 px-5 py-3 shadow-[0_20px_44px_-12px_rgba(17,19,24,0.22)] backdrop-blur-md sm:absolute sm:-top-6 sm:right-6 sm:flex">
        <img src="/logos/banks/mb.png" alt="MB Bank" className="h-6 w-auto object-contain" />
        <img src="/logos/banks/vcb.png" alt="Vietcombank" className="h-6 w-auto object-contain" />
        <img src="/logos/banks/acb.png" alt="ACB" className="h-6 w-auto object-contain" />
      </div>

      {/* Layered Element 3: Compact real coffee-bar inset photo breaking lower-right edge */}
      <div className="hidden overflow-hidden rounded-2xl shadow-[0_24px_48px_-12px_rgba(17,19,24,0.35)] ring-4 ring-white md:absolute md:-right-4 md:-bottom-9 md:block md:w-44">
        <img
          src="/images/photo-barista-pour.jpg"
          alt="Thanh toán nhanh tại quán cà phê"
          className="aspect-[4/3] w-full object-cover"
        />
      </div>
    </div>
  );
}

export function SaigonCafeComposite() {
  return (
    <div className="relative pb-10 sm:pr-8">
      <div className="overflow-hidden rounded-[34px] shadow-[0_32px_70px_-24px_rgba(17,19,24,0.28)]">
        <img
          src="/images/photo-saigon-cafe.jpg"
          alt="Quán cà phê Sài Gòn buổi tối"
          className="aspect-[16/10] w-full object-cover"
        />
      </div>

      {/* Overlapping top-down coffee shot */}
      <div className="absolute right-0 bottom-0 w-36 rotate-2 overflow-hidden rounded-2xl shadow-2xl ring-4 ring-white sm:w-48">
        <img
          src="/images/photo-barista-pour.jpg"
          alt="Pha chế cà phê tại quầy"
          className="aspect-[4/3] w-full object-cover"
        />
      </div>

      {/* Real VietQR & Bank floating pill */}
      <div className="absolute top-5 left-5 flex items-center gap-3 rounded-full bg-white/92 px-4 py-2 shadow-lg backdrop-blur-md">
        <img src="/logos/vietqr-official.svg" alt="VietQR" className="h-4 w-auto" />
        <img src="/logos/banks/vcb.png" alt="Vietcombank" className="h-5 w-auto object-contain" />
        <img src="/logos/banks/tcb.png" alt="Techcombank" className="h-4 w-auto object-contain" />
      </div>
    </div>
  );
}

export function WarehouseCommerceComposite() {
  return (
    <div className="relative pb-10 sm:pl-8">
      <div className="overflow-hidden rounded-[34px] shadow-[0_32px_70px_-24px_rgba(17,19,24,0.24)]">
        <img
          src="/images/photo-packaging.jpg"
          alt="Kho vận và xử lý đơn thương mại điện tử"
          className="aspect-[16/10] w-full object-cover"
        />
      </div>

      {/* Floating real e-commerce platform SVG cluster */}
      <div className="absolute bottom-2 left-0 flex items-center gap-4 rounded-2xl bg-white/95 px-5 py-3.5 shadow-[0_22px_48px_-12px_rgba(17,19,24,0.25)] backdrop-blur-md">
        <img src="/logos/integrations/woocommerce.svg" alt="WooCommerce" className="h-7 w-7 object-contain" />
        <img src="/logos/integrations/shopify.svg" alt="Shopify" className="h-7 w-7 object-contain" />
        <img src="/logos/integrations/wordpress.svg" alt="WordPress" className="h-7 w-7 object-contain" />
        <img src="/logos/integrations/googlesheets.svg" alt="Google Sheets" className="h-6 w-6 object-contain" />
      </div>

      {/* Mini floating real VietQR stamp top-right */}
      <div className="hidden w-28 rotate-3 rounded-2xl bg-white p-1.5 shadow-xl sm:absolute sm:-top-5 sm:right-5 sm:block">
        <img
          src="/images/vietqr-official-sample.svg"
          alt="VietQR mẫu"
          className="h-auto w-full rounded-xl"
        />
      </div>
    </div>
  );
}

export function DeveloperFlowComposite() {
  return (
    <div className="relative pb-8 sm:pr-6">
      <div className="overflow-hidden rounded-[34px] shadow-[0_32px_70px_-24px_rgba(17,19,24,0.26)]">
        <img
          src="/images/photo-code-laptop.jpg"
          alt="Lập trình viên tích hợp API thanh toán"
          className="aspect-[16/10] w-full object-cover"
        />
      </div>

      {/* Floating real dev & automation stack badges */}
      <div className="absolute right-0 bottom-0 flex flex-wrap items-center gap-3.5 rounded-2xl bg-[#111318]/92 px-5 py-3.5 shadow-2xl backdrop-blur-md">
        <img src="/logos/integrations/nodedotjs.svg" alt="Node.js" className="h-6 w-6 object-contain" />
        <img src="/logos/integrations/php.svg" alt="PHP" className="h-6 w-6 object-contain" />
        <img src="/logos/integrations/python.svg" alt="Python" className="h-6 w-6 object-contain" />
        <img src="/logos/integrations/go.svg" alt="Go" className="h-6 w-6 object-contain" />
        <img src="/logos/integrations/telegram.svg" alt="Telegram" className="h-6 w-6 object-contain" />
        <img src="/logos/integrations/n8n.svg" alt="n8n" className="h-6 w-6 object-contain" />
      </div>
    </div>
  );
}

export function BankingSecurityComposite() {
  return (
    <div className="relative pb-12 sm:pr-10">
      <div className="relative overflow-hidden rounded-[36px] shadow-[0_36px_80px_-28px_rgba(17,19,24,0.34)]">
        <img
          src="/images/photo-arch-glass.jpg"
          alt="Kiến trúc tháp tài chính ngân hàng"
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
            className="h-6 w-auto brightness-0 invert"
          />
          <img
            src="/logos/napas247-official.svg"
            alt="NAPAS 247"
            className="h-4 w-auto brightness-0 invert"
          />
        </div>
      </div>

      {/* Overlapping calm office architecture inset */}
      <div className="hidden w-52 overflow-hidden rounded-2xl shadow-2xl ring-4 ring-white sm:absolute sm:right-0 sm:bottom-0 sm:block">
        <img
          src="/images/photo-office.jpg"
          alt="Hạ tầng vận hành tối giản"
          className="aspect-[16/10] w-full object-cover"
        />
      </div>
    </div>
  );
}
