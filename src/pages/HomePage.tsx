import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, ChevronDown, ExternalLink } from 'lucide-react';
import { RealPhoto, type PhotoId } from '../components/RealPhoto';
import { Reveal } from '../components/Reveal';
import { SeoHead } from '../components/SeoHead';
import { FEATURED_BANKS, REAL_BANKS_META, REAL_PLATFORMS } from '../data/realEcosystem';

const INTERACTIVE_MODES = [
  {
    key: 'counter',
    title: 'Quét mã tại quầy F&B & Bán lẻ',
    detail:
      'Khách mở ứng dụng ngân hàng sẵn có quét mã VietQR trên màn hình hoặc bảng quầy. Số tiền và mã đơn điền sẵn, hạn chế gõ nhầm khi đông khách.',
    to: '/san-pham/qr-tai-quay',
    cta: 'Xem giải pháp tại quầy',
  },
  {
    key: 'online',
    title: 'Nhúng trực tiếp vào trang bán hàng',
    detail:
      'Sinh ảnh QR động theo chuẩn công khai img.vietqr.io ngay tại bước đặt hàng WooCommerce, Shopify hoặc website tự xây.',
    to: '/san-pham/qr-truc-tuyen',
    cta: 'Xem giải pháp trực tuyến',
  },
  {
    key: 'webhook',
    title: 'Đối soát & Xác thực chữ ký chuẩn mở',
    detail:
      'Kiến trúc Webhook bảo vệ bằng HMAC-SHA256 kèm so sánh constant-time chuẩn RFC 2104 cho Node.js, PHP, Python và Go.',
    to: '/tai-lieu',
    cta: 'Mở tài liệu kỹ thuật',
  },
];

const FLOW_SCENES: {
  photo: PhotoId;
  alt: string;
  title: string;
  caption: string;
  to: string;
}[] = [
  {
    photo: 'art-vn-cafe-counter',
    alt: 'Quầy pha chế quán cà phê hiện đại tại Việt Nam',
    title: 'Hiển thị mã VietQR gắn sẵn số tiền và mã đơn',
    caption:
      'Cửa hàng đặt mã tại quầy hoặc sinh mã động theo từng hóa đơn để khách không phải nhập tay số tài khoản hay nội dung chuyển khoản.',
    to: '/san-pham/vietqr',
  },
  {
    photo: 'photo-saigon-cafe',
    alt: 'Không gian quán cà phê phố Sài Gòn buổi tối',
    title: 'Khách quét trực tiếp bằng ứng dụng ngân hàng sẵn có',
    caption:
      'Không cần tải thêm ứng dụng mới. Mã chuẩn EMVCo hoạt động đồng nhất trên ứng dụng của các ngân hàng tham gia hệ thống NAPAS 247.',
    to: '/ngan-hang',
  },
  {
    photo: 'photo-arch-glass',
    alt: 'Kiến trúc ngân hàng thương mại hiện đại',
    title: 'Tiền ghi có thẳng vào tài khoản ngân hàng nhận',
    caption:
      'Chuyển mạch liên ngân hàng NAPAS 247 xử lý trực tiếp giữa hai tài khoản (Account-to-Account), không giữ tiền qua ví trung gian.',
    to: '/bao-mat',
  },
];

const LIVE_STUDIO_BANKS = FEATURED_BANKS.slice(0, 6);
const DEV_PLATFORMS = REAL_PLATFORMS.slice(0, 12);

const CODE_TABS = [
  {
    key: 'quicklink',
    label: 'Quick Link img.vietqr.io',
    code: `<!-- Nhúng mã VietQR động trực tiếp bằng thẻ HTML chuẩn -->
<img
  src="https://img.vietqr.io/image/970436-0000000000-compact2.png?amount=200000&addInfo=KIPAY%20DEMO&accountName=KIPAY%20DEMO"
  alt="Mã thanh toán VietQR"
  width="540"
  height="640"
/>`,
  },
  {
    key: 'hmac',
    label: 'Xác thực HMAC-SHA256',
    code: `import crypto from 'node:crypto';

export function verifySignature(rawBody: string, signature: string, secret: string) {
  const expected = crypto.createHmac('sha256', secret).update(rawBody, 'utf8').digest('hex');
  const a = Buffer.from(expected, 'utf8');
  const b = Buffer.from(signature, 'utf8');
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}`,
  },
];

const HOME_FAQS = [
  {
    q: 'KiPay có giữ tiền giao dịch của cửa hàng không?',
    a: 'Không. Chuẩn thanh toán VietQR qua hệ thống chuyển mạch NAPAS 247 chuyển tiền trực tiếp từ tài khoản ngân hàng của người mua sang tài khoản ngân hàng của người bán. Website kipay.vn là trang giới thiệu thương hiệu và tài liệu chuẩn mở, không vận hành ví trung gian giữ tiền.',
  },
  {
    q: 'Danh bạ 78 ngân hàng trên KiPay lấy từ nguồn nào?',
    a: 'Toàn bộ tên ngân hàng, mã BIN 6 số, mã SWIFT và logo ngân hàng đều được đồng bộ từ danh bạ công khai api.vietqr.io/v2/banks. Trang mang tính tra cứu chuẩn kỹ thuật và không tuyên bố quan hệ đối tác riêng với từng ngân hàng.',
  },
  {
    q: 'Tôi có thể thử tạo mã VietQR ngay mà không cần đăng ký không?',
    a: 'Có. Bạn có thể mở VietQR Studio để chọn bất kỳ ngân hàng nào trong 78 ngân hàng, thử 4 mẫu hiển thị (Đầy đủ, Gọn, Chỉ mã QR, Bản in) và sao chép URL ảnh công khai ngay lập tức.',
  },
  {
    q: 'KiPay hỗ trợ tài liệu gì cho đội ngũ lập trình viên?',
    a: 'Mục Tài liệu cung cấp đặc tả công khai cấu trúc URL img.vietqr.io, định dạng JSON danh bạ ngân hàng, bảng tra cứu mã BIN/SWIFT và mã nguồn chuẩn RFC 2104 kiểm tra chữ ký Webhook bằng Node.js, PHP, Python và Go.',
  },
];

const EDITORIAL_INDEX = [
  { label: 'Sản phẩm', title: 'Chuẩn VietQR EMVCo & NAPAS 247', to: '/san-pham' },
  { label: 'Giải pháp', title: '10 bối cảnh kinh doanh tại Việt Nam', to: '/giai-phap' },
  { label: 'Danh bạ', title: '78 ngân hàng kèm mã BIN & SWIFT chính thức', to: '/ngan-hang' },
  { label: 'Hệ sinh thái', title: '19 công cụ thương mại, thông báo & backend', to: '/tich-hop' },
  { label: 'Nhà phát triển', title: 'Đặc tả URL img.vietqr.io & HMAC-SHA256', to: '/tai-lieu' },
  { label: 'Thương hiệu', title: 'Hệ thống nhận diện & Bảng màu KiPay', to: '/nhan-dien-thuong-hieu' },
  { label: 'Minh bạch', title: 'Nguồn kiểm chứng dữ liệu & kiến trúc an toàn', to: '/ve-kipay' },
];

export function HomePage() {
  const [activeMode, setActiveMode] = useState(0);
  const [selectedBankCode, setSelectedBankCode] = useState(LIVE_STUDIO_BANKS[0]?.code ?? 'VCB');
  const [codeTab, setCodeTab] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const marqueeBanks = FEATURED_BANKS.slice(0, 14);
  const row1 = [...marqueeBanks, ...marqueeBanks];
  const currentBank =
    LIVE_STUDIO_BANKS.find((b) => b.code === selectedBankCode) ?? LIVE_STUDIO_BANKS[0];
  const liveQrUrl = `https://img.vietqr.io/image/${currentBank.bin}-0000000000-compact2.png?amount=200000&addInfo=KIPAY%20DEMO&accountName=KIPAY%20DEMO`;

  return (
    <>
      <SeoHead
        title="KiPay — Thanh toán VietQR chuẩn NAPAS 247"
        description="Trang giới thiệu thương hiệu KiPay (kipay.vn) — thanh toán VietQR trực tiếp về ngân hàng, danh bạ 78 ngân hàng Việt Nam và VietQR Studio."
        path="/"
      />

      {/* 1. MONUMENTAL EDITORIAL MASTHEAD + TALL FULL-WIDTH CINEMA HERO */}
      <section className="bg-white pt-8 pb-20 sm:pt-12 lg:pt-14 lg:pb-28">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
          <div className="grid items-end gap-6 lg:grid-cols-12 lg:gap-8">
            <div className="min-w-0 lg:col-span-8">
              <h1 className="text-[38px] leading-[1.06] font-semibold tracking-[-0.035em] text-[#111318] sm:text-5xl lg:text-[58px] xl:text-[64px]">
                Thanh toán VietQR.
                <span className="mt-1 block text-[#5E6573]">Tiền về thẳng ngân hàng.</span>
              </h1>
            </div>

            <div className="min-w-0 lg:col-span-4 lg:pb-1">
              <p className="text-[15px] leading-relaxed text-[#4A5160]">
                Chuẩn chuyển khoản nhanh NAPAS 247 cho quán cà phê, nhà hàng và website bán hàng
                tại Việt Nam.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <Link
                  to="/vietqr"
                  className="inline-flex items-center gap-2 rounded-full bg-[#111318] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#E53924]"
                >
                  Mở VietQR Studio
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/ngan-hang"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#F3F1EC] px-5 py-3 text-sm font-medium text-[#111318] transition-colors hover:bg-[#E8E4DC]"
                >
                  78 ngân hàng
                </Link>
              </div>
            </div>
          </div>

          {/* Generous tall full-width iPhone 15 Pro VietQR Cinema Stage — ZERO vertical squishing */}
          <div className="relative mt-10 overflow-hidden rounded-[26px] bg-[#16191F] sm:rounded-[36px] lg:mt-12">
            <RealPhoto
              id="art-hero-iphone-vietqr"
              alt="Tay cầm iPhone hiển thị mã thanh toán VietQR chuẩn NAPAS 247 trong ánh sáng tự nhiên"
              priority
              sizes="(max-width: 1360px) 100vw, 1360px"
              className="aspect-[4/3] w-full object-cover object-center sm:aspect-[16/10] lg:aspect-[16/9] lg:min-h-[680px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0B0D12]/60 via-transparent to-transparent"
            />

            <div className="hidden flex-col gap-2.5 lg:absolute lg:top-10 lg:left-10 lg:flex">
              <div className="inline-flex w-fit items-center gap-3.5 rounded-full bg-[#0B0D12]/65 px-5 py-2.5 backdrop-blur-md">
                <img
                  src="/logos/vietqr-official.svg"
                  alt="VietQR"
                  width={78}
                  height={22}
                  className="h-5 w-auto brightness-0 invert"
                />
                <img
                  src="/logos/napas247-official.svg"
                  alt="NAPAS 247"
                  width={74}
                  height={14}
                  className="h-3.5 w-auto brightness-0 invert opacity-90"
                />
              </div>
              <p className="w-fit rounded-full bg-[#0B0D12]/55 px-4 py-2 text-xs font-medium text-white/92 backdrop-blur-md">
                Chuẩn EMVCo · Danh bạ {REAL_BANKS_META.totalInRegistry} ngân hàng Việt Nam
              </p>
              <p className="w-fit rounded-full bg-[#0B0D12]/55 px-4 py-2 text-xs font-medium text-white/92 backdrop-blur-md">
                Chuyển khoản trực tiếp giữa hai tài khoản
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. QUIET OPEN GLIDING STRIP OF OFFICIAL VIETNAMESE BANK MARKS */}
      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto flex max-w-[1360px] flex-col justify-between gap-2 px-5 sm:flex-row sm:items-end sm:px-8">
          <p className="text-sm font-medium text-[#4A5160]">
            Tương thích chuẩn tra cứu{' '}
            <span className="font-semibold text-[#111318]">
              {REAL_BANKS_META.totalInRegistry} ngân hàng &amp; tổ chức
            </span>{' '}
            từ danh bạ công khai VietQR
          </p>
          <Link
            to="/ngan-hang"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#111318] transition-colors hover:text-[#E53924]"
          >
            Tra cứu mã BIN &amp; SWIFT
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="relative mt-9 overflow-hidden py-4">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent sm:w-36"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent sm:w-36"
          />

          <div className="animate-logo-glide items-center gap-12 sm:gap-16">
            {row1.map((bank, i) => (
              <Link
                key={`${bank.code}-a-${i}`}
                to={`/ngan-hang/${bank.code.toLowerCase()}`}
                className="shrink-0 opacity-85 transition-all duration-200 hover:scale-105 hover:opacity-100"
                title={`${bank.shortName} · BIN ${bank.bin}`}
              >
                <img
                  src={bank.logoPath}
                  alt={bank.shortName}
                  width={96}
                  height={36}
                  decoding="async"
                  className="h-9 w-auto object-contain sm:h-11"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. REVOLUT-BUSINESS / ADYEN DEEP OBSIDIAN SEAMLESS STUDIO SECTION */}
      <section className="bg-black py-28 text-white lg:py-36">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
          <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
            <div className="min-w-0 lg:col-span-5">
              <Reveal>
                <h2 className="text-3xl leading-[1.08] font-semibold tracking-[-0.03em] text-white sm:text-4xl lg:text-[48px]">
                  Một mã QR duy nhất.
                  <span className="mt-1 block text-white/55">Mọi điểm chạm bán hàng.</span>
                </h2>
              </Reveal>

              <div className="mt-12 divide-y divide-white/12">
                {INTERACTIVE_MODES.map((mode, idx) => {
                  const isActive = idx === activeMode;
                  return (
                    <div key={mode.key} className="py-6 first:pt-0">
                      <button
                        type="button"
                        onClick={() => setActiveMode(idx)}
                        className="flex w-full cursor-pointer items-center justify-between gap-4 text-left"
                      >
                        <span
                          className={`text-lg font-medium transition-colors sm:text-xl ${
                            isActive ? 'text-white' : 'text-white/50 hover:text-white/80'
                          }`}
                        >
                          {mode.title}
                        </span>
                        <span
                          aria-hidden="true"
                          className={`h-2 w-2 shrink-0 rounded-full transition-colors ${
                            isActive ? 'bg-[#E53924]' : 'bg-white/20'
                          }`}
                        />
                      </button>

                      {isActive && (
                        <div className="mt-3.5 pr-6">
                          <p className="text-sm leading-relaxed text-white/70">{mode.detail}</p>
                          <Link
                            to={mode.to}
                            className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-white hover:text-[#E53924]"
                          >
                            {mode.cta}
                            <ArrowRight className="h-4 w-4" />
                          </Link>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="min-w-0 lg:col-span-7">
              <RealPhoto
                id="art-dark-phone-vietqr"
                alt="Điện thoại hiển thị mã VietQR MB Bank trong ánh sáng studio nền tối"
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="mx-auto aspect-[4/3] w-full max-w-3xl object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4. STICKY EDITORIAL STORYTELLING — HOW NAPAS 247 DIRECT FLOW WORKS */}
      <section className="bg-white py-28 lg:py-36">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
          <div className="grid items-start gap-14 lg:grid-cols-12 lg:gap-16">
            <div className="min-w-0 lg:sticky lg:top-28 lg:col-span-5">
              <div className="flex items-center gap-4">
                <img src="/logos/vietqr-official.svg" alt="VietQR" width={88} height={26} className="h-6 w-auto" />
                <img src="/logos/napas247-official.svg" alt="NAPAS 247" width={82} height={16} className="h-3.5 w-auto" />
              </div>

              <h2 className="mt-7 text-3xl leading-[1.08] font-semibold tracking-[-0.03em] text-[#111318] sm:text-4xl lg:text-[46px]">
                Dòng tiền đi thẳng.
                <span className="mt-1 block text-[#5E6573]">Không qua ví trung gian.</span>
              </h2>

              <p className="mt-5 max-w-md text-[15px] leading-relaxed text-[#4A5160]">
                Ba nhịp đơn giản của mô hình chuyển khoản tài khoản-đến-tài khoản (Account-to-Account)
                theo chuẩn liên ngân hàng quốc gia tại Việt Nam.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/cach-hoat-dong"
                  className="inline-flex items-center gap-2 rounded-full bg-[#111318] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#E53924]"
                >
                  Xem sơ đồ cách hoạt động
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/bao-mat"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#111318] hover:text-[#E53924]"
                >
                  Kiến trúc an toàn
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="min-w-0 space-y-20 lg:col-span-7">
              {FLOW_SCENES.map((scene) => (
                <Reveal key={scene.title}>
                  <article>
                    <Link to={scene.to} className="group block overflow-hidden rounded-[28px] sm:rounded-[34px]">
                      <RealPhoto
                        id={scene.photo}
                        alt={scene.alt}
                        sizes="(max-width: 1024px) 100vw, 56vw"
                        className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                      />
                    </Link>
                    <div className="mt-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                      <div className="max-w-xl">
                        <h3 className="text-xl font-semibold tracking-[-0.02em] text-[#111318] sm:text-2xl">
                          {scene.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#4A5160]">
                          {scene.caption}
                        </p>
                      </div>
                      <Link
                        to={scene.to}
                        className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-[#111318] hover:text-[#E53924]"
                      >
                        Chi tiết
                        <ArrowUpRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. WARM CHAMPAGNE STUDIO + INTERACTIVE LIVE VIETQR SWITCHER */}
      <section className="bg-gradient-to-b from-[#E5D7CC] via-[#EFE7E0] to-[#F7F3F0] py-28 lg:py-36">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
          <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-12">
            <div className="min-w-0 lg:col-span-6">
              <div className="overflow-hidden rounded-[32px]">
                <RealPhoto
                  id="art-studio-phone-vietqr"
                  alt="Tay cầm điện thoại hiển thị mã VietQR ngân hàng ACB trên nền studio ấm"
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>

            <div className="min-w-0 lg:col-span-6">
              <h2 className="text-3xl leading-[1.1] font-semibold tracking-[-0.03em] text-[#111318] sm:text-4xl lg:text-[44px]">
                Thử đổi ngân hàng.
                <span className="mt-1 block text-[#55524D]">Xem mã VietQR thật cập nhật ngay.</span>
              </h2>
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#43413D]">
                Dữ liệu ảnh tải trực tiếp từ chuẩn công khai{' '}
                <span className="font-mono text-[#111318]">img.vietqr.io</span> với tài khoản mẫu{' '}
                <span className="font-mono text-[#111318]">0000000000</span>.
              </p>

              <div className="mt-7 grid grid-cols-3 gap-2.5 sm:max-w-md">
                {LIVE_STUDIO_BANKS.map((bank) => {
                  const active = bank.code === currentBank.code;
                  return (
                    <button
                      key={bank.code}
                      type="button"
                      onClick={() => setSelectedBankCode(bank.code)}
                      className={`flex cursor-pointer items-center justify-center rounded-2xl bg-white px-3 py-3 transition-all ${
                        active
                          ? 'ring-2 ring-[#111318] shadow-md'
                          : 'opacity-80 hover:opacity-100'
                      }`}
                      title={`${bank.shortName} · BIN ${bank.bin}`}
                    >
                      <img
                        src={bank.logoPath}
                        alt={bank.shortName}
                        width={68}
                        height={24}
                        className="h-5 w-auto object-contain"
                      />
                    </button>
                  );
                })}
              </div>

              <div className="mt-8 flex flex-col items-start gap-6 sm:flex-row sm:items-center">
                <div className="w-48 shrink-0 overflow-hidden rounded-2xl bg-white p-2.5 shadow-[0_24px_48px_-16px_rgba(17,19,24,0.22)]">
                  <img
                    src={liveQrUrl}
                    alt={`Mã VietQR mẫu của ${currentBank.shortName}`}
                    width={540}
                    height={640}
                    loading="lazy"
                    className="h-auto w-full rounded-xl"
                  />
                </div>

                <div>
                  <p className="font-mono text-xs text-[#4F4C47]">
                    {currentBank.code} · BIN {currentBank.bin}
                  </p>
                  <p className="mt-1 text-2xl font-semibold text-[#111318]">
                    {currentBank.shortName}
                  </p>
                  <p className="mt-1 max-w-xs text-xs leading-relaxed text-[#4F4C47]">
                    {currentBank.name}
                  </p>
                  <div className="mt-5 flex flex-wrap items-center gap-4">
                    <Link
                      to={`/vietqr?bank=${currentBank.code}`}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#111318] px-5 py-2.5 text-xs font-medium text-white transition-colors hover:bg-[#E53924]"
                    >
                      Tùy chỉnh trong Studio
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <a
                      href={liveQrUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#111318] hover:text-[#E53924]"
                    >
                      Ảnh gốc <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. EXPANDED 5-INDUSTRY VIETNAMESE COMMERCE EDITORIAL MAGAZINE GALLERY */}
      <section className="bg-white py-28 lg:py-36">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h2 className="max-w-xl text-3xl leading-[1.08] font-semibold tracking-[-0.03em] text-[#111318] sm:text-4xl lg:text-[46px]">
              Thiết kế cho nhịp kinh doanh thực tế tại Việt Nam.
            </h2>
            <Link
              to="/giai-phap"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#111318] hover:text-[#E53924]"
            >
              Xem đủ 10 ngành nghề
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Row 1: Sweeping Wide Editorial Lead */}
          <Reveal>
            <Link
              to="/giai-phap/quan-ca-phe"
              className="group relative mt-12 block overflow-hidden rounded-[28px] sm:rounded-[34px]"
            >
              <RealPhoto
                id="art-vn-cafe-counter"
                alt="Quầy pha chế quán cà phê hiện đại tại Việt Nam"
                sizes="(max-width: 1360px) 100vw, 1360px"
                className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-[1.02] sm:aspect-[16/8] lg:min-h-[480px]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0B0D12]/80 via-[#0B0D12]/15 to-transparent"
              />
              <div className="absolute right-7 bottom-7 left-7 flex items-end justify-between gap-4 text-white sm:right-10 sm:bottom-10 sm:left-10">
                <div>
                  <p className="text-2xl font-semibold tracking-[-0.02em] sm:text-3xl">
                    Quán cà phê &amp; Quầy F&amp;B
                  </p>
                  <p className="mt-1.5 text-sm text-white/85">
                    Quét mã tại quầy, giảm chờ giờ cao điểm.
                  </p>
                </div>
                <ArrowUpRight className="h-6 w-6 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </Link>
          </Reveal>

          {/* Row 2: Tall Asymmetric 7 + 5 */}
          <div className="mt-6 grid gap-6 lg:grid-cols-12">
            <Link
              to="/giai-phap/nha-hang"
              className="group relative overflow-hidden rounded-[28px] lg:col-span-7"
            >
              <RealPhoto
                id="photo-restaurant"
                alt="Không gian nhà hàng ấm cúng buổi tối"
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="aspect-[4/3] h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03] lg:min-h-[440px]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0B0D12]/80 via-transparent to-transparent"
              />
              <div className="absolute right-7 bottom-7 left-7 flex items-end justify-between text-white sm:right-9 sm:bottom-9 sm:left-9">
                <div>
                  <p className="text-xl font-semibold sm:text-2xl">Nhà hàng &amp; Ẩm thực</p>
                  <p className="mt-1 text-xs text-white/80 sm:text-sm">
                    Thanh toán ngay tại bàn ăn, tách rõ từng hóa đơn.
                  </p>
                </div>
                <ArrowUpRight className="h-5 w-5 shrink-0" />
              </div>
            </Link>

            <Link
              to="/giai-phap/thoi-trang"
              className="group relative overflow-hidden rounded-[28px] lg:col-span-5"
            >
              <RealPhoto
                id="photo-fashion"
                alt="Không gian cửa hàng thời trang tối giản"
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="aspect-[4/3] h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03] lg:min-h-[440px]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0B0D12]/80 via-transparent to-transparent"
              />
              <div className="absolute right-7 bottom-7 left-7 flex items-end justify-between text-white sm:right-9 sm:bottom-9 sm:left-9">
                <div>
                  <p className="text-xl font-semibold sm:text-2xl">Thời trang &amp; Boutique</p>
                  <p className="mt-1 text-xs text-white/80 sm:text-sm">
                    Tinh gọn quầy thu ngân, giữ trọn thẩm mỹ thương hiệu.
                  </p>
                </div>
                <ArrowUpRight className="h-5 w-5 shrink-0" />
              </div>
            </Link>
          </div>

          {/* Row 3: Reversed Tall Asymmetric 5 + 7 */}
          <div className="mt-6 grid gap-6 lg:grid-cols-12">
            <Link
              to="/giai-phap/khach-san-homestay"
              className="group relative overflow-hidden rounded-[28px] lg:col-span-5"
            >
              <RealPhoto
                id="photo-hotel"
                alt="Khu nghỉ dưỡng và lưu trú ven biển"
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="aspect-[4/3] h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03] lg:min-h-[420px]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0B0D12]/80 via-transparent to-transparent"
              />
              <div className="absolute right-7 bottom-7 left-7 flex items-end justify-between text-white sm:right-9 sm:bottom-9 sm:left-9">
                <div>
                  <p className="text-xl font-semibold sm:text-2xl">Khách sạn &amp; Lưu trú</p>
                  <p className="mt-1 text-xs text-white/80 sm:text-sm">
                    Thu cọc đặt phòng rõ mã booking, lễ tân đối chiếu ngay.
                  </p>
                </div>
                <ArrowUpRight className="h-5 w-5 shrink-0" />
              </div>
            </Link>

            <Link
              to="/giai-phap/thuong-mai-dien-tu"
              className="group relative overflow-hidden rounded-[28px] lg:col-span-7"
            >
              <RealPhoto
                id="photo-packaging"
                alt="Kho vận và xử lý đơn hàng thương mại điện tử"
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="aspect-[4/3] h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03] lg:min-h-[420px]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0B0D12]/80 via-transparent to-transparent"
              />
              <div className="absolute right-7 bottom-7 left-7 flex items-end justify-between text-white sm:right-9 sm:bottom-9 sm:left-9">
                <div>
                  <p className="text-xl font-semibold sm:text-2xl">Thương mại điện tử &amp; Kho vận</p>
                  <p className="mt-1 text-xs text-white/80 sm:text-sm">
                    Nhúng mã VietQR gắn sẵn mã đơn vào trang thanh toán trực tuyến.
                  </p>
                </div>
                <ArrowUpRight className="h-5 w-5 shrink-0" />
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* 7. OPEN-STANDARD ECOSYSTEM & DEVELOPER SHOWCASE (STRIPE ENERGY) */}
      <section className="bg-[#111318] py-28 text-white lg:py-36">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
          <div className="grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="text-3xl leading-[1.08] font-semibold tracking-[-0.03em] text-white sm:text-4xl lg:text-[46px]">
                Dành cho cửa hàng trực tuyến
                <span className="mt-1 block text-white/55">và đội ngũ kỹ thuật.</span>
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm leading-relaxed text-white/70 sm:text-base">
                Mọi đặc tả URL tạo ảnh VietQR, danh bạ mã BIN JSON và mẫu đối chiếu chữ ký Webhook
                đều trình bày mở, rõ ràng và dễ kiểm chứng.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-4">
                <Link
                  to="/tai-lieu"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-sm font-medium text-[#111318] transition-colors hover:bg-[#E53924] hover:text-white"
                >
                  Đọc tài liệu kỹ thuật
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/tich-hop"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-white/85 hover:text-white"
                >
                  Xem đủ 19 công cụ
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* Crisp Unboxed Official Platform Logos Strip */}
          <div className="mt-12 flex flex-wrap items-center gap-3">
            {DEV_PLATFORMS.map((p) => (
              <Link
                key={p.name}
                to="/tich-hop"
                className="inline-flex items-center gap-2.5 rounded-full bg-white/[0.08] py-2 pr-4 pl-2.5 text-xs font-medium text-white/90 transition-colors hover:bg-white/[0.15]"
              >
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white p-1">
                  <img src={p.logo} alt={p.name} width={16} height={16} loading="lazy" className="h-4 w-4 object-contain" />
                </span>
                {p.name}
              </Link>
            ))}
          </div>

          {/* Asymmetric Real Developer Photo + Live Open-Standard Code Tabs */}
          <div className="mt-14 grid items-stretch gap-8 lg:grid-cols-12">
            <div className="overflow-hidden rounded-[28px] lg:col-span-5">
              <RealPhoto
                id="photo-code-laptop"
                alt="Lập trình viên tích hợp chuẩn thanh toán mở"
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="aspect-[4/3] h-full w-full object-cover"
              />
            </div>

            <div className="flex flex-col justify-between overflow-hidden rounded-[28px] bg-[#181B22] p-6 sm:p-8 lg:col-span-7">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  {CODE_TABS.map((tab, idx) => (
                    <button
                      key={tab.key}
                      type="button"
                      onClick={() => setCodeTab(idx)}
                      className={`cursor-pointer rounded-full px-4 py-1.5 font-mono text-xs font-medium transition-colors ${
                        codeTab === idx
                          ? 'bg-white text-[#111318]'
                          : 'bg-white/10 text-white/75 hover:bg-white/15 hover:text-white'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <pre className="mt-6 overflow-x-auto whitespace-pre-wrap break-words font-mono text-xs leading-6 text-white/90 sm:text-[13px]">
                  <code>{CODE_TABS[codeTab].code}</code>
                </pre>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-3 pt-4 text-xs text-white/60">
                <span className="font-mono">RFC 2104 · EMVCo VietQR · api.vietqr.io</span>
                <Link
                  to="/tai-lieu/kiem-tra-chu-ky-webhook"
                  className="inline-flex items-center gap-1 font-medium text-white hover:text-[#E53924]"
                >
                  Xem mẫu PHP, Python &amp; Go
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. CLEAN OPEN FAQ ACCORDION (ZERO CARD SPAM) */}
      <section className="bg-white py-24 lg:py-32">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="text-3xl font-semibold tracking-[-0.03em] text-[#111318] sm:text-4xl">
                Câu hỏi thường gặp.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4A5160]">
                Giải đáp trực diện về chuẩn VietQR, tính minh bạch dữ liệu và phạm vi của trang giới
                thiệu KiPay.
              </p>
              <Link
                to="/hoi-dap"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-[#111318] hover:text-[#E53924]"
              >
                Xem toàn bộ câu hỏi
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="divide-y divide-[#E6E2DA] lg:col-span-8">
              {HOME_FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q} className="py-5 first:pt-0">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 text-left"
                    >
                      <span className="text-base font-medium text-[#111318] sm:text-lg">
                        {item.q}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#5E6573] transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#E53924]' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="mt-3 pr-8 text-sm leading-relaxed text-[#4A5160]">{item.a}</p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 9 & 10. EDITORIAL INDEX + TALL FULL-BLEED SAIGON BLUE-HOUR CLOSING */}
      <section className="bg-[#FAF9F6] py-24 lg:py-32">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="text-2xl font-semibold tracking-[-0.025em] text-[#111318] sm:text-3xl">
                Khám phá chi tiết từng chuyên mục.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4A5160]">
                Mọi thông số ngân hàng, cấu trúc mã QR và tài liệu kỹ thuật đều đối chiếu từ nguồn
                công khai.
              </p>
            </div>

            <div className="divide-y divide-[#E6E2DA] lg:col-span-8">
              {EDITORIAL_INDEX.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="group flex items-center justify-between gap-4 py-4 first:pt-0 transition-colors"
                >
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-6">
                    <span className="w-28 shrink-0 font-mono text-xs text-[#646B78]">
                      {item.label}
                    </span>
                    <span className="text-base font-medium text-[#111318] group-hover:text-[#E53924] sm:text-lg">
                      {item.title}
                    </span>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#646B78] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#E53924]" />
                </Link>
              ))}
            </div>
          </div>

          <div className="relative mt-20 overflow-hidden rounded-[30px] sm:rounded-[38px]">
            <RealPhoto
              id="art-saigon-bluehour"
              alt="Toàn cảnh Bitexco và sông Sài Gòn giờ xanh phản chiếu ánh đèn"
              sizes="(max-width: 1360px) 100vw, 1360px"
              className="aspect-[16/10] min-h-[360px] w-full object-cover sm:aspect-[16/8] lg:min-h-[520px]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#0B0D12]/80 via-[#0B0D12]/40 to-transparent"
            />
            <div className="absolute inset-0 flex flex-col justify-end p-7 sm:p-12 lg:p-16">
              <h2 className="max-w-lg text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl lg:text-5xl">
                Thử chuẩn VietQR trực tiếp ngay lúc này.
              </h2>
              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/vietqr"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-medium text-[#111318] transition-colors hover:bg-[#E53924] hover:text-white"
                >
                  Mở VietQR Studio
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/tai-lieu"
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-6 py-3.5 text-sm font-medium text-white backdrop-blur-md transition-colors hover:bg-white/25"
                >
                  Đọc tài liệu kỹ thuật
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
