import { useState, type PointerEvent as ReactPointerEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check, ChevronDown, Copy } from 'lucide-react';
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
    photo: 'photo-vn-cafe-soundbox',
    alt: 'Nhân viên và khách hàng quán cà phê Việt Nam quét mã QR trên loa KiPay',
    title: 'Quán cà phê và đồ uống',
    to: '/giai-phap/quan-ca-phe',
  },
  {
    variant: 'restaurant',
    photo: 'photo-real-pos-handover',
    alt: 'Thu ngân giao cà phê và thanh toán trực tiếp qua quầy POS cảm ứng',
    title: 'Nhà hàng và quán ăn',
    to: '/giai-phap/nha-hang',
  },
  {
    variant: 'fashion',
    photo: 'photo-real-checkout-coffee',
    alt: 'Thu ngân mỉm cười phục vụ khách tại quầy thanh toán hiện đại',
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
  const [copiedBin, setCopiedBin] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const currentBank = LIVE_BANKS.find((b) => b.code === selectedBankCode) ?? LIVE_BANKS[0];
  const liveQrUrl = `https://img.vietqr.io/image/${currentBank.bin}-0000000000-compact2.png?amount=${selectedAmount}&addInfo=KIPAY&accountName=KIPAY`;

  const copyBin = () => {
    navigator.clipboard?.writeText(currentBank.bin).catch(() => {});
    setCopiedBin(true);
    window.setTimeout(() => setCopiedBin(false), 1500);
  };

  return (
    <div className="bg-white">
      <SeoHead
        title="KiPay | Thanh toán mã QR về thẳng ngân hàng"
        description="KiPay giúp quán cà phê, cửa hàng bán lẻ và website bán hàng tại Việt Nam tạo mã VietQR chuẩn NAPAS 247 và nhận chuyển khoản trực tiếp về tài khoản ngân hàng."
        path="/"
        faqItems={QUICK_FAQS}
      />

      {/* 1. BESPOKE ARTISTIC HERO — UNIFIED #F5EFE7, ZERO SUBTITLES */}
      <KiPayArtisticHero />

      {/* 2. SIGNATURE KIPAY DUAL-SLANT QR GATEWAY SHOWCASE */}
      <KiPayQrGatewayFeature />

      {/* 2.5. FRAMELESS HARDWARE & PRODUCT LINEUP ON PURE WHITE */}
      <section className="bg-white py-18 lg:py-24">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-3xl font-bold tracking-[-0.03em] text-[#0B1F3A] sm:text-4xl">
                Thiết bị và sản phẩm tại quầy
              </h2>
              <p className="mt-2.5 max-w-xl text-[15px] text-[#4A5568]">
                Từ loa thông báo tích hợp mã QR, máy POS cầm tay đến máy POS để bàn, máy in hóa đơn và công cụ đối soát kế toán.
              </p>
            </div>
            <Link
              to="/san-pham"
              className="kipay-link inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#1456C6]"
            >
              Xem 14 sản phẩm
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-12 grid items-end gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { to: '/san-pham/loa-thong-bao', photo: 'studio-qr-soundbox' as const, name: 'Loa thông báo mã QR' },
              { to: '/san-pham/may-pos', photo: 'studio-pos-terminal' as const, name: 'Máy POS cầm tay' },
              { to: '/san-pham/phan-mem-pos', photo: 'studio-tablet-pos' as const, name: 'Máy POS để bàn' },
              { to: '/san-pham/standee-qr', photo: 'studio-qr-standee' as const, name: 'Màn hình và bảng mã QR' },
              { to: '/san-pham/hoa-don-dien-tu', photo: 'studio-receipt-printer' as const, name: 'Hóa đơn điện tử' },
              { to: '/san-pham/phan-mem-ke-toan', photo: 'studio-accounting-laptop' as const, name: 'Phần mềm kế toán' },
            ].map((item) => (
              <Link key={item.to} to={item.to} className="group block text-center">
                <RealPhoto
                  id={item.photo}
                  alt={item.name}
                  sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 28vw"
                  className="pointer-events-none mx-auto block aspect-[4/3] w-full max-w-[300px] select-none object-contain mix-blend-multiply transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
                <p className="mt-3 text-base font-bold text-[#0B1F3A]">{item.name}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. FRAMELESS 3-ROW WALL OF ALL 78 OFFICIAL VIETNAMESE BANKS */}
      <BankMarqueeWall78 />

      {/* 4. ESPRESSO BROWN DARK STAGE + LIVE CLICKABLE MULTI-METHOD CHECKOUT */}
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
            <div>
              <h2 className="text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl lg:text-[44px]">
                Nhiều cách thanh toán trên một trang
              </h2>
              <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-white/75">
                Thử bấm trực tiếp từng phương thức thanh toán bên dưới để xem trải nghiệm chuyển khoản mã QR, thẻ ngân hàng và ví điện tử trên cùng một màn hình.
              </p>
            </div>
            <Link
              to="/cach-hoat-dong"
              className="kipay-link inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#FF8A50]"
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
            <div className="min-w-0 lg:col-span-5">
              <h2 className="text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl lg:text-[42px]">
                Rõ nét trên mọi màn hình
              </h2>
              <p className="mt-4 max-w-md text-[15px] leading-relaxed text-white/75">
                Hiển thị rõ số tiền, tên cửa hàng, mã đơn và trạng thái hoàn tất trên cả điện thoại tại quầy lẫn trình duyệt máy tính.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/san-pham/qr-tai-quay"
                  className="kipay-btn kipay-btn-blue inline-flex items-center gap-2 rounded-[6px] px-6 py-3 text-sm font-semibold"
                >
                  Thanh toán tại quầy
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/san-pham/qr-truc-tuyen"
                  className="kipay-btn-soft inline-flex items-center gap-1.5 rounded-[6px] bg-white/10 px-5 py-3 text-sm font-semibold text-white hover:bg-white/22"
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

      {/* 8. REAL-LIFE STORES + SEPARATE FLOATING KIPAY SCREENS ON PURE WHITE */}
      <section className="bg-white py-20 lg:py-26">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-3xl font-bold tracking-[-0.03em] text-[#0B1F3A] sm:text-4xl lg:text-[44px]">
                Dùng đẹp cho mọi cửa hàng
              </h2>
              <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-[#4A5568]">
                Linh hoạt cho quán cà phê, nhà hàng, cửa hàng thời trang, cơ sở lưu trú và mô hình bán hàng trực tuyến.
              </p>
            </div>
            <Link
              to="/giai-phap"
              className="kipay-link inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#1456C6]"
            >
              Xem 16 ngành nghề
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <Reveal>
            <Link
              to={STORE_SCENES[0].to}
              className="group relative mt-10 block overflow-hidden rounded-[24px]"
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
                <ArrowUpRight className="h-6 w-6 shrink-0" />
              </div>
            </Link>
          </Reveal>

          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            {STORE_SCENES.slice(1).map((scene) => (
              <Link
                key={scene.to}
                to={scene.to}
                className="group relative overflow-hidden rounded-[24px]"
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
                  <ArrowUpRight className="h-5 w-5 shrink-0" />
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-12">
            <Link
              to="/giai-phap/khach-san-homestay"
              className="group relative overflow-hidden rounded-[24px] lg:col-span-5"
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
                <ArrowUpRight className="h-5 w-5 shrink-0" />
              </div>
            </Link>

            <Link
              to="/giai-phap/thuong-mai-dien-tu"
              className="group relative overflow-hidden rounded-[24px] lg:col-span-7"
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
                <ArrowUpRight className="h-5 w-5 shrink-0" />
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* 9. TRANSPARENT HAND CUTOUT + FRAMELESS BANK QR PICKER ON PURE WHITE */}
      <section className="overflow-hidden bg-white pt-20 pb-0 lg:pt-24">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
          <div className="grid items-end gap-12 lg:grid-cols-12">
            <div className="relative flex justify-center lg:col-span-6">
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
              <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-[#4A5568]">
                Bấm chọn ngân hàng và mức tiền mẫu để xem trước mã VietQR được sinh tự động theo đúng chuẩn mã BIN.
              </p>

              {/* Frameless Bank Logos Picker */}
              <div className="mt-7 flex flex-wrap items-center gap-6">
                {LIVE_BANKS.map((bank) => {
                  const active = bank.code === currentBank.code;
                  return (
                    <button
                      key={bank.code}
                      type="button"
                      onClick={() => setSelectedBankCode(bank.code)}
                      className={`cursor-pointer pb-1 transition-opacity ${
                        active
                          ? 'opacity-100'
                          : 'opacity-45 hover:opacity-90'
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
                      className={`cursor-pointer rounded-[6px] border bg-white px-4 py-1.5 font-mono text-xs font-semibold transition-colors ${
                        active
                          ? 'border-[#1456C6] text-[#1456C6]'
                          : 'border-[#E2E8F0] text-[#373E4C] hover:border-[#1456C6]'
                      }`}
                    >
                      {amt.toLocaleString('vi-VN')} đ
                    </button>
                  );
                })}
              </div>

              <div className="mt-7 flex flex-col items-start gap-7 sm:flex-row sm:items-center">
                <div key={`${currentBank.code}-${selectedAmount}`} className="animate-stage-swap w-64 shrink-0 sm:w-72">
                  <img
                    src={liveQrUrl}
                    alt={`Mã thanh toán mẫu ${currentBank.shortName}`}
                    width={540}
                    height={640}
                    loading="lazy"
                    className="h-auto w-full"
                  />
                </div>

                <div>
                  <p className="text-2xl font-bold text-[#0B1F3A]">{currentBank.shortName}</p>
                  <p className="mt-1 max-w-xs text-xs text-[#5C6675]">{currentBank.name}</p>
                  <div className="mt-2.5 flex flex-wrap items-center gap-2 font-mono text-xs">
                    <span className="rounded-[6px] border border-[#E2E8F0] bg-white px-3 py-1 font-semibold text-[#1456C6]">
                      {selectedAmount.toLocaleString('vi-VN')} đ
                    </span>
                    <button
                      type="button"
                      onClick={copyBin}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-[6px] border border-[#E2E8F0] bg-white px-3 py-1 font-semibold text-[#3A271D] transition-colors hover:border-[#1456C6]"
                    >
                      {copiedBin ? <Check className="h-3 w-3 text-[#0A6847]" /> : <Copy className="h-3 w-3" />}
                      BIN {currentBank.bin}
                    </button>
                  </div>
                  <div className="mt-5">
                    <Link
                      to={`/vietqr?bank=${currentBank.code}&amount=${selectedAmount}`}
                      className="kipay-btn kipay-btn-blue inline-flex items-center gap-2 rounded-[6px] px-6 py-3 text-sm font-semibold"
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

      {/* 10. DEEP LOGO NAVY INTERACTIVE API, MERCHANT CONSOLE */}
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
            <div>
              <h2 className="text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl lg:text-[44px]">
                Gắn vào trang bán hàng cực dễ
              </h2>
              <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-white/75">
                Tích hợp trực tiếp bằng API chuẩn JSON và nhận thông báo giao dịch tự động cho website, ứng dụng hoặc cửa hàng trực tuyến.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/tai-lieu"
                className="kipay-btn kipay-btn-orange inline-flex items-center gap-2 rounded-[6px] px-6 py-3 text-sm font-semibold"
              >
                Xem hướng dẫn kết nối
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/tich-hop"
                className="kipay-btn-soft inline-flex items-center gap-1.5 rounded-[6px] bg-white/10 px-5 py-3 text-sm font-semibold text-white hover:bg-white/22"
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
                className="inline-flex items-center gap-2 rounded-[6px] bg-white/10 py-2 pr-4 pl-2.5 text-xs font-medium text-white/90 transition-colors hover:bg-white/22"
              >
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-[6px] bg-white p-1">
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
              <p className="mt-3 text-sm leading-relaxed text-[#4A5568]">
                Giải đáp nhanh các thắc mắc phổ biến về luồng tiền, ứng dụng ngân hàng và cách tích hợp KiPay.
              </p>
              <Link
                to="/hoi-dap"
                className="kipay-link mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1456C6]"
              >
                Xem thêm câu hỏi
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="space-y-3 lg:col-span-8">
              {QUICK_FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q} className="rounded-[6px] border border-[#E2E8F0] bg-white px-6 py-5">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="group flex w-full cursor-pointer items-center justify-between gap-4 text-left"
                    >
                      <span className="text-base font-semibold text-[#0B1F3A] transition-colors duration-300 sm:text-lg">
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
        <div className="relative mx-auto max-w-[1380px] overflow-hidden rounded-[28px]">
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
            <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-white/80">
              Chọn ngân hàng, nhập số tiền mẫu và xem ngay mã VietQR hoạt động thực tế trên trang VietQR Studio của KiPay.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <Link
                to="/vietqr"
                className="kipay-btn kipay-btn-orange inline-flex items-center gap-2 rounded-[6px] px-7 py-3.5 text-sm font-semibold"
              >
                Mở trang tạo mã QR
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/ngan-hang"
                className="kipay-btn-soft inline-flex items-center gap-1.5 rounded-[6px] bg-white px-6 py-3.5 text-sm font-semibold text-[#0B1F3A] hover:bg-[#EAF2FF]"
              >
                Xem 78 ngân hàng
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
