import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { HeroComposite } from '../components/CompositeArtwork';
import { RealPhoto, type PhotoId } from '../components/RealPhoto';
import { Reveal } from '../components/Reveal';
import { SeoHead } from '../components/SeoHead';
import { FEATURED_BANKS, REAL_BANKS_META } from '../data/realEcosystem';

const HERO_BANKS = FEATURED_BANKS.slice(0, 6);

const EXPLORE_ROWS: {
  title: string;
  sub: string;
  to: string;
  photo: PhotoId;
}[] = [
  {
    title: 'Giải pháp theo ngành nghề',
    sub: 'Quán cà phê, nhà hàng, bán lẻ, TMĐT, lưu trú & SaaS',
    to: '/giai-phap',
    photo: 'photo-saigon-cafe',
  },
  {
    title: `Danh bạ ${REAL_BANKS_META.totalInRegistry} ngân hàng Việt Nam`,
    sub: 'Logo chính thức, mã BIN và mã SWIFT từ VietQR',
    to: '/ngan-hang',
    photo: 'photo-arch-glass',
  },
  {
    title: 'VietQR Studio trực tiếp',
    sub: 'Tạo và xem trước ảnh mã QR chuẩn img.vietqr.io',
    to: '/vietqr',
    photo: 'photo-office',
  },
  {
    title: 'Hệ sinh thái 19 công cụ',
    sub: 'Nền tảng thương mại điện tử, bot thông báo & ngôn ngữ lập trình',
    to: '/tich-hop',
    photo: 'photo-code-laptop',
  },
  {
    title: 'Tài liệu chuẩn mở',
    sub: 'Đặc tả URL VietQR, JSON ngân hàng & xác thực HMAC-SHA256',
    to: '/tai-lieu',
    photo: 'photo-team',
  },
  {
    title: 'Kiến trúc thanh toán trực tiếp',
    sub: 'Dòng tiền NAPAS 247 đi thẳng giữa hai ngân hàng',
    to: '/bao-mat',
    photo: 'photo-studio-desk',
  },
];

export function HomePage() {
  const [hoveredIdx, setHoveredIdx] = useState(0);
  const row1 = [...FEATURED_BANKS.slice(0, 13), ...FEATURED_BANKS.slice(0, 13)];
  const row2 = [...FEATURED_BANKS.slice(12), ...FEATURED_BANKS.slice(12)];

  return (
    <>
      <SeoHead
        title="KiPay — Thanh toán VietQR chuẩn NAPAS 247"
        description="Trang giới thiệu thương hiệu KiPay (kipay.vn) — thanh toán VietQR trực tiếp về ngân hàng, danh bạ 78 ngân hàng Việt Nam và VietQR Studio."
        path="/"
      />

      {/* 1. Asymmetric Editorial Hero — ZERO boxes, AVIF LCP priority */}
      <section className="relative overflow-x-clip bg-white pt-6 pb-24 sm:pt-10 lg:pt-14 lg:pb-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-8">
            <div className="min-w-0 lg:col-span-5">
              <div className="flex items-center gap-4">
                <img src="/logos/vietqr-official.svg" alt="VietQR" width={92} height={28} className="h-7 w-auto" />
                <img src="/logos/napas247-official.svg" alt="NAPAS 247" width={88} height={18} className="h-4 w-auto" />
              </div>

              <h1 className="mt-8 text-4xl font-extrabold tracking-tight text-[#111318] sm:text-5xl lg:text-[58px] lg:leading-[1.06]">
                Thanh toán VietQR.
                <span className="mt-1 block text-[#6E7583]">Tiền về thẳng ngân hàng.</span>
              </h1>

              <p className="mt-6 max-w-md text-base leading-relaxed text-[#4F5664]">
                Giải pháp giới thiệu chuẩn chuyển khoản nhanh NAPAS 247 cho cửa hàng, nhà hàng và
                website bán hàng tại Việt Nam.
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
                  to="/cach-hoat-dong"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#111318] transition-colors hover:text-[#E8432E]"
                >
                  Xem cách hoạt động
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              {/* Unboxed real official bank marks */}
              <div className="mt-14 flex flex-wrap items-center gap-x-6 gap-y-3">
                {HERO_BANKS.map((bank) => (
                  <Link key={bank.code} to={`/ngan-hang/${bank.code.toLowerCase()}`} title={bank.shortName}>
                    <img
                      src={bank.logoPath}
                      alt={bank.shortName}
                      width={78}
                      height={28}
                      className="h-7 w-auto object-contain transition-transform hover:scale-105 sm:h-8"
                    />
                  </Link>
                ))}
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
            {REAL_BANKS_META.totalInRegistry} ngân hàng trong danh bạ VietQR.
          </h2>
          <Link
            to="/ngan-hang"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C93320] hover:underline"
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
                to={`/ngan-hang/${bank.code.toLowerCase()}`}
                className="shrink-0 transition-transform duration-200 hover:scale-110"
                title={`${bank.shortName} · BIN ${bank.bin}`}
              >
                <img
                  src={bank.logoPath}
                  alt={bank.shortName}
                  width={100}
                  height={38}
                  loading="lazy"
                  className="h-9 w-auto object-contain sm:h-11"
                />
              </Link>
            ))}
          </div>

          <div
            className="animate-logo-glide items-center gap-12 sm:gap-16"
            style={{ animationDirection: 'reverse', animationDuration: '52s' }}
          >
            {row2.map((bank, i) => (
              <Link
                key={`${bank.code}-b-${i}`}
                to={`/ngan-hang/${bank.code.toLowerCase()}`}
                className="shrink-0 transition-transform duration-200 hover:scale-110"
                title={`${bank.shortName} · BIN ${bank.bin}`}
              >
                <img
                  src={bank.logoPath}
                  alt={bank.shortName}
                  width={100}
                  height={38}
                  loading="lazy"
                  className="h-9 w-auto object-contain sm:h-11"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Asymmetric Staggered Real Photography Showcase */}
      <section className="relative mt-10 bg-[#F6F4EF] pt-16 pb-24 lg:pt-20 lg:pb-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="min-w-0 lg:col-span-5 lg:-mt-28">
              <div className="overflow-hidden rounded-[34px] shadow-[0_30px_65px_-24px_rgba(17,19,24,0.22)]">
                <RealPhoto
                  id="photo-cafe-laptop"
                  alt="Quầy cà phê sử dụng VietQR"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="aspect-[3/4] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
              <div className="mt-6 flex items-baseline justify-between gap-4">
                <h3 className="text-xl font-bold text-[#111318]">Quán cà phê &amp; F&amp;B</h3>
                <Link
                  to="/giai-phap/quan-ca-phe"
                  className="text-xs font-semibold text-[#C93320] hover:underline"
                >
                  Xem giải pháp →
                </Link>
              </div>
            </div>

            <div className="min-w-0 space-y-14 lg:col-span-7 lg:pt-4">
              <Reveal>
                <h2 className="max-w-lg text-3xl font-extrabold tracking-tight text-[#111318] sm:text-4xl lg:leading-[1.12]">
                  Từ quán nhỏ phố Sài Gòn
                  <span className="block text-[#6E7583]">đến gian hàng trực tuyến.</span>
                </h2>
              </Reveal>

              <Reveal>
                <div className="relative">
                  <div className="overflow-hidden rounded-[32px] shadow-[0_26px_60px_-24px_rgba(17,19,24,0.22)]">
                    <RealPhoto
                      id="photo-saigon-cafe"
                      alt="Quán cà phê đường phố Sài Gòn"
                      sizes="(max-width: 1024px) 100vw, 56vw"
                      className="aspect-[16/9] w-full object-cover"
                    />
                  </div>
                  <div className="absolute right-5 -bottom-5 flex items-center gap-3.5 rounded-full bg-white px-4 py-2.5 shadow-xl">
                    <img src="/logos/banks/vcb.png" alt="Vietcombank" width={54} height={20} loading="lazy" className="h-5 w-auto object-contain" />
                    <img src="/logos/banks/mb.png" alt="MB Bank" width={54} height={20} loading="lazy" className="h-5 w-auto object-contain" />
                    <img src="/logos/banks/tcb.png" alt="Techcombank" width={54} height={16} loading="lazy" className="h-4 w-auto object-contain" />
                  </div>
                </div>
              </Reveal>

              <Reveal>
                <div className="grid items-center gap-8 pt-2 sm:grid-cols-12">
                  <div className="overflow-hidden rounded-[26px] shadow-lg sm:col-span-7">
                    <RealPhoto
                      id="photo-fashion"
                      alt="Cửa hàng thời trang bán lẻ"
                      sizes="(max-width: 768px) 100vw, 34vw"
                      className="aspect-[16/10] w-full object-cover"
                    />
                  </div>
                  <div className="sm:col-span-5">
                    <h3 className="text-xl font-bold text-[#111318]">Bán lẻ &amp; Thời trang</h3>
                    <p className="mt-2 text-sm text-[#4F5664]">
                      Giao dịch NAPAS 247 đi thẳng từ tài khoản người mua về tài khoản cửa hàng.
                    </p>
                    <Link
                      to="/giai-phap/thoi-trang"
                      className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[#111318] hover:text-[#E8432E]"
                    >
                      Khám phá <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Non-Template Interactive Editorial Directory (NO 01/02/03 spam, NO 3-col cards) */}
      <section className="bg-white py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid items-center gap-14 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-7">
              <h2 className="text-2xl font-extrabold tracking-tight text-[#111318] sm:text-3xl">
                Đi sâu vào từng phần của KiPay.
              </h2>

              <div className="mt-8 space-y-1">
                {EXPLORE_ROWS.map((row, idx) => {
                  const active = idx === hoveredIdx;
                  return (
                    <Link
                      key={row.to}
                      to={row.to}
                      onMouseEnter={() => setHoveredIdx(idx)}
                      onFocus={() => setHoveredIdx(idx)}
                      className={`group flex items-center justify-between gap-4 rounded-2xl px-4 py-4 transition-colors ${
                        active ? 'bg-[#F6F4EF]' : 'hover:bg-[#F6F4EF]/60'
                      }`}
                    >
                      <div>
                        <span className="text-lg font-bold text-[#111318] sm:text-2xl">
                          {row.title}
                        </span>
                        <p className="mt-0.5 text-xs text-[#4F5664] sm:text-sm">{row.sub}</p>
                      </div>
                      <ArrowUpRight
                        className={`h-5 w-5 shrink-0 transition-transform duration-200 ${
                          active
                            ? 'translate-x-0.5 -translate-y-0.5 text-[#E8432E]'
                            : 'text-[#6E7583]'
                        }`}
                      />
                    </Link>
                  );
                })}
              </div>
            </div>

            <div className="hidden lg:col-span-5 lg:block">
              <div className="relative overflow-hidden rounded-[36px] shadow-[0_32px_70px_-24px_rgba(17,19,24,0.26)]">
                <RealPhoto
                  key={EXPLORE_ROWS[hoveredIdx].photo}
                  id={EXPLORE_ROWS[hoveredIdx].photo}
                  alt={EXPLORE_ROWS[hoveredIdx].title}
                  sizes="480px"
                  className="aspect-[4/5] w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#111318]/70 via-transparent to-transparent"
                />
                <div className="absolute right-7 bottom-7 left-7 text-white">
                  <p className="text-xl font-bold">{EXPLORE_ROWS[hoveredIdx].title}</p>
                  <p className="mt-1 text-xs text-white/80">{EXPLORE_ROWS[hoveredIdx].sub}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Full-Bleed Golden-Hour Saigon Skyline Closing Horizon */}
      <section className="bg-white px-5 pb-20 sm:px-8 lg:pb-28">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[40px]">
          <RealPhoto
            id="photo-saigon-skyline"
            alt="Hoàng hôn thành phố Hồ Chí Minh bên sông Sài Gòn"
            sizes="100vw"
            className="aspect-[16/9] min-h-[320px] w-full object-cover sm:aspect-[21/9]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#111318]/82 via-[#111318]/45 to-transparent"
          />
          <div className="absolute inset-0 flex flex-col justify-end p-7 sm:p-12 lg:p-16">
            <h2 className="max-w-lg text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Thử chuẩn VietQR trực tiếp ngay lúc này.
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
                Nguồn dữ liệu kiểm chứng
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
