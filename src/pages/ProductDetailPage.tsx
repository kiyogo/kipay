import { Link, useParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { RealPhoto } from '../components/RealPhoto';
import { PRODUCT_PAGES } from '../data/siteCatalog';
import { NotFoundPage } from './SystemPages';

export function ProductDetailPage() {
  const { slug } = useParams();
  const product = PRODUCT_PAGES.find((p) => p.slug === slug);

  if (!product) return <NotFoundPage />;

  const related = PRODUCT_PAGES.filter((p) => p.slug !== product.slug).slice(0, 3);

  return (
    <div className="bg-white pb-24">
      <SeoHead
        title={product.name}
        description={product.lead}
        path={`/san-pham/${product.slug}`}
        breadcrumbs={[
          { name: 'Trang chủ', path: '/' },
          { name: 'Sản phẩm', path: '/san-pham' },
          { name: product.name, path: `/san-pham/${product.slug}` },
        ]}
      />

      {/* Editorial Product Hero — Frameless Floating Hardware on Pure #FFFFFF */}
      <section className="bg-white pt-10 pb-12 lg:pt-16 lg:pb-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mt-6 grid items-center gap-10 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-5">
              <h1 className="text-4xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-5xl lg:leading-[1.08]">
                {product.headline}
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#4F5664]">
                {product.lead}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to={product.ctaTo}
                  className="inline-flex items-center gap-2 rounded-[6px] bg-[#1456C6] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#F26522]"
                >
                  {product.ctaLabel}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/ve-kipay"
                  className="font-mono text-xs text-[#4F5664] underline underline-offset-4"
                >
                  Mã kiểm chứng: {product.evidenceId}
                </Link>
              </div>
            </div>

            <div className="min-w-0 lg:col-span-7">
              <RealPhoto
                id={product.photo}
                alt={product.photoAlt}
                priority
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="mx-auto block w-full max-w-[680px] object-contain mix-blend-multiply"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Sculptural Asymmetric Floating Hardware Showcase — Zero Captions, Zero Borders */}
      {product.gallery.length > 0 && (
        <section className="mx-auto mt-6 max-w-7xl px-5 sm:px-8 lg:mt-10">
          <div className="grid items-center gap-y-10 gap-x-8 sm:grid-cols-2 lg:grid-cols-12">
            {product.gallery.map((item, idx) => {
              const layoutClass =
                product.gallery.length === 5
                  ? idx === 0
                    ? 'lg:col-span-7 lg:pr-6'
                    : idx === 1
                      ? 'lg:col-span-5 lg:pt-20'
                      : idx === 2
                        ? 'lg:col-span-4 lg:-mt-4'
                        : idx === 3
                          ? 'lg:col-span-4 lg:pt-14'
                          : 'lg:col-span-4 lg:-mt-6'
                  : idx === 0
                    ? 'lg:col-span-7 lg:pr-6'
                    : idx === 1
                      ? 'lg:col-span-5 lg:pt-24'
                      : idx === 2
                        ? 'lg:col-span-5 lg:-mt-6'
                        : 'lg:col-span-7 lg:pl-8';

              const maxW =
                idx === 0 || idx === 3 ? 'max-w-[600px]' : 'max-w-[440px]';

              return (
                <div
                  key={`${product.slug}-${item.photo}-${idx}`}
                  className={`min-w-0 flex justify-center ${layoutClass}`}
                >
                  <RealPhoto
                    id={item.photo}
                    alt={item.alt}
                    sizes={idx === 0 || idx === 3 ? '(max-width: 1024px) 100vw, 54vw' : '(max-width: 1024px) 100vw, 38vw'}
                    className={`block w-full ${maxW} object-contain mix-blend-multiply`}
                  />
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Clean Asymmetric Long-Form Sections */}
      <section className="mx-auto mt-20 max-w-5xl px-5 sm:px-8 lg:mt-28">
        <div className="space-y-14">
          {product.sections.map((sec) => (
            <div key={sec.heading} className="grid gap-4 md:grid-cols-12">
              <h2 className="text-xl font-bold text-[#111318] md:col-span-5">{sec.heading}</h2>
              <p className="text-sm leading-relaxed text-[#4F5664] sm:text-base md:col-span-7">
                {sec.body}
              </p>
            </div>
          ))}
        </div>

        {/* Frameless Related Navigation */}
        <div className="mt-24 pt-12">
          <p className="font-mono text-xs uppercase tracking-wider text-[#6E7583]">Xem tiếp</p>
          <div className="mt-8 grid gap-10 sm:grid-cols-3">
            {related.map((r) => (
              <Link
                key={r.slug}
                to={`/san-pham/${r.slug}`}
                className="group block bg-white"
              >
                <div className="flex items-center justify-center py-2">
                  <RealPhoto
                    id={r.photo}
                    alt={r.photoAlt}
                    sizes="(max-width: 640px) 100vw, 30vw"
                    className="block aspect-[4/3] w-full max-w-[260px] object-contain mix-blend-multiply transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-4 text-center">
                  <p className="text-base font-bold text-[#0B1F3A]">{r.name}</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#4F5664]">{r.eyebrow}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
