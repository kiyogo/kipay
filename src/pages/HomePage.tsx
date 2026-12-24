import { useState, type PointerEvent as ReactPointerEvent } from 'react';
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
} from '../components/KiPayEditorialArt';
import { Reveal } from '../components/Reveal';
import { SeoHead } from '../components/SeoHead';
import { FEATURED_BANKS, REAL_PLATFORMS } from '../data/realEcosystem';

const LIVE_BANKS = FEATURED_BANKS.slice(0, 6);
const LIVE_AMOUNTS = [50000, 200000, 500000];
const INTEGRATIONS_PREVIEW = REAL_PLATFORMS.slice(0, 10);

function handleDarkSpotlightMove(e: ReactPointerEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${(e.clientX - rect.left).toFixed(0)}px`);
  e.currentTarget.style.setProperty('--my', `${(e.clientY - rect.top).toFixed(0)}px`);
}

const STORE_SCENES: {
  variant: 'cafe' | 'restaurant' | 'fashion';
  photo: PhotoId;
  alt: string;
  title: string;
  to: string;
}[] = [
  {
    variant: 'cafe',
    photo: 'art-vn-cafe-counter',
    alt: 'Quầy cà phê Việt Nam cùng màn hình thanh toán KiPay',
    title: 'Quán cà phê và đồ uống',
    to: '/giai-phap/quan-ca-phe',
  },
  {
    variant: 'restaurant',
    photo: 'photo-restaurant',
    alt: 'Không gian nhà hàng cùng màn hình mã QR KiPay',
    title: 'Nhà hàng và quán ăn',
    to: '/giai-phap/nha-hang',
  },
  {
    variant: 'fashion',
    photo: 'photo-fashion',
    alt: 'Cửa hàng thời trang cùng trang chọn cách thanh toán KiPay',
    title: 'Cửa hàng thời trang và bán lẻ',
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
  const [selectedAmount, setSelectedAmount] = useState<number>(200000);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const currentBank = LIVE_BANKS.find((b) => b.code === selectedBankCode) ?? LIVE_BANKS[0];
  const liveQrUrl = `https://img.vietqr.io/image/${currentBank.bin}-0000000000-compact2.png?amount=${selectedAmount}&addInfo=KIPAY&accountName=KIPAY`;

  return (
    <div className="bg-white">
      <SeoHead
        title="KiPay — Thanh toán nhanh về thẳng ngân hàng"
        description="KiPay giúp cửa hàng, quán cà phê và website bán hàng nhận chuyển khoản mã QR nhanh gọn về thẳng tài khoản ngân hàng"
        path="/"
      />

      {/* 1. BESPOKE ARTISTIC HERO — UNIFIED #F5EFE7, ZERO SUBTITLES */}
      <KiPayArtisticHero />

      {/* 2. SIGNATURE KIPAY DUAL-SLANT QR GATEWAY SHOWCASE */}
      <KiPayQrGatewayFeature />

      {/* 3. FRAMELESS 3-ROW WALL OF ALL 78 OFFICIAL VIETNAMESE BANKS */}
      <BankMarqueeWall78 />

      {/* 4. REAL HUMAN HAND HOLDING IPHONE — SUNLIT CINEMA ON PURE WHITE */}
      <section className="bg-white py-20 lg:py-26">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h2 className="text-3xl font-bold tracking-[-0.03em] text-[#0B1F3A] sm:text-4xl lg:text-[44px]">
              Cầm điện thoại quét là xong
            </h2>
            <Link
              to="/san-pham"
              className="kipay-btn kipay-btn-orange inline-flex shrink-0 items-center gap-1.5 rounded-full px-6 py-3 text-sm font-semibold"
            >
              Xem sản phẩm
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <Reveal direction="scale">
            <div className="group mt-10 overflow-hidden rounded-[28px] sm:rounded-[36px]">
              <RealPhoto
                id="art-v5-phone-sunlit"
                alt="Tay người cầm iPhone hiển thị trang thanh toán KiPay ngoài ánh sáng tự nhiên"
                sizes="(max-width: 1380px) 100vw, 1380px"
                className="aspect-[16/10] w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.025] lg:aspect-[16/9] lg:min-h-[640px]"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. ESPRESSO BROWN DARK STAGE + LIVE CLICKABLE MULTI-METHOD CHECKOUT */}
      <section
        onPointerMove={handleDarkSpotlightMove}
        className="kipay-dark-spotlight relative overflow-x-clip bg-[#1F1611] py-24 text-white lg:py-32"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(640px_520px_at_82%_26%,rgba(20,86,198,0.22),transparent_64%),radial-gradient(540px_440px_at_16%_80%,rgba(242,101,34,0.18),transparent_64%)]"
        />
        <div className="relative mx-auto max-w-[1380px] px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h2 className="text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl lg:text-[44px]">
              Nhiều cách thanh toán trên một trang
            </h2>
            <Link
              to="/cach-hoat-dong"
              className="kipay-link inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#FF8A50] hover:text-white"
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

      {/* 6. CLEAN MERCHANT DASHBOARD SHOWCASE ON PURE WHITE */}
      <KiPayDashboardFeature />

      {/* 7. DEEP OBSIDIAN PURE BLACK SEAMLESS 3D PHONE SHOWCASE */}
      <section className="bg-black py-24 text-white lg:py-32">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <Reveal direction="left" className="min-w-0 lg:col-span-5">
              <h2 className="text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl lg:text-[42px]">
                Rõ nét trên mọi màn hình
              </h2>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/san-pham/qr-tai-quay"
                  className="kipay-btn kipay-btn-blue inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
                >
                  Thanh toán tại quầy
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/san-pham/qr-truc-tuyen"
                  className="kipay-btn-soft inline-flex items-center gap-1.5 rounded-full bg-white/10 px-5 py-3 text-sm font-semibold text-white hover:bg-white/22"
                >
                  Bán hàng trực tuyến
                </Link>
              </div>
            </Reveal>

            <Reveal direction="scale" delay={100} className="min-w-0 lg:col-span-7">
              <RealPhoto
                id="art-v5-phone-dark"
                alt="Tay cầm điện thoại hiển thị trang thanh toán thành công KiPay nổi bật trong nền tối"
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="mx-auto aspect-[4/3] w-full max-w-3xl object-contain transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.03]"
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* 8. REAL-LIFE STORES + SEPARATE FLOATING KIPAY SCREENS ON PURE WHITE */}
      <section className="bg-white py-20 lg:py-26">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h2 className="text-3xl font-bold tracking-[-0.03em] text-[#0B1F3A] sm:text-4xl lg:text-[44px]">
              Dùng đẹp cho mọi cửa hàng
            </h2>
            <Link
              to="/giai-phap"
              className="kipay-link inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#1456C6] hover:text-[#F26522]"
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
                <p className="text-2xl font-bold sm:text-3xl">{STORE_SCENES[0].title}</p>
                <ArrowUpRight className="h-6 w-6 shrink-0 transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1 group-hover:-translate-y-1" />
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
                  <p className="text-xl font-bold sm:text-2xl">{scene.title}</p>
                  <ArrowUpRight className="h-5 w-5 shrink-0 transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1 group-hover:-translate-y-1" />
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
                <p className="text-xl font-bold">Khách sạn và lưu trú</p>
                <ArrowUpRight className="h-5 w-5 shrink-0 transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1 group-hover:-translate-y-1" />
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
                <p className="text-xl font-bold">Bán hàng trực tuyến và giao nhận</p>
                <ArrowUpRight className="h-5 w-5 shrink-0 transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1 group-hover:-translate-y-1" />
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* 9. TRANSPARENT HAND CUTOUT + FRAMELESS BANK QR PICKER ON PURE WHITE */}
      <section className="overflow-hidden bg-white pt-20 pb-0 lg:pt-24">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
          <div className="grid items-end gap-12 lg:grid-cols-12">
            <Reveal direction="up" className="relative flex justify-center lg:col-span-6">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-10 left-1/2 h-72 w-72 -translate-x-1/2 -skew-x-[16deg] rounded-[36px] bg-[#FFF0E6]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-24 left-[18%] h-14 w-32 -skew-x-[18deg] rounded-[14px] bg-[#1456C6]/20"
              />
              <RealPhoto
                id="art-phone-hand-cutout"
                alt="Tay cầm điện thoại hiển thị mã thanh toán Bếp Phố trên KiPay tách nền hoàn toàn"
                sizes="(max-width: 1024px) 92vw, 44vw"
                className="relative z-10 h-auto w-[310px] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2 sm:w-[390px] lg:w-[440px]"
              />
            </Reveal>

            <Reveal direction="right" delay={80} className="min-w-0 pb-20 lg:col-span-6 lg:pb-24">
              <h2 className="text-3xl font-bold tracking-[-0.03em] text-[#0B1F3A] sm:text-4xl lg:text-[38px]">
                Chọn ngân hàng xem mã QR
              </h2>

              {/* Frameless Bank Logos Picker — ZERO boxes or frames around logos */}
              <div className="mt-7 flex flex-wrap items-center gap-6">
                {LIVE_BANKS.map((bank) => {
                  const active = bank.code === currentBank.code;
                  return (
                    <button
                      key={bank.code}
                      type="button"
                      onClick={() => setSelectedBankCode(bank.code)}
                      className={`cursor-pointer border-b-2 pb-2 transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        active
                          ? 'scale-105 border-[#1456C6] opacity-100'
                          : 'border-transparent opacity-55 hover:scale-105 hover:opacity-100'
                      }`}
                      title={bank.shortName}
                    >
                      <img
                        src={bank.logoPath}
                        alt={bank.shortName}
                        width={76}
                        height={26}
                        className="h-6 w-auto object-contain"
                      />
                    </button>
                  );
                })}
              </div>

              {/* Quick Live Amount Switcher */}
              <div className="mt-5 flex flex-wrap items-center gap-2">
                {LIVE_AMOUNTS.map((amt) => {
                  const active = amt === selectedAmount;
                  return (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => setSelectedAmount(amt)}
                      className={`kipay-btn-soft cursor-pointer rounded-full px-4 py-1.5 font-mono text-xs font-semibold ${
                        active
                          ? 'bg-[#0B1F3A] text-white'
                          : 'bg-[#F4EAE0] text-[#3A271D] hover:bg-[#E7D7C4]'
                      }`}
                    >
                      {amt.toLocaleString('vi-VN')} đ
                    </button>
                  );
                })}
              </div>

              <div className="mt-7 flex flex-col items-start gap-6 sm:flex-row sm:items-center">
                <div key={`${currentBank.code}-${selectedAmount}`} className="animate-stage-swap w-48 shrink-0 overflow-hidden rounded-2xl bg-[#F4EAE0] p-3">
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
                  <p className="mt-1 font-mono text-sm font-semibold text-[#1456C6]">
                    {selectedAmount.toLocaleString('vi-VN')} đ
                  </p>
                  <div className="mt-5">
                    <Link
                      to={`/vietqr?bank=${currentBank.code}&amount=${selectedAmount}`}
                      className="kipay-btn kipay-btn-blue inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
                    >
                      Tùy chỉnh mã của bạn
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 10. DEEP LOGO NAVY INTERACTIVE API & MERCHANT CONSOLE */}
      <section
        onPointerMove={handleDarkSpotlightMove}
        className="kipay-dark-spotlight relative overflow-x-clip bg-[#0B1F3A] py-24 text-white lg:py-32"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(660px_520px_at_22%_30%,rgba(20,86,198,0.34),transparent_64%),radial-gradient(560px_460px_at_84%_76%,rgba(242,101,34,0.18),transparent_64%)]"
        />
        <div className="relative mx-auto max-w-[1380px] px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h2 className="text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl lg:text-[44px]">
              Gắn vào trang bán hàng cực dễ
            </h2>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/tai-lieu"
                className="kipay-btn kipay-btn-orange inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
              >
                Xem hướng dẫn kết nối
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/tich-hop"
                className="kipay-btn-soft inline-flex items-center gap-1.5 rounded-full bg-white/10 px-5 py-3 text-sm font-semibold text-white hover:bg-white/22"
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
                className="inline-flex items-center gap-2 rounded-full bg-white/10 py-2 pr-4 pl-2.5 text-xs font-medium text-white/90 transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:bg-white/22 hover:text-white"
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

      {/* 11. MINIMAL Q&A ON PURE WHITE */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="text-3xl font-bold tracking-[-0.03em] text-[#0B1F3A] sm:text-4xl">
                Câu hỏi thường gặp
              </h2>
              <Link
                to="/hoi-dap"
                className="kipay-link mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1456C6] hover:text-[#F26522]"
              >
                Xem thêm câu hỏi
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="divide-y divide-[#0B1F3A]/10 lg:col-span-8">
              {QUICK_FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q} className="py-5 first:pt-0">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="group flex w-full cursor-pointer items-center justify-between gap-4 text-left"
                    >
                      <span className="text-base font-semibold text-[#0B1F3A] transition-colors duration-300 group-hover:text-[#1456C6] sm:text-lg">
                        {item.q}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#4A5568] transition-transform duration-450 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isOpen ? 'rotate-180 text-[#F26522]' : ''
                        }`}
                      />
                    </button>
                    <div className="kipay-accordion" data-open={isOpen}>
                      <div>
                        <p className="mt-3 pr-8 text-sm leading-relaxed text-[#4A5568]">{item.a}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 12. SAIGON TWILIGHT CLOSING STAGE ON PURE WHITE */}
      <section className="bg-white px-5 pt-10 pb-24 sm:px-8 lg:pb-28">
        <Reveal direction="scale">
          <div className="group relative mx-auto max-w-[1380px] overflow-hidden rounded-[30px] sm:rounded-[38px]">
            <RealPhoto
              id="art-saigon-bluehour"
              alt="Thành phố Hồ Chí Minh bên sông Sài Gòn"
              sizes="(max-width: 1380px) 100vw, 1380px"
              className="aspect-[16/10] min-h-[360px] w-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] sm:aspect-[16/8] lg:min-h-[500px]"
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
                  className="kipay-btn kipay-btn-orange inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold"
                >
                  Mở trang tạo mã QR
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/ngan-hang"
                  className="kipay-btn-soft inline-flex items-center gap-1.5 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-[#0B1F3A] hover:bg-[#EAF2FF] hover:text-[#1456C6]"
                >
                  Xem 78 ngân hàng
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
