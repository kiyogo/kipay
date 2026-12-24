export interface DemoVideoSpec {
  id: string;
  title: string;
  description: string;
  src: string;
  poster: string;
  tag?: string;
}

export const DEMO_VIDEOS = {
  gatewayVietqr: {
    id: 'gateway-vietqr',
    title: 'Luồng quét mã VietQR động trên cổng thanh toán',
    description: 'Khách chọn chuyển khoản VietQR, mở ứng dụng ngân hàng quét mã và nhận xác nhận thành công ngay trên trang.',
    src: '/videos/demo-gateway-vietqr.mp4',
    poster: '/videos/demo-gateway-vietqr.webp',
    tag: 'VietQR',
  },
  gatewayCardWallet: {
    id: 'gateway-card-wallet',
    title: 'Chuyển đổi linh hoạt giữa QR, thẻ quốc tế và ATM NAPAS',
    description: 'Thao tác trực tiếp giữa ba phương thức thanh toán trên cùng một màn hình checkout gọn nhẹ.',
    src: '/videos/demo-gateway-card-wallet.mp4',
    poster: '/videos/demo-gateway-card-wallet.webp',
    tag: 'Đa phương thức',
  },
  webhookHmac: {
    id: 'webhook-hmac',
    title: 'Gửi sự kiện Webhook và xác thực chữ ký HMAC-SHA256',
    description: 'Kiểm tra chữ ký mật mã học trên raw body bằng so sánh thời gian hằng số trước khi gạch nợ đơn hàng.',
    src: '/videos/demo-webhook-hmac.mp4',
    poster: '/videos/demo-webhook-hmac.webp',
    tag: 'HMAC-SHA256',
  },
  webhookRetry: {
    id: 'webhook-retry',
    title: 'Tự động gửi lại khi lỗi mạng và chống ghi nhận trùng',
    description: 'Khóa Idempotency đảm bảo mỗi giao dịch chỉ được hạch toán đúng một lần ngay cả khi mạng gửi lặp gói tin.',
    src: '/videos/demo-webhook-retry.mp4',
    poster: '/videos/demo-webhook-retry.webp',
    tag: 'Idempotency',
  },
  apiBanks: {
    id: 'api-banks',
    title: 'Gọi API danh bạ 78 ngân hàng và đọc mã BIN, SWIFT',
    description: 'Mô phỏng truy vấn GET api.vietqr.io/v2/banks trả về JSON đầy đủ logo, mã BIN 6 số và mã SWIFT.',
    src: '/videos/demo-api-banks.mp4',
    poster: '/videos/demo-api-banks.webp',
    tag: 'REST JSON',
  },
  paymentLink: {
    id: 'payment-link',
    title: 'Tạo liên kết thu tiền nhanh và khách mở trên điện thoại',
    description: 'Nhập mã đơn và số tiền, sao chép liên kết gửi qua Zalo để khách mở lên là thấy sẵn mã VietQR.',
    src: '/videos/demo-payment-link.mp4',
    poster: '/videos/demo-payment-link.webp',
    tag: 'Payment Link',
  },
  qrOnline: {
    id: 'qr-online',
    title: 'Nhúng mã VietQR động vào trang thanh toán đơn hàng',
    description: 'Sử dụng Quick Link img.vietqr.io tự động điền đúng số tiền và mã đơn ngay tại bước checkout.',
    src: '/videos/demo-qr-online.mp4',
    poster: '/videos/demo-qr-online.webp',
    tag: 'Quick Link',
  },
  cashflowReconcile: {
    id: 'cashflow-reconcile',
    title: 'Quy ước cú pháp chuyển khoản và đối soát tự động',
    description: 'Gắn tiền tố chi nhánh và kênh bán hàng vào nội dung để tự động phân loại từng khoản tiền về.',
    src: '/videos/demo-cashflow-reconcile.mp4',
    poster: '/videos/demo-cashflow-reconcile.webp',
    tag: 'Đối soát',
  },
} as const satisfies Record<string, DemoVideoSpec>;

export function DemoVideoCard({ video }: { video: DemoVideoSpec }) {
  return (
    <article className="min-w-0">
      <div className="overflow-hidden rounded-[6px] border border-[#E2E8F0] bg-[#F4F6FA]">
        <video
          src={video.src}
          poster={video.poster}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          controls
          className="block aspect-video w-full object-cover"
          aria-label={video.title}
        />
      </div>
      <div className="mt-4">
        {video.tag && (
          <p className="font-mono text-[11px] font-semibold text-[#1456C6]">{video.tag}</p>
        )}
        <h3 className="mt-1 text-lg font-bold leading-snug text-[#0B1F3A]">{video.title}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-[#4F5664]">{video.description}</p>
      </div>
    </article>
  );
}

export function DemoVideoGrid({
  heading,
  subtitle,
  videos,
  columns = 2,
}: {
  heading: string;
  subtitle?: string;
  videos: DemoVideoSpec[];
  columns?: 2 | 3;
}) {
  return (
    <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:py-20">
      <div className="max-w-2xl">
        <h2 className="text-balance text-2xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-3xl">
          {heading}
        </h2>
        {subtitle && (
          <p className="mt-2.5 text-sm leading-relaxed text-[#4F5664] sm:text-base">{subtitle}</p>
        )}
      </div>
      <div
        className={`mt-10 grid gap-8 ${
          columns === 3 ? 'md:grid-cols-2 lg:grid-cols-3' : 'md:grid-cols-2'
        }`}
      >
        {videos.map((v) => (
          <DemoVideoCard key={v.id} video={v} />
        ))}
      </div>
    </section>
  );
}
