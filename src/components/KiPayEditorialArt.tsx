import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { RealPhoto } from './RealPhoto';
import { REAL_BANKS } from '../data/realEcosystem';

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
 * 1. BESPOKE KIPAY HERO — UNIFIED #F5EFE7 BACKGROUND, ZERO SUBTITLE CLUTTER,
 * SEALED 6-ROW VIETNAM PHOTO MOSAIC + LOW ROUNDED ACTION DOCK WITH REAL LOGOS.
 */
export function KiPayArtisticHero() {
  const isLg = useMinWidth(1024);

  return (
    <section className="relative overflow-hidden bg-white lg:min-h-[min(calc(100vh-56px),960px)]">
      {/* Right-bleeding architectural mosaic — crisp 6px corners + subtle scene micro-labels */}
      {isLg && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute top-4 -right-4 bottom-20 w-[50%] xl:w-[51.5%]">
            <div className="grid h-full w-full grid-cols-12 grid-rows-6 gap-2.5">
              {/* LEFT STEPPED ZONE (cols 1–5) */}
              <div className="col-start-3 col-span-2 row-start-1 row-span-1 rounded-[6px] bg-[#1456C6]" />
              <div className="col-start-5 col-span-1 row-start-1 row-span-1 rounded-[6px] bg-[#F26522]" />
              <div className="relative col-start-4 col-span-2 row-start-2 row-span-1 overflow-hidden rounded-[6px]">
                <RealPhoto
                  id="photo-barista-pour"
                  alt="Pha chế cà phê tại quầy"
                  priority
                  sizes="14vw"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="relative col-start-1 col-span-5 row-start-3 row-span-2 overflow-hidden rounded-[6px]">
                <RealPhoto
                  id="art-vn-cafe-counter"
                  alt="Quầy cà phê Việt Nam đón khách"
                  priority
                  sizes="26vw"
                  className="h-full w-full object-cover"
                />
                <span className="absolute bottom-2.5 left-2.5 rounded-[6px] bg-[#0B1F3A]/65 px-2 py-0.5 font-mono text-[10px] font-medium text-white">
                  Quầy cà phê
                </span>
              </div>

              <div className="relative col-start-2 col-span-4 row-start-5 row-span-2 overflow-hidden rounded-[6px]">
                <RealPhoto
                  id="photo-fashion"
                  alt="Cửa hàng thời trang hiện đại"
                  priority
                  sizes="22vw"
                  className="h-full w-full object-cover"
                />
                <span className="absolute top-2.5 left-2.5 rounded-[6px] bg-[#0B1F3A]/65 px-2 py-0.5 font-mono text-[10px] font-medium text-white">
                  Thời trang
                </span>
              </div>

              {/* RIGHT SEALED ZONE (cols 6–12) — 2 + 2 + 2 = 6 rows across EVERY column */}
              <div className="relative col-start-6 col-span-7 row-start-1 row-span-2 overflow-hidden rounded-[6px]">
                <RealPhoto
                  id="art-saigon-bluehour"
                  alt="Thành phố Hồ Chí Minh bên sông Sài Gòn"
                  priority
                  sizes="38vw"
                  className="h-full w-full object-cover"
                />
                <span className="absolute bottom-2.5 left-2.5 rounded-[6px] bg-[#0B1F3A]/65 px-2 py-0.5 font-mono text-[10px] font-medium text-white">
                  TP. Hồ Chí Minh
                </span>
              </div>

              <div className="relative col-start-6 col-span-4 row-start-3 row-span-2 overflow-hidden rounded-[6px]">
                <RealPhoto
                  id="photo-saigon-cafe"
                  alt="Quán cà phê Sài Gòn buổi tối"
                  priority
                  sizes="22vw"
                  className="h-full w-full object-cover"
                />
                <span className="absolute bottom-2.5 left-2.5 rounded-[6px] bg-[#0B1F3A]/65 px-2 py-0.5 font-mono text-[10px] font-medium text-white">
                  Đồ uống
                </span>
              </div>

              <div className="relative col-start-10 col-span-3 row-start-3 row-span-2 overflow-hidden rounded-[6px]">
                <RealPhoto
                  id="photo-restaurant"
                  alt="Không gian nhà hàng ấm cúng"
                  priority
                  sizes="18vw"
                  className="h-full w-full object-cover"
                />
                <span className="absolute bottom-2.5 left-2.5 rounded-[6px] bg-[#0B1F3A]/65 px-2 py-0.5 font-mono text-[10px] font-medium text-white">
                  Nhà hàng
                </span>
              </div>

              <div className="relative col-start-6 col-span-4 row-start-5 row-span-2 overflow-hidden rounded-[6px]">
                <RealPhoto
                  id="photo-hotel"
                  alt="Khu nghỉ dưỡng ven biển Việt Nam"
                  priority
                  sizes="22vw"
                  className="h-full w-full object-cover"
                />
                <span className="absolute top-2.5 left-2.5 rounded-[6px] bg-[#0B1F3A]/65 px-2 py-0.5 font-mono text-[10px] font-medium text-white">
                  Lưu trú
                </span>
              </div>

              <div className="col-start-10 col-span-3 row-start-5 row-span-2 flex items-center justify-center rounded-[6px] bg-[#0B1F3A] p-6">
                <svg viewBox="0 0 88 64" className="h-12 w-auto" fill="none">
                  <path d="M18 8H84L74 28H8L18 8Z" fill="#1456C6" />
                  <path d="M10 36H76L66 56H0L10 36Z" fill="#F26522" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Hero Content Container — crisp 6px geometry + verified standard micro-specs */}
      <div className="relative z-10 mx-auto flex max-w-[1380px] flex-col justify-between px-5 pt-14 pb-10 sm:px-8 sm:pt-20 lg:min-h-[min(calc(100vh-56px),960px)] lg:pt-16 lg:pb-8">
        <div className="max-w-[580px] lg:my-auto lg:pb-16">
          <h1 className="text-[28px] leading-[1.14] font-extrabold tracking-[-0.03em] text-[#0B1F3A] sm:text-[42px] lg:text-[42px] xl:text-[48px]">
            <span className="block">Thanh toán nhanh gọn</span>
            <span className="mt-2 block text-[#1456C6]">
              Tiền về thẳng ngân hàng
            </span>
          </h1>

          {/* Verified factual micro-details */}
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-[#4A5568]">
            <span className="inline-flex items-center gap-2">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-[2px] bg-[#1456C6]" />
              Chuẩn VietQR EMVCo
            </span>
            <span className="inline-flex items-center gap-2">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-[2px] bg-[#F26522]" />
              Chuyển nhanh NAPAS 247
            </span>
            <span className="inline-flex items-center gap-2">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-[2px] bg-[#3A271D]" />
              78 ngân hàng Việt Nam
            </span>
          </div>
        </div>

        {/* Mobile mosaic banner (only <lg) */}
        {!isLg && (
          <div className="mt-8 grid grid-cols-12 gap-2">
            <div className="col-span-7 overflow-hidden rounded-[6px]">
              <RealPhoto
                id="art-vn-cafe-counter"
                alt="Quầy cà phê Việt Nam"
                priority
                sizes="60vw"
                className="aspect-[4/3] h-full w-full object-cover"
              />
            </div>
            <div className="col-span-5 grid grid-rows-2 gap-2">
              <div className="overflow-hidden rounded-[6px]">
                <RealPhoto
                  id="art-saigon-bluehour"
                  alt="Sài Gòn buổi tối"
                  priority
                  sizes="40vw"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="rounded-[6px] bg-[#1456C6]" />
                <div className="rounded-[6px] bg-[#F26522]" />
              </div>
            </div>
          </div>
        )}

        {/* Vibrant 3-Color KiPay Brand Dock — crisp 6px corners */}
        <div className="relative z-20 mt-10 grid grid-cols-1 gap-3 rounded-[6px] bg-white p-2 sm:grid-cols-2 lg:mt-6 lg:grid-cols-4">
          <Link
            to="/san-pham/qr-tai-quay"
            className="kipay-tile group flex flex-col justify-between rounded-[6px] bg-[#FFF0E6] p-5 hover:bg-[#FFE0CA]"
          >
            <div className="flex items-center justify-between gap-2">
              <img
                src="/logos/vietqr-official.svg"
                alt="VietQR"
                width={76}
                height={24}
                className="h-6 w-auto object-contain"
              />
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-[6px] bg-white text-[#F26522] transition-colors group-hover:bg-[#F26522] group-hover:text-white">
                <ArrowRight className="h-4 w-4" />
              </span>
            </div>
            <div className="mt-7">
              <p className="text-[17px] font-bold text-[#3A271D] transition-colors group-hover:text-[#C84B11]">
                Thu tiền tại quầy
              </p>
              <p className="mt-1 font-mono text-[11px] text-[#7A523B]">Quán cà phê · Nhà hàng · Bán lẻ</p>
            </div>
          </Link>

          <Link
            to="/san-pham/qr-truc-tuyen"
            className="kipay-tile group flex flex-col justify-between rounded-[6px] bg-[#EAF2FF] p-5 hover:bg-[#D5E6FF]"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <img src="/logos/integrations/woocommerce.svg" alt="WooCommerce" width={20} height={20} className="h-5 w-5 object-contain" />
                <img src="/logos/integrations/shopify.svg" alt="Shopify" width={20} height={20} className="h-5 w-5 object-contain" />
                <img src="/logos/integrations/wordpress.svg" alt="WordPress" width={20} height={20} className="h-5 w-5 object-contain" />
              </div>
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-[6px] bg-white text-[#1456C6] transition-colors group-hover:bg-[#1456C6] group-hover:text-white">
                <ArrowRight className="h-4 w-4" />
              </span>
            </div>
            <div className="mt-7">
              <p className="text-[17px] font-bold text-[#0B1F3A] transition-colors group-hover:text-[#1456C6]">
                Bán hàng trực tuyến
              </p>
              <p className="mt-1 font-mono text-[11px] text-[#45618A]">WooCommerce · Shopify · API</p>
            </div>
          </Link>

          <Link
            to="/ngan-hang"
            className="kipay-tile group flex flex-col justify-between rounded-[6px] bg-[#F4EAE0] p-5 hover:bg-[#E7D7C4]"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <img src="/logos/banks-opt/vcb.webp" alt="Vietcombank" width={54} height={20} className="h-5 w-auto object-contain" />
                <img src="/logos/banks-opt/mb.webp" alt="MB" width={40} height={20} className="h-5 w-auto object-contain" />
                <img src="/logos/banks-opt/bidv.webp" alt="BIDV" width={46} height={20} className="h-5 w-auto object-contain" />
              </div>
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-[6px] bg-white text-[#3A271D] transition-colors group-hover:bg-[#3A271D] group-hover:text-white">
                <ArrowRight className="h-4 w-4" />
              </span>
            </div>
            <div className="mt-7">
              <p className="text-[17px] font-bold text-[#3A271D] transition-colors group-hover:text-[#1456C6]">
                78 ngân hàng Việt Nam
              </p>
              <p className="mt-1 font-mono text-[11px] text-[#6E5644]">Tra cứu mã BIN · SWIFT · Logo</p>
            </div>
          </Link>

          <Link
            to="/vietqr"
            className="kipay-btn kipay-btn-blue group flex flex-col justify-between rounded-[6px] p-5"
          >
            <div className="flex items-center justify-between">
              <svg viewBox="0 0 40 30" data-static="true" className="h-6 w-auto" fill="none" aria-hidden="true">
                <path d="M8 3H38L33 13H3L8 3Z" fill="#FFFFFF" />
                <path d="M4 17H34L29 27H0L4 17Z" fill="#FFBE98" />
              </svg>
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-[6px] bg-white/18 text-white">
                <ArrowRight className="h-4 w-4" />
              </span>
            </div>
            <div className="mt-7">
              <p className="text-[17px] font-bold text-white">Thử tạo mã QR ngay</p>
              <p className="mt-1 font-mono text-[11px] text-white/80">Mở VietQR Studio trực tiếp</p>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}

/**
 * 2. SIGNATURE KIPAY "TWO-LANE INSTANT FLOW" QR GATEWAY SHOWCASE — UNIFIED #F5EFE7, ZERO SUBTITLE.
 */
export function KiPayQrGatewayFeature() {
  const isSm = useMinWidth(640);

  return (
    <section className="overflow-x-clip bg-white py-20 lg:py-26">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-5">
            <h2 className="text-3xl font-bold tracking-[-0.03em] text-[#0B1F3A] sm:text-4xl lg:text-[42px]">
              Cổng thanh toán mã QR
            </h2>

            <ul className="mt-6 space-y-2.5 text-sm text-[#3A271D]">
              <li className="flex items-center gap-3">
                <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-[2px] bg-[#1456C6]" />
                <span><strong className="font-semibold text-[#0B1F3A]">Định dạng VietQR động</strong> — Điền sẵn số tiền và mã đơn</span>
              </li>
              <li className="flex items-center gap-3">
                <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-[2px] bg-[#F26522]" />
                <span><strong className="font-semibold text-[#0B1F3A]">Tiền về thẳng ngân hàng</strong> — Không qua ví giữ hộ</span>
              </li>
              <li className="flex items-center gap-3">
                <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-[2px] bg-[#3A271D]" />
                <span><strong className="font-semibold text-[#0B1F3A]">Quét ngay bằng app ngân hàng</strong> — Không cần cài thêm ứng dụng</span>
              </li>
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                to="/san-pham/qr-tai-quay"
                className="kipay-btn kipay-btn-blue inline-flex items-center gap-2 rounded-[6px] px-6 py-3 text-sm font-semibold"
              >
                Tìm hiểu thêm
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/vietqr"
                className="kipay-btn-soft inline-flex items-center gap-1.5 rounded-[6px] bg-[#EAF2FF] px-5 py-3 text-sm font-semibold text-[#1456C6] hover:bg-[#D5E6FF]"
              >
                Thử tạo mã QR
              </Link>
            </div>
          </div>

          <div className="relative flex min-h-[460px] items-center justify-center lg:col-span-7 lg:min-h-[540px]">
            <svg
              viewBox="0 0 740 500"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full"
              fill="none"
            >
              <path d="M96 86H696L636 238H36L96 86Z" fill="#F1F5FB" />
              <path d="M138 156H676L634 260H96L138 156Z" fill="#1456C6" />
              <path d="M92 288H630L588 392H50L92 288Z" fill="#F26522" />
            </svg>

            <div className="relative z-10 flex items-center justify-center gap-6 sm:gap-8">
              {isSm && (
                <div className="mt-24 w-[240px] shrink-0 overflow-hidden rounded-[6px] bg-white">
                  <RealPhoto
                    id="ui-paid-card"
                    alt="Xác nhận thanh toán thành công 115.000 đ"
                    sizes="250px"
                    className="block h-auto w-full"
                  />
                </div>
              )}

              <div className="w-[262px] shrink-0 rounded-[6px] bg-[#0B1F3A] p-[9px] sm:w-[278px]">
                <div className="overflow-hidden rounded-[6px] bg-white">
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
 * 3. CLEAN STRAIGHT-ON MERCHANT DASHBOARD SHOWCASE — UNIFIED #F5EFE7, ZERO SUBTITLE.
 */
export function KiPayDashboardFeature() {
  return (
    <section className="overflow-x-clip bg-white py-20 lg:py-26">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="relative order-2 lg:order-1 lg:col-span-7">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-5 -left-4 hidden h-20 w-44 -skew-x-[18deg] rounded-[6px] bg-[#1456C6] sm:block"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-4 -bottom-5 hidden h-20 w-44 -skew-x-[18deg] rounded-[6px] bg-[#F26522] sm:block"
            />

            <div className="relative z-10 overflow-hidden rounded-[6px] bg-[#0B1F3A] p-2 sm:p-2.5">
              <div className="overflow-hidden rounded-[6px] bg-white">
                <RealPhoto
                  id="ui-dashboard"
                  alt="Bảng tổng quan cửa hàng KiPay hiển thị doanh thu 3.105.000 đ và 5 giao dịch thành công"
                  sizes="(max-width: 1024px) 96vw, 56vw"
                  className="block h-auto w-full"
                />
              </div>
            </div>
          </div>

          <div className="order-1 min-w-0 lg:order-2 lg:col-span-5">
            <h2 className="text-3xl font-bold tracking-[-0.03em] text-[#0B1F3A] sm:text-4xl lg:text-[42px]">
              Theo dõi rõ từng đơn
            </h2>

            <ul className="mt-6 space-y-2.5 text-sm text-[#3A271D]">
              <li className="flex items-center gap-3">
                <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-[2px] bg-[#F26522]" />
                <span><strong className="font-semibold text-[#0B1F3A]">Cú pháp mã giao dịch gọn</strong> — Khớp từng bàn, từng đơn</span>
              </li>
              <li className="flex items-center gap-3">
                <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-[2px] bg-[#1456C6]" />
                <span><strong className="font-semibold text-[#0B1F3A]">Tách riêng nhiều tài khoản</strong> — Theo từng chi nhánh hoặc quầy</span>
              </li>
            </ul>

            <div className="mt-6 flex flex-wrap items-center gap-5">
              <img src="/logos/banks-opt/vcb.webp" alt="Vietcombank" width={64} height={22} className="h-5 w-auto object-contain" />
              <img src="/logos/banks-opt/mb.webp" alt="MB Bank" width={48} height={22} className="h-5 w-auto object-contain" />
              <img src="/logos/banks-opt/bidv.webp" alt="BIDV" width={54} height={22} className="h-5 w-auto object-contain" />
              <img src="/logos/banks-opt/tcb.webp" alt="Techcombank" width={72} height={22} className="h-4 w-auto object-contain" />
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                to="/cach-hoat-dong"
                className="kipay-btn kipay-btn-orange inline-flex items-center gap-2 rounded-[6px] px-6 py-3 text-sm font-semibold"
              >
                Xem cách hoạt động
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/san-pham/quan-ly-dong-tien"
                className="kipay-btn-soft inline-flex items-center gap-1.5 rounded-[6px] bg-[#FFF0E6] px-5 py-3 text-sm font-semibold text-[#C84B11] hover:bg-[#FFE0CA]"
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
 * 4. FRAMELESS 3-ROW ALTERNATING WALL OF ALL 78 OFFICIAL VIETNAMESE BANKS — ZERO FRAMES/BOXES, UNIFIED #F5EFE7.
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
    <div className={reverse ? 'animate-logo-glide-reverse items-center gap-10 sm:gap-14' : 'animate-logo-glide items-center gap-10 sm:gap-14'}>
      {doubled.map((bank, i) => (
        <Link
          key={`${bank.code}-${i}`}
          to={`/ngan-hang/${bank.code.toLowerCase()}`}
          title={bank.shortName}
          className="flex h-12 shrink-0 items-center justify-center opacity-90 transition-opacity hover:opacity-100"
        >
          <img
            src={bank.logoPath}
            alt={bank.shortName}
            width={116}
            height={40}
            decoding="async"
            className="h-8 w-auto max-w-[120px] object-contain sm:h-10"
          />
        </Link>
      ))}
    </div>
  );
}

export function BankMarqueeWall78() {
  return (
    <section className="bg-white py-16 lg:py-22">
      <div className="mx-auto flex max-w-[1380px] flex-col justify-between gap-3 px-5 sm:flex-row sm:items-end sm:px-8">
        <h2 className="text-2xl font-bold tracking-[-0.025em] text-[#0B1F3A] sm:text-3xl lg:text-[38px]">
          Hỗ trợ {REAL_BANKS.length} ngân hàng Việt Nam
        </h2>
        <Link
          to="/ngan-hang"
          className="kipay-link inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#1456C6] hover:text-[#F26522]"
        >
          Xem danh sách đầy đủ
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="relative mt-10 space-y-6 overflow-hidden py-3">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-14 bg-gradient-to-r from-white to-transparent sm:w-32"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-14 bg-gradient-to-l from-white to-transparent sm:w-32"
        />

        <BankMarqueeRow banks={ROW_1_BANKS} />
        <BankMarqueeRow banks={ROW_2_BANKS} reverse />
        <BankMarqueeRow banks={ROW_3_BANKS} />
      </div>
    </section>
  );
}
