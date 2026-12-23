import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { RealPhoto, type PhotoId } from './RealPhoto';
import { REAL_BANKS, FEATURED_BANKS } from '../data/realEcosystem';

function useMinWidth(px: number) {
  const [matches, setMatches] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia(`(min-width: ${px}px)`).matches : true,
  );
  useEffect(() => {
    const mq = window.matchMedia(`(min-width: ${px}px)`);
    const onChange = (e: MediaQueryListEvent) => setMatches(e.matches);
    setMatches(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [px]);
  return matches;
}

/**
 * 1. BESPOKE KIPAY HERO — MẦM-INSPIRED FULL-BLEED ARCHITECTURAL CANVAS, 100% ORIGINAL KIPAY WORLD.
 * NO product UI screenshot dump at the top: instead, a sculptural stepped mosaic of real Vietnamese
 * commerce photography & KiPay 3-color blocks bleeding freely off the right edge + crisp 4-column
 * horizontal entry bar anchored cleanly across the bottom.
 */
export function KiPayArtisticHero() {
  const isLg = useMinWidth(1024);

  return (
    <section className="relative overflow-hidden bg-[#EDE2D3]">
      {/* Right-bleeding rounded architectural photographic mosaic — real Vietnam life + KiPay 3 colors */}
      {isLg && (
        <div aria-hidden="true" className="pointer-events-none relative">
          <div className="absolute top-3 -right-4 h-[600px] w-[54%] xl:w-[56%]">
            <div className="grid h-full w-full grid-cols-12 grid-rows-8 gap-2.5">
              {/* Row 1–3: stepped organic entry into Saigon skyline & smooth KiPay blue tile */}
              <div className="col-span-3 row-span-2" />
              <div className="col-span-2 row-span-1 rounded-[18px] bg-[#1456C6]" />
              <div className="relative col-span-7 row-span-3 overflow-hidden rounded-[22px]">
                <RealPhoto
                  id="art-saigon-bluehour"
                  alt="Thành phố Hồ Chí Minh lúc lên đèn"
                  priority
                  sizes="40vw"
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Row 2 accent orange block */}
              <div className="col-span-1 row-span-1" />
              <div className="col-span-1 row-span-1 rounded-[14px] bg-[#F26522]" />

              {/* Row 3–5: Vietnamese coffee baristas + cashier + restaurant */}
              <div className="col-span-1 row-span-2" />
              <div className="relative col-span-4 row-span-3 overflow-hidden rounded-[22px]">
                <RealPhoto
                  id="art-vn-cafe-counter"
                  alt="Quầy cà phê Việt Nam đón khách"
                  priority
                  sizes="26vw"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="relative col-span-4 row-span-3 overflow-hidden rounded-[22px]">
                <RealPhoto
                  id="photo-checkout-smile"
                  alt="Chủ cửa hàng phục vụ khách thanh toán"
                  priority
                  sizes="24vw"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="relative col-span-3 row-span-2 overflow-hidden rounded-[20px]">
                <RealPhoto
                  id="photo-restaurant"
                  alt="Không gian nhà hàng ấm cúng"
                  priority
                  sizes="20vw"
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Row 6–8: boutique + coastal resort + signature KiPay navy brand tile */}
              <div className="col-span-2 row-span-2" />
              <div className="relative col-span-3 row-span-2 overflow-hidden rounded-[20px]">
                <RealPhoto
                  id="photo-fashion"
                  alt="Cửa hàng thời trang hiện đại"
                  priority
                  sizes="20vw"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="relative col-span-4 row-span-2 overflow-hidden rounded-[20px]">
                <RealPhoto
                  id="photo-hotel"
                  alt="Khu nghỉ dưỡng ven biển Việt Nam"
                  priority
                  sizes="24vw"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="col-span-3 row-span-3 flex items-center justify-center rounded-[22px] bg-[#0B1F3A] p-6">
                <svg viewBox="0 0 88 64" className="h-12 w-auto" fill="none">
                  <path d="M18 8H84L74 28H8L18 8Z" fill="#1456C6" />
                  <path d="M10 36H76L66 56H0L10 36Z" fill="#F26522" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Hero Content Container */}
      <div className="relative z-10 mx-auto max-w-[1380px] px-5 pt-14 pb-12 sm:px-8 sm:pt-20 lg:pt-24 lg:pb-16">
        <div className="max-w-[640px] lg:min-h-[340px]">
          <h1 className="text-[28px] leading-[1.12] font-extrabold tracking-[-0.03em] text-[#0B1F3A] sm:text-[46px] lg:text-[46px] xl:text-[52px]">
            Thanh toán nhanh gọn
            <span className="mt-1.5 block text-[#1456C6]">Tiền về thẳng ngân hàng</span>
          </h1>

          <p className="mt-6 max-w-md text-[15px] leading-relaxed text-[#3A271D] sm:text-base">
            Khách mở ứng dụng ngân hàng quét mã là xong ngay tại quầy hoặc trên website bán hàng
          </p>
          <p className="mt-2.5 max-w-md text-sm leading-relaxed text-[#5C493C]">
            Tiền đi trực tiếp giữa hai tài khoản ngân hàng theo chuẩn VietQR, không qua ví giữ hộ
          </p>
        </div>

        {/* Mobile rounded mosaic banner (only <lg) */}
        {!isLg && (
          <div className="mt-8 grid grid-cols-12 gap-2">
            <div className="col-span-7 overflow-hidden rounded-[20px]">
              <RealPhoto
                id="art-vn-cafe-counter"
                alt="Quầy cà phê Việt Nam"
                priority
                sizes="60vw"
                className="aspect-[4/3] h-full w-full object-cover"
              />
            </div>
            <div className="col-span-5 grid grid-rows-2 gap-2">
              <div className="overflow-hidden rounded-[16px]">
                <RealPhoto
                  id="art-saigon-bluehour"
                  alt="Sài Gòn buổi tối"
                  priority
                  sizes="40vw"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="rounded-[14px] bg-[#1456C6]" />
                <div className="rounded-[14px] bg-[#F26522]" />
              </div>
            </div>
          </div>
        )}

        {/* Smooth Rounded Floating KiPay Action Dock (100% matching KiPay UI language & official marks) */}
        <div className="relative z-20 mt-10 grid grid-cols-1 gap-2 rounded-[28px] bg-white/95 p-2.5 shadow-[0_28px_72px_-20px_rgba(11,31,58,0.18)] backdrop-blur-md sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          <Link
            to="/san-pham/qr-tai-quay"
            className="group flex flex-col justify-between rounded-[20px] p-5 transition-colors hover:bg-[#F5EFE7]"
          >
            <div className="flex items-center justify-between gap-2">
              <img
                src="/logos/vietqr-official.svg"
                alt="VietQR"
                width={76}
                height={24}
                className="h-6 w-auto object-contain"
              />
              <ArrowRight className="h-4 w-4 text-[#94A3B8] transition-all group-hover:translate-x-0.5 group-hover:text-[#F26522]" />
            </div>
            <div className="mt-7">
              <p className="text-[17px] font-bold text-[#0B1F3A] group-hover:text-[#1456C6]">
                Thu tiền tại quầy
              </p>
              <p className="mt-1 text-xs text-[#5C493C]">Quán cà phê, nhà hàng, cửa hàng</p>
            </div>
          </Link>

          <Link
            to="/san-pham/qr-truc-tuyen"
            className="group flex flex-col justify-between rounded-[20px] p-5 transition-colors hover:bg-[#F5EFE7]"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#F5EFE7] p-1.5">
                  <img src="/logos/integrations/woocommerce.svg" alt="WooCommerce" width={18} height={18} className="h-4 w-4 object-contain" />
                </span>
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#F5EFE7] p-1.5">
                  <img src="/logos/integrations/shopify.svg" alt="Shopify" width={18} height={18} className="h-4 w-4 object-contain" />
                </span>
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#F5EFE7] p-1.5">
                  <img src="/logos/integrations/wordpress.svg" alt="WordPress" width={18} height={18} className="h-4 w-4 object-contain" />
                </span>
              </div>
              <ArrowRight className="h-4 w-4 text-[#94A3B8] transition-all group-hover:translate-x-0.5 group-hover:text-[#F26522]" />
            </div>
            <div className="mt-7">
              <p className="text-[17px] font-bold text-[#0B1F3A] group-hover:text-[#1456C6]">
                Bán hàng trực tuyến
              </p>
              <p className="mt-1 text-xs text-[#5C493C]">Website bán hàng, đơn giao nhận</p>
            </div>
          </Link>

          <Link
            to="/ngan-hang"
            className="group flex flex-col justify-between rounded-[20px] p-5 transition-colors hover:bg-[#F5EFE7]"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <img src="/logos/banks-opt/vcb.webp" alt="Vietcombank" width={54} height={20} className="h-5 w-auto object-contain" />
                <img src="/logos/banks-opt/mb.webp" alt="MB" width={40} height={20} className="h-5 w-auto object-contain" />
                <img src="/logos/banks-opt/bidv.webp" alt="BIDV" width={46} height={20} className="h-5 w-auto object-contain" />
              </div>
              <ArrowRight className="h-4 w-4 text-[#94A3B8] transition-all group-hover:translate-x-0.5 group-hover:text-[#F26522]" />
            </div>
            <div className="mt-7">
              <p className="text-[17px] font-bold text-[#0B1F3A] group-hover:text-[#1456C6]">
                78 ngân hàng Việt Nam
              </p>
              <p className="mt-1 text-xs text-[#5C493C]">Tra cứu mã BIN và chuyển nhanh</p>
            </div>
          </Link>

          <Link
            to="/vietqr"
            className="group flex flex-col justify-between rounded-[20px] bg-[#1456C6] p-5 text-white shadow-[0_14px_30px_-10px_rgba(20,86,198,0.45)] transition-all hover:bg-[#F26522] hover:shadow-[0_14px_30px_-10px_rgba(242,101,34,0.45)]"
          >
            <div className="flex items-center justify-between">
              <svg viewBox="0 0 40 30" className="h-6 w-auto" fill="none" aria-hidden="true">
                <path d="M8 3H38L33 13H3L8 3Z" fill="#FFFFFF" />
                <path d="M4 17H34L29 27H0L4 17Z" fill="#FFBE98" />
              </svg>
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/18 text-white transition-transform group-hover:translate-x-0.5">
                <ArrowRight className="h-4 w-4" />
              </span>
            </div>
            <div className="mt-7">
              <p className="text-[17px] font-bold text-white">Thử tạo mã QR ngay</p>
              <p className="mt-1 text-xs text-white/85">Chọn ngân hàng và xem mẫu tức thì</p>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}

/**
 * 2. EDITORIAL SCENE SHOWCASE BANNER + ORBITING OFFICIAL BANK EMBLEM (SePay Image 2 Top Inspired, 100% Real Data).
 */
interface SpotlightSlide {
  tag: string;
  title: string;
  sub: string;
  bgPhoto: PhotoId;
  uiPhoto: PhotoId;
  uiAlt: string;
  to: string;
  accentBg: string;
}

const SPOTLIGHT_SLIDES: SpotlightSlide[] = [
  {
    tag: 'Quán cà phê và đồ uống',
    title: 'Quét mã tại quầy Kiyo Coffee',
    sub: 'Số tiền và mã bàn điền sẵn, báo đơn thành công ngay lập tức',
    bgPhoto: 'art-vn-cafe-counter',
    uiPhoto: 'ui-cafe',
    uiAlt: 'Màn hình thanh toán Kiyo Coffee trên KiPay',
    to: '/giai-phap/quan-ca-phe',
    accentBg: 'from-[#0B1F3A] via-[#1456C6]/90 to-[#0B1F3A]/85',
  },
  {
    tag: 'Nhà hàng và quán ăn',
    title: 'Tách rõ từng bàn tại Bếp Phố',
    sub: 'Hiển thị mã VietQR MB Bank riêng cho từng hóa đơn bữa ăn',
    bgPhoto: 'photo-restaurant',
    uiPhoto: 'ui-restaurant',
    uiAlt: 'Màn hình thanh toán Bếp Phố trên KiPay',
    to: '/giai-phap/nha-hang',
    accentBg: 'from-[#2A1B12] via-[#3A271D]/90 to-[#F26522]/75',
  },
  {
    tag: 'Khách sạn và lưu trú',
    title: 'Thu cọc phòng rõ mã đặt chỗ',
    sub: 'Gửi ảnh mã QR BIDV giúp lễ tân Làng Biển Resort đối chiếu ngay',
    bgPhoto: 'photo-hotel',
    uiPhoto: 'ui-hotel',
    uiAlt: 'Màn hình đặt cọc Làng Biển Resort trên KiPay',
    to: '/giai-phap/khach-san-homestay',
    accentBg: 'from-[#0B1F3A] via-[#0E4A6F]/88 to-[#1456C6]/82',
  },
];

const ORBIT_BANKS = FEATURED_BANKS.slice(0, 10);

export function KiPaySpotlightAndBankOrbit() {
  const [activeSlide, setActiveSlide] = useState(0);
  const slide = SPOTLIGHT_SLIDES[activeSlide];

  const prev = () => setActiveSlide((i) => (i - 1 + SPOTLIGHT_SLIDES.length) % SPOTLIGHT_SLIDES.length);
  const next = () => setActiveSlide((i) => (i + 1) % SPOTLIGHT_SLIDES.length);

  return (
    <section className="bg-white py-14 lg:py-20">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
        <div className="grid items-stretch gap-6 lg:grid-cols-12">
          {/* Left 8 cols: Interactive Real-Merchant Editorial Banner */}
          <div className="relative overflow-hidden rounded-[28px] lg:col-span-8">
            <RealPhoto
              id={slide.bgPhoto}
              alt={slide.title}
              sizes="(max-width: 1024px) 100vw, 66vw"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className={`absolute inset-0 bg-gradient-to-r ${slide.accentBg}`}
            />

            <div className="relative z-10 grid min-h-[340px] items-center gap-6 p-7 sm:p-10 lg:min-h-[360px] lg:grid-cols-12">
              <div className="text-white lg:col-span-6">
                <span className="inline-block rounded-full bg-white/15 px-3.5 py-1 text-xs font-semibold text-white">
                  {slide.tag}
                </span>
                <p className="mt-4 text-2xl leading-tight font-bold sm:text-3xl">
                  {slide.title}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-white/85">
                  {slide.sub}
                </p>

                <div className="mt-6 flex items-center gap-3">
                  <Link
                    to={slide.to}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#F26522] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-white hover:text-[#0B1F3A] sm:text-sm"
                  >
                    Xem giải pháp
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <button
                    type="button"
                    onClick={prev}
                    aria-label="Xem cảnh trước"
                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/30"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    aria-label="Xem cảnh tiếp theo"
                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/30"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="rotate-[2.5deg] overflow-hidden rounded-[20px] bg-white shadow-[0_32px_70px_-14px_rgba(0,0,0,0.5)] transition-transform duration-500 hover:rotate-0">
                  <RealPhoto
                    id={slide.uiPhoto}
                    alt={slide.uiAlt}
                    sizes="(max-width: 1024px) 92vw, 32vw"
                    className="block h-auto w-full"
                  />
                </div>
              </div>
            </div>

            {/* Minimal Slide Progress Dots */}
            <div className="absolute right-8 bottom-4 z-20 flex items-center gap-2">
              {SPOTLIGHT_SLIDES.map((s, idx) => (
                <button
                  key={s.title}
                  type="button"
                  onClick={() => setActiveSlide(idx)}
                  aria-label={`Chọn cảnh ${idx + 1}`}
                  className={`h-1.5 cursor-pointer rounded-full transition-all ${
                    idx === activeSlide ? 'w-7 bg-[#F26522]' : 'w-2 bg-white/45 hover:bg-white/80'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Right 4 cols: KiPay Official Bank Orbit Ring (10 real banks orbiting KiPay mark) */}
          <div className="orbit-wrap flex flex-col items-center justify-between rounded-[28px] bg-[#F4F7FC] px-6 py-8 text-center lg:col-span-4">
            <div className="relative flex h-[220px] w-[220px] items-center justify-center">
              {/* Dashed subtle orbit track */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-4 rounded-full border border-dashed border-[#1456C6]/25"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-12 rounded-full border border-[#F26522]/20"
              />

              {/* Center official KiPay mark */}
              <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-[0_12px_32px_-8px_rgba(20,86,198,0.28)]">
                <svg viewBox="0 0 40 30" className="h-7 w-auto" fill="none" aria-label="KiPay">
                  <path d="M8 3H38L33 13H3L8 3Z" fill="#1456C6" />
                  <path d="M4 17H34L29 27H0L4 17Z" fill="#0B1F3A" />
                </svg>
              </div>

              {/* Rotating ring of 10 official Vietnamese banks */}
              <div className="animate-orbit-cw absolute inset-0">
                {ORBIT_BANKS.map((bank, idx) => {
                  const angleRad = (idx / ORBIT_BANKS.length) * Math.PI * 2 - Math.PI / 2;
                  const r = 92;
                  const cx = 110 + Math.cos(angleRad) * r;
                  const cy = 110 + Math.sin(angleRad) * r;
                  return (
                    <Link
                      key={bank.code}
                      to={`/ngan-hang/${bank.code.toLowerCase()}`}
                      title={bank.shortName}
                      style={{ left: `${cx - 20}px`, top: `${cy - 20}px` }}
                      className="animate-orbit-ccw absolute flex h-10 w-10 items-center justify-center rounded-full bg-white p-1.5 shadow-[0_6px_16px_-4px_rgba(11,31,58,0.16)] transition-transform hover:scale-115"
                    >
                      <img
                        src={bank.logoPath}
                        alt={bank.shortName}
                        width={28}
                        height={28}
                        decoding="async"
                        className="h-6 w-6 object-contain"
                      />
                    </Link>
                  );
                })}
              </div>
            </div>

            <div className="mt-4">
              <p className="mx-auto max-w-[240px] text-sm leading-snug font-semibold text-[#0B1F3A]">
                Kết nối chuẩn VietQR cùng 78 ngân hàng Việt Nam
              </p>
              <Link
                to="/ngan-hang"
                className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#1456C6] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#F26522]"
              >
                Xem danh sách ngân hàng
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * 3. BESPOKE EDITORIAL FEATURE — FLOATING PHONE WITH CUSTOM KIPAY GRAPHIC ORNAMENTS BEHIND IT
 * (Inspired by SePay Images 2 & 3, crafted in KiPay's original slanted geometry + 3 brand colors).
 */
export function KiPayQrGatewayFeature() {
  const isSm = useMinWidth(640);
  return (
    <section className="overflow-x-clip bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-6">
            <h2 className="text-3xl font-bold tracking-[-0.03em] text-[#0B1F3A] sm:text-4xl lg:text-[42px]">
              Cổng thanh toán mã QR
            </h2>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-[#4A5568]">
              Khách mở ứng dụng ngân hàng quét mã và chuyển đúng số tiền đơn hàng mà không cần gõ tay số tài khoản hay nội dung
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                to="/san-pham/qr-tai-quay"
                className="inline-flex items-center gap-2 rounded-full bg-[#1456C6] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#F26522]"
              >
                Tìm hiểu thêm
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/vietqr"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#F5EFE7] px-5 py-3 text-sm font-semibold text-[#0B1F3A] transition-colors hover:bg-[#E8DDD0]"
              >
                Thử tạo mã QR
              </Link>
            </div>
          </div>

          {/* Right visual: Standalone Floating Phone + Paid Card over Bespoke KiPay Graphic Ornament Layer */}
          <div className="relative flex min-h-[460px] items-center justify-center lg:col-span-6 lg:min-h-[540px]">
            {/* Custom KiPay Graphic Ornament Layer — ZERO background box */}
            <svg
              viewBox="0 0 560 520"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full"
              fill="none"
            >
              {/* Top-left KiPay slanted dot parallelogram in signature blue */}
              <g fill="#1456C6" opacity="0.45">
                {[0, 1, 2, 3, 4].map((row) =>
                  [0, 1, 2, 3, 4, 5, 6].map((col) => (
                    <circle
                      key={`${row}-${col}`}
                      cx={68 + col * 17 + row * 6}
                      cy={64 + row * 17}
                      r="3"
                    />
                  )),
                )}
              </g>

              {/* Top-right warm orange accent dot */}
              <circle cx="486" cy="68" r="11" fill="#F26522" />

              {/* Mid-left warm sand architectural slanted bars */}
              <path d="M24 316H118L108 334H14L24 316Z" fill="#EDE2D3" />
              <path d="M36 346H112L102 364H26L36 346Z" fill="#F26522" opacity="0.22" />

              {/* Bottom-right KiPay signature concentric target rings (Blue + Orange) */}
              <circle cx="496" cy="414" r="64" fill="#1456C6" />
              <circle cx="496" cy="414" r="40" stroke="#93C5FD" strokeWidth="3.5" />
              <circle cx="496" cy="414" r="17" stroke="#F26522" strokeWidth="4" />
            </svg>

            {/* Floating Green Paid Confirmation Card (bottom-left of phone) */}
            {isSm && (
              <div className="relative z-30 -mr-14 mt-44 w-[210px] -rotate-[4deg] overflow-hidden rounded-[20px] bg-white shadow-[0_28px_64px_-14px_rgba(11,31,58,0.28)] transition-transform duration-500 hover:-translate-y-2 hover:rotate-0">
                <RealPhoto
                  id="ui-paid-card"
                  alt="Xác nhận thanh toán thành công 115.000 đ"
                  sizes="220px"
                  className="block h-auto w-full"
                />
              </div>
            )}

            {/* Standalone Floating Phone — Kiyo Coffee Mobile VietQR */}
            <div className="relative z-20 w-[265px] rounded-[38px] bg-[#0B1F3A] p-[9px] shadow-[0_42px_90px_-18px_rgba(11,31,58,0.42)] transition-transform duration-500 hover:-translate-y-2 sm:w-[290px]">
              <div className="overflow-hidden rounded-[29px] bg-white">
                <RealPhoto
                  id="ui-cafe-mobile"
                  alt="Màn hình điện thoại thanh toán VietQR Kiyo Coffee"
                  sizes="300px"
                  className="block h-auto w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * 4. BESPOKE EDITORIAL FEATURE — FLOATING MERCHANT DASHBOARD OVER KIPAY GRAPHIC ORNAMENTS
 * (Alternating Left Visual / Right Text on Warm Sand #F5EFE7 — ZERO enclosing box!).
 */
export function KiPayDashboardFeature() {
  const isSm = useMinWidth(640);
  return (
    <section className="overflow-x-clip bg-[#F5EFE7] py-20 lg:py-28">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-12">
          {/* Left visual: Floating Dashboard + Paid Card + Custom KiPay Graphic Ornaments */}
          <div className="relative order-2 flex min-h-[400px] items-center justify-center py-6 lg:order-1 lg:col-span-7 lg:min-h-[500px]">
            <svg
              viewBox="0 0 720 500"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full"
              fill="none"
            >
              {/* Top-right KiPay dual slanted bars in orange + blue peeking boldly above dashboard */}
              <path d="M510 10H678L660 44H492L510 10Z" fill="#F26522" />
              <path d="M548 56H704L686 88H530L548 56Z" fill="#1456C6" opacity="0.28" />

              {/* Bottom-left deep navy concentric target ring peeking boldly below dashboard */}
              <circle cx="68" cy="430" r="60" fill="#0B1F3A" />
              <circle cx="68" cy="430" r="38" stroke="#1456C6" strokeWidth="3.5" />
              <circle cx="68" cy="430" r="16" stroke="#F26522" strokeWidth="4" />

              {/* Top-left slanted dot matrix */}
              <g fill="#1456C6" opacity="0.42">
                {[0, 1, 2, 3].map((row) =>
                  [0, 1, 2, 3, 4, 5].map((col) => (
                    <circle
                      key={`${row}-${col}`}
                      cx={22 + col * 17 + row * 6}
                      cy={24 + row * 17}
                      r="3"
                    />
                  )),
                )}
              </g>
            </svg>

            {/* Main floating Merchant Dashboard */}
            <div className="relative z-20 w-[85%] -rotate-[2deg] overflow-hidden rounded-[22px] bg-white shadow-[0_38px_86px_-18px_rgba(11,31,58,0.26)] transition-transform duration-500 hover:-translate-y-2 hover:rotate-0">
              <RealPhoto
                id="ui-dashboard"
                alt="Bảng tổng quan cửa hàng KiPay hiển thị doanh thu và giao dịch vừa nhận"
                sizes="(max-width: 1024px) 90vw, 48vw"
                className="block h-auto w-full"
              />
            </div>

            {/* Overlapping crisp green Paid Confirmation Card */}
            {isSm && (
              <div className="absolute right-2 bottom-2 z-30 w-[32%] rotate-[4deg] overflow-hidden rounded-[20px] bg-white shadow-[0_32px_72px_-14px_rgba(11,31,58,0.3)] transition-transform duration-500 hover:-translate-y-2 hover:rotate-0">
                <RealPhoto
                  id="ui-paid-card"
                  alt="Thẻ xác nhận thanh toán thành công tự động trên KiPay"
                  sizes="22vw"
                  className="block h-auto w-full"
                />
              </div>
            )}
          </div>

          {/* Right text column */}
          <div className="order-1 min-w-0 lg:order-2 lg:col-span-5">
            <h2 className="text-3xl font-bold tracking-[-0.03em] text-[#0B1F3A] sm:text-4xl lg:text-[42px]">
              Theo dõi rõ từng đơn
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4A433C]">
              Mọi khoản chuyển khoản từ quán cà phê, nhà hàng đến đơn đặt trực tuyến đều hiện gọn gàng theo đúng mã đơn và ngân hàng nhận
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                to="/cach-hoat-dong"
                className="inline-flex items-center gap-2 rounded-full bg-[#F26522] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1456C6]"
              >
                Xem cách hoạt động
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/san-pham/quan-ly-dong-tien"
                className="inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#0B1F3A] shadow-sm transition-colors hover:bg-[#E8DDD0]"
              >
                Tổ chức mã giao dịch
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * 5. MULTI-ROW 3-LANE ALTERNATING WALL OF ALL 78 OFFICIAL VIETNAMESE BANKS (Image 4 Inspired, 100% Real Verified Banks).
 */
const ROW_1_BANKS = REAL_BANKS.slice(0, 26);
const ROW_2_BANKS = REAL_BANKS.slice(26, 52);
const ROW_3_BANKS = REAL_BANKS.slice(52, 78);

function BankMarqueeRow({
  banks,
  reverse = false,
}: {
  banks: typeof REAL_BANKS;
  reverse?: boolean;
}) {
  const doubled = [...banks, ...banks];
  return (
    <div className={reverse ? 'animate-logo-glide-reverse items-center gap-3.5' : 'animate-logo-glide items-center gap-3.5'}>
      {doubled.map((bank, i) => (
        <Link
          key={`${bank.code}-${i}`}
          to={`/ngan-hang/${bank.code.toLowerCase()}`}
          title={bank.shortName}
          className="flex h-16 w-36 shrink-0 items-center justify-center rounded-2xl border border-[#0B1F3A]/[0.07] bg-white px-4 shadow-[0_2px_10px_rgba(11,31,58,0.03)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1456C6]/35 hover:shadow-md sm:h-[70px] sm:w-44"
        >
          <img
            src={bank.logoPath}
            alt={bank.shortName}
            width={112}
            height={38}
            decoding="async"
            className="max-h-9 w-auto max-w-[116px] object-contain"
          />
        </Link>
      ))}
    </div>
  );
}

export function BankMarqueeWall78() {
  return (
    <section className="bg-[#FAF8F5] py-16 lg:py-22">
      <div className="mx-auto flex max-w-[1380px] flex-col justify-between gap-3 px-5 sm:flex-row sm:items-end sm:px-8">
        <div>
          <h2 className="text-2xl font-bold tracking-[-0.025em] text-[#0B1F3A] sm:text-3xl lg:text-[38px]">
            Hỗ trợ {REAL_BANKS.length} ngân hàng Việt Nam
          </h2>
          <p className="mt-1.5 text-sm text-[#4A5568]">
            Bấm vào bất kỳ ngân hàng nào để xem mã BIN, mã SWIFT và tạo mã QR mẫu
          </p>
        </div>
        <Link
          to="/ngan-hang"
          className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#1456C6] hover:text-[#F26522]"
        >
          Xem danh sách đầy đủ
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="relative mt-9 space-y-3.5 overflow-hidden py-2">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-14 bg-gradient-to-r from-[#FAF8F5] to-transparent sm:w-32"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-14 bg-gradient-to-l from-[#FAF8F5] to-transparent sm:w-32"
        />

        <BankMarqueeRow banks={ROW_1_BANKS} />
        <BankMarqueeRow banks={ROW_2_BANKS} reverse />
        <BankMarqueeRow banks={ROW_3_BANKS} />
      </div>
    </section>
  );
}
