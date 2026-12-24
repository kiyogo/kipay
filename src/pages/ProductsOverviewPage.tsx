import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { RealPhoto } from '../components/RealPhoto';
import { Reveal } from '../components/Reveal';
import { PRODUCT_CATEGORIES, PRODUCT_PAGES, type ProductCategory } from '../data/siteCatalog';

export function ProductsOverviewPage() {
  const [activeCategory, setActiveCategory] = useState<ProductCategory | 'all'>('all');
  const visibleProducts =
    activeCategory === 'all'
      ? PRODUCT_PAGES
      : PRODUCT_PAGES.filter((p) => p.category === activeCategory);

  return (
    <div className="bg-white pb-24">
      <SeoHead
        title="Hệ sinh thái sản phẩm thanh toán | KiPay"
        description="Khám phá 14 sản phẩm thanh toán gồm Loa thông báo QR, Cổng thanh toán, Máy POS, Máy POS để bàn, Phần mềm kế toán, Hóa đơn điện tử và VietQR."
        path="/san-pham"
        breadcrumbs={[
          { name: 'Trang chủ', path: '/' },
          { name: 'Sản phẩm', path: '/san-pham' },
        ]}
      />

      {/* Editorial Header + Asymmetric Two-Photo Composition */}
      <section className="mx-auto max-w-7xl px-5 pt-12 sm:px-8 lg:pt-20">
        <div className="grid items-end gap-12 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-6">
            <div className="flex items-center gap-3.5">
              <img src="/logos/vietqr-official.svg" alt="VietQR" width={82} height={26} className="h-6 w-auto" />
              <img src="/logos/napas247-official.svg" alt="NAPAS 247" width={78} height={16} className="h-3.5 w-auto" />
            </div>
            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-5xl lg:leading-[1.08]">
              Đầy đủ sản phẩm thu tiền và quản lý cho cửa hàng hiện đại
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-[#4F5664]">
              Từ loa thông báo tích hợp mã QR, máy POS, cổng thanh toán trực tuyến đến kế toán và hóa đơn điện tử trên cùng chuẩn VietQR và NAPAS 247.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/vietqr"
                className="kipay-btn kipay-btn-blue inline-flex items-center gap-2 rounded-[6px] px-7 py-3.5 text-sm font-semibold"
              >
                Mở VietQR Studio
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/cach-hoat-dong"
                className="inline-flex items-center gap-1.5 rounded-[6px] border border-[#E2E8F0] bg-white px-5 py-3.5 text-sm font-semibold text-[#0B1F3A] transition-colors hover:border-[#1456C6]"
              >
                Xem cách hoạt động
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="relative min-w-0 lg:col-span-6">
            <div className="grid grid-cols-12 items-center gap-4">
              <div className="col-span-8">
                <RealPhoto
                  id="studio-pos-terminal"
                  alt="Máy POS cầm tay KiPay trên nền trắng"
                  priority
                  sizes="(max-width: 1024px) 66vw, 34vw"
                  className="pointer-events-none block w-full select-none object-contain mix-blend-multiply"
                />
              </div>
              <div className="col-span-4 space-y-6">
                <RealPhoto
                  id="studio-qr-soundbox"
                  alt="Loa thông báo mã QR KiPay trên nền trắng"
                  priority
                  sizes="(max-width: 1024px) 32vw, 18vw"
                  className="pointer-events-none block w-full select-none object-contain mix-blend-multiply"
                />
                <RealPhoto
                  id="studio-qr-standee"
                  alt="Standee mã QR KiPay trên nền trắng"
                  priority
                  sizes="(max-width: 1024px) 32vw, 18vw"
                  className="pointer-events-none block w-full select-none object-contain mix-blend-multiply"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Frameless Isolated Hardware Showcase — Zero Captions, Zero Borders */}
      <section className="mx-auto mt-16 max-w-7xl px-5 sm:px-8 lg:mt-24">
        <div className="grid items-end gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { to: '/san-pham/may-pos', photo: 'studio-nfc-tap' as const, alt: 'Thẻ chạm NFC KiPay' },
            { to: '/san-pham/phan-mem-pos', photo: 'studio-tablet-pos' as const, alt: 'Máy tính bảng POS KiPay' },
            { to: '/san-pham/hoa-don-dien-tu', photo: 'studio-receipt-printer' as const, alt: 'Máy in hóa đơn KiPay' },
            { to: '/san-pham/phan-mem-ke-toan', photo: 'studio-accounting-laptop' as const, alt: 'Máy tính kế toán KiPay' },
          ].map((shot) => (
            <Link key={shot.to} to={shot.to} aria-label={shot.alt} className="group block min-w-0">
              <RealPhoto
                id={shot.photo}
                alt={shot.alt}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 24vw"
                className="pointer-events-none mx-auto block aspect-[4/3] w-full max-w-[280px] select-none object-contain mix-blend-multiply transition-transform duration-500 ease-out group-hover:scale-[1.04]"
              />
            </Link>
          ))}
        </div>
      </section>

      {/* Pure White Category Tabs */}
      <section className="mx-auto mt-16 max-w-7xl px-5 sm:px-8 lg:mt-24">
        <div className="flex flex-wrap items-center gap-2.5">
          {PRODUCT_CATEGORIES.map((cat) => {
            const active = cat.key === activeCategory;
            return (
              <button
                key={cat.key}
                type="button"
                onClick={() => setActiveCategory(cat.key)}
                className={`cursor-pointer rounded-[6px] border bg-white px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  active
                    ? 'border-[#1456C6] text-[#1456C6]'
                    : 'border-[#E2E8F0] text-[#373E4C] hover:border-[#1456C6]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Open Editorial Product Rows */}
        <div className="mt-14 space-y-16">
          {visibleProducts.map((item, idx) => (
            <Reveal key={item.slug}>
              <article className="grid items-center gap-10 lg:grid-cols-12">
                <div
                  className={`min-w-0 lg:col-span-5 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}
                >
                  <div className="flex justify-center">
                    <RealPhoto
                      id={item.photo}
                      alt={item.photoAlt}
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="pointer-events-none block w-full max-w-[440px] select-none object-contain mix-blend-multiply"
                    />
                  </div>
                </div>

                <div
                  className={`min-w-0 lg:col-span-7 ${idx % 2 === 1 ? 'lg:order-1 lg:pr-8' : 'lg:pl-8'}`}
                >
                  <h2 className="text-2xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-3xl">
                    {item.name}
                  </h2>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#4F5664] sm:text-base">
                    {item.lead}
                  </p>
                  <div className="mt-6">
                    <Link
                      to={`/san-pham/${item.slug}`}
                      className="inline-flex items-center gap-1.5 rounded-[6px] border border-[#E2E8F0] bg-white px-4 py-2 text-sm font-semibold text-[#0B1F3A] transition-colors hover:border-[#1456C6]"
                    >
                      Xem chi tiết
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
