import { useEffect, useState } from 'react';
import { ArrowLeft, Check, ChevronRight, Copy, CreditCard, Smartphone, Wallet } from 'lucide-react';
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

type CheckoutStep = 'select' | 'vietqr' | 'card' | 'wallet' | 'scratch' | 'napas' | 'paid';

export function CheckoutFloatingStage() {
  const [storeId, setStoreId] = useState<string>(DEMO_STORES[0].id);
  const [step, setStep] = useState<CheckoutStep>('select');
  const [paidVia, setPaidVia] = useState<string>('Chuyển khoản VietQR');
  const [copied, setCopied] = useState(false);
  const [copiedAcc, setCopiedAcc] = useState(false);
  const [telco, setTelco] = useState<'Viettel' | 'VinaPhone' | 'MobiFone'>('Viettel');
  const [napasBank, setNapasBank] = useState<string>('Vietcombank');
  const [walletBalance, setWalletBalance] = useState<number>(500000);
  const [secondsLeft, setSecondsLeft] = useState<number>(14 * 60 + 55);

  useEffect(() => {
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 1 ? prev - 1 : 14 * 60 + 55));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const ss = String(secondsLeft % 60).padStart(2, '0');
  const formattedWallet = `${walletBalance.toLocaleString('vi-VN')} đ`;

  const store = DEMO_STORES.find((s) => s.id === storeId) ?? DEMO_STORES[0];
  const qrSrc = `https://img.vietqr.io/image/${store.bankBin}-0000000000-compact2.png?amount=${store.amount}&addInfo=${encodeURIComponent(store.transferNote)}&accountName=${encodeURIComponent(store.accountName)}`;

  const switchStore = (id: string) => {
    setStoreId(id);
    setStep('select');
    setCopied(false);
    setSecondsLeft(14 * 60 + 55);
  };

  const copyNote = () => {
    navigator.clipboard?.writeText(store.transferNote).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  const copyAccount = () => {
    navigator.clipboard?.writeText(store.accountNumber).catch(() => {});
    setCopiedAcc(true);
    window.setTimeout(() => setCopiedAcc(false), 1600);
  };

  const completeDemo = (via: string, deductWallet = false) => {
    setPaidVia(via);
    if (deductWallet) {
      setWalletBalance((prev) => (prev >= store.amount ? prev - store.amount : 500000));
    }
    setStep('paid');
  };

  return (
    <div className="mt-10 grid items-start gap-8 lg:mt-12 lg:grid-cols-12">
      {/* Left 3 cols: Original Dark Espresso Tabs */}
      <div className="grid grid-cols-2 gap-2.5 lg:col-span-3 lg:grid-cols-1">
        {DEMO_STORES.map((s) => {
          const active = s.id === store.id;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => switchStore(s.id)}
              className={`flex cursor-pointer items-center justify-between gap-3 rounded-[6px] px-5 py-4 text-left transition-colors ${
                active
                  ? 'bg-white text-[#0B1F3A]'
                  : 'bg-white/[0.06] text-white/85 hover:bg-white/[0.13]'
              }`}
            >
              <div>
                <p className={`text-sm font-bold transition-colors sm:text-base ${active ? 'text-[#0B1F3A]' : 'text-white'}`}>
                  {s.label}
                </p>
                <p className={`mt-0.5 font-mono text-xs transition-colors ${active ? 'text-[#1456C6]' : 'text-white/60'}`}>
                  {s.amountText}
                </p>
              </div>
              <span
                aria-hidden="true"
                className={`h-2.5 w-2.5 shrink-0 rounded-full transition-colors ${
                  active ? 'bg-[#F26522]' : 'bg-white/25'
                }`}
              />
            </button>
          );
        })}
      </div>

      {/* Right 9 cols: LIVE 100% CLICKABLE KIPAY CHECKOUT IN ORIGINAL DARK GLASS BEZEL */}
      <div className="relative lg:col-span-9">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-4 -right-4 hidden h-24 w-48 -skew-x-[18deg] rounded-[6px] bg-[#F26522]/85 sm:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-4 -left-4 hidden h-20 w-44 -skew-x-[18deg] rounded-[6px] bg-[#1456C6]/75 sm:block"
        />

        <div className="kipay-glass-rim relative z-10 overflow-hidden rounded-[6px] p-2.5 sm:p-3.5">
          <div className="overflow-hidden rounded-[6px] bg-[#F4F6FA] text-[#0B1F3A]">
          {/* Authentic KiPay Checkout Header */}
          <div className="flex items-center justify-between bg-white px-5 py-3.5 sm:px-7">
            <div className="flex items-center gap-3">
              <img src="/logos/kipay-logo.svg" alt="KiPay" width={88} height={26} className="h-6 w-auto" />
              <span
                className={`hidden items-center gap-1.5 rounded-[6px] px-2 py-0.5 font-mono text-[11px] font-semibold sm:inline-flex ${
                  step === 'paid'
                    ? 'bg-[#EAFAF3] text-[#0A6847]'
                    : 'bg-[#FFF4EB] text-[#C84B11]'
                }`}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${step === 'paid' ? 'bg-[#0A6847]' : 'bg-[#F26522]'}`} />
                {step === 'paid' ? 'Đã xác nhận' : 'Chờ thanh toán'}
              </span>
            </div>
            <div className="flex items-center gap-2">
              {walletBalance < 500000 && (
                <button
                  type="button"
                  onClick={() => setWalletBalance(500000)}
                  className="cursor-pointer rounded-[6px] bg-[#FFF0E6] px-2.5 py-1.5 text-[11px] font-semibold text-[#C84B11] transition-colors hover:bg-[#FFE0CA]"
                >
                  Nạp lại mẫu
                </button>
              )}
              <span className="inline-flex items-center gap-1.5 rounded-[6px] bg-[#F1F5FB] px-3 py-1.5 font-mono text-xs font-bold text-[#0B1F3A] transition-all duration-400">
                <Wallet className="h-3.5 w-3.5 text-[#1456C6]" />
                {formattedWallet}
              </span>
              <span
                aria-label="Tiếng Việt"
                className="inline-flex h-7 w-9 items-center justify-center rounded-[6px] bg-[#F1F5FB]"
              >
                <svg viewBox="0 0 24 16" className="h-3.5 w-5 rounded-[2px]" aria-hidden="true">
                  <rect width="24" height="16" fill="#DA251D" />
                  <polygon
                    points="12,3 13.3,7 17.5,7 14.1,9.5 15.4,13.5 12,11 8.6,13.5 9.9,9.5 6.5,7 10.7,7"
                    fill="#FFFF00"
                  />
                </svg>
              </span>
            </div>
          </div>

          {/* Live 2-Column Checkout Body */}
          <div className="grid gap-6 p-5 sm:p-7 md:grid-cols-12">
            {/* Order Summary Column */}
            <div className="overflow-hidden rounded-[6px] bg-white md:col-span-5">
              <div className="relative h-28 overflow-hidden">
                <RealPhoto
                  id={store.bannerPhoto}
                  alt={store.label}
                  sizes="360px"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/75 via-[#0B1F3A]/20 to-transparent" />
                <div className="absolute right-4 bottom-3 left-4 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span
                      style={{ backgroundColor: store.badgeBg }}
                      className="flex h-9 w-9 items-center justify-center rounded-[6px] text-xs font-extrabold text-white"
                    >
                      {store.initial}
                    </span>
                    <span className="text-sm font-extrabold text-white">{store.label}</span>
                  </div>
                  <span className="rounded-[6px] bg-[#0B1F3A]/60 px-2 py-1 font-mono text-xs font-bold text-white tabular-nums">
                    {mm}:{ss}
                  </span>
                </div>
              </div>

              <div className="space-y-3.5 p-5 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-[#64748B]">Giá trị đơn hàng</span>
                  <span className="font-semibold text-[#0B1F3A]">{store.amountText}</span>
                </div>
                <div className="flex items-baseline justify-between">
                  <span className="text-[#64748B]">Số tiền thanh toán</span>
                  <strong className="text-lg font-extrabold text-[#0B1F3A]">{store.amountText}</strong>
                </div>
                <div className="pt-1">
                  <p className="text-xs text-[#64748B]">Mã giao dịch</p>
                  <p className="mt-0.5 font-mono text-sm font-bold text-[#0B1F3A]">{store.orderId}</p>
                </div>
                <div>
                  <p className="text-xs text-[#64748B]">Nội dung</p>
                  <p className="mt-0.5 text-sm font-semibold text-[#0B1F3A]">{store.content}</p>
                </div>
                <div>
                  <p className="text-xs text-[#64748B]">Nội dung chuyển khoản</p>
                  <div className="mt-1 flex items-center gap-2">
                    <span className="font-mono text-sm font-bold text-[#1456C6]">{store.transferNote}</span>
                    <button
                      type="button"
                      onClick={copyNote}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-[6px] bg-[#F1F5FB] px-2 py-1 text-[11px] font-semibold text-[#1456C6] hover:bg-[#1456C6] hover:text-white"
                    >
                      {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                      {copied ? 'Đã chép' : 'Chép'}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Right Action Sheet */}
            <div key={`${store.id}-${step}`} className="animate-step-in md:col-span-7">
              {step === 'select' && (
                <div className="space-y-2.5">
                  <button
                    type="button"
                    onClick={() => setStep('vietqr')}
                    className="group flex w-full cursor-pointer items-center justify-between rounded-[6px] bg-white px-5 py-4 text-left transition-colors hover:bg-[#EDF3FF]"
                  >
                    <div className="flex items-center gap-4">
                      <img src="/logos/vietqr-official.svg" alt="VietQR" width={54} height={22} className="h-6 w-12 object-contain" />
                      <span className="text-[15px] font-bold text-[#0B1F3A]">Chuyển khoản VietQR</span>
                    </div>
                    <ChevronRight className="h-4 w-4 text-[#94A3B8] transition-colors group-hover:text-[#1456C6]" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setStep('card')}
                    className="group flex w-full cursor-pointer items-center justify-between rounded-[6px] bg-white px-5 py-4 text-left transition-colors hover:bg-[#EDF3FF]"
                  >
                    <div className="flex items-center gap-4">
                      <span className="flex h-10 w-12 items-center justify-center rounded-[6px] bg-[#EDF4FF] text-[#1456C6]">
                        <CreditCard className="h-5 w-5" />
                      </span>
                      <span className="text-[15px] font-bold text-[#0B1F3A]">Thẻ Visa, Mastercard, JCB</span>
                    </div>
                    <ChevronRight className="h-4 w-4 text-[#94A3B8] transition-colors group-hover:text-[#1456C6]" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setStep('wallet')}
                    className="group flex w-full cursor-pointer items-center justify-between rounded-[6px] bg-white px-5 py-4 text-left transition-colors hover:bg-[#EDF3FF]"
                  >
                    <div className="flex items-center gap-4">
                      <span className="flex h-10 w-12 items-center justify-center rounded-[6px] bg-[#1456C6] text-white">
                        <Wallet className="h-5 w-5" />
                      </span>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[15px] font-bold text-[#0B1F3A]">Ví KIPAY</span>
                        <span className="rounded-[6px] bg-[#EAFAF3] px-2.5 py-0.5 font-mono text-xs font-bold text-[#0A6847]">
                          {formattedWallet}
                        </span>
                      </div>
                    </div>
                    <ChevronRight className="h-4 w-4 text-[#94A3B8] transition-colors group-hover:text-[#1456C6]" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setStep('scratch')}
                    className="group flex w-full cursor-pointer items-center justify-between rounded-[6px] bg-white px-5 py-4 text-left transition-colors hover:bg-[#EDF3FF]"
                  >
                    <div className="flex items-center gap-4">
                      <span className="flex h-10 w-12 items-center justify-center rounded-[6px] bg-[#FFF3EC] text-[#F26522]">
                        <Smartphone className="h-5 w-5" />
                      </span>
                      <span className="text-[15px] font-bold text-[#0B1F3A]">Thẻ cào điện thoại</span>
                    </div>
                    <ChevronRight className="h-4 w-4 text-[#94A3B8] transition-colors group-hover:text-[#1456C6]" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setStep('napas')}
                    className="group flex w-full cursor-pointer items-center justify-between rounded-[6px] bg-white px-5 py-4 text-left transition-colors hover:bg-[#EDF3FF]"
                  >
                    <div className="flex items-center gap-4">
                      <img src="/logos/napas247-official.svg" alt="NAPAS" width={54} height={16} className="h-4 w-12 object-contain" />
                      <span className="text-[15px] font-bold text-[#0B1F3A]">Thẻ ATM nội địa NAPAS</span>
                    </div>
                    <ChevronRight className="h-4 w-4 text-[#94A3B8] transition-colors group-hover:text-[#1456C6]" />
                  </button>
                </div>
              )}

              {step === 'vietqr' && (
                <div className="rounded-[6px] bg-white p-5 text-center">
                  <div className="flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setStep('select')}
                      className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-[#4A5568] hover:text-[#1456C6]"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" />
                      Chọn cách khác
                    </button>
                    <img src={store.bankLogo} alt={store.bankShort} width={64} height={22} className="h-5 w-auto object-contain" />
                  </div>

                  <div className="mx-auto mt-4 w-48 overflow-hidden rounded-[6px] bg-[#F7F9FC] p-2">
                    <img
                      src={qrSrc}
                      alt={`Mã VietQR ${store.label}`}
                      width={540}
                      height={640}
                      className="h-auto w-full rounded-[6px]"
                    />
                  </div>
                  <p className="mt-3 text-sm font-bold text-[#0B1F3A]">{store.accountName}</p>
                  <div className="mt-1 flex items-center justify-center gap-2">
                    <p className="font-mono text-xs text-[#64748B]">{store.bankShort} {store.accountNumber}</p>
                    <button
                      type="button"
                      onClick={copyAccount}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-[6px] bg-[#F1F5FB] px-2 py-0.5 text-[11px] font-semibold text-[#1456C6] hover:bg-[#1456C6] hover:text-white"
                    >
                      {copiedAcc ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                      {copiedAcc ? 'Đã chép' : 'Chép STK'}
                    </button>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center justify-center gap-3 opacity-80">
                    <img src="/logos/banks-opt/vcb.webp" alt="VCB" width={42} height={14} className="h-3.5 w-auto object-contain" />
                    <img src="/logos/banks-opt/mb.webp" alt="MB" width={34} height={14} className="h-3.5 w-auto object-contain" />
                    <img src="/logos/banks-opt/bidv.webp" alt="BIDV" width={38} height={14} className="h-3.5 w-auto object-contain" />
                    <img src="/logos/banks-opt/tcb.webp" alt="TCB" width={48} height={14} className="h-3 w-auto object-contain" />
                    <span className="font-mono text-[10px] font-semibold text-[#64748B]">+74</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => completeDemo(`VietQR ${store.bankShort}`)}
                    className="kipay-btn kipay-btn-blue mt-4 inline-flex cursor-pointer items-center gap-2 rounded-[6px] px-5 py-2.5 text-xs font-semibold"
                  >
                    <Check className="h-3.5 w-3.5" />
                    Xem màn hình đã nhận tiền
                  </button>
                </div>
              )}

              {step === 'card' && (
                <div className="rounded-[6px] bg-white p-6">
                  <button
                    type="button"
                    onClick={() => setStep('select')}
                    className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-[#4A5568] hover:text-[#1456C6]"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    Chọn cách khác
                  </button>
                  <p className="mt-4 text-base font-bold text-[#0B1F3A]">Thẻ Visa, Mastercard, JCB</p>
                  <div className="mt-4 space-y-3">
                    <div className="rounded-[6px] bg-[#F7F9FC] px-4 py-3 font-mono text-sm text-[#0B1F3A]">
                      4242 •••• •••• 4242
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="rounded-[6px] border border-[#E2E8F0] bg-white px-4 py-3 font-mono text-sm text-[#0B1F3A]">12 / 28</div>
                      <div className="rounded-[6px] bg-[#F7F9FC] px-4 py-3 font-mono text-sm text-[#0B1F3A]">•••</div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => completeDemo('Thẻ Visa, Mastercard')}
                    className="kipay-btn kipay-btn-blue mt-5 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-[6px] px-6 py-3 text-sm font-semibold"
                  >
                    Thử xác nhận {store.amountText}
                  </button>
                </div>
              )}

              {step === 'wallet' && (
                <div className="rounded-[6px] bg-white p-6">
                  <button
                    type="button"
                    onClick={() => setStep('select')}
                    className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-[#4A5568] hover:text-[#1456C6]"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    Chọn cách khác
                  </button>
                  <div className="mt-5 flex items-center justify-between rounded-[6px] bg-[#F1F5FB] p-4">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-[6px] bg-[#1456C6] text-white">
                        <Wallet className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="text-sm font-bold text-[#0B1F3A]">Ví KIPAY</p>
                        <p className="text-xs text-[#0A6847]">Số dư mẫu {formattedWallet}</p>
                      </div>
                    </div>
                    <strong className="text-base font-extrabold text-[#0B1F3A]">{store.amountText}</strong>
                  </div>
                  <button
                    type="button"
                    onClick={() => completeDemo('Ví KIPAY', true)}
                    className="kipay-btn kipay-btn-blue mt-5 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-[6px] px-6 py-3 text-sm font-semibold"
                  >
                    Thử thanh toán bằng Ví KIPAY
                  </button>
                </div>
              )}

              {step === 'scratch' && (
                <div className="rounded-[6px] bg-white p-6">
                  <button
                    type="button"
                    onClick={() => setStep('select')}
                    className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-[#4A5568] hover:text-[#1456C6]"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    Chọn cách khác
                  </button>
                  <p className="mt-4 text-base font-bold text-[#0B1F3A]">Chọn nhà mạng</p>
                  <div className="mt-3 grid grid-cols-3 gap-2.5">
                    {(['Viettel', 'VinaPhone', 'MobiFone'] as const).map((n) => (
                      <button
                        key={n}
                        type="button"
                        onClick={() => setTelco(n)}
                        className={`cursor-pointer rounded-[6px] py-2.5 text-xs font-bold transition-all ${
                          telco === n
                            ? 'bg-[#1456C6] text-white'
                            : 'bg-[#F7F9FC] text-[#0B1F3A] hover:bg-[#E8EEF7]'
                        }`}
                      >
                        {n}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => completeDemo(`Thẻ cào ${telco}`)}
                    className="kipay-btn kipay-btn-orange mt-5 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-[6px] px-6 py-3 text-sm font-semibold"
                  >
                    Thử xác nhận thẻ {telco}
                  </button>
                </div>
              )}

              {step === 'napas' && (
                <div className="rounded-[6px] bg-white p-6">
                  <button
                    type="button"
                    onClick={() => setStep('select')}
                    className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-[#4A5568] hover:text-[#1456C6]"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    Chọn cách khác
                  </button>
                  <p className="mt-4 text-base font-bold text-[#0B1F3A]">Chọn ngân hàng phát hành thẻ NAPAS</p>
                  <div className="mt-3 grid grid-cols-2 gap-2.5">
                    {['Vietcombank', 'MB Bank', 'BIDV', 'Techcombank'].map((b) => (
                      <button
                        key={b}
                        type="button"
                        onClick={() => setNapasBank(b)}
                        className={`cursor-pointer rounded-[6px] px-3 py-2.5 text-xs font-bold transition-all ${
                          napasBank === b
                            ? 'bg-[#1456C6] text-white'
                            : 'bg-[#F7F9FC] text-[#0B1F3A] hover:bg-[#E8EEF7]'
                        }`}
                      >
                        {b}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => completeDemo(`Thẻ NAPAS ${napasBank}`)}
                    className="kipay-btn kipay-btn-blue mt-5 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-[6px] px-6 py-3 text-sm font-semibold"
                  >
                    Thử thanh toán {store.amountText}
                  </button>
                </div>
              )}

              {step === 'paid' && (
                <div className="rounded-[6px] bg-white p-6 text-center">
                  <div className="relative mx-auto flex h-16 w-16 items-center justify-center">
                    <span aria-hidden="true" className="animate-pop-ring absolute inset-0 rounded-full bg-[#0A6847]/20" />
                    <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-[#EAFAF3] text-[#0A6847]">
                      <svg viewBox="0 0 36 36" className="h-9 w-9" fill="none" aria-hidden="true">
                        <path
                          d="M9 18.5L15.2 24.5L27 12.5"
                          stroke="currentColor"
                          strokeWidth="3.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="animate-check-draw"
                        />
                      </svg>
                    </div>
                  </div>
                  <p className="mt-4 text-xl font-extrabold text-[#0B1F3A]">Thanh toán thành công</p>
                  <p className="mt-1 text-2xl font-extrabold text-[#0A6847]">{store.amountText}</p>
                  <div className="mx-auto mt-4 max-w-xs space-y-2 rounded-[6px] bg-[#F7F9FC] p-4 text-xs">
                    <div className="flex justify-between">
                      <span className="text-[#64748B]">Cửa hàng</span>
                      <strong className="text-[#0B1F3A]">{store.label}</strong>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#64748B]">Hình thức</span>
                      <strong className="text-[#0B1F3A]">{paidVia}</strong>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#64748B]">Mã đơn</span>
                      <strong className="font-mono text-[#1456C6]">{store.orderId}</strong>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStep('select')}
                    className="kipay-btn kipay-btn-blue mt-5 inline-flex cursor-pointer items-center gap-2 rounded-[6px] px-6 py-2.5 text-xs font-semibold"
                  >
                    Thử lại phương thức khác
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
        </div>
      </div>
    </div>
  );
}

/**
 * 2. INTERACTIVE DEEP-NAVY API & MERCHANT CONSOLE — 100% STRAIGHT, ZERO OVERLAP.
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
