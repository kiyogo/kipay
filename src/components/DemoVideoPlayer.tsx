import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

export interface DemoVideoSpec {
  id: string;
  label: string;
  src: string;
  poster: string;
}

export const DEMO_VIDEOS = {
  gatewayVietqr: {
    id: 'gateway-vietqr',
    label: 'Thao tác cổng thanh toán VietQR KiPay',
    src: '/videos/demo-gateway-vietqr.mp4',
    poster: '/videos/demo-gateway-vietqr.webp',
  },
  checkoutCard: {
    id: 'checkout-card',
    label: 'Thao tác thanh toán thẻ quốc tế KiPay',
    src: '/videos/demo-checkout-card.mp4',
    poster: '/videos/demo-checkout-card.webp',
  },
  checkoutWallet: {
    id: 'checkout-wallet',
    label: 'Thao tác thanh toán Ví KiPay',
    src: '/videos/demo-checkout-wallet.mp4',
    poster: '/videos/demo-checkout-wallet.webp',
  },
  qrOnline: {
    id: 'qr-online',
    label: 'Thao tác thanh toán QR quán cà phê KiPay',
    src: '/videos/demo-qr-online.mp4',
    poster: '/videos/demo-qr-online.webp',
  },
  showcaseEcommerce: {
    id: 'showcase-ecommerce',
    label: 'Thao tác thanh toán thương mại điện tử Kiyo Mart',
    src: '/videos/demo-showcase-ecommerce.mp4',
    poster: '/videos/demo-showcase-ecommerce.webp',
  },
  showcaseFashion: {
    id: 'showcase-fashion',
    label: 'Thao tác chọn nhiều phương thức thanh toán Mộc Linen',
    src: '/videos/demo-showcase-fashion.mp4',
    poster: '/videos/demo-showcase-fashion.webp',
  },
  showcaseRestaurant: {
    id: 'showcase-restaurant',
    label: 'Thao tác thanh toán nhà hàng Bếp Phố',
    src: '/videos/demo-showcase-restaurant.mp4',
    poster: '/videos/demo-showcase-restaurant.webp',
  },
  showcaseHotel: {
    id: 'showcase-hotel',
    label: 'Thao tác đặt cọc khách sạn Làng Biển Resort',
    src: '/videos/demo-showcase-hotel.mp4',
    poster: '/videos/demo-showcase-hotel.webp',
  },
  showcasePaid: {
    id: 'showcase-paid',
    label: 'Màn hình xác nhận thanh toán thành công KiPay',
    src: '/videos/demo-showcase-paid.mp4',
    poster: '/videos/demo-showcase-paid.webp',
  },
  showcaseDashboard: {
    id: 'showcase-dashboard',
    label: 'Tổng quan dòng tiền thời gian thực KiPay',
    src: '/videos/demo-showcase-dashboard.mp4',
    poster: '/videos/demo-showcase-dashboard.webp',
  },
  showcaseBankSwitch: {
    id: 'showcase-bank-switch',
    label: 'Chuyển đổi ngân hàng VietQR trực tiếp KiPay',
    src: '/videos/demo-showcase-bank-switch.mp4',
    poster: '/videos/demo-showcase-bank-switch.webp',
  },
  showcasePosCounter: {
    id: 'showcase-pos-counter',
    label: 'Thao tác POS quầy bán hàng sinh mã VietQR động',
    src: '/videos/demo-showcase-pos-counter.mp4',
    poster: '/videos/demo-showcase-pos-counter.webp',
  },
  showcaseSoundbox: {
    id: 'showcase-soundbox',
    label: 'Mô phỏng loa thông báo nhận tiền VietQR KiPay',
    src: '/videos/demo-showcase-soundbox.mp4',
    poster: '/videos/demo-showcase-soundbox.webp',
  },
  showcaseWebhookHub: {
    id: 'showcase-webhook-hub',
    label: 'Điều phối sự kiện Webhook tới Telegram, Discord, n8n',
    src: '/videos/demo-showcase-webhook-hub.mp4',
    poster: '/videos/demo-showcase-webhook-hub.webp',
  },
  showcaseReconcileCsv: {
    id: 'showcase-reconcile-csv',
    label: 'Đối soát sao kê tự động và xuất CSV KiPay',
    src: '/videos/demo-showcase-reconcile-csv.mp4',
    poster: '/videos/demo-showcase-reconcile-csv.webp',
  },
  apiBanks: {
    id: 'api-banks',
    label: 'Thao tác API tạo đơn và tra cứu phương thức KiPay',
    src: '/videos/demo-api-banks.mp4',
    poster: '/videos/demo-api-banks.webp',
  },
  paymentLink: {
    id: 'payment-link',
    label: 'Thao tác API tạo liên kết thanh toán KiPay',
    src: '/videos/demo-payment-link.mp4',
    poster: '/videos/demo-payment-link.webp',
  },
  webhookHmac: {
    id: 'webhook-hmac',
    label: 'Thao tác xác thực chữ ký Webhook HMAC-SHA256 KiPay',
    src: '/videos/demo-webhook-hmac.mp4',
    poster: '/videos/demo-webhook-hmac.webp',
  },
  apiTransactions: {
    id: 'api-transactions',
    label: 'Thao tác API truy vấn danh sách và chi tiết giao dịch',
    src: '/videos/demo-api-transactions.mp4',
    poster: '/videos/demo-api-transactions.webp',
  },
  apiRefundReconcile: {
    id: 'api-refund-reconcile',
    label: 'Thao tác API đối soát và hoàn tiền KiPay',
    src: '/videos/demo-api-refund-reconcile.mp4',
    poster: '/videos/demo-api-refund-reconcile.webp',
  },
  apiCancelPayment: {
    id: 'api-cancel-payment',
    label: 'Thao tác API tạo và hủy giao dịch KiPay',
    src: '/videos/demo-api-cancel-payment.mp4',
    poster: '/videos/demo-api-cancel-payment.webp',
  },
  sdkSnippets: {
    id: 'sdk-snippets',
    label: 'Thao tác mã tích hợp SDK Node.js, PHP, Python KiPay',
    src: '/videos/demo-sdk-snippets.mp4',
    poster: '/videos/demo-sdk-snippets.webp',
  },
  cashflowReconcile: {
    id: 'cashflow-reconcile',
    label: 'Mô phỏng trạng thái giao dịch Sandbox KiPay',
    src: '/videos/demo-cashflow-reconcile.mp4',
    poster: '/videos/demo-cashflow-reconcile.webp',
  },
  sandboxEdgeCases: {
    id: 'sandbox-edge-cases',
    label: 'Mô phỏng chuyển thừa, muộn, thất bại, hết hạn KiPay',
    src: '/videos/demo-sandbox-edge-cases.mp4',
    poster: '/videos/demo-sandbox-edge-cases.webp',
  },
  merchantOverview: {
    id: 'merchant-overview',
    label: 'Cổng quản trị cửa hàng Merchant Portal KiPay',
    src: '/videos/demo-merchant-overview.mp4',
    poster: '/videos/demo-merchant-overview.webp',
  },
  merchantApiWebhook: {
    id: 'merchant-api-webhook',
    label: 'Quản lý ứng dụng, Payment Link, API và Webhook KiPay',
    src: '/videos/demo-merchant-api-webhook.mp4',
    poster: '/videos/demo-merchant-api-webhook.webp',
  },
  adminLedger: {
    id: 'admin-ledger',
    label: 'Quản trị sổ cái kép, đối soát và kiểm toán KiPay',
    src: '/videos/demo-admin-ledger.mp4',
    poster: '/videos/demo-admin-ledger.webp',
  },
  lookupTx: {
    id: 'lookup-tx',
    label: 'Tra cứu mã giao dịch công khai KiPay',
    src: '/videos/demo-lookup-tx.mp4',
    poster: '/videos/demo-lookup-tx.webp',
  },
} as const satisfies Record<string, DemoVideoSpec>;

const V = DEMO_VIDEOS;

export const DEMO_PLAYLISTS = {
  gateway: [
    V.gatewayVietqr,
    V.showcaseFashion,
    V.showcaseDashboard,
    V.checkoutCard,
    V.showcaseEcommerce,
    V.showcasePaid,
    V.checkoutWallet,
    V.showcaseRestaurant,
    V.showcaseHotel,
    V.lookupTx,
  ],
  paymentLink: [
    V.paymentLink,
    V.showcaseEcommerce,
    V.merchantApiWebhook,
    V.showcaseFashion,
    V.apiBanks,
    V.checkoutCard,
    V.showcasePaid,
    V.lookupTx,
  ],
  qrOnline: [
    V.qrOnline,
    V.showcaseEcommerce,
    V.showcaseBankSwitch,
    V.showcaseRestaurant,
    V.showcaseHotel,
    V.gatewayVietqr,
    V.showcasePaid,
    V.showcaseFashion,
  ],
  vietqr: [
    V.showcaseBankSwitch,
    V.apiBanks,
    V.qrOnline,
    V.showcasePosCounter,
    V.showcaseSoundbox,
    V.showcaseRestaurant,
    V.showcaseHotel,
    V.showcasePaid,
  ],
  napas247: [
    V.cashflowReconcile,
    V.showcaseBankSwitch,
    V.adminLedger,
    V.sandboxEdgeCases,
    V.lookupTx,
    V.showcaseReconcileCsv,
    V.gatewayVietqr,
    V.showcasePaid,
  ],
  soundbox: [
    V.showcaseSoundbox,
    V.showcasePosCounter,
    V.qrOnline,
    V.showcasePaid,
    V.showcaseBankSwitch,
    V.showcaseRestaurant,
  ],
  mayPos: [
    V.showcasePosCounter,
    V.checkoutCard,
    V.showcasePaid,
    V.showcaseRestaurant,
    V.showcaseSoundbox,
    V.showcaseBankSwitch,
  ],
  standeeQr: [
    V.showcaseBankSwitch,
    V.qrOnline,
    V.showcaseRestaurant,
    V.showcaseHotel,
    V.showcasePaid,
    V.showcaseSoundbox,
  ],
  qrCounter: [
    V.showcaseRestaurant,
    V.showcasePosCounter,
    V.showcaseSoundbox,
    V.qrOnline,
    V.showcaseBankSwitch,
    V.showcasePaid,
  ],
  phanMemPos: [
    V.showcasePosCounter,
    V.showcaseSoundbox,
    V.showcaseRestaurant,
    V.showcasePaid,
    V.showcaseDashboard,
    V.merchantOverview,
    V.showcaseBankSwitch,
  ],
  accounting: [
    V.showcaseReconcileCsv,
    V.adminLedger,
    V.merchantOverview,
    V.apiRefundReconcile,
    V.showcaseDashboard,
    V.cashflowReconcile,
    V.apiTransactions,
  ],
  einvoice: [
    V.showcasePaid,
    V.lookupTx,
    V.merchantOverview,
    V.showcaseReconcileCsv,
    V.showcaseRestaurant,
    V.showcaseHotel,
  ],
  cashflow: [
    V.showcaseDashboard,
    V.cashflowReconcile,
    V.merchantOverview,
    V.showcaseReconcileCsv,
    V.adminLedger,
    V.apiTransactions,
    V.sandboxEdgeCases,
    V.apiRefundReconcile,
  ],
  webhook: [
    V.webhookHmac,
    V.showcaseWebhookHub,
    V.merchantApiWebhook,
    V.sandboxEdgeCases,
    V.apiTransactions,
    V.showcaseSoundbox,
    V.cashflowReconcile,
    V.sdkSnippets,
    V.adminLedger,
    V.apiCancelPayment,
    V.showcaseReconcileCsv,
  ],
  docs: [
    V.apiBanks,
    V.showcaseWebhookHub,
    V.merchantApiWebhook,
    V.sdkSnippets,
    V.cashflowReconcile,
    V.adminLedger,
    V.apiTransactions,
    V.showcaseReconcileCsv,
    V.sandboxEdgeCases,
    V.apiRefundReconcile,
    V.lookupTx,
    V.paymentLink,
    V.showcaseBankSwitch,
    V.webhookHmac,
    V.gatewayVietqr,
    V.apiCancelPayment,
    V.showcaseDashboard,
  ],
  binRef: [
    V.showcaseBankSwitch,
    V.apiBanks,
    V.qrOnline,
    V.lookupTx,
    V.gatewayVietqr,
  ],
  webhookGuide: [
    V.webhookHmac,
    V.showcaseWebhookHub,
    V.merchantApiWebhook,
    V.sandboxEdgeCases,
    V.sdkSnippets,
    V.showcaseReconcileCsv,
    V.apiCancelPayment,
    V.lookupTx,
  ],
  integrationCommerce: [
    V.showcaseEcommerce,
    V.showcaseFashion,
    V.gatewayVietqr,
    V.showcasePaid,
    V.paymentLink,
    V.qrOnline,
    V.checkoutCard,
    V.merchantOverview,
  ],
  integrationNotify: [
    V.showcaseWebhookHub,
    V.webhookHmac,
    V.merchantApiWebhook,
    V.sandboxEdgeCases,
    V.showcaseSoundbox,
    V.showcaseReconcileCsv,
    V.cashflowReconcile,
  ],
  integrationBackend: [
    V.sdkSnippets,
    V.showcaseWebhookHub,
    V.apiBanks,
    V.adminLedger,
    V.apiTransactions,
    V.merchantApiWebhook,
    V.apiRefundReconcile,
    V.sandboxEdgeCases,
    V.apiCancelPayment,
    V.showcaseReconcileCsv,
    V.webhookHmac,
    V.showcaseBankSwitch,
  ],
  howItWorks: [
    V.gatewayVietqr,
    V.showcaseBankSwitch,
    V.showcaseSoundbox,
    V.cashflowReconcile,
    V.showcaseReconcileCsv,
    V.showcasePaid,
    V.merchantOverview,
  ],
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
    return [V.gatewayVietqr];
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

  // Reset playlist cleanly if route changes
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
      // Keep outgoing frame 100% opaque underneath while incoming fades 0 -> 1 on top (zero brightness dip!)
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
      playPromise
        .then(commitSwap)
        .catch(() => {
          // If standby failed to decode, jump one item ahead and release lock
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

  // Monitor active slot near EOF so crossfade starts seamlessly before the clip ends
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

  // Pause decoding cleanly when scrolled out of viewport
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
