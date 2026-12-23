import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  DeveloperFlowComposite,
  SaigonCafeComposite,
  WarehouseCommerceComposite,
} from '../components/CompositeArtwork';
import { RealPhoto } from '../components/RealPhoto';
import { SeoHead } from '../components/SeoHead';
import { INDUSTRY_PAGES } from '../data/siteCatalog';

export function SolutionsPage() {
  return (
    <div className="bg-white py-14 lg:py-22">
      <SeoHead
        title="Giải pháp thanh toán VietQR theo ngành nghề"
        description="Khám phá 10 bối cảnh ứng dụng VietQR tại Việt Nam: quán cà phê, nhà hàng, bán lẻ, TMĐT, thời trang, khách sạn, giáo dục, spa, logistics và SaaS."
        path="/giai-phap"
        breadcrumbs={[
          { name: 'Trang chủ', path: '/' },
          { name: 'Giải pháp', path: '/giai-phap' },
        ]}
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Sticky Left Manifesto + Right Art-Directed Composites */}
        <div className="grid items-start gap-14 lg:grid-cols-12">
          <div className="min-w-0 lg:sticky lg:top-28 lg:col-span-4">
            <img src="/logos/vietqr-official.svg" alt="VietQR" width={82} height={26} className="h-6 w-auto" />
            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-[#111318] sm:text-5xl lg:leading-[1.08]">
              Một chuẩn QR.
              <span className="mt-1 block text-[#6E7583]">Mười bối cảnh kinh doanh.</span>
            </h1>
            <p className="mt-5 text-sm leading-relaxed text-[#4F5664]">
              Từ quán cà phê phố Sài Gòn, nhà hàng, cửa hàng thời trang đến kho hàng TMĐT và phần
              mềm SaaS — mỗi trang ngành được trình bày sát bối cảnh thực tế.
            </p>

            <div className="mt-8">
              <Link
                to="/vietqr"
                className="inline-flex items-center gap-2 rounded-full bg-[#111318] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#E8432E]"
              >
                Mở VietQR Studio
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="min-w-0 space-y-20 lg:col-span-8">
            <article>
              <SaigonCafeComposite />
              <div className="mt-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div className="max-w-lg">
                  <h2 className="text-2xl font-extrabold text-[#111318] sm:text-3xl">
                    Quán cà phê &amp; Nhà hàng tại quầy
                  </h2>
                  <p className="mt-2 text-sm text-[#4F5664]">
                    Giảm thời gian chờ giờ cao điểm nhờ mã QR điền sẵn tổng đơn và mã bàn.
                  </p>
                </div>
                <div className="flex shrink-0 gap-4 text-sm font-semibold">
                  <Link to="/giai-phap/quan-ca-phe" className="text-[#C93320] hover:underline">
                    Quán cà phê →
                  </Link>
                  <Link to="/giai-phap/nha-hang" className="text-[#111318] hover:text-[#E8432E]">
                    Nhà hàng →
                  </Link>
                </div>
              </div>
            </article>

            <article>
              <WarehouseCommerceComposite />
              <div className="mt-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div className="max-w-lg">
                  <h2 className="text-2xl font-extrabold text-[#111318] sm:text-3xl">
                    Thương mại điện tử &amp; Logistics
                  </h2>
                  <p className="mt-2 text-sm text-[#4F5664]">
                    Gắn mã đơn hàng hoặc mã vận đơn ngay vào mã VietQR trên trang thanh toán.
                  </p>
                </div>
                <div className="flex shrink-0 gap-4 text-sm font-semibold">
                  <Link to="/giai-phap/thuong-mai-dien-tu" className="text-[#C93320] hover:underline">
                    TMĐT →
                  </Link>
                  <Link to="/giai-phap/logistics-van-tai" className="text-[#111318] hover:text-[#E8432E]">
                    Logistics →
                  </Link>
                </div>
              </div>
            </article>

            <article>
              <DeveloperFlowComposite />
              <div className="mt-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div className="max-w-lg">
                  <h2 className="text-2xl font-extrabold text-[#111318] sm:text-3xl">
                    Phần mềm SaaS &amp; Đội ngũ kỹ thuật
                  </h2>
                  <p className="mt-2 text-sm text-[#4F5664]">
                    Đồng bộ 78 ngân hàng qua JSON chuẩn và xác thực Webhook bằng HMAC-SHA256.
                  </p>
                </div>
                <Link to="/giai-phap/phan-mem-saas" className="shrink-0 text-sm font-semibold text-[#C93320] hover:underline">
                  Xem giải pháp SaaS →
                </Link>
              </div>
            </article>
          </div>
        </div>

        {/* Full 10-Industry Editorial Mosaic */}
        <section className="mt-28">
          <h2 className="text-3xl font-extrabold tracking-tight text-[#111318]">
            Tất cả 10 ngành nghề.
          </h2>
          <div className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {INDUSTRY_PAGES.map((ind) => (
              <Link key={ind.slug} to={`/giai-phap/${ind.slug}`} className="group block">
                <div className="overflow-hidden rounded-[26px]">
                  <RealPhoto
                    id={ind.primaryPhoto}
                    alt={ind.primaryAlt}
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="mt-4 flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-bold text-[#111318] group-hover:text-[#E8432E]">
                      {ind.name}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#4F5664]">{ind.subtitle}</p>
                  </div>
                  <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-[#6E7583] group-hover:text-[#E8432E]" />
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
