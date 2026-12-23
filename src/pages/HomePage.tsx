import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, ExternalLink } from 'lucide-react';
import { RealPhoto } from '../components/RealPhoto';
import { Reveal } from '../components/Reveal';
import { SeoHead } from '../components/SeoHead';
import { FEATURED_BANKS, REAL_BANKS_META } from '../data/realEcosystem';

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

const LIVE_STUDIO_BANKS = FEATURED_BANKS.slice(0, 6);

const EDITORIAL_INDEX = [
  { label: 'Sản phẩm', title: 'Chuẩn VietQR EMVCo & NAPAS 247', to: '/san-pham' },
  { label: 'Giải pháp', title: '10 bối cảnh kinh doanh tại Việt Nam', to: '/giai-phap' },
  { label: 'Danh bạ', title: '78 ngân hàng kèm mã BIN & SWIFT chính thức', to: '/ngan-hang' },
  { label: 'Hệ sinh thái', title: '19 công cụ thương mại, thông báo & backend', to: '/tich-hop' },
  { label: 'Nhà phát triển', title: 'Đặc tả URL img.vietqr.io & HMAC-SHA256', to: '/tai-lieu' },
  { label: 'Minh bạch', title: 'Nguồn kiểm chứng dữ liệu & kiến trúc an toàn', to: '/ve-kipay' },
];

export function HomePage() {
  const [activeMode, setActiveMode] = useState(0);
  const [selectedBankCode, setSelectedBankCode] = useState(LIVE_STUDIO_BANKS[0]?.code ?? 'VCB');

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

      {/* 1. MOLLIE-INSPIRED MONUMENTAL MASTHEAD + FULL-WIDTH CINEMA PHOTO STAGE */}
      <section className="bg-white pt-6 pb-16 sm:pt-10 lg:pt-10 lg:pb-24">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
          {/* Top Editorial Masthead */}
          <div className="grid items-end gap-6 lg:grid-cols-12 lg:gap-8">
            <div className="min-w-0 lg:col-span-8">
              <h1 className="text-[36px] leading-[1.06] font-semibold tracking-[-0.035em] text-[#111318] sm:text-5xl lg:text-[56px] xl:text-[62px]">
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

          {/* Monumental Full-Width Real-Photo iPhone 15 Pro VietQR Cinema Stage */}
          <div className="relative mt-8 overflow-hidden rounded-[26px] bg-[#16191F] sm:rounded-[34px] lg:mt-9">
            <RealPhoto
              id="art-hero-iphone-vietqr"
              alt="Tay cầm iPhone hiển thị mã thanh toán VietQR chuẩn NAPAS 247 trong ánh sáng tự nhiên"
              priority
              sizes="(max-width: 1360px) 100vw, 1360px"
              className="aspect-[16/10] w-full object-cover object-center sm:aspect-[16/9] lg:aspect-[21/9.6]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0B0D12]/60 via-transparent to-transparent"
            />

            {/* Restrained Mollie-style floating translucent facts at TOP-LEFT on Desktop (>=1024px) */}
            <div className="hidden flex-col gap-2.5 lg:absolute lg:top-9 lg:left-9 lg:flex">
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
      <section className="bg-white py-10 lg:py-14">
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

        <div className="relative mt-8 overflow-hidden py-3">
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
                  className="h-8 w-auto object-contain sm:h-10"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. REVOLUT-BUSINESS / ADYEN DEEP OBSIDIAN SEAMLESS STUDIO SECTION */}
      <section className="bg-black py-20 text-white lg:py-28">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="min-w-0 lg:col-span-5">
              <Reveal>
                <h2 className="text-3xl leading-[1.08] font-semibold tracking-[-0.03em] text-white sm:text-4xl lg:text-[46px]">
                  Một mã QR duy nhất.
                  <span className="mt-1 block text-white/55">Mọi điểm chạm bán hàng.</span>
                </h2>
              </Reveal>

              <div className="mt-10 divide-y divide-white/10">
                {INTERACTIVE_MODES.map((mode, idx) => {
                  const isActive = idx === activeMode;
                  return (
                    <div key={mode.key} className="py-5 first:pt-0">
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
                        <div className="mt-3 pr-6">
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

            {/* Seamless pitch-black studio composite — ZERO border, melts right into #000000 */}
            <div className="min-w-0 lg:col-span-7">
              <RealPhoto
                id="art-dark-phone-vietqr"
                alt="Điện thoại hiển thị mã VietQR MB Bank trong ánh sáng studio nền tối"
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="mx-auto aspect-[3/2] w-full max-w-2xl object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4. WARM CHAMPAGNE STUDIO + INTERACTIVE LIVE VIETQR SWITCHER */}
      <section className="bg-gradient-to-b from-[#E5D7CC] via-[#EFE7E0] to-[#F7F3F0] py-20 lg:py-28">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
            {/* Seamless champagne-stone composite blending cleanly into #DFD7CF */}
            <div className="min-w-0 lg:col-span-6">
              <div className="overflow-hidden rounded-[30px]">
                <RealPhoto
                  id="art-studio-phone-vietqr"
                  alt="Tay cầm điện thoại hiển thị mã VietQR ngân hàng ACB trên nền studio ấm"
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            </div>

            <div className="min-w-0 lg:col-span-6">
              <h2 className="text-3xl leading-[1.1] font-semibold tracking-[-0.03em] text-[#111318] sm:text-4xl">
                Thử đổi ngân hàng.
                <span className="mt-1 block text-[#55524D]">Xem mã VietQR thật cập nhật ngay.</span>
              </h2>
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#43413D]">
                Dữ liệu ảnh tải trực tiếp từ chuẩn công khai{' '}
                <span className="font-mono text-[#111318]">img.vietqr.io</span> với tài khoản mẫu{' '}
                <span className="font-mono text-[#111318]">0000000000</span>.
              </p>

              {/* Clean 3x2 bank selector */}
              <div className="mt-6 grid grid-cols-3 gap-2.5 sm:max-w-md">
                {LIVE_STUDIO_BANKS.map((bank) => {
                  const active = bank.code === currentBank.code;
                  return (
                    <button
                      key={bank.code}
                      type="button"
                      onClick={() => setSelectedBankCode(bank.code)}
                      className={`flex cursor-pointer items-center justify-center rounded-2xl bg-white px-3 py-2.5 transition-all ${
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

              {/* Clean Live Official VietQR Specimen Preview */}
              <div className="mt-7 flex flex-col items-start gap-6 sm:flex-row sm:items-center">
                <div className="w-44 shrink-0 overflow-hidden rounded-2xl bg-white p-2.5 shadow-[0_24px_48px_-16px_rgba(17,19,24,0.22)]">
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
                  <p className="mt-1 text-xl font-semibold text-[#111318]">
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

      {/* 5. MOLLIE-STYLE FULL-BLEED VIETNAMESE COMMERCE EDITORIAL GALLERY */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h2 className="max-w-xl text-3xl leading-[1.08] font-semibold tracking-[-0.03em] text-[#111318] sm:text-4xl lg:text-[44px]">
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

          {/* Wide Heroic Authentic Vietnamese Modern Cafe Bar */}
          <Reveal>
            <Link
              to="/giai-phap/quan-ca-phe"
              className="group relative mt-10 block overflow-hidden rounded-[28px] sm:rounded-[34px]"
            >
              <RealPhoto
                id="art-vn-cafe-counter"
                alt="Quầy pha chế quán cà phê hiện đại tại Việt Nam"
                sizes="(max-width: 1360px) 100vw, 1360px"
                className="aspect-[16/9] w-full object-cover transition-transform duration-700 group-hover:scale-[1.02] sm:aspect-[21/9]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0B0D12]/80 via-[#0B0D12]/15 to-transparent"
              />
              <div className="absolute right-7 bottom-7 left-7 flex items-end justify-between gap-4 text-white sm:right-10 sm:bottom-9 sm:left-10">
                <div>
                  <p className="text-2xl font-semibold tracking-[-0.02em] sm:text-3xl">
                    Quán cà phê &amp; Quầy F&amp;B
                  </p>
                  <p className="mt-1 text-sm text-white/80">
                    Quét mã tại quầy, giảm chờ giờ cao điểm.
                  </p>
                </div>
                <ArrowUpRight className="h-6 w-6 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </Link>
          </Reveal>

          {/* Asymmetric 7 + 5 Editorial Photo Pair */}
          <div className="mt-6 grid gap-6 lg:grid-cols-12">
            <Link
              to="/giai-phap/nha-hang"
              className="group relative overflow-hidden rounded-[28px] lg:col-span-7"
            >
              <RealPhoto
                id="photo-restaurant"
                alt="Không gian nhà hàng ấm cúng buổi tối"
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0B0D12]/80 via-transparent to-transparent"
              />
              <div className="absolute right-7 bottom-7 left-7 flex items-end justify-between text-white">
                <div>
                  <p className="text-xl font-semibold sm:text-2xl">Nhà hàng &amp; Ẩm thực</p>
                  <p className="mt-0.5 text-xs text-white/80 sm:text-sm">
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
                className="aspect-[16/10] h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0B0D12]/80 via-transparent to-transparent"
              />
              <div className="absolute right-7 bottom-7 left-7 flex items-end justify-between text-white">
                <div>
                  <p className="text-xl font-semibold sm:text-2xl">Thời trang &amp; Bán lẻ</p>
                  <p className="mt-0.5 text-xs text-white/80 sm:text-sm">
                    Tinh gọn quầy thu ngân, giữ trọn thẩm mỹ thương hiệu.
                  </p>
                </div>
                <ArrowUpRight className="h-5 w-5 shrink-0" />
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* 6. CLEAN ARCHITECTURAL DIRECTORY + SAIGON BLUE-HOUR RIVER CLOSING */}
      <section className="bg-[#FAF9F6] py-20 lg:py-24">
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

          {/* Full-Bleed Blue-Hour Bitexco & Saigon River Closing Stage */}
          <div className="relative mt-16 overflow-hidden rounded-[30px] sm:rounded-[38px]">
            <RealPhoto
              id="art-saigon-bluehour"
              alt="Toàn cảnh Bitexco và sông Sài Gòn giờ xanh phản chiếu ánh đèn"
              sizes="(max-width: 1360px) 100vw, 1360px"
              className="aspect-[16/9] min-h-[300px] w-full object-cover sm:aspect-[21/9]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#0B0D12]/80 via-[#0B0D12]/40 to-transparent"
            />
            <div className="absolute inset-0 flex flex-col justify-end p-7 sm:p-12 lg:p-16">
              <h2 className="max-w-lg text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl lg:text-5xl">
                Thử chuẩn VietQR trực tiếp ngay lúc này.
              </h2>
              <div className="mt-6 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/vietqr"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-medium text-[#111318] transition-colors hover:bg-[#E53924] hover:text-white"
                >
                  Mở VietQR Studio
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/tai-lieu"
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-6 py-3 text-sm font-medium text-white backdrop-blur-md transition-colors hover:bg-white/25"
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
