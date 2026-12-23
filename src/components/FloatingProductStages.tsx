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
 * 1. INTERACTIVE ESPRESSO-BROWN PAYMENT METHODS STAGE — STRAIGHT, UNOBSTRUCTED, ZERO CROOKED OVERLAP.
 * Visitors click between 4 real KiPay checkout views on the left while viewing the full crisp screen on the right.
 */
interface CheckoutView {
  id: string;
  label: string;
  desc: string;
  photo: PhotoId;
  alt: string;
  badgeLogo?: string;
}

const CHECKOUT_VIEWS: CheckoutView[] = [
  {
    id: 'methods',
    label: 'Chọn cách thanh toán',
    desc: 'VietQR, thẻ quốc tế, ví và thẻ nội địa gọn trên một trang',
    photo: 'ui-fashion',
    alt: 'Trang chọn phương thức thanh toán Mộc Linen trên KiPay',
  },
  {
    id: 'cafe-qr',
    label: 'Quét mã VietQR tức thì',
    desc: 'Điền sẵn số tiền và nội dung chuyển khoản về Vietcombank',
    photo: 'ui-cafe',
    alt: 'Trang mã thanh toán VietQR Kiyo Coffee trên KiPay',
  },
  {
    id: 'restaurant',
    label: 'Hóa đơn theo từng bàn',
    desc: 'Tách riêng từng bàn ăn, chuyển thẳng về tài khoản MB Bank',
    photo: 'ui-restaurant',
    alt: 'Trang thanh toán Bếp Phố MB Bank trên KiPay',
  },
  {
    id: 'hotel',
    label: 'Thu cọc đặt phòng',
    desc: 'Gắn sẵn mã đặt chỗ giúp lễ tân đối chiếu trong vài giây',
    photo: 'ui-hotel',
    alt: 'Trang đặt cọc Làng Biển Resort BIDV trên KiPay',
  },
];

export function CheckoutFloatingStage() {
  const [activeId, setActiveId] = useState<string>(CHECKOUT_VIEWS[0].id);
  const current = CHECKOUT_VIEWS.find((v) => v.id === activeId) ?? CHECKOUT_VIEWS[0];

  return (
    <div className="mt-10 grid items-center gap-8 lg:mt-14 lg:grid-cols-12">
      {/* Left 4 cols: Interactive Clean Scenario Tabs */}
      <div className="space-y-2.5 lg:col-span-4">
        {CHECKOUT_VIEWS.map((view) => {
          const active = view.id === current.id;
          return (
            <button
              key={view.id}
              type="button"
              onClick={() => setActiveId(view.id)}
              className={`block w-full cursor-pointer rounded-[22px] p-5 text-left transition-all ${
                active
                  ? 'bg-white text-[#0B1F3A] shadow-[0_20px_50px_-14px_rgba(0,0,0,0.5)]'
                  : 'bg-white/[0.06] text-white/85 hover:bg-white/[0.12]'
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <p className={`text-base font-bold ${active ? 'text-[#0B1F3A]' : 'text-white'}`}>
                  {view.label}
                </p>
                <span
                  aria-hidden="true"
                  className={`h-2.5 w-2.5 shrink-0 rounded-full ${
                    active ? 'bg-[#F26522]' : 'bg-white/25'
                  }`}
                />
              </div>
              <p className={`mt-1.5 text-xs leading-relaxed ${active ? 'text-[#4A5568]' : 'text-white/65'}`}>
                {view.desc}
              </p>
            </button>
          );
        })}
      </div>

      {/* Right 8 cols: Full, Straight, Unobstructed Real KiPay Screen in Refined Glass Bezel */}
      <div className="relative lg:col-span-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-4 -right-4 hidden h-24 w-48 -skew-x-[18deg] rounded-[16px] bg-[#F26522]/85 sm:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-4 -left-4 hidden h-20 w-44 -skew-x-[18deg] rounded-[16px] bg-[#1456C6]/75 sm:block"
        />

        <div className="relative z-10 overflow-hidden rounded-[26px] bg-white/[0.08] p-2.5 ring-1 ring-white/15 backdrop-blur-md shadow-[0_46px_100px_-20px_rgba(0,0,0,0.75)] sm:p-3.5">
          <div className="overflow-hidden rounded-[18px] bg-white">
            <RealPhoto
              id={current.photo}
              alt={current.alt}
              sizes="(max-width: 1024px) 96vw, 62vw"
              className="block h-auto w-full"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * 2. INTERACTIVE DEEP-NAVY API & MERCHANT CONSOLE — 100% STRAIGHT, FULL-WIDTH, ZERO OVERLAP.
 * Replaces crooked overlapping screens that sliced numbers off.
 */
interface DevView {
  id: string;
  label: string;
  photo: PhotoId;
  alt: string;
}

const DEV_VIEWS: DevView[] = [
  {
    id: 'api',
    label: 'Thử gọi API trực tiếp',
    photo: 'ui-api',
    alt: 'Giao diện thử kết nối API v1 thực tế của KiPay',
  },
  {
    id: 'dashboard',
    label: 'Bảng theo dõi cửa hàng',
    photo: 'ui-dashboard',
    alt: 'Bảng tổng quan doanh thu và giao dịch vừa nhận trên KiPay',
  },
  {
    id: 'ecommerce',
    label: 'Trang thu tiền đơn hàng',
    photo: 'ui-ecommerce',
    alt: 'Trang thanh toán đơn hàng giao nhanh Kiyo Mart trên KiPay',
  },
];

export function ApiFloatingStage() {
  const [activeId, setActiveId] = useState<string>(DEV_VIEWS[0].id);
  const current = DEV_VIEWS.find((v) => v.id === activeId) ?? DEV_VIEWS[0];

  return (
    <div className="mt-10 lg:mt-12">
      {/* Crisp Interactive Tab Bar */}
      <div className="flex flex-wrap items-center gap-2.5">
        {DEV_VIEWS.map((tab) => {
          const active = tab.id === current.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveId(tab.id)}
              className={`cursor-pointer rounded-full px-5 py-2.5 text-xs font-semibold transition-all sm:text-sm ${
                active
                  ? 'bg-[#1456C6] text-white shadow-[0_10px_28px_-6px_rgba(20,86,198,0.6)]'
                  : 'bg-white/10 text-white/80 hover:bg-white/18 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Full Straight Unobstructed Display Frame with KiPay Slant Accent */}
      <div className="relative mt-7">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-4 right-8 hidden h-20 w-52 -skew-x-[18deg] rounded-[16px] bg-[#1456C6]/75 sm:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-4 left-8 hidden h-16 w-44 -skew-x-[18deg] rounded-[14px] bg-[#F26522]/80 sm:block"
        />

        <div className="relative z-10 overflow-hidden rounded-[26px] bg-white/[0.07] p-2.5 ring-1 ring-white/15 backdrop-blur-md shadow-[0_48px_100px_-20px_rgba(0,0,0,0.68)] sm:p-4">
          <div className="overflow-hidden rounded-[18px] bg-white">
            <RealPhoto
              id={current.photo}
              alt={current.alt}
              sizes="(max-width: 1380px) 96vw, 1300px"
              className="block h-auto w-full"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * 3. REAL STORE PHOTO + SEPARATE INDEPENDENT FLOATING KIPAY UI SCREEN(S).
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
            <div className="pointer-events-none absolute right-[28%] bottom-[10%] z-10 w-[23%] overflow-hidden rounded-[20px] bg-white shadow-[0_32px_70px_-14px_rgba(0,0,0,0.58)] transition-transform duration-500 group-hover:-translate-y-2">
              <RealPhoto
                id="ui-paid-card"
                alt="Xác nhận thanh toán thành công Kiyo Coffee 115.000 đ"
                sizes="24vw"
                className="block h-auto w-full"
              />
            </div>
          )}
          <div className="pointer-events-none absolute top-[6%] right-[4%] z-20 w-[34%] rounded-[26px] bg-[#0B1F3A] p-[6px] shadow-[0_38px_84px_-14px_rgba(0,0,0,0.68)] transition-transform duration-500 group-hover:-translate-y-2 sm:w-[23%] sm:rounded-[34px] sm:p-[8px]">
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
        <div className="pointer-events-none absolute top-[8%] right-[4%] z-20 w-[56%] overflow-hidden rounded-[18px] bg-white shadow-[0_34px_76px_-14px_rgba(0,0,0,0.68)] transition-transform duration-500 group-hover:-translate-y-2 sm:w-[54%] sm:rounded-[20px]">
          <RealPhoto
            id="ui-restaurant"
            alt="Trang thanh toán Bếp Phố 680.000 đ qua MB Bank VietQR"
            sizes="32vw"
            className="block h-auto w-full"
          />
        </div>
      )}

      {variant === 'fashion' && (
        <div className="pointer-events-none absolute top-[9%] right-[4%] z-20 w-[56%] overflow-hidden rounded-[18px] bg-white shadow-[0_34px_76px_-14px_rgba(0,0,0,0.66)] transition-transform duration-500 group-hover:-translate-y-2 sm:w-[54%] sm:rounded-[20px]">
          <RealPhoto
            id="ui-fashion"
            alt="Trang chọn phương thức thanh toán Mộc Linen 490.000 đ"
            sizes="32vw"
            className="block h-auto w-full"
          />
        </div>
      )}

      {variant === 'hotel' && (
        <div className="pointer-events-none absolute top-[8%] right-[4%] z-20 w-[62%] overflow-hidden rounded-[16px] bg-white shadow-[0_34px_76px_-14px_rgba(0,0,0,0.66)] transition-transform duration-500 group-hover:-translate-y-2 sm:w-[60%] sm:rounded-[18px]">
          <RealPhoto
            id="ui-hotel"
            alt="Trang đặt cọc Làng Biển Resort 1.500.000 đ qua BIDV VietQR"
            sizes="30vw"
            className="block h-auto w-full"
          />
        </div>
      )}

      {variant === 'ecommerce' && (
        <div className="pointer-events-none absolute top-[8%] right-[4%] z-20 w-[54%] overflow-hidden rounded-[18px] bg-white shadow-[0_34px_76px_-14px_rgba(0,0,0,0.68)] transition-transform duration-500 group-hover:-translate-y-2 sm:w-[52%] sm:rounded-[20px]">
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
