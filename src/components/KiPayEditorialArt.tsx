import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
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
 * 1. BESPOKE KIPAY HERO — MATHEMATICALLY SEALED 6-ROW VIETNAM PHOTO MOSAIC (ZERO EMPTY GAPS)
 * + SMOOTH ROUNDED FLOATING ACTION DOCK WITH OFFICIAL BRAND LOGOS.
 */
export function KiPayArtisticHero() {
  const isLg = useMinWidth(1024);

  return (
    <section className="relative overflow-hidden bg-[#EDE2D3]">
      {/* Right-bleeding rounded architectural mosaic — exact 6-row grid, ZERO empty interior holes */}
      {isLg && (
        <div aria-hidden="true" className="pointer-events-none relative">
          <div className="absolute top-4 -right-4 h-[650px] w-[53%] xl:w-[55%]">
            <div className="grid h-full w-full grid-cols-12 grid-rows-6 gap-2.5">
              {/* LEFT STEPPED ZONE (cols 1–5) — clean organic step into sand #EDE2D3 */}
              {/* Row 1–2, cols 3–5 */}
              <div className="col-start-3 col-span-2 row-start-1 row-span-1 rounded-[18px] bg-[#1456C6]" />
              <div className="col-start-5 col-span-1 row-start-1 row-span-1 rounded-[14px] bg-[#F26522]" />
              <div className="relative col-start-4 col-span-2 row-start-2 row-span-1 overflow-hidden rounded-[16px]">
                <RealPhoto
                  id="photo-barista-pour"
                  alt="Pha chế cà phê tại quầy"
                  priority
                  sizes="14vw"
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Row 3–4, cols 1–5: Vietnamese coffee baristas */}
              <div className="relative col-start-1 col-span-5 row-start-3 row-span-2 overflow-hidden rounded-[22px]">
                <RealPhoto
                  id="art-vn-cafe-counter"
                  alt="Quầy cà phê Việt Nam đón khách"
                  priority
                  sizes="26vw"
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Row 5–6, cols 2–5: Modern boutique */}
              <div className="relative col-start-2 col-span-4 row-start-5 row-span-2 overflow-hidden rounded-[20px]">
                <RealPhoto
                  id="photo-fashion"
                  alt="Cửa hàng thời trang hiện đại"
                  priority
                  sizes="22vw"
                  className="h-full w-full object-cover"
                />
              </div>

              {/* RIGHT SEALED ZONE (cols 6–12) — 2 + 2 + 2 = 6 rows across EVERY column, ZERO gaps! */}
              {/* Row 1–2, cols 6–12: Saigon river skyline */}
              <div className="relative col-start-6 col-span-7 row-start-1 row-span-2 overflow-hidden rounded-[22px]">
                <RealPhoto
                  id="art-saigon-bluehour"
                  alt="Thành phố Hồ Chí Minh bên sông Sài Gòn"
                  priority
                  sizes="38vw"
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Row 3–4, cols 6–9: Saigon night coffee street */}
              <div className="relative col-start-6 col-span-4 row-start-3 row-span-2 overflow-hidden rounded-[22px]">
                <RealPhoto
                  id="photo-saigon-cafe"
                  alt="Quán cà phê Sài Gòn buổi tối"
                  priority
                  sizes="22vw"
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Row 3–4, cols 10–12: Warm restaurant */}
              <div className="relative col-start-10 col-span-3 row-start-3 row-span-2 overflow-hidden rounded-[20px]">
                <RealPhoto
                  id="photo-restaurant"
                  alt="Không gian nhà hàng ấm cúng"
                  priority
                  sizes="18vw"
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Row 5–6, cols 6–9: Coastal resort */}
              <div className="relative col-start-6 col-span-4 row-start-5 row-span-2 overflow-hidden rounded-[20px]">
                <RealPhoto
                  id="photo-hotel"
                  alt="Khu nghỉ dưỡng ven biển Việt Nam"
                  priority
                  sizes="22vw"
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Row 5–6, cols 10–12: Signature KiPay navy brand emblem tile */}
              <div className="col-start-10 col-span-3 row-start-5 row-span-2 flex items-center justify-center rounded-[22px] bg-[#0B1F3A] p-6">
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
      <div className="relative z-10 mx-auto max-w-[1380px] px-5 pt-14 pb-12 sm:px-8 sm:pt-20 lg:pt-28 lg:pb-12">
        <div className="max-w-[640px] lg:min-h-[420px]">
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

        {/* Smooth Rounded Floating KiPay Action Dock — anchored low near bottom of Hero */}
        <div className="relative z-20 mt-10 grid grid-cols-1 gap-2 rounded-[28px] bg-white/95 p-2.5 shadow-[0_28px_72px_-20px_rgba(11,31,58,0.18)] backdrop-blur-md sm:grid-cols-2 lg:mt-24 lg:grid-cols-4">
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
                <img src="/logos/banks-opt/vcb.webp" alt="Vietcombank" width={54} height={20} className="h-5 w-auto object-contain mix-blend-multiply" />
                <img src="/logos/banks-opt/mb.webp" alt="MB" width={40} height={20} className="h-5 w-auto object-contain mix-blend-multiply" />
                <img src="/logos/banks-opt/bidv.webp" alt="BIDV" width={46} height={20} className="h-5 w-auto object-contain mix-blend-multiply" />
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
 * 2. EDITORIAL REAL-MERCHANT SHOWCASE POSTER + BOLD 8-BANK ORBIT EMBLEM
 * Named interactive store tabs, crisp straight device display, large legible bank orbit marks.
 */
interface SpotlightSlide {
  tabLabel: string;
  title: string;
  sub: string;
  bgPhoto: PhotoId;
  uiPhoto: PhotoId;
  uiAlt: string;
  bankLogo: string;
  bankName: string;
  to: string;
}

const SPOTLIGHT_SLIDES: SpotlightSlide[] = [
  {
    tabLabel: 'Kiyo Coffee',
    title: 'Quét mã ngay tại quầy cà phê',
    sub: 'Số tiền và mã bàn hiện sẵn, nhận đơn gọn gàng giờ cao điểm',
    bgPhoto: 'art-vn-cafe-counter',
    uiPhoto: 'ui-cafe',
    uiAlt: 'Màn hình thanh toán Kiyo Coffee trên KiPay',
    bankLogo: '/logos/banks-opt/vcb.webp',
    bankName: 'Vietcombank',
    to: '/giai-phap/quan-ca-phe',
  },
  {
    tabLabel: 'Bếp Phố',
    title: 'Tách rõ từng bàn tại nhà hàng',
    sub: 'Mỗi hóa đơn bữa ăn có mã QR riêng về thẳng tài khoản MB Bank',
    bgPhoto: 'photo-restaurant',
    uiPhoto: 'ui-restaurant',
    uiAlt: 'Màn hình thanh toán Bếp Phố trên KiPay',
    bankLogo: '/logos/banks-opt/mb.webp',
    bankName: 'MB Bank',
    to: '/giai-phap/nha-hang',
  },
  {
    tabLabel: 'Làng Biển Resort',
    title: 'Thu cọc phòng rõ mã đặt chỗ',
    sub: 'Gửi nhanh mã QR BIDV cho khách xác nhận cọc trước khi nhận phòng',
    bgPhoto: 'photo-hotel',
    uiPhoto: 'ui-hotel',
    uiAlt: 'Màn hình đặt cọc Làng Biển Resort trên KiPay',
    bankLogo: '/logos/banks-opt/bidv.webp',
    bankName: 'BIDV',
    to: '/giai-phap/khach-san-homestay',
  },
];

const ORBIT_BANKS = FEATURED_BANKS.slice(0, 8);

export function KiPaySpotlightAndBankOrbit() {
  const [activeSlide, setActiveSlide] = useState(0);
  const slide = SPOTLIGHT_SLIDES[activeSlide];

  return (
    <section className="bg-white py-16 lg:py-22">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
        <div className="grid items-stretch gap-6 lg:grid-cols-12">
          {/* Left 8 cols: Vivid Photographic Editorial Poster with Named Store Switcher Tabs */}
          <div className="relative overflow-hidden rounded-[30px] bg-[#0B1F3A] lg:col-span-8">
            <RealPhoto
              id={slide.bgPhoto}
              alt={slide.title}
              sizes="(max-width: 1024px) 100vw, 66vw"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#0B1F3A]/92 via-[#0B1F3A]/74 to-[#0B1F3A]/30"
            />

            <div className="relative z-10 flex h-full flex-col justify-between p-7 sm:p-10">
              {/* Top Interactive Store Tabs */}
              <div className="flex flex-wrap items-center gap-2">
                {SPOTLIGHT_SLIDES.map((s, idx) => {
                  const active = idx === activeSlide;
                  return (
                    <button
                      key={s.tabLabel}
                      type="button"
                      onClick={() => setActiveSlide(idx)}
                      className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                        active
                          ? 'bg-[#F26522] text-white shadow-md'
                          : 'bg-white/14 text-white/90 backdrop-blur-md hover:bg-white/24'
                      }`}
                    >
                      {s.tabLabel}
                    </button>
                  );
                })}
              </div>

              {/* Center Split: Crisp Editorial Copy + Clean Straight Framed Screen */}
              <div className="mt-7 grid items-center gap-7 lg:grid-cols-12">
                <div className="text-white lg:col-span-6">
                  <p className="text-2xl leading-tight font-bold sm:text-[32px]">
                    {slide.title}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-white/85">
                    {slide.sub}
                  </p>
                  <div className="mt-6 flex flex-wrap items-center gap-4">
                    <Link
                      to={slide.to}
                      className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#0B1F3A] transition-colors hover:bg-[#F26522] hover:text-white"
                    >
                      Xem giải pháp
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5">
                      <img
                        src={slide.bankLogo}
                        alt={slide.bankName}
                        width={60}
                        height={20}
                        className="h-4 w-auto object-contain"
                      />
                    </span>
                  </div>
                </div>

                <div className="lg:col-span-6">
                  <div className="overflow-hidden rounded-[20px] bg-white/12 p-2 ring-1 ring-white/25 backdrop-blur-md shadow-[0_32px_70px_-14px_rgba(0,0,0,0.55)]">
                    <div className="overflow-hidden rounded-[14px] bg-white">
                      <RealPhoto
                        id={slide.uiPhoto}
                        alt={slide.uiAlt}
                        sizes="(max-width: 1024px) 90vw, 32vw"
                        className="block h-auto w-full"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right 4 cols: Bold Large-Badge 8-Bank Orbit Around Royal Blue KiPay Signature Emblem */}
          <div className="orbit-wrap flex flex-col items-center justify-between rounded-[30px] bg-gradient-to-b from-[#FAF6F0] to-[#EEF3FB] px-6 py-8 text-center lg:col-span-4">
            <div className="relative flex h-[252px] w-[252px] items-center justify-center">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-4 rounded-full border border-dashed border-[#1456C6]/30"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-14 rounded-full border border-[#F26522]/25"
              />

              {/* Sculpted Royal-Blue Center KiPay Emblem */}
              <div className="relative z-10 flex h-[74px] w-[74px] items-center justify-center rounded-[22px] bg-[#1456C6] shadow-[0_18px_38px_-8px_rgba(20,86,198,0.5)]">
                <svg viewBox="0 0 40 30" className="h-8 w-auto" fill="none" aria-label="KiPay">
                  <path d="M8 3H38L33 13H3L8 3Z" fill="#FFFFFF" />
                  <path d="M4 17H34L29 27H0L4 17Z" fill="#FFBE98" />
                </svg>
              </div>

              {/* 8 Large Crisp Legible Official Vietnamese Banks */}
              <div className="animate-orbit-cw absolute inset-0">
                {ORBIT_BANKS.map((bank, idx) => {
                  const angleRad = (idx / ORBIT_BANKS.length) * Math.PI * 2 - Math.PI / 2;
                  const r = 102;
                  const cx = 126 + Math.cos(angleRad) * r;
                  const cy = 126 + Math.sin(angleRad) * r;
                  return (
                    <Link
                      key={bank.code}
                      to={`/ngan-hang/${bank.code.toLowerCase()}`}
                      title={bank.shortName}
                      style={{ left: `${cx - 26}px`, top: `${cy - 26}px` }}
                      className="animate-orbit-ccw absolute flex h-[52px] w-[52px] items-center justify-center rounded-full bg-white p-2 shadow-[0_8px_22px_-4px_rgba(11,31,58,0.16)] ring-1 ring-[#0B1F3A]/[0.05] transition-transform hover:scale-110"
                    >
                      <img
                        src={bank.logoPath}
                        alt={bank.shortName}
                        width={36}
                        height={36}
                        decoding="async"
                        className="max-h-7 max-w-9 object-contain"
                      />
                    </Link>
                  );
                })}
              </div>
            </div>

            <div className="mt-4">
              <p className="mx-auto max-w-[250px] text-sm leading-snug font-semibold text-[#0B1F3A]">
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
 * 3. SIGNATURE KIPAY "TWO-LANE INSTANT FLOW" QR GATEWAY SHOWCASE
 * Original KiPay identity: two bold parallel slanted architectural bands (#1456C6 + #F26522)
 * echoing the KiPay logo behind completely unobstructed, side-by-side Kiyo Coffee mobile phone + Paid card.
 */
export function KiPayQrGatewayFeature() {
  const isSm = useMinWidth(640);

  return (
    <section className="overflow-x-clip bg-white py-22 lg:py-28">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-5">
            <h2 className="text-3xl font-bold tracking-[-0.03em] text-[#0B1F3A] sm:text-4xl lg:text-[42px]">
              Cổng thanh toán mã QR
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-[#4A5568]">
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

          {/* Right visual: Unobstructed Side-by-Side Paid Card + Mobile Phone on KiPay Dual-Slant Ribbon Art */}
          <div className="relative flex min-h-[460px] items-center justify-center lg:col-span-7 lg:min-h-[540px]">
            {/* KiPay's OWN Signature Dual Parallel Slanted Bands (echoing the official KiPay logo geometry) */}
            <svg
              viewBox="0 0 740 500"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full"
              fill="none"
            >
              {/* Soft warm sand architectural slant backdrop */}
              <path d="M96 86H696L636 238H36L96 86Z" fill="#F5EFE7" />
              {/* Primary Royal Blue KiPay lane */}
              <path d="M138 156H676L634 260H96L138 156Z" fill="#1456C6" />
              {/* Energetic Orange KiPay lane */}
              <path d="M92 288H630L588 392H50L92 288Z" fill="#F26522" />
            </svg>

            {/* Clean Unobstructed Side-by-Side Pair — ZERO text covered! */}
            <div className="relative z-10 flex items-center justify-center gap-6 sm:gap-8">
              {/* Left: Crisp Green Payment Confirmed Card — 100% unobstructed */}
              {isSm && (
                <div className="mt-24 w-[240px] shrink-0 overflow-hidden rounded-[24px] bg-white shadow-[0_32px_72px_-16px_rgba(11,31,58,0.28)] ring-1 ring-[#0B1F3A]/[0.06] transition-transform duration-500 hover:-translate-y-2">
                  <RealPhoto
                    id="ui-paid-card"
                    alt="Xác nhận thanh toán thành công 115.000 đ"
                    sizes="250px"
                    className="block h-auto w-full"
                  />
                </div>
              )}

              {/* Right: Straight Clean iPhone — Kiyo Coffee Mobile VietQR 100% unobstructed */}
              <div className="w-[262px] shrink-0 rounded-[40px] bg-[#0B1F3A] p-[9px] shadow-[0_42px_90px_-18px_rgba(11,31,58,0.44)] transition-transform duration-500 hover:-translate-y-2 sm:w-[278px]">
                <div className="overflow-hidden rounded-[31px] bg-white">
                  <RealPhoto
                    id="ui-cafe-mobile"
                    alt="Màn hình điện thoại thanh toán VietQR Kiyo Coffee"
                    sizes="290px"
                    className="block h-auto w-full"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * 4. CLEAN STRAIGHT-ON MERCHANT DASHBOARD SHOWCASE — ZERO CROOKED OVERLAP, ZERO COVERED ROWS.
 */
export function KiPayDashboardFeature() {
  return (
    <section className="overflow-x-clip bg-[#F5EFE7] py-22 lg:py-28">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left visual: Straight, Razor-Sharp, 100% Unobstructed Merchant Dashboard over KiPay Slant Accent */}
          <div className="relative order-2 lg:order-1 lg:col-span-7">
            {/* Subtle KiPay signature dual-bar color accents framing the clean device */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-5 -left-4 hidden h-20 w-44 -skew-x-[18deg] rounded-[14px] bg-[#1456C6] sm:block"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-4 -bottom-5 hidden h-20 w-44 -skew-x-[18deg] rounded-[14px] bg-[#F26522] sm:block"
            />

            <div className="relative z-10 overflow-hidden rounded-[24px] bg-[#0B1F3A] p-2 shadow-[0_40px_90px_-22px_rgba(11,31,58,0.3)] sm:p-2.5">
              <div className="overflow-hidden rounded-[17px] bg-white">
                <RealPhoto
                  id="ui-dashboard"
                  alt="Bảng tổng quan cửa hàng KiPay hiển thị doanh thu 3.105.000 đ và 5 giao dịch thành công"
                  sizes="(max-width: 1024px) 96vw, 56vw"
                  className="block h-auto w-full"
                />
              </div>
            </div>
          </div>

          {/* Right text column */}
          <div className="order-1 min-w-0 lg:order-2 lg:col-span-5">
            <h2 className="text-3xl font-bold tracking-[-0.03em] text-[#0B1F3A] sm:text-4xl lg:text-[42px]">
              Theo dõi rõ từng đơn
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4A433C]">
              Mọi khoản chuyển khoản từ quán cà phê, nhà hàng đến đơn đặt trực tuyến đều hiện gọn gàng theo đúng mã đơn và ngân hàng nhận
            </p>

            {/* Clean official bank strip */}
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <img src="/logos/banks-opt/vcb.webp" alt="Vietcombank" width={64} height={22} className="h-5 w-auto object-contain" />
              <img src="/logos/banks-opt/mb.webp" alt="MB Bank" width={48} height={22} className="h-5 w-auto object-contain" />
              <img src="/logos/banks-opt/bidv.webp" alt="BIDV" width={54} height={22} className="h-5 w-auto object-contain" />
              <img src="/logos/banks-opt/tcb.webp" alt="Techcombank" width={72} height={22} className="h-4 w-auto object-contain" />
            </div>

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
 * 5. MULTI-ROW 3-LANE ALTERNATING WALL OF ALL 78 OFFICIAL VIETNAMESE BANKS.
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
