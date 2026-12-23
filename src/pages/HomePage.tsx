import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { HeroComposite } from '../components/CompositeArtwork';
import { FEATURED_BANKS, REAL_BANKS_META } from '../data/realEcosystem';

const HERO_BANKS = FEATURED_BANKS.slice(0, 6);

const CHAPTERS = [
  {
    num: '01',
    title: 'Giải pháp theo bối cảnh',
    sub: 'Quán cà phê, bán lẻ, TMĐT & phần mềm',
    to: '/giai-phap',
    image: '/images/photo-saigon-cafe.jpg',
  },
  {
    num: '02',
    title: `Danh bạ ${REAL_BANKS_META.totalInRegistry} ngân hàng`,
    sub: 'Logo chính thức, mã BIN & SWIFT từ VietQR',
    to: '/ngan-hang',
    image: '/images/photo-arch-glass.jpg',
  },
  {
    num: '03',
    title: 'VietQR Studio trực tiếp',
    sub: 'Tạo & kiểm thử ảnh QR chuẩn img.vietqr.io',
    to: '/vietqr',
    image: '/images/photo-office.jpg',
  },
  {
    num: '04',
    title: 'Hệ sinh thái tích hợp',
    sub: '19 công cụ TMĐT, bot & ngôn ngữ lập trình',
    to: '/tich-hop',
    image: '/images/photo-code-laptop.jpg',
  },
  {
    num: '05',
    title: 'Tài liệu kỹ thuật',
    sub: 'Đặc tả VietQR URL, API ngân hàng & HMAC',
    to: '/tai-lieu',
    image: '/images/photo-team.jpg',
  },
  {
    num: '06',
    title: 'Kiến trúc & An toàn',
    sub: 'Chuyển khoản thẳng NAPAS 247, không giữ tiền',
    to: '/bao-mat',
    image: '/images/photo-studio-desk.jpg',
  },
];

export function HomePage() {
  const [hoveredIdx, setHoveredIdx] = useState(0);
  const row1 = [...FEATURED_BANKS.slice(0, 13), ...FEATURED_BANKS.slice(0, 13)];
  const row2 = [...FEATURED_BANKS.slice(12), ...FEATURED_BANKS.slice(12)];

  return (
    <>
      {/* 1. Asymmetric Editorial Hero — ZERO boxes */}
      <section className="relative overflow-x-clip bg-white pt-6 pb-24 sm:pt-10 lg:pt-14 lg:pb-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-8">
            <div className="min-w-0 lg:col-span-5">
              <div className="flex items-center gap-4">
                <img src="/logos/vietqr-official.svg" alt="VietQR" className="h-7 w-auto" />
                <span className="h-4 w-px bg-[#E5E7EB]" aria-hidden="true" />
                <img src="/logos/napas247-official.svg" alt="NAPAS 247" className="h-4 w-auto" />
              </div>

              <h1 className="mt-8 text-4xl font-extrabold tracking-tight text-[#111318] sm:text-5xl lg:text-[58px] lg:leading-[1.06]">
                Thanh toán VietQR.
                <span className="mt-1 block text-[#8A909E]">Tiền về thẳng ngân hàng.</span>
              </h1>

              <p className="mt-6 max-w-md text-base leading-relaxed text-[#525866]">
                Tự động hóa xác nhận chuyển khoản chuẩn liên ngân hàng NAPAS 247 cho cửa hàng và
                website Việt Nam.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-5">
                <Link
                  to="/vietqr"
                  className="inline-flex items-center gap-2 rounded-full bg-[#111318] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#E8432E]"
                >
                  Mở VietQR Studio
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/giai-phap"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#111318] transition-colors hover:text-[#E8432E]"
                >
                  Xem giải pháp
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              {/* Unboxed real official bank marks */}
              <div className="mt-14">
                <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                  {HERO_BANKS.map((bank) => (
                    <Link key={bank.code} to={`/vietqr?bank=${bank.code}`} title={bank.shortName}>
                      <img
                        src={bank.logoPath}
                        alt={bank.shortName}
                        className="h-7 w-auto object-contain transition-transform hover:scale-105 sm:h-8"
                      />
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="min-w-0 lg:col-span-7 lg:pl-6">
              <HeroComposite />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Open Gliding Ribbon of Real Official Bank Logos */}
      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 px-5 sm:flex-row sm:items-end sm:px-8">
          <h2 className="text-2xl font-extrabold tracking-tight text-[#111318] sm:text-3xl">
            {REAL_BANKS_META.totalInRegistry} ngân hàng chuẩn VietQR.
          </h2>
          <Link
            to="/ngan-hang"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#E8432E] hover:underline"
          >
            Tra cứu đủ {REAL_BANKS_META.totalInRegistry} ngân hàng &amp; mã BIN
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="relative mt-10 space-y-7 overflow-hidden py-3">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent sm:w-32"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent sm:w-32"
          />

          <div className="animate-logo-glide items-center gap-12 sm:gap-16">
            {row1.map((bank, i) => (
              <Link
                key={`${bank.code}-a-${i}`}
                to={`/vietqr?bank=${bank.code}`}
                className="shrink-0 transition-transform duration-200 hover:scale-110"
                title={`${bank.shortName} · BIN ${bank.bin}`}
              >
                <img
                  src={bank.logoPath}
                  alt={bank.shortName}
                  className="h-9 w-auto object-contain sm:h-11"
                />
              </Link>
            ))}
          </div>

          <div
            className="animate-logo-glide items-center gap-12 sm:gap-16"
            style={{ animationDirection: 'reverse', animationDuration: '50s' }}
          >
            {row2.map((bank, i) => (
              <Link
                key={`${bank.code}-b-${i}`}
                to={`/vietqr?bank=${bank.code}`}
                className="shrink-0 transition-transform duration-200 hover:scale-110"
                title={`${bank.shortName} · BIN ${bank.bin}`}
              >
                <img
                  src={bank.logoPath}
                  alt={bank.shortName}
                  className="h-9 w-auto object-contain sm:h-11"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Asymmetric Staggered Real Photography Showcase (breaks grid molds) */}
      <section className="relative mt-10 bg-[#F6F4EF] pt-16 pb-24 lg:pt-20 lg:pb-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Tall portrait breaking UP across white/sand boundary */}
            <div className="min-w-0 lg:col-span-5 lg:-mt-28">
              <div className="overflow-hidden rounded-[34px] shadow-[0_30px_65px_-24px_rgba(17,19,24,0.22)]">
                <img
                  src="/images/photo-cafe-laptop.jpg"
                  alt="Quầy cà phê sử dụng VietQR"
                  className="aspect-[3/4] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
              <div className="mt-6 flex items-baseline justify-between gap-4">
                <h3 className="text-xl font-bold text-[#111318]">Quầy cà phê &amp; F&amp;B</h3>
                <Link
                  to="/giai-phap"
                  className="text-xs font-semibold text-[#E8432E] hover:underline"
                >
                  Xem thêm →
                </Link>
              </div>
            </div>

            {/* Right asymmetric staggered photographs */}
            <div className="min-w-0 space-y-14 lg:col-span-7 lg:pt-4">
              <h2 className="max-w-lg text-3xl font-extrabold tracking-tight text-[#111318] sm:text-4xl lg:leading-[1.12]">
                Từ quán nhỏ phố Sài Gòn
                <span className="block text-[#828896]">đến gian hàng trực tuyến.</span>
              </h2>

              <div className="relative">
                <div className="overflow-hidden rounded-[32px] shadow-[0_26px_60px_-24px_rgba(17,19,24,0.24)]">
                  <img
                    src="/images/photo-saigon-cafe.jpg"
                    alt="Quán cà phê đường phố Sài Gòn"
                    className="aspect-[16/9] w-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-5 right-5 flex items-center gap-3.5 rounded-full bg-white px-4 py-2.5 shadow-xl">
                  <img src="/logos/banks/vcb.png" alt="Vietcombank" className="h-5 w-auto object-contain" />
                  <img src="/logos/banks/mb.png" alt="MB Bank" className="h-5 w-auto object-contain" />
                  <img src="/logos/banks/tcb.png" alt="Techcombank" className="h-4 w-auto object-contain" />
                </div>
              </div>

              <div className="grid items-center gap-8 pt-2 sm:grid-cols-12">
                <div className="overflow-hidden rounded-[26px] shadow-lg sm:col-span-7">
                  <img
                    src="/images/photo-boutique.jpg"
                    alt="Cửa hàng thời trang bán lẻ"
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>
                <div className="sm:col-span-5">
                  <h3 className="text-xl font-bold text-[#111318]">Bán lẻ &amp; TMĐT</h3>
                  <p className="mt-2 text-sm text-[#5C6270]">
                    Tiền chuyển trực tiếp giữa hai ngân hàng qua NAPAS 247.
                  </p>
                  <Link
                    to="/bao-mat"
                    className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[#111318] hover:text-[#E8432E]"
                  >
                    Cách hoạt động <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Non-Template Interactive Editorial Directory (NO 3-column card grid!) */}
      <section className="bg-white py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid items-center gap-14 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-widest text-[#8A909E]">
                Mục lục KiPay
              </p>

              <div className="mt-6 space-y-1">
                {CHAPTERS.map((ch, idx) => {
                  const active = idx === hoveredIdx;
                  return (
                    <Link
                      key={ch.to}
                      to={ch.to}
                      onMouseEnter={() => setHoveredIdx(idx)}
                      onFocus={() => setHoveredIdx(idx)}
                      className={`group flex items-center justify-between gap-4 rounded-2xl px-4 py-4 transition-all ${
                        active ? 'bg-[#F6F4EF]' : 'hover:bg-[#F6F4EF]/60'
                      }`}
                    >
                      <div className="flex items-baseline gap-4 sm:gap-6">
                        <span className="font-mono text-xs font-semibold text-[#E8432E]">
                          {ch.num}
                        </span>
                        <div>
                          <span className="text-lg font-bold text-[#111318] sm:text-2xl">
                            {ch.title}
                          </span>
                          <p className="mt-0.5 text-xs text-[#666D7B] sm:text-sm">{ch.sub}</p>
                        </div>
                      </div>
                      <ArrowUpRight
                        className={`h-5 w-5 shrink-0 transition-transform duration-200 ${
                          active
                            ? 'translate-x-0.5 -translate-y-0.5 text-[#E8432E]'
                            : 'text-[#A0A6B2]'
                        }`}
                      />
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Dynamic Editorial Photo Preview responding to hovered chapter */}
            <div className="hidden lg:col-span-5 lg:block">
              <div className="relative overflow-hidden rounded-[36px] shadow-[0_32px_70px_-24px_rgba(17,19,24,0.28)]">
                <img
                  key={CHAPTERS[hoveredIdx].image}
                  src={CHAPTERS[hoveredIdx].image}
                  alt={CHAPTERS[hoveredIdx].title}
                  className="aspect-[4/5] w-full object-cover transition-all duration-500"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#111318]/65 via-transparent to-transparent"
                />
                <div className="absolute right-7 bottom-7 left-7 text-white">
                  <span className="font-mono text-xs text-white/75">
                    {CHAPTERS[hoveredIdx].num}
                  </span>
                  <p className="mt-1 text-xl font-bold">{CHAPTERS[hoveredIdx].title}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Full-Bleed Golden-Hour Saigon Skyline Closing Horizon */}
      <section className="bg-white px-5 pb-20 sm:px-8 lg:pb-28">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[40px]">
          <img
            src="/images/photo-saigon-skyline.jpg"
            alt="Hoàng hôn Sài Gòn bên sông"
            className="aspect-[16/9] min-h-[320px] w-full object-cover sm:aspect-[21/9]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#111318]/80 via-[#111318]/45 to-transparent"
          />
          <div className="absolute inset-0 flex flex-col justify-end p-7 sm:p-12 lg:p-16">
            <h2 className="max-w-lg text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Trải nghiệm chuẩn VietQR ngay hôm nay.
            </h2>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Link
                to="/vietqr"
                className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#111318] transition-colors hover:bg-[#E8432E] hover:text-white"
              >
                Mở VietQR Studio
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/ve-kipay"
                className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/25"
              >
                Nguồn dữ liệu minh bạch
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
