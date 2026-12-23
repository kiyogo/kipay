import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, ChevronDown } from 'lucide-react';
import { RealPhoto, type PhotoId } from '../components/RealPhoto';
import {
  ApiFloatingStage,
  CheckoutFloatingStage,
  StoreFloatingVisual,
} from '../components/FloatingProductStages';
import {
  BankMarqueeWall78,
  KiPayArtisticHero,
  KiPayDashboardFeature,
  KiPayQrGatewayFeature,
  KiPaySpotlightAndBankOrbit,
} from '../components/KiPayEditorialArt';
import { Reveal } from '../components/Reveal';
import { SeoHead } from '../components/SeoHead';
import { FEATURED_BANKS, REAL_PLATFORMS } from '../data/realEcosystem';

const LIVE_BANKS = FEATURED_BANKS.slice(0, 6);
const INTEGRATIONS_PREVIEW = REAL_PLATFORMS.slice(0, 10);

const STORE_SCENES: {
  variant: 'cafe' | 'restaurant' | 'fashion';
  photo: PhotoId;
  alt: string;
  title: string;
  sub: string;
  to: string;
}[] = [
  {
    variant: 'cafe',
    photo: 'art-vn-cafe-counter',
    alt: 'Quầy cà phê Việt Nam cùng màn hình thanh toán KiPay',
    title: 'Quán cà phê và đồ uống',
    sub: 'Khách quét ngay tại quầy, nhận đơn nhanh giờ cao điểm',
    to: '/giai-phap/quan-ca-phe',
  },
  {
    variant: 'restaurant',
    photo: 'photo-restaurant',
    alt: 'Không gian nhà hàng cùng màn hình mã QR KiPay',
    title: 'Nhà hàng và quán ăn',
    sub: 'Quét thanh toán ngay tại bàn, rõ từng hóa đơn',
    to: '/giai-phap/nha-hang',
  },
  {
    variant: 'fashion',
    photo: 'photo-fashion',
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

  const currentBank = LIVE_BANKS.find((b) => b.code === selectedBankCode) ?? LIVE_BANKS[0];
  const liveQrUrl = `https://img.vietqr.io/image/${currentBank.bin}-0000000000-compact2.png?amount=200000&addInfo=KIPAY&accountName=KIPAY`;

  return (
    <>
      <SeoHead
        title="KiPay — Thanh toán nhanh về thẳng ngân hàng"
        description="KiPay giúp cửa hàng, quán cà phê và website bán hàng nhận chuyển khoản mã QR nhanh gọn về thẳng tài khoản ngân hàng"
        path="/"
      />

      {/* 1. BESPOKE ARTISTIC HERO (MẦM-INSPIRED FULL-BLEED SAND CANVAS + STEPPED VIETNAM MOSAIC + 4-CELL BAR) */}
      <KiPayArtisticHero />

      {/* 2. INTERACTIVE REAL-MERCHANT BANNER + ORBITING OFFICIAL BANK EMBLEM RING */}
      <KiPaySpotlightAndBankOrbit />

      {/* 3. EDITORIAL FLOATING PHONE + BESPOKE KIPAY GRAPHIC ORNAMENTS ON CLEAN WHITE */}
      <KiPayQrGatewayFeature />

      {/* 4. 3-ROW ALTERNATING MARQUEE WALL OF ALL 78 OFFICIAL VIETNAMESE BANKS */}
      <BankMarqueeWall78 />

      {/* 5. REAL HUMAN HAND HOLDING IPHONE WITH REAL KIPAY APP — SUNLIT CINEMA BAND */}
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

      {/* 6. ESPRESSO BROWN FRAMELESS FLOATING PAYMENT METHODS STAGE + BESPOKE GEOMETRIC ACCENTS */}
      <section className="relative overflow-x-clip bg-[#1F1611] py-24 text-white lg:py-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(640px_520px_at_82%_26%,rgba(20,86,198,0.22),transparent_64%),radial-gradient(540px_440px_at_16%_80%,rgba(242,101,34,0.18),transparent_64%)]"
        />
        <div className="relative mx-auto max-w-[1380px] px-5 sm:px-8">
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
            <CheckoutFloatingStage />
          </Reveal>
        </div>
      </section>

      {/* 7. EDITORIAL MERCHANT DASHBOARD FEATURE OVER BESPOKE KIPAY GRAPHIC ORNAMENTS */}
      <KiPayDashboardFeature />

      {/* 8. DEEP OBSIDIAN SEAMLESS 3D PHONE SHOWCASE */}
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
                alt="Tay cầm điện thoại hiển thị trang thanh toán thành công KiPay nổi bật trong nền tối"
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="mx-auto aspect-[4/3] w-full max-w-3xl object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 9. REAL-LIFE STORES + SEPARATE FLOATING KIPAY SCREENS */}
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

          <Reveal>
            <Link
              to={STORE_SCENES[0].to}
              className="group relative mt-10 block overflow-hidden rounded-[28px] sm:rounded-[34px]"
            >
              <StoreFloatingVisual
                variant="cafe"
                bgPhoto={STORE_SCENES[0].photo}
                bgAlt={STORE_SCENES[0].alt}
                sizes="(max-width: 1380px) 100vw, 1380px"
                bgClassName="aspect-[16/10] w-full object-cover lg:aspect-[16/8.5] lg:min-h-[540px]"
              />
              <div className="absolute right-7 bottom-7 left-7 z-30 flex items-end justify-between gap-4 text-white sm:right-10 sm:bottom-9 sm:left-10">
                <div>
                  <p className="text-2xl font-bold sm:text-3xl">{STORE_SCENES[0].title}</p>
                  <p className="mt-1 text-sm text-white/85">{STORE_SCENES[0].sub}</p>
                </div>
                <ArrowUpRight className="h-6 w-6 shrink-0" />
              </div>
            </Link>
          </Reveal>

          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            {STORE_SCENES.slice(1).map((scene) => (
              <Link
                key={scene.to}
                to={scene.to}
                className="group relative overflow-hidden rounded-[28px]"
              >
                <StoreFloatingVisual
                  variant={scene.variant}
                  bgPhoto={scene.photo}
                  bgAlt={scene.alt}
                  sizes="(max-width: 1024px) 100vw, 49vw"
                  bgClassName="aspect-[16/10] w-full object-cover lg:min-h-[430px]"
                />
                <div className="absolute right-7 bottom-7 left-7 z-30 flex items-end justify-between gap-4 text-white">
                  <div>
                    <p className="text-xl font-bold sm:text-2xl">{scene.title}</p>
                    <p className="mt-1 text-xs text-white/85 sm:text-sm">{scene.sub}</p>
                  </div>
                  <ArrowUpRight className="h-5 w-5 shrink-0" />
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-12">
            <Link
              to="/giai-phap/khach-san-homestay"
              className="group relative overflow-hidden rounded-[28px] lg:col-span-5"
            >
              <StoreFloatingVisual
                variant="hotel"
                bgPhoto="photo-hotel"
                bgAlt="Khách sạn và khu nghỉ dưỡng ven biển"
                sizes="(max-width: 1024px) 100vw, 40vw"
                bgClassName="aspect-[4/3] h-full w-full object-cover lg:min-h-[380px]"
              />
              <div className="absolute right-7 bottom-7 left-7 z-30 flex items-end justify-between text-white">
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
              <StoreFloatingVisual
                variant="ecommerce"
                bgPhoto="photo-packaging"
                bgAlt="Kho đóng gói đơn hàng bán trực tuyến"
                sizes="(max-width: 1024px) 100vw, 58vw"
                bgClassName="aspect-[16/10] h-full w-full object-cover lg:aspect-[16/9] lg:min-h-[380px]"
              />
              <div className="absolute right-7 bottom-7 left-7 z-30 flex items-end justify-between text-white">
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

      {/* 10. WARM SAND SEAMLESS TRANSPARENT HAND CUTOUT + LIVE INTERACTIVE BANK QR PICKER */}
      <section className="overflow-hidden bg-[#F5EFE7] pt-20 pb-0 lg:pt-24">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
          <div className="grid items-end gap-12 lg:grid-cols-12">
            <div className="relative flex justify-center lg:col-span-6">
              {/* Subtle KiPay slanted signature arc behind the real transparent cutout hand */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-10 left-1/2 h-72 w-72 -translate-x-1/2 -skew-x-[16deg] rounded-[36px] bg-[#E8DDD0]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-24 left-[18%] h-14 w-32 -skew-x-[18deg] rounded-[14px] bg-[#1456C6]/15"
              />
              <RealPhoto
                id="art-phone-hand-cutout"
                alt="Tay cầm điện thoại hiển thị mã thanh toán Bếp Phố trên KiPay tách nền hoàn toàn"
                sizes="(max-width: 1024px) 92vw, 44vw"
                className="relative z-10 h-auto w-[310px] sm:w-[390px] lg:w-[440px]"
              />
            </div>

            <div className="min-w-0 pb-20 lg:col-span-6 lg:pb-24">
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

      {/* 11. DEEP LOGO NAVY FRAMELESS FLOATING API + DASHBOARD STAGE */}
      <section className="relative overflow-x-clip bg-[#0B1F3A] py-24 text-white lg:py-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(660px_520px_at_22%_30%,rgba(20,86,198,0.34),transparent_64%),radial-gradient(560px_460px_at_84%_76%,rgba(242,101,34,0.18),transparent_64%)]"
        />
        <div className="relative mx-auto max-w-[1380px] px-5 sm:px-8">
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

          <Reveal>
            <ApiFloatingStage />
          </Reveal>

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

      {/* 12. MINIMAL Q&A */}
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

      {/* 13. SAIGON TWILIGHT FULL-BLEED CLOSING STAGE */}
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
