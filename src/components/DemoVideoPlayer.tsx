export interface DemoVideoSpec {
  id: string;
  label: string;
  src: string;
  poster: string;
}

export const DEMO_VIDEOS = {
  gatewayVietqr: {
    id: 'gateway-vietqr',
    label: 'Thao tác cổng thanh toán KiPay',
    src: '/videos/demo-gateway-vietqr.mp4',
    poster: '/videos/demo-gateway-vietqr.webp',
  },
  webhookHmac: {
    id: 'webhook-hmac',
    label: 'Thao tác trang Webhook HMAC-SHA256 KiPay',
    src: '/videos/demo-webhook-hmac.mp4',
    poster: '/videos/demo-webhook-hmac.webp',
  },
  apiBanks: {
    id: 'api-banks',
    label: 'Thao tác tra cứu 78 ngân hàng KiPay',
    src: '/videos/demo-api-banks.mp4',
    poster: '/videos/demo-api-banks.webp',
  },
  paymentLink: {
    id: 'payment-link',
    label: 'Thao tác tạo liên kết thanh toán KiPay',
    src: '/videos/demo-payment-link.mp4',
    poster: '/videos/demo-payment-link.webp',
  },
  qrOnline: {
    id: 'qr-online',
    label: 'Thao tác VietQR Studio KiPay',
    src: '/videos/demo-qr-online.mp4',
    poster: '/videos/demo-qr-online.webp',
  },
  cashflowReconcile: {
    id: 'cashflow-reconcile',
    label: 'Thao tác quy ước cú pháp dòng tiền KiPay',
    src: '/videos/demo-cashflow-reconcile.mp4',
    poster: '/videos/demo-cashflow-reconcile.webp',
  },
} as const satisfies Record<string, DemoVideoSpec>;

export function DemoVideoCard({ video }: { video: DemoVideoSpec }) {
  return (
    <div className="overflow-hidden rounded-[6px] border border-[#E2E8F0] bg-[#FFFFFF]">
      <video
        src={video.src}
        poster={video.poster}
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        disablePictureInPicture
        controlsList="nodownload noplaybackrate noremoteplayback"
        className="pointer-events-none block aspect-video w-full select-none object-cover"
        aria-label={video.label}
      />
    </div>
  );
}

export function DemoVideoSection({ video }: { video: DemoVideoSpec }) {
  return (
    <section className="mx-auto max-w-5xl px-5 py-14 sm:px-8 lg:py-20">
      <DemoVideoCard video={video} />
    </section>
  );
}
