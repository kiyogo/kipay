import { useEffect, useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { RealPhoto, type PhotoId } from './RealPhoto';
import '../kipay-original/styles/design-system.css';
import { I18nProvider } from '../kipay-original/lib/i18n';
import { CheckoutPage as OriginalKiPayCheckout } from '../kipay-original/pages/CheckoutPage';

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
 * 1. LIVE CLICKABLE KIPAY CHECKOUT SHOWCASE — VISITORS CLICK DIRECTLY INTO EVERY PAYMENT METHOD
 * (VietQR, Thẻ Visa/Mastercard/JCB, Ví KIPAY, Thẻ cào) AND SWITCH REAL STORES LIVE!
 */
interface DemoStore {
  id: string;
  label: string;
  initial: string;
  badgeBg: string;
  bannerPhoto: PhotoId;
  amount: number;
  amountText: string;
  orderId: string;
  content: string;
  transferNote: string;
  bankBin: string;
  bankShort: string;
  bankLogo: string;
  accountName: string;
  accountNumber: string;
}

const DEMO_STORES: DemoStore[] = [
  {
    id: 'fashion',
    label: 'Mộc Linen',
    initial: 'ML',
    badgeBg: '#1456C6',
    bannerPhoto: 'photo-fashion',
    amount: 490000,
    amountText: '490.000 đ',
    orderId: 'ML_2409',
    content: 'Áo sơ mi linen trắng, Size M',
    transferNote: 'KPML2409',
    bankBin: '970407',
    bankShort: 'Techcombank',
    bankLogo: '/logos/banks-opt/tcb.webp',
    accountName: 'MOC LINEN STUDIO',
    accountNumber: '19036888999',
  },
  {
    id: 'cafe',
    label: 'Kiyo Coffee',
    initial: 'KC',
    badgeBg: '#8B4513',
    bannerPhoto: 'photo-saigon-cafe',
    amount: 115000,
    amountText: '115.000 đ',
    orderId: 'CF04_118',
    content: '2 Cà phê sữa đá, 1 Trà đào cam sả',
    transferNote: 'KPCF04118',
    bankBin: '970436',
    bankShort: 'Vietcombank',
    bankLogo: '/logos/banks-opt/vcb.webp',
    accountName: 'KIYO COFFEE SAIGON',
    accountNumber: '1017588888',
  },
  {
    id: 'restaurant',
    label: 'Bếp Phố',
    initial: 'BP',
    badgeBg: '#B45309',
    bannerPhoto: 'photo-restaurant',
    amount: 680000,
    amountText: '680.000 đ',
    orderId: 'BAN12_809',
    content: 'Hóa đơn bữa tối Bàn 12, 4 món chính',
    transferNote: 'KPBAN12809',
    bankBin: '970422',
    bankShort: 'MB Bank',
    bankLogo: '/logos/banks-opt/mb.webp',
    accountName: 'NHA HANG BEP PHO',
    accountNumber: '8866247999',
  },
  {
    id: 'hotel',
    label: 'Làng Biển Resort',
    initial: 'LB',
    badgeBg: '#0E7490',
    bannerPhoto: 'photo-hotel',
    amount: 1500000,
    amountText: '1.500.000 đ',
    orderId: 'BK_302',
    content: 'Đặt cọc Phòng hướng biển 2 đêm, P302',
    transferNote: 'KPBK302',
    bankBin: '970418',
    bankShort: 'BIDV',
    bankLogo: '/logos/banks-opt/bidv.webp',
    accountName: 'LANG BIEN RESORT',
    accountNumber: '3141000888999',
  },
];

export function CheckoutFloatingStage() {
  const [storeId, setStoreId] = useState<string>(DEMO_STORES[0].id);
  const store = DEMO_STORES.find((s) => s.id === storeId) ?? DEMO_STORES[0];

  return (
    <div className="mt-10 grid items-start gap-8 lg:mt-12 lg:grid-cols-12">
      <div className="grid grid-cols-2 gap-2.5 lg:col-span-3 lg:grid-cols-1">
        {DEMO_STORES.map((s) => {
          const active = s.id === store.id;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => setStoreId(s.id)}
              className={`flex cursor-pointer items-center justify-between gap-3 rounded-[6px] px-5 py-4 text-left transition-colors ${
                active
                  ? "bg-white text-[#0B1F3A]"
                  : "bg-white/[0.06] text-white/85 hover:bg-white/[0.13]"
              }`}
            >
              <div>
                <p className={`text-sm font-bold sm:text-base ${active ? "text-[#0B1F3A]" : "text-white"}`}>
                  {s.label}
                </p>
                <p className={`mt-0.5 font-mono text-xs ${active ? "text-[#1456C6]" : "text-white/60"}`}>
                  {s.amountText}
                </p>
              </div>
              <ChevronRight className={`h-4 w-4 shrink-0 ${active ? "text-[#F26522]" : "text-white/40"}`} />
            </button>
          );
        })}
      </div>

      {/* Right 9 cols: EXACT original KiPay CheckoutPage source code */}
      <div className="relative min-w-0 lg:col-span-9">
        <div className="kp-original-host overflow-hidden rounded-[6px] bg-white">
          <I18nProvider>
            <OriginalKiPayCheckout key={store.id} demoToken={`demo-${store.id}`} />
          </I18nProvider>
        </div>
      </div>
    </div>
  );
}

/**
 * 2. INTERACTIVE DEEP-NAVY API, MERCHANT CONSOLE — 100% STRAIGHT, ZERO OVERLAP.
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
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2.5">
          {DEV_VIEWS.map((tab) => {
            const active = tab.id === current.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveId(tab.id)}
                className={`cursor-pointer rounded-[6px] px-5 py-2.5 text-xs font-semibold transition-colors sm:text-sm ${
                  active
                    ? 'bg-[#1456C6] text-white'
                    : 'bg-white/10 text-white/80 hover:bg-white/20 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="hidden flex-wrap items-center gap-3 font-mono text-[11px] text-white/65 lg:flex">
          <span className="rounded-[6px] bg-white/10 px-2.5 py-1 text-[#93C5FD]">REST JSON</span>
          <span className="rounded-[6px] bg-white/10 px-2.5 py-1 text-[#FDBA74]">HMAC-SHA256</span>
          <span className="rounded-[6px] bg-white/10 px-2.5 py-1 text-white/85">Webhook</span>
        </div>
      </div>

      <div className="relative mt-7">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-4 right-8 hidden h-20 w-52 -skew-x-[18deg] rounded-[6px] bg-[#1456C6]/75 sm:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-4 left-8 hidden h-16 w-44 -skew-x-[18deg] rounded-[6px] bg-[#F26522]/80 sm:block"
        />

        <div className="kipay-glass-rim relative z-10 overflow-hidden rounded-[6px] p-2.5 sm:p-4">
          <div key={current.id} className="animate-stage-swap overflow-hidden rounded-[6px] bg-white">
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
        className={bgClassName}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/85 via-[#0B1F3A]/15 to-transparent"
      />

      {variant === 'cafe' && (
        <>
          {isDesktop && (
            <div className="pointer-events-none absolute right-[28%] bottom-[10%] z-10 w-[23%] overflow-hidden rounded-[18px] bg-white">
              <RealPhoto
                id="ui-paid-card"
                alt="Xác nhận thanh toán thành công Kiyo Coffee 115.000 đ"
                sizes="24vw"
                className="block h-auto w-full"
              />
            </div>
          )}
          <div className="pointer-events-none absolute top-[6%] right-[4%] z-20 w-[34%] rounded-[26px] bg-[#0B1F3A] p-[4px] sm:w-[23%] sm:rounded-[30px] sm:p-[5px]">
            <div className="overflow-hidden rounded-[22px] bg-white sm:rounded-[25px]">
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
        <div className="pointer-events-none absolute top-[8%] right-[4%] z-20 w-[56%] overflow-hidden rounded-[16px] bg-white sm:w-[54%] sm:rounded-[18px]">
          <RealPhoto
            id="ui-restaurant"
            alt="Trang thanh toán Bếp Phố 680.000 đ qua MB Bank VietQR"
            sizes="32vw"
            className="block h-auto w-full"
          />
        </div>
      )}

      {variant === 'fashion' && (
        <div className="pointer-events-none absolute top-[9%] right-[4%] z-20 w-[56%] overflow-hidden rounded-[16px] bg-white sm:w-[54%] sm:rounded-[18px]">
          <RealPhoto
            id="ui-fashion"
            alt="Trang chọn phương thức thanh toán Mộc Linen 490.000 đ"
            sizes="32vw"
            className="block h-auto w-full"
          />
        </div>
      )}

      {variant === 'hotel' && (
        <div className="pointer-events-none absolute top-[8%] right-[4%] z-20 w-[62%] overflow-hidden rounded-[16px] bg-white sm:w-[60%] sm:rounded-[18px]">
          <RealPhoto
            id="ui-hotel"
            alt="Trang đặt cọc Làng Biển Resort 1.500.000 đ qua BIDV VietQR"
            sizes="30vw"
            className="block h-auto w-full"
          />
        </div>
      )}

      {variant === 'ecommerce' && (
        <div className="pointer-events-none absolute top-[8%] right-[4%] z-20 w-[54%] overflow-hidden rounded-[16px] bg-white sm:w-[52%] sm:rounded-[18px]">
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
