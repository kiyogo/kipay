import { useEffect, useState } from 'react';
import { RealPhoto, type PhotoId } from './RealPhoto';

function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 1024px)').matches : true,
  );

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    setIsDesktop(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return isDesktop;
}

/**
 * 1. HERO FLOATING MULTI-SCREEN STAGE — ZERO BACKGROUND BOX, ZERO CLIPPING.
 * Four independent real KiPay app screens suspended directly over the open page canvas.
 */
export function HeroFloatingStage() {
  const isDesktop = useIsDesktop();

  if (!isDesktop) {
    return (
      <div className="relative mt-9">
        <div className="-rotate-[1.5deg] overflow-hidden rounded-[20px] bg-white shadow-[0_26px_60px_-18px_rgba(11,31,58,0.26)]">
          <RealPhoto
            id="ui-cafe"
            alt="Màn hình thanh toán VietQR Kiyo Coffee thực tế trên KiPay"
            priority
            sizes="96vw"
            className="block h-auto w-full"
          />
        </div>

        <div className="relative z-10 -mt-5 grid grid-cols-12 items-start gap-3.5 px-1 sm:-mt-10 sm:gap-6">
          <div className="col-span-6 mt-5 -rotate-[2.5deg] overflow-hidden rounded-[18px] bg-white shadow-[0_24px_54px_-14px_rgba(11,31,58,0.28)]">
            <RealPhoto
              id="ui-paid-card"
              alt="Thông báo thanh toán thành công trên KiPay"
              priority
              sizes="48vw"
              className="block h-auto w-full"
            />
          </div>

          <div className="col-span-6 rotate-[3deg] rounded-[26px] bg-[#0B1F3A] p-[6px] shadow-[0_28px_64px_-14px_rgba(11,31,58,0.42)]">
            <div className="overflow-hidden rounded-[20px] bg-white">
              <RealPhoto
                id="ui-cafe-mobile"
                alt="Giao diện thanh toán di động KiPay"
                priority
                sizes="48vw"
                className="block h-auto w-full"
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative mt-11">
      <div className="relative h-[600px] w-full xl:h-[635px]">
        {/* Back-left: KiPay Merchant Dashboard */}
        <div className="absolute top-[6px] left-0 z-10 w-[48%] -rotate-[5.5deg] overflow-hidden rounded-[22px] bg-white shadow-[0_32px_70px_-20px_rgba(11,31,58,0.22),0_4px_16px_-4px_rgba(11,31,58,0.08)] transition-all duration-500 ease-out hover:z-40 hover:-translate-y-2 hover:-rotate-[2deg] hover:scale-[1.02]">
          <RealPhoto
            id="ui-dashboard"
            alt="Bảng tổng quan cửa hàng KiPay hiển thị doanh thu và giao dịch vừa nhận"
            priority
            sizes="48vw"
            className="block h-auto w-full"
          />
        </div>

        {/* Center hero focal: Kiyo Coffee VietQR Checkout */}
        <div className="absolute top-[42px] left-[24%] z-20 w-[51%] -rotate-[2deg] overflow-hidden rounded-[24px] bg-white shadow-[0_44px_96px_-22px_rgba(11,31,58,0.32),0_8px_24px_-6px_rgba(11,31,58,0.12)] transition-all duration-500 ease-out hover:z-40 hover:-translate-y-2 hover:rotate-0 hover:scale-[1.02]">
          <RealPhoto
            id="ui-cafe"
            alt="Màn hình thanh toán VietQR Kiyo Coffee thực tế trên KiPay"
            priority
            sizes="51vw"
            className="block h-auto w-full"
          />
        </div>

        {/* Bottom-left: Green Payment Confirmed Card — 100% unclipped above fold */}
        <div className="absolute bottom-[20px] left-[7%] z-30 w-[24.5%] -rotate-[4deg] overflow-hidden rounded-[22px] bg-white shadow-[0_34px_76px_-18px_rgba(11,31,58,0.28),0_6px_18px_-4px_rgba(11,31,58,0.1)] transition-all duration-500 ease-out hover:z-40 hover:-translate-y-2 hover:rotate-0 hover:scale-[1.03]">
          <RealPhoto
            id="ui-paid-card"
            alt="Thông báo thanh toán thành công 115.000 đ xác nhận tự động trên KiPay"
            priority
            sizes="25vw"
            className="block h-auto w-full"
          />
        </div>

        {/* Right: Deep-Navy Phone Frame with Kiyo Coffee Mobile VietQR — 100% unclipped */}
        <div className="absolute top-[6px] right-[0.5%] z-30 w-[20.5%] rotate-[5.5deg] rounded-[34px] bg-[#0B1F3A] p-[8px] shadow-[0_44px_90px_-18px_rgba(11,31,58,0.44),0_10px_28px_-8px_rgba(11,31,58,0.22)] transition-all duration-500 ease-out hover:z-40 hover:-translate-y-2 hover:rotate-[2deg] hover:scale-[1.02]">
          <div className="overflow-hidden rounded-[26px] bg-white">
            <RealPhoto
              id="ui-cafe-mobile"
              alt="Giao diện thanh toán di động Kiyo Coffee trên điện thoại"
              priority
              sizes="21vw"
              className="block h-auto w-full"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * 2. CHECKOUT METHODS FLOATING STAGE — 3 separate floating screens over espresso brown canvas.
 * Zero outer frame, zero inner background box.
 */
export function CheckoutFloatingStage() {
  const isDesktop = useIsDesktop();

  if (!isDesktop) {
    return (
      <div className="relative mt-10">
        <div className="-rotate-[1.5deg] overflow-hidden rounded-[20px] bg-white shadow-[0_30px_68px_-14px_rgba(0,0,0,0.65)]">
          <RealPhoto
            id="ui-fashion"
            alt="Trang chọn phương thức thanh toán KiPay"
            sizes="96vw"
            className="block h-auto w-full"
          />
        </div>
        <div className="relative z-10 -mt-6 ml-auto w-[68%] rotate-[2.5deg] overflow-hidden rounded-[20px] bg-white shadow-[0_32px_70px_-14px_rgba(0,0,0,0.72)]">
          <RealPhoto
            id="ui-cafe-qr"
            alt="Thẻ mã thanh toán VietQR KiPay"
            sizes="68vw"
            className="block h-auto w-full"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="relative mt-14">
      <div className="relative h-[540px] w-full xl:h-[600px]">
        {/* Custom KiPay dark-canvas geometric accent layer */}
        <svg
          viewBox="0 0 1280 580"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
          fill="none"
        >
          <g fill="#F26522" opacity="0.45">
            {[0, 1, 2, 3].map((r) =>
              [0, 1, 2, 3, 4, 5].map((c) => (
                <circle key={`${r}-${c}`} cx={720 + c * 18 + r * 6} cy={468 + r * 18} r="2.8" />
              )),
            )}
          </g>
          <circle cx="1156" cy="72" r="54" stroke="#1456C6" strokeWidth="3" opacity="0.7" />
          <circle cx="1156" cy="72" r="28" stroke="#F26522" strokeWidth="3" opacity="0.85" />
          <circle cx="54" cy="526" r="10" fill="#F26522" />
        </svg>

        {/* Left: Mộc Linen full payment methods selector */}
        <div className="absolute top-[22px] left-0 z-10 w-[58%] -rotate-[4deg] overflow-hidden rounded-[24px] bg-white shadow-[0_46px_96px_-18px_rgba(0,0,0,0.68)] transition-all duration-500 ease-out hover:z-40 hover:-translate-y-2 hover:-rotate-[1.5deg] hover:scale-[1.02]">
          <RealPhoto
            id="ui-fashion"
            alt="Trang chọn phương thức thanh toán Mộc Linen với VietQR, thẻ quốc tế và ví KiPay"
            sizes="58vw"
            className="block h-auto w-full"
          />
        </div>

        {/* Center-right: Standalone VietQR Vietcombank Card */}
        <div className="absolute top-[4px] right-[15%] z-20 w-[30%] rotate-[3.5deg] overflow-hidden rounded-[24px] bg-white shadow-[0_48px_100px_-18px_rgba(0,0,0,0.72)] transition-all duration-500 ease-out hover:z-40 hover:-translate-y-2 hover:rotate-0 hover:scale-[1.03]">
          <RealPhoto
            id="ui-cafe-qr"
            alt="Thẻ mã thanh toán VietQR Vietcombank rõ nét"
            sizes="30vw"
            className="block h-auto w-full"
          />
        </div>

        {/* Far-right: Angled Mobile Phone showing Bếp Phố MB Bank */}
        <div className="absolute right-0 bottom-[6px] z-30 w-[19%] rotate-[7.5deg] rounded-[34px] bg-[#0B1F3A] p-[8px] shadow-[0_46px_96px_-16px_rgba(0,0,0,0.78)] transition-all duration-500 ease-out hover:z-40 hover:-translate-y-2 hover:rotate-[3deg] hover:scale-[1.03]">
          <div className="overflow-hidden rounded-[26px] bg-white">
            <RealPhoto
              id="ui-restaurant-mobile"
              alt="Màn hình điện thoại thanh toán Bếp Phố MB Bank trên KiPay"
              sizes="20vw"
              className="block h-auto w-full"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * 3. API & DASHBOARD FLOATING STAGE — 3 separate floating screens directly on deep navy #0B1F3A.
 * Zero outer frame, zero inner background box.
 */
export function ApiFloatingStage() {
  const isDesktop = useIsDesktop();

  if (!isDesktop) {
    return (
      <div className="relative mt-10 space-y-4">
        <div className="-rotate-[1deg] overflow-hidden rounded-[18px] bg-white shadow-[0_28px_64px_-14px_rgba(0,0,0,0.6)]">
          <RealPhoto
            id="ui-api"
            alt="Giao diện kết nối API KiPay"
            sizes="96vw"
            className="block h-auto w-full"
          />
        </div>
        <div className="rotate-[1deg] overflow-hidden rounded-[18px] bg-white shadow-[0_28px_64px_-14px_rgba(0,0,0,0.6)]">
          <RealPhoto
            id="ui-dashboard"
            alt="Bảng theo dõi giao dịch cửa hàng KiPay"
            sizes="96vw"
            className="block h-auto w-full"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="relative mt-14">
      <div className="relative h-[570px] w-full xl:h-[630px]">
        {/* Custom KiPay navy-canvas geometric accent layer */}
        <svg
          viewBox="0 0 1280 600"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
          fill="none"
        >
          <path d="M980 20H1164L1142 54H958L980 20Z" fill="#1456C6" opacity="0.48" />
          <path d="M1018 70H1180L1162 98H1000L1018 70Z" fill="#F26522" opacity="0.65" />
          <g fill="#60A5FA" opacity="0.4">
            {[0, 1, 2, 3].map((r) =>
              [0, 1, 2, 3, 4].map((c) => (
                <circle key={`${r}-${c}`} cx={520 + c * 18 + r * 6} cy={518 + r * 18} r="2.8" />
              )),
            )}
          </g>
          <circle cx="1220" cy="112" r="10" fill="#F26522" />
        </svg>

        {/* Top-left: Real KiPay Developer API v1 */}
        <div className="absolute top-[6px] left-0 z-10 w-[55%] -rotate-[3.5deg] overflow-hidden rounded-[22px] bg-white shadow-[0_46px_96px_-18px_rgba(0,0,0,0.62)] transition-all duration-500 ease-out hover:z-40 hover:-translate-y-2 hover:-rotate-[1deg] hover:scale-[1.02]">
          <RealPhoto
            id="ui-api"
            alt="Giao diện thử kết nối API thanh toán thực tế của KiPay"
            sizes="55vw"
            className="block h-auto w-full"
          />
        </div>

        {/* Right-bottom: Real KiPay Merchant Dashboard */}
        <div className="absolute right-0 bottom-[26px] z-20 w-[53%] rotate-[3deg] overflow-hidden rounded-[24px] bg-white shadow-[0_48px_100px_-18px_rgba(0,0,0,0.68)] transition-all duration-500 ease-out hover:z-40 hover:-translate-y-2 hover:rotate-0 hover:scale-[1.02]">
          <RealPhoto
            id="ui-dashboard"
            alt="Bảng tổng quan cửa hàng và giao dịch vừa nhận trên KiPay"
            sizes="53vw"
            className="block h-auto w-full"
          />
        </div>

        {/* Bottom-left: Real Transaction Lookup Bar */}
        <div className="absolute bottom-[6px] left-[4%] z-30 w-[37%] -rotate-[2deg] overflow-hidden rounded-[18px] bg-white p-2.5 shadow-[0_36px_80px_-16px_rgba(0,0,0,0.66)] transition-all duration-500 ease-out hover:z-40 hover:-translate-y-2 hover:rotate-0 hover:scale-[1.03]">
          <RealPhoto
            id="ui-lookup"
            alt="Thanh tra cứu trạng thái giao dịch trực tiếp của KiPay"
            sizes="37vw"
            className="block h-auto w-full rounded-[10px]"
          />
        </div>
      </div>
    </div>
  );
}

/**
 * 4. REAL STORE PHOTO + SEPARATE INDEPENDENT FLOATING KIPAY UI SCREEN(S).
 * The store photograph stays pure & full-bleed while real Retina KiPay UI screens float cleanly
 * on top as separate interactive DOM elements (never cropped or baked into a JPEG).
 */
interface StoreFloatingOverlayProps {
  variant: 'cafe' | 'restaurant' | 'fashion' | 'hotel' | 'ecommerce';
  bgPhoto: PhotoId;
  bgAlt: string;
  bgClassName: string;
  sizes: string;
}

export function StoreFloatingVisual({
  variant,
  bgPhoto,
  bgAlt,
  bgClassName,
  sizes,
}: StoreFloatingOverlayProps) {
  const isDesktop = useIsDesktop();

  return (
    <div className="relative h-full w-full overflow-hidden">
      <RealPhoto
        id={bgPhoto}
        alt={bgAlt}
        sizes={sizes}
        className={`${bgClassName} transition-transform duration-700 group-hover:scale-[1.03]`}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/85 via-[#0B1F3A]/15 to-transparent"
      />

      {variant === 'cafe' && (
        <>
          {isDesktop && (
            <div className="pointer-events-none absolute right-[28%] bottom-[10%] z-10 w-[23%] -rotate-[4deg] overflow-hidden rounded-[20px] bg-white shadow-[0_32px_70px_-14px_rgba(0,0,0,0.58)] transition-transform duration-500 group-hover:-translate-y-2 group-hover:-rotate-[2deg]">
              <RealPhoto
                id="ui-paid-card"
                alt="Xác nhận thanh toán thành công Kiyo Coffee 115.000 đ"
                sizes="24vw"
                className="block h-auto w-full"
              />
            </div>
          )}
          <div className="pointer-events-none absolute top-[6%] right-[4%] z-20 w-[34%] rotate-[4.5deg] rounded-[26px] bg-[#0B1F3A] p-[6px] shadow-[0_38px_84px_-14px_rgba(0,0,0,0.68)] transition-transform duration-500 group-hover:-translate-y-2 group-hover:rotate-[2deg] sm:w-[23%] sm:rounded-[34px] sm:p-[8px]">
            <div className="overflow-hidden rounded-[20px] bg-white sm:rounded-[26px]">
              <RealPhoto
                id="ui-cafe-mobile"
                alt="Màn hình điện thoại thanh toán Kiyo Coffee"
                sizes="24vw"
                className="block h-auto w-full"
              />
            </div>
          </div>
        </>
      )}

      {variant === 'restaurant' && (
        <div className="pointer-events-none absolute top-[8%] right-[4%] z-20 w-[56%] rotate-[3deg] overflow-hidden rounded-[18px] bg-white shadow-[0_34px_76px_-14px_rgba(0,0,0,0.68)] transition-transform duration-500 group-hover:-translate-y-2 group-hover:rotate-[1deg] sm:w-[54%] sm:rounded-[20px]">
          <RealPhoto
            id="ui-restaurant"
            alt="Trang thanh toán Bếp Phố 680.000 đ qua MB Bank VietQR"
            sizes="32vw"
            className="block h-auto w-full"
          />
        </div>
      )}

      {variant === 'fashion' && (
        <div className="pointer-events-none absolute top-[9%] right-[4%] z-20 w-[56%] -rotate-[3deg] overflow-hidden rounded-[18px] bg-white shadow-[0_34px_76px_-14px_rgba(0,0,0,0.66)] transition-transform duration-500 group-hover:-translate-y-2 group-hover:-rotate-[1deg] sm:w-[54%] sm:rounded-[20px]">
          <RealPhoto
            id="ui-fashion"
            alt="Trang chọn phương thức thanh toán Mộc Linen 490.000 đ"
            sizes="32vw"
            className="block h-auto w-full"
          />
        </div>
      )}

      {variant === 'hotel' && (
        <div className="pointer-events-none absolute top-[8%] right-[4%] z-20 w-[62%] rotate-[3deg] overflow-hidden rounded-[16px] bg-white shadow-[0_34px_76px_-14px_rgba(0,0,0,0.66)] transition-transform duration-500 group-hover:-translate-y-2 group-hover:rotate-[1deg] sm:w-[60%] sm:rounded-[18px]">
          <RealPhoto
            id="ui-hotel"
            alt="Trang đặt cọc Làng Biển Resort 1.500.000 đ qua BIDV VietQR"
            sizes="30vw"
            className="block h-auto w-full"
          />
        </div>
      )}

      {variant === 'ecommerce' && (
        <div className="pointer-events-none absolute top-[8%] right-[4%] z-20 w-[54%] -rotate-[3deg] overflow-hidden rounded-[18px] bg-white shadow-[0_34px_76px_-14px_rgba(0,0,0,0.68)] transition-transform duration-500 group-hover:-translate-y-2 group-hover:-rotate-[1deg] sm:w-[52%] sm:rounded-[20px]">
          <RealPhoto
            id="ui-ecommerce"
            alt="Trang thanh toán đơn giao nhanh Kiyo Mart 320.000 đ qua Techcombank"
            sizes="34vw"
            className="block h-auto w-full"
          />
        </div>
      )}
    </div>
  );
}
