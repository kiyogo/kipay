import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

export interface DemoVideoSpec {
  id: string;
  label: string;
  src: string;
  poster: string;
}

const v = (id: string, label: string): DemoVideoSpec => ({
  id,
  label,
  src: `/videos/demo-${id}.mp4`,
  poster: `/videos/demo-${id}.webp`,
});

export const DEMO_VIDEOS = {
  // Hosted Payment Gateway ONLY
  gwVietqr: v('pure-gw-vietqr', 'Chọn chuyển khoản VietQR trên cổng thanh toán KiPay'),
  gwMethods: v('gw-methods', 'Chuyển đổi phương thức thanh toán trên cổng thanh toán KiPay'),
  gwCard: v('pure-gw-card', 'Chọn thanh toán thẻ quốc tế trên cổng thanh toán KiPay'),
  gwWallet: v('pure-gw-wallet', 'Chọn thanh toán Ví KiPay trên cổng thanh toán KiPay'),

  // Payment Links ONLY
  plApiCreate: v('payment-link', 'Tạo liên kết thanh toán qua API POST /api/v1/payment-links'),
  plMerchantList: v('pure-merchant-links', 'Danh sách Payment Links trên cổng quản trị Merchant'),

  // Online VietQR ONLY
  qrEcommerce: v('showcase-ecommerce', 'Thanh toán VietQR trực tuyến trên gian hàng Kiyo Mart'),
  qrHotel: v('showcase-hotel', 'Thanh toán đặt cọc VietQR trực tuyến Làng Biển Resort'),
  qrCafe: v('qr-online', 'Thanh toán VietQR Kiyo Coffee'),

  // VietQR Bank BIN & SWIFT Switcher ONLY
  vietqrSwitch1: v('vietqr-switch-1', 'Đổi mã VietQR giữa Vietcombank, MBBank, BIDV, Techcombank'),
  vietqrSwitch2: v('vietqr-switch-2', 'Đổi mã VietQR giữa ACB, VPBank, TPBank, VIB'),

  // NAPAS 247 Direct A2A ONLY
  napasFlow: v('napas-flow', 'Luồng chuyển khoản trực tiếp liên ngân hàng NAPAS 247'),
  napasPaid: v('showcase-paid', 'Xác nhận tiền về trực tiếp tài khoản Vietcombank'),

  // Soundbox ONLY
  soundbox1: v('soundbox-1', 'Loa thông báo nhận tiền VietQR các mức 50k, 280k, 115k'),
  soundbox2: v('soundbox-2', 'Loa thông báo nhận tiền VietQR các mức 480k, 680k, 115k'),

  // POS Counter ONLY
  posBuildOrder: v('pos-build-order', 'Thêm bớt món trên POS tự cập nhật mã VietQR động'),
  posConfirmPaid: v('pos-confirm-paid', 'Xác nhận hoàn tất thanh toán trên máy POS'),

  // Standee QR ONLY
  standeeQr: v('standee-qr', 'Chuyển đổi bốn mẫu bố cục Standee QR in ấn tại quầy'),
  standeeBanks: v('standee-banks', 'Đổi ngân hàng hiển thị trên Standee QR tại quầy'),

  // Counter Table QR ONLY
  counterRestaurant: v('showcase-restaurant', 'Mã VietQR thanh toán tại bàn nhà hàng Bếp Phố'),

  // Accounting & Double-Entry Ledger ONLY
  acctReconcileCsv: v('showcase-reconcile-csv', 'Khớp lệnh sao kê tự động và xuất tệp CSV'),
  acctAdminLedger: v('pure-admin-ledger', 'Sổ cái kép kế toán trên trang quản trị KiPay'),

  // E-Invoice Receipt & Lookup ONLY
  invReceipt: v('einvoice-receipt', 'Biên nhận thanh toán và in phiếu nhiệt K80 KiPay'),
  invLookup: v('lookup-tx', 'Tra cứu mã giao dịch công khai KiPay'),

  // Cashflow & Transactions ONLY
  cfDashboard: v('showcase-dashboard', 'Tổng quan dòng tiền về tài khoản theo ngày'),
  cfMerchantOverview: v('pure-merchant-overview', 'Tổng quan doanh số trên cổng quản trị Merchant'),
  cfMerchantTxs: v('pure-merchant-txs', 'Danh sách giao dịch trên cổng quản trị Merchant'),

  // Webhook ONLY
  whCode: v('webhook-code', 'Xác thực chữ ký Webhook HMAC-SHA256 trên Node.js, Python, PHP, Go'),
  whDispatch: v('webhook-dispatch', 'Điều phối sự kiện Webhook tới Telegram, Discord, Sheets, n8n'),
  whMerchantLogs: v('pure-merchant-webhook', 'Nhật ký gửi Webhook thành công trên cổng Merchant'),

  // REST API Endpoints ONLY (1 endpoint per clip)
  apiCreate: v('pure-api-create', 'Gọi API tạo thanh toán POST /api/v1/payments'),
  apiMethods: v('pure-api-methods', 'Gọi API danh sách phương thức GET /api/v1/payment-methods'),
  apiTxs: v('pure-api-txs', 'Gọi API danh sách giao dịch GET /api/v1/transactions'),
  apiGet: v('pure-api-get', 'Gọi API chi tiết giao dịch GET /api/v1/payments/{id}'),
  apiRecon: v('pure-api-recon', 'Gọi API đối soát GET /api/v1/reconciliation'),
} as const satisfies Record<string, DemoVideoSpec>;

const V = DEMO_VIDEOS;

// Strictly 1 feature per playlist — zero unrelated features mixed into any page!
export const DEMO_PLAYLISTS = {
  gateway: [V.gwVietqr, V.gwMethods, V.gwCard, V.gwWallet],
  paymentLink: [V.plApiCreate, V.plMerchantList],
  qrOnline: [V.qrEcommerce, V.qrHotel, V.qrCafe],
  vietqr: [V.vietqrSwitch1, V.vietqrSwitch2],
  napas247: [V.napasFlow, V.napasPaid],
  soundbox: [V.soundbox1, V.soundbox2],
  mayPos: [V.posBuildOrder, V.posConfirmPaid],
  standeeQr: [V.standeeQr, V.standeeBanks],
  qrCounter: [V.counterRestaurant, V.qrCafe],
  phanMemPos: [V.posBuildOrder, V.posConfirmPaid],
  accounting: [V.acctReconcileCsv, V.acctAdminLedger],
  einvoice: [V.invReceipt, V.invLookup],
  cashflow: [V.cfDashboard, V.cfMerchantOverview, V.cfMerchantTxs],
  webhook: [V.whCode, V.whDispatch, V.whMerchantLogs],
  docs: [V.apiCreate, V.apiMethods, V.apiTxs, V.apiGet, V.apiRecon],
  binRef: [V.vietqrSwitch1, V.vietqrSwitch2],
  webhookGuide: [V.whCode, V.whMerchantLogs, V.whDispatch],
  integrationCommerce: [V.qrEcommerce, V.gwVietqr, V.qrHotel],
  integrationNotify: [V.whDispatch, V.whMerchantLogs, V.whCode],
  integrationBackend: [V.apiCreate, V.apiTxs, V.apiGet, V.apiMethods, V.apiRecon],
  howItWorks: [V.napasFlow, V.qrCafe, V.napasPaid],
} as const satisfies Record<string, readonly DemoVideoSpec[]>;

type DemoVideoProps =
  | { video: DemoVideoSpec; videos?: never }
  | { videos: readonly DemoVideoSpec[]; video?: never };

const CROSSFADE_LEAD_S = 0.55;
const CROSSFADE_MS = 420;

export function DemoVideoCard(props: DemoVideoProps) {
  const playlist = useMemo<readonly DemoVideoSpec[]>(() => {
    if (props.videos && props.videos.length > 0) return props.videos;
    if (props.video) return [props.video];
    return [V.gwVietqr];
  }, [props.video, props.videos]);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const slotRefs = useRef<[HTMLVideoElement | null, HTMLVideoElement | null]>([null, null]);
  const switchingRef = useRef(false);
  const swapTimerRef = useRef<number | null>(null);
  const inViewRef = useRef(true);

  const [activeSlot, setActiveSlot] = useState<0 | 1>(0);
  const [fadingFromSlot, setFadingFromSlot] = useState<0 | 1 | null>(null);
  const [slotIndex, setSlotIndex] = useState<[number, number]>(() => [
    0,
    playlist.length > 1 ? 1 : 0,
  ]);
  const activeSlotRef = useRef<0 | 1>(0);
  const slotIndexRef = useRef<[number, number]>([0, playlist.length > 1 ? 1 : 0]);
  const [reducedMotion, setReducedMotion] = useState(false);

  activeSlotRef.current = activeSlot;
  slotIndexRef.current = slotIndex;

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  useEffect(() => {
    switchingRef.current = false;
    if (swapTimerRef.current) {
      window.clearTimeout(swapTimerRef.current);
      swapTimerRef.current = null;
    }
    const nextIdx = playlist.length > 1 ? 1 : 0;
    setActiveSlot(0);
    setFadingFromSlot(null);
    setSlotIndex([0, nextIdx]);
    activeSlotRef.current = 0;
    slotIndexRef.current = [0, nextIdx];
    const v0 = slotRefs.current[0];
    if (v0) {
      v0.currentTime = 0;
      if (inViewRef.current) v0.play().catch(() => {});
    }
    const v1 = slotRefs.current[1];
    if (v1) {
      v1.pause();
      v1.currentTime = 0;
    }
  }, [playlist]);

  const advance = useCallback(() => {
    if (switchingRef.current || playlist.length === 0) return;
    if (playlist.length === 1) {
      const only = slotRefs.current[activeSlotRef.current];
      if (only) {
        only.currentTime = 0;
        only.play().catch(() => {});
      }
      return;
    }

    const cur = activeSlotRef.current;
    const nxt: 0 | 1 = cur === 0 ? 1 : 0;
    const curVid = slotRefs.current[cur];
    const nxtVid = slotRefs.current[nxt];
    if (!nxtVid) return;

    switchingRef.current = true;
    const loadedIdx = slotIndexRef.current[nxt];

    const commitSwap = () => {
      setFadingFromSlot(cur);
      setActiveSlot(nxt);
      activeSlotRef.current = nxt;
      if (swapTimerRef.current) window.clearTimeout(swapTimerRef.current);
      swapTimerRef.current = window.setTimeout(() => {
        if (curVid) {
          curVid.pause();
          curVid.currentTime = 0;
        }
        const preloadIdx = (loadedIdx + 1) % playlist.length;
        setSlotIndex((prev) => {
          const copy: [number, number] = [...prev];
          copy[cur] = preloadIdx;
          return copy;
        });
        setFadingFromSlot(null);
        switchingRef.current = false;
      }, CROSSFADE_MS + 70);
    };

    nxtVid.currentTime = 0;
    const playPromise = nxtVid.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise.then(commitSwap).catch(() => {
        const skipIdx = (loadedIdx + 1) % playlist.length;
        setSlotIndex((prev) => {
          const copy: [number, number] = [...prev];
          copy[nxt] = skipIdx;
          return copy;
        });
        switchingRef.current = false;
        if (curVid && inViewRef.current) curVid.play().catch(() => {});
      });
    } else {
      commitSwap();
    }
  }, [playlist.length]);

  useEffect(() => {
    const id = window.setInterval(() => {
      if (!inViewRef.current || switchingRef.current) return;
      const vid = slotRefs.current[activeSlotRef.current];
      if (!vid || !Number.isFinite(vid.duration) || vid.duration <= 1) return;
      if (vid.currentTime >= vid.duration - CROSSFADE_LEAD_S) {
        advance();
      }
    }, 120);
    return () => window.clearInterval(id);
  }, [advance]);

  useEffect(() => {
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      (entries) => {
        const visible = Boolean(entries[0]?.isIntersecting);
        inViewRef.current = visible;
        const activeVid = slotRefs.current[activeSlotRef.current];
        const standbyVid = slotRefs.current[activeSlotRef.current === 0 ? 1 : 0];
        if (visible) {
          activeVid?.play().catch(() => {});
        } else {
          activeVid?.pause();
          standbyVid?.pause();
        }
      },
      { threshold: 0.05 },
    );
    io.observe(node);
    return () => {
      io.disconnect();
      if (swapTimerRef.current) window.clearTimeout(swapTimerRef.current);
    };
  }, []);

  const currentSpec = playlist[slotIndex[activeSlot]] ?? playlist[0];

  return (
    <div
      ref={containerRef}
      className="relative aspect-video w-full overflow-hidden rounded-[6px] border border-[#E2E8F0] bg-[#FFFFFF]"
      role="region"
      aria-label={currentSpec.label}
    >
      {([0, 1] as const).map((slot) => {
        const spec = playlist[slotIndex[slot]] ?? playlist[0];
        const isActive = activeSlot === slot;
        const isOutgoing = fadingFromSlot === slot;
        const opacity = isActive || isOutgoing ? 'opacity-100' : 'opacity-0';
        const zIndex = isActive ? 'z-10' : 'z-0';
        return (
          <video
            key={slot}
            ref={(el) => {
              slotRefs.current[slot] = el;
            }}
            src={spec.src}
            poster={spec.poster}
            autoPlay={isActive}
            loop={playlist.length === 1}
            muted
            playsInline
            preload={isActive || playlist.length > 1 ? 'auto' : 'metadata'}
            disablePictureInPicture
            controlsList="nodownload noplaybackrate noremoteplayback"
            onEnded={() => {
              if (activeSlotRef.current === slot) advance();
            }}
            onError={() => {
              if (activeSlotRef.current === slot) advance();
            }}
            style={{
              transition:
                isActive && !reducedMotion
                  ? `opacity ${CROSSFADE_MS}ms cubic-bezier(0.22, 1, 0.36, 1)`
                  : 'none',
            }}
            className={`pointer-events-none absolute inset-0 block h-full w-full select-none object-cover ${zIndex} ${opacity}`}
            aria-hidden={!isActive}
          />
        );
      })}
    </div>
  );
}

export function DemoVideoSection(props: DemoVideoProps) {
  return (
    <section className="mx-auto max-w-5xl px-5 py-14 sm:px-8 lg:py-20">
      <DemoVideoCard {...props} />
    </section>
  );
}
