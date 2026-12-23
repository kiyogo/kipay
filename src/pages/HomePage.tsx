import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, ChevronDown } from 'lucide-react';
import { RealPhoto, type PhotoId } from '../components/RealPhoto';
import { Reveal } from '../components/Reveal';
import { SeoHead } from '../components/SeoHead';
import { FEATURED_BANKS, REAL_BANKS_META, REAL_PLATFORMS } from '../data/realEcosystem';

const LIVE_BANKS = FEATURED_BANKS.slice(0, 6);
const INTEGRATIONS_PREVIEW = REAL_PLATFORMS.slice(0, 10);

const STORE_SCENES: {
  photo: PhotoId;
  alt: string;
  title: string;
  sub: string;
  to: string;
}[] = [
  {
    photo: 'art-v5-cafe-human-kipay',
    alt: 'Quầy cà phê Việt Nam cùng màn hình thanh toán KiPay',
    title: 'Quán cà phê và đồ uống',
    sub: 'Khách quét ngay tại quầy, nhận đơn nhanh giờ cao điểm',
    to: '/giai-phap/quan-ca-phe',
  },
  {
    photo: 'art-v5-restaurant-kipay',
    alt: 'Không gian nhà hàng cùng màn hình mã QR KiPay',
    title: 'Nhà hàng và quán ăn',
    sub: 'Quét thanh toán ngay tại bàn, rõ từng hóa đơn',
    to: '/giai-phap/nha-hang',
  },
  {
    photo: 'art-v5-shop-kipay',
    alt: 'Cửa hàng thời trang cùng trang chọn cách thanh toán KiPay',
    title: 'Cửa hàng thời trang và bán lẻ',
    sub: 'Quầy thu ngân gọn đẹp, nhiều lựa chọn thanh toán',
    to: '/giai-phap/thoi-trang',
  },
];

const QUICK_FAQS = [
  {
    q: 'Tiền khách chuyển đi về đâu',
    a: 'Tiền chuyển thẳng từ ngân hàng người mua sang tài khoản ngân hàng của bạn, không qua ví giữ hộ',
  },
  {
    q: 'Khách hàng có cần tải ứng dụng mới không',
    a: 'Không cần, khách mở ngay ứng dụng ngân hàng đang có trên điện thoại để quét mã',
  },
  {
    q: 'Có thể dùng thử tạo mã QR ngay không',
    a: 'Có, bạn bấm vào mục Tạo mã QR để chọn ngân hàng và xem thử mẫu ngay lập tức',
  },
  {
    q: 'Cửa hàng bán trên mạng có gắn được không',
    a: 'Có, KiPay có trang thanh toán riêng cùng tài liệu kết nối rõ ràng cho website bán hàng',
  },
];

export function HomePage() {
  const [selectedBankCode, setSelectedBankCode] = useState(LIVE_BANKS[0]?.code ?? 'VCB');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const marqueeBanks = FEATURED_BANKS.slice(0, 14);
  const row1 = [...marqueeBanks, ...marqueeBanks];
  const currentBank = LIVE_BANKS.find((b) => b.code === selectedBankCode) ?? LIVE_BANKS[0];
  const liveQrUrl = `https://img.vietqr.io/image/${currentBank.bin}-0000000000-compact2.png?amount=200000&addInfo=KIPAY&accountName=KIPAY`;

  return (
    <>
      <SeoHead
        title="KiPay — Thanh toán nhanh về thẳng ngân hàng"
        description="KiPay giúp cửa hàng, quán cà phê và website bán hàng nhận chuyển khoản mã QR nhanh gọn về thẳng tài khoản ngân hàng"
        path="/"
      />

      {/* 1. HERO: 3-COLOR BRAND PALETTE (BLUE #1456C6 + WARM BROWN #F5EFE7 + ORANGE #F26522) + SEPAY-STYLE DIAGONAL REAL PRODUCT FAN */}
      <section className="bg-gradient-to-b from-white via-[#FAF7F2] to-[#F5EFE7] pt-8 pb-20 sm:pt-12 lg:pt-14 lg:pb-28">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
          <div className="grid items-end gap-6 lg:grid-cols-12 lg:gap-8">
            <div className="min-w-0 lg:col-span-8">
              <h1 className="text-[30px] leading-[1.1] font-bold tracking-[-0.03em] text-[#0B1F3A] sm:text-5xl lg:text-[60px]">
                Thanh toán nhanh gọn
                <span className="mt-1 block text-[#1456C6]">Tiền về thẳng ngân hàng</span>
              </h1>
            </div>

            <div className="min-w-0 lg:col-span-4 lg:pb-1">
              <p className="text-[15px] leading-relaxed text-[#4A5568]">
                Khách quét mã là xong, cửa hàng nhận tiền ngay
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <Link
                  to="/vietqr"
                  className="inline-flex items-center gap-2 rounded-full bg-[#1456C6] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#F26522]"
                >
                  Thử tạo mã QR
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/ngan-hang"
                  className="inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#0B1F3A] shadow-sm transition-colors hover:bg-[#E8DDD0]"
                >
                  Xem ngân hàng
                </Link>
              </div>
            </div>
          </div>

          {/* Monumental Diagonal Multi-Screen Real KiPay Showcase (SePay Energy, 100% Real Product) */}
          <div className="mt-10 overflow-hidden rounded-[28px] shadow-[0_32px_80px_-24px_rgba(11,31,58,0.18)] sm:rounded-[36px] lg:mt-12">
            <RealPhoto
              id="art-v5-hero-sepay-fan"
              alt="Giao diện thanh toán KiPay thực tế trên máy tính và điện thoại xếp nghiêng chéo"
              priority
              sizes="(max-width: 1380px) 100vw, 1380px"
              className="aspect-[16/10] w-full object-cover lg:min-h-[680px]"
            />
          </div>
        </div>
      </section>

      {/* 2. OFFICIAL VIETNAMESE BANKS RIBBON — SINGLE-LINE HEADING */}
      <section className="bg-white py-16 lg:py-22">
        <div className="mx-auto flex max-w-[1380px] flex-col justify-between gap-3 px-5 sm:flex-row sm:items-end sm:px-8">
          <h2 className="text-2xl font-bold tracking-[-0.025em] text-[#0B1F3A] sm:text-3xl lg:text-[36px]">
            Hỗ trợ {REAL_BANKS_META.totalInRegistry} ngân hàng Việt Nam
          </h2>
          <Link
            to="/ngan-hang"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#1456C6] hover:text-[#F26522]"
          >
            Xem danh sách ngân hàng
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
                className="shrink-0 transition-transform duration-200 hover:scale-105"
                title={bank.shortName}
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

      {/* 3. REAL HUMAN HAND HOLDING IPHONE WITH REAL KIPAY APP — SUNLIT CINEMA BAND */}
      <section className="bg-[#F5EFE7] py-24 lg:py-32">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-3xl font-bold tracking-[-0.03em] text-[#0B1F3A] sm:text-4xl lg:text-[44px]">
                Cầm điện thoại quét là xong
              </h2>
              <p className="mt-2.5 text-sm text-[#4A5568] sm:text-base">
                Số tiền và nội dung điền sẵn, không lo chuyển nhầm
              </p>
            </div>
            <Link
              to="/san-pham"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#F26522] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1456C6]"
            >
              Xem sản phẩm
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <Reveal>
            <div className="mt-10 overflow-hidden rounded-[28px] shadow-[0_32px_80px_-24px_rgba(58,39,29,0.22)] sm:rounded-[36px]">
              <RealPhoto
                id="art-v5-phone-sunlit"
                alt="Tay người cầm iPhone hiển thị trang thanh toán KiPay ngoài ánh sáng tự nhiên"
                sizes="(max-width: 1380px) 100vw, 1380px"
                className="aspect-[16/10] w-full object-cover lg:aspect-[16/9] lg:min-h-[640px]"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. ESPRESSO BROWN + BLUE + ORANGE DIAGONAL PAYMENT METHODS SHOWCASE */}
      <section className="bg-[#1F1611] py-24 text-white lg:py-32">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl lg:text-[44px]">
                Nhiều cách thanh toán trên một trang
              </h2>
              <p className="mt-2.5 text-sm text-white/70 sm:text-base">
                Chuyển khoản mã QR, thẻ ngân hàng và ví gọn trong một màn hình
              </p>
            </div>
            <Link
              to="/cach-hoat-dong"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#FF8A50] hover:text-white"
            >
              Xem cách hoạt động
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <Reveal>
            <div className="mt-10 overflow-hidden rounded-[28px] sm:rounded-[36px]">
              <RealPhoto
                id="art-v5-diagonal-checkout"
                alt="Hai màn hình chọn phương thức và quét mã QR KiPay đặt nghiêng chéo"
                sizes="(max-width: 1380px) 100vw, 1380px"
                className="aspect-[16/10] w-full object-cover lg:min-h-[620px]"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. DEEP OBSIDIAN SEAMLESS 3D PHONE SHOWCASE */}
      <section className="bg-black py-24 text-white lg:py-32">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-5">
              <h2 className="text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl lg:text-[42px]">
                Rõ nét trên mọi màn hình
              </h2>
              <p className="mt-4 text-base leading-relaxed text-white/70">
                Giao diện hiển thị mượt mà từ điện thoại khách mua tới máy tính tại quầy thu ngân
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/san-pham/qr-tai-quay"
                  className="inline-flex items-center gap-2 rounded-full bg-[#1456C6] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#F26522]"
                >
                  Thanh toán tại quầy
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/san-pham/qr-truc-tuyen"
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/20"
                >
                  Bán hàng trực tuyến
                </Link>
              </div>
            </div>

            <div className="min-w-0 lg:col-span-7">
              <RealPhoto
                id="art-v5-phone-dark"
                alt="Tay cầm điện thoại hiển thị trang thanh toán KiPay nổi bật trong nền tối"
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="mx-auto aspect-[4/3] w-full max-w-3xl object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 6. REAL-LIFE STORES + REAL KIPAY SCREENS (HUMAN + SPACE + PRODUCT) — 1-LINE HEADING */}
      <section className="bg-white py-24 lg:py-32">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-3xl font-bold tracking-[-0.03em] text-[#0B1F3A] sm:text-4xl lg:text-[44px]">
                Dùng đẹp cho mọi cửa hàng
              </h2>
              <p className="mt-2 text-sm text-[#4A5568] sm:text-base">
                Quán cà phê, nhà hàng, cửa hàng thời trang tới khách sạn và kho giao nhận
              </p>
            </div>
            <Link
              to="/giai-phap"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#1456C6] hover:text-[#F26522]"
            >
              Xem 10 ngành nghề
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Large Heroic Cafe + Real KiPay Phone Composite */}
          <Reveal>
            <Link
              to={STORE_SCENES[0].to}
              className="group relative mt-10 block overflow-hidden rounded-[28px] sm:rounded-[34px]"
            >
              <RealPhoto
                id={STORE_SCENES[0].photo}
                alt={STORE_SCENES[0].alt}
                sizes="(max-width: 1380px) 100vw, 1380px"
                className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-[1.02] lg:aspect-[16/8.5] lg:min-h-[540px]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/85 via-transparent to-transparent"
              />
              <div className="absolute right-7 bottom-7 left-7 flex items-end justify-between gap-4 text-white sm:right-10 sm:bottom-9 sm:left-10">
                <div>
                  <p className="text-2xl font-bold sm:text-3xl">{STORE_SCENES[0].title}</p>
                  <p className="mt-1 text-sm text-white/85">{STORE_SCENES[0].sub}</p>
                </div>
                <ArrowUpRight className="h-6 w-6 shrink-0" />
              </div>
            </Link>
          </Reveal>

          {/* 2 Tall Side-by-Side Real Restaurant & Fashion Store Composites with Real KiPay UI */}
          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            {STORE_SCENES.slice(1).map((scene) => (
              <Link
                key={scene.to}
                to={scene.to}
                className="group relative overflow-hidden rounded-[28px]"
              >
                <RealPhoto
                  id={scene.photo}
                  alt={scene.alt}
                  sizes="(max-width: 1024px) 100vw, 49vw"
                  className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03] lg:min-h-[430px]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/85 via-transparent to-transparent"
                />
                <div className="absolute right-7 bottom-7 left-7 flex items-end justify-between gap-4 text-white">
                  <div>
                    <p className="text-xl font-bold sm:text-2xl">{scene.title}</p>
                    <p className="mt-1 text-xs text-white/85 sm:text-sm">{scene.sub}</p>
                  </div>
                  <ArrowUpRight className="h-5 w-5 shrink-0" />
                </div>
              </Link>
            ))}
          </div>

          {/* Additional Visual Pair: Hotel & Warehouse */}
          <div className="mt-6 grid gap-6 lg:grid-cols-12">
            <Link
              to="/giai-phap/khach-san-homestay"
              className="group relative overflow-hidden rounded-[28px] lg:col-span-5"
            >
              <RealPhoto
                id="art-v5-hotel-kipay"
                alt="Khách sạn và khu nghỉ dưỡng cùng màn hình đặt cọc KiPay"
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="aspect-[4/3] h-full w-full object-cover object-right transition-transform duration-700 group-hover:scale-[1.03] lg:min-h-[380px]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/80 via-transparent to-transparent"
              />
              <div className="absolute right-7 bottom-7 left-7 flex items-end justify-between text-white">
                <div>
                  <p className="text-xl font-bold">Khách sạn và lưu trú</p>
                  <p className="mt-1 text-xs text-white/85">Thu cọc đặt phòng rõ từng mã đặt chỗ</p>
                </div>
                <ArrowUpRight className="h-5 w-5 shrink-0" />
              </div>
            </Link>

            <Link
              to="/giai-phap/thuong-mai-dien-tu"
              className="group relative overflow-hidden rounded-[28px] lg:col-span-7"
            >
              <RealPhoto
                id="art-v5-ecommerce-kipay"
                alt="Kho đóng gói đơn hàng bán trực tuyến cùng màn hình thanh toán KiPay"
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="aspect-[16/10] h-full w-full object-cover object-right transition-transform duration-700 group-hover:scale-[1.03] lg:aspect-[16/9] lg:min-h-[380px]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/80 via-transparent to-transparent"
              />
              <div className="absolute right-7 bottom-7 left-7 flex items-end justify-between text-white">
                <div>
                  <p className="text-xl font-bold">Bán hàng trực tuyến và giao nhận</p>
                  <p className="mt-1 text-xs text-white/85">Khách quét trả trước ngay lúc đặt đơn</p>
                </div>
                <ArrowUpRight className="h-5 w-5 shrink-0" />
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* 7. WARM BROWN STUDIO + INTERACTIVE BANK QR PREVIEW (ZERO "ẢNH GỐC" LINK, ZERO JARGON) */}
      <section className="bg-gradient-to-b from-[#E5D7CC] via-[#EFE7E0] to-[#F7F3F0] py-24 lg:py-32">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-6">
              <div className="overflow-hidden rounded-[32px]">
                <RealPhoto
                  id="art-v5-phone-brown"
                  alt="Tay cầm điện thoại hiển thị trang thanh toán KiPay trên nền nâu ấm"
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>

            <div className="min-w-0 lg:col-span-6">
              <h2 className="text-3xl font-bold tracking-[-0.03em] text-[#0B1F3A] sm:text-4xl lg:text-[38px]">
                Chọn ngân hàng xem mã QR
              </h2>
              <p className="mt-3 text-sm text-[#4A433C] sm:text-base">
                Bấm chọn ngân hàng bên dưới để xem mẫu mã QR hiển thị ngay
              </p>

              <div className="mt-6 grid grid-cols-3 gap-2.5 sm:max-w-md">
                {LIVE_BANKS.map((bank) => {
                  const active = bank.code === currentBank.code;
                  return (
                    <button
                      key={bank.code}
                      type="button"
                      onClick={() => setSelectedBankCode(bank.code)}
                      className={`flex cursor-pointer items-center justify-center rounded-2xl bg-white px-3 py-3 transition-all ${
                        active
                          ? 'ring-2 ring-[#1456C6] shadow-md'
                          : 'opacity-85 hover:opacity-100'
                      }`}
                      title={bank.shortName}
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
                <div className="w-48 shrink-0 overflow-hidden rounded-2xl bg-white p-2.5 shadow-[0_24px_48px_-16px_rgba(11,31,58,0.2)]">
                  <img
                    src={liveQrUrl}
                    alt={`Mã thanh toán mẫu ${currentBank.shortName}`}
                    width={540}
                    height={640}
                    loading="lazy"
                    className="h-auto w-full rounded-xl"
                  />
                </div>

                <div>
                  <p className="text-2xl font-bold text-[#0B1F3A]">{currentBank.shortName}</p>
                  <p className="mt-1 max-w-xs text-xs leading-relaxed text-[#4A433C]">
                    {currentBank.name}
                  </p>
                  <div className="mt-5">
                    <Link
                      to={`/vietqr?bank=${currentBank.code}`}
                      className="inline-flex items-center gap-2 rounded-full bg-[#1456C6] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#F26522]"
                    >
                      Tùy chỉnh mã của bạn
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. DEEP LOGO NAVY (#0B1F3A) REAL KIPAY API & TRANSACTION LOOKUP DIAGONAL SHOWCASE */}
      <section className="bg-[#0B1F3A] py-24 text-white lg:py-32">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl lg:text-[44px]">
                Gắn vào trang bán hàng cực dễ
              </h2>
              <p className="mt-2.5 text-sm text-white/75 sm:text-base">
                Có sẵn giao diện thử kết nối và bảng theo dõi giao dịch tức thì
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/tai-lieu"
                className="inline-flex items-center gap-2 rounded-full bg-[#F26522] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1456C6]"
              >
                Xem hướng dẫn kết nối
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/tich-hop"
                className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-5 py-3 text-sm font-semibold text-white hover:bg-white/20"
              >
                Nền tảng hỗ trợ
              </Link>
            </div>
          </div>

          {/* Diagonal Real KiPay API + Lookup Showcase */}
          <Reveal>
            <div className="mt-10 overflow-hidden rounded-[28px] sm:rounded-[36px]">
              <RealPhoto
                id="art-v5-api-diagonal"
                alt="Màn hình kết nối API và tra cứu giao dịch thực tế của KiPay đặt nghiêng chéo"
                sizes="(max-width: 1380px) 100vw, 1380px"
                className="aspect-[16/10] w-full object-cover lg:min-h-[600px]"
              />
            </div>
          </Reveal>

          {/* Clean Official Tool Marks */}
          <div className="mt-10 flex flex-wrap items-center gap-3">
            {INTEGRATIONS_PREVIEW.map((p) => (
              <Link
                key={p.name}
                to="/tich-hop"
                className="inline-flex items-center gap-2 rounded-full bg-white/10 py-2 pr-4 pl-2.5 text-xs font-medium text-white/90 transition-colors hover:bg-white/20"
              >
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white p-1">
                  <img src={p.logo} alt={p.name} width={16} height={16} loading="lazy" className="h-4 w-4 object-contain" />
                </span>
                {p.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 9. ULTRA-CLEAN MINIMAL Q&A — PLAIN VIETNAMESE, ZERO JARGON */}
      <section className="bg-white py-24 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="text-3xl font-bold tracking-[-0.03em] text-[#0B1F3A] sm:text-4xl">
                Câu hỏi thường gặp
              </h2>
              <Link
                to="/hoi-dap"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1456C6] hover:text-[#F26522]"
              >
                Xem thêm câu hỏi
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="divide-y divide-[#EAE4DC] lg:col-span-8">
              {QUICK_FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q} className="py-5 first:pt-0">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 text-left"
                    >
                      <span className="text-base font-semibold text-[#0B1F3A] sm:text-lg">
                        {item.q}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#4A5568] transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#F26522]' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="mt-3 pr-8 text-sm leading-relaxed text-[#4A5568]">{item.a}</p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 10. SAIGON TWILIGHT FULL-BLEED CLOSING STAGE */}
      <section className="bg-[#F5EFE7] px-5 py-20 sm:px-8 lg:py-28">
        <div className="relative mx-auto max-w-[1380px] overflow-hidden rounded-[30px] sm:rounded-[38px]">
          <RealPhoto
            id="art-saigon-bluehour"
            alt="Thành phố Hồ Chí Minh bên sông Sài Gòn"
            sizes="(max-width: 1380px) 100vw, 1380px"
            className="aspect-[16/10] min-h-[360px] w-full object-cover sm:aspect-[16/8] lg:min-h-[500px]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0B1F3A]/85 via-[#0B1F3A]/45 to-transparent"
          />
          <div className="absolute inset-0 flex flex-col justify-end p-7 sm:p-12 lg:p-16">
            <h2 className="text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl lg:text-5xl">
              Thử tạo mã thanh toán ngay hôm nay
            </h2>
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <Link
                to="/vietqr"
                className="inline-flex items-center gap-2 rounded-full bg-[#F26522] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#1456C6]"
              >
                Mở trang tạo mã QR
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/ngan-hang"
                className="inline-flex items-center gap-1.5 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-[#0B1F3A] transition-colors hover:bg-[#F5EFE7]"
              >
                Xem 78 ngân hàng
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
