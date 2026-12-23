import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { RealPhoto } from '../components/RealPhoto';
import { Reveal } from '../components/Reveal';
import { PRODUCT_PAGES } from '../data/siteCatalog';

export function ProductsOverviewPage() {
  return (
    <div className="bg-white pb-24">
      <SeoHead
        title="Tổng quan sản phẩm & Chuẩn VietQR"
        description="Tìm hiểu chuẩn VietQR EMVCo, chuyển khoản trực tiếp NAPAS 247, VietQR Studio và kiến trúc đối soát của KiPay."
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
            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-[#111318] sm:text-5xl lg:leading-[1.08]">
              Tối giản mọi điểm chạm thanh toán bằng chuẩn VietQR.
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-[#4F5664]">
              Từ mã QR đặt tại quầy, trang đặt hàng trực tuyến đến kiến trúc xác thực Webhook cho
              đội kỹ thuật — tất cả dựa trên chuẩn liên ngân hàng NAPAS 247 công khai.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <Link
                to="/vietqr"
                className="inline-flex items-center gap-2 rounded-full bg-[#111318] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#E8432E]"
              >
                Mở VietQR Studio
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/cach-hoat-dong"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#111318] hover:text-[#E8432E]"
              >
                Xem cách hoạt động <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="relative min-w-0 lg:col-span-6">
            <div className="relative py-4">
              <div className="-rotate-[3.5deg] overflow-hidden rounded-[22px] bg-white shadow-[0_32px_70px_-18px_rgba(11,31,58,0.22)]">
                <RealPhoto
                  id="ui-fashion"
                  alt="Trang chọn phương thức thanh toán thực tế của KiPay"
                  priority
                  sizes="(max-width: 1024px) 100vw, 46vw"
                  className="block h-auto w-full"
                />
              </div>
              <div className="absolute -right-2 -bottom-4 z-10 w-[44%] rotate-[5deg] overflow-hidden rounded-[20px] bg-white shadow-[0_32px_72px_-16px_rgba(11,31,58,0.3)] sm:right-2">
                <RealPhoto
                  id="ui-cafe-qr"
                  alt="Thẻ mã thanh toán VietQR thực tế của KiPay"
                  priority
                  sizes="22vw"
                  className="block h-auto w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Open Editorial Product Rows — ZERO repetitive 3-column card spam */}
      <section className="mx-auto mt-20 max-w-7xl px-5 sm:px-8 lg:mt-28">
        <div className="space-y-16">
          {PRODUCT_PAGES.map((item, idx) => (
            <Reveal key={item.slug}>
              <article className="grid items-center gap-10 lg:grid-cols-12">
                <div
                  className={`min-w-0 lg:col-span-5 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}
                >
                  <div className="overflow-hidden rounded-[28px] shadow-lg">
                    <RealPhoto
                      id={item.photo}
                      alt={item.photoAlt}
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="aspect-[16/10] w-full object-cover"
                    />
                  </div>
                </div>

                <div
                  className={`min-w-0 lg:col-span-7 ${idx % 2 === 1 ? 'lg:order-1 lg:pr-8' : 'lg:pl-8'}`}
                >
                  <p className="font-mono text-xs text-[#E8432E]">{item.eyebrow}</p>
                  <h2 className="mt-2.5 text-2xl font-extrabold tracking-tight text-[#111318] sm:text-3xl">
                    {item.name}
                  </h2>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#4F5664] sm:text-base">
                    {item.lead}
                  </p>
                  <div className="mt-6">
                    <Link
                      to={`/san-pham/${item.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#111318] transition-colors hover:text-[#E8432E]"
                    >
                      Đọc chi tiết {item.name}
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
