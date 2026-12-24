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

      {/* Editorial Product Hero */}
      <section className="bg-white pt-10 pb-16 lg:pt-16 lg:pb-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">

          <div className="mt-8 grid items-center gap-12 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-6">
              <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-5xl lg:leading-[1.08]">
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
                  className="font-mono text-xs text-[#4F5664] underline underline-offset-4 hover:text-[#111318]"
                >
                  Mã kiểm chứng: {product.evidenceId}
                </Link>
              </div>
            </div>

            <div className="relative min-w-0 pb-8 lg:col-span-6">
              <div className="overflow-hidden rounded-[6px] bg-white">
                <RealPhoto
                  id={product.photo}
                  alt={product.photoAlt}
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className={
                    product.photo.startsWith('ui-')
                      ? 'block h-auto w-full bg-white'
                      : 'aspect-[16/10] w-full object-cover'
                  }
                />
              </div>
              {product.secondaryPhoto && (
                <div className="hidden w-48 overflow-hidden rounded-[6px] bg-white ring-4 ring-white sm:absolute sm:right-6 sm:bottom-0 sm:block">
                  <RealPhoto
                    id={product.secondaryPhoto}
                    alt={product.secondaryAlt ?? product.name}
                    sizes="200px"
                    className={
                      product.secondaryPhoto.startsWith('ui-')
                        ? 'block h-auto w-full bg-white'
                        : 'aspect-[16/10] w-full object-cover'
                    }
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Clean Asymmetric Editorial Gallery */}
      {product.gallery.length > 0 && (
        <section className="mx-auto mt-6 max-w-7xl px-5 sm:px-8 lg:mt-10">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-12">
            {product.gallery.map((item, idx) => {
              const isUi = item.photo.startsWith('ui-');
              const isWide =
                product.gallery.length === 5
                  ? idx === 0
                    ? 'lg:col-span-7'
                    : idx === 1
                      ? 'lg:col-span-5'
                      : 'lg:col-span-4'
                  : idx === 0 || idx === 3
                    ? 'lg:col-span-7'
                    : 'lg:col-span-5';
              const isPortrait =
                item.photo === 'photo-pos-market' ||
                item.photo === 'photo-pos-retail' ||
                item.photo === 'photo-pos-billing' ||
                item.photo === 'photo-pos-counter-receipt';
              const rowHeight =
                product.gallery.length === 5 && idx >= 2
                  ? 'lg:h-[290px]'
                  : 'lg:h-[380px]';

              return (
                <figure key={`${product.slug}-${item.photo}-${idx}`} className={`min-w-0 ${isWide}`}>
                  <div
                    className={`overflow-hidden rounded-[6px] bg-white ${
                      isUi ? 'border border-[#E2E8F0]' : ''
                    }`}
                  >
                    <RealPhoto
                      id={item.photo}
                      alt={item.alt}
                      sizes={isWide === 'lg:col-span-7' ? '(max-width: 1024px) 100vw, 58vw' : '(max-width: 1024px) 100vw, 40vw'}
                      className={
                        isUi
                          ? `block h-auto w-full bg-white p-2 object-contain ${rowHeight}`
                          : isPortrait
                            ? `aspect-[4/5] w-full object-cover sm:aspect-[4/3] ${rowHeight}`
                            : `aspect-[16/10] w-full object-cover ${rowHeight}`
                      }
                    />
                  </div>
                  {item.label && (
                    <figcaption className="mt-2.5 text-xs font-medium text-[#4F5664]">
                      {item.label}
                    </figcaption>
                  )}
                </figure>
              );
            })}
          </div>
        </section>
      )}

      {/* Clean Asymmetric Long-Form Sections */}
      <section className="mx-auto mt-16 max-w-5xl px-5 sm:px-8 lg:mt-24">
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

        {/* Related Navigation */}
        <div className="mt-20 pt-12">
          <p className="font-mono text-xs uppercase tracking-wider text-[#6E7583]">Xem tiếp</p>
          <div className="mt-6 grid gap-6 sm:grid-cols-3">
            {related.map((r) => (
              <Link
                key={r.slug}
                to={`/san-pham/${r.slug}`}
                className="group block overflow-hidden rounded-[6px] border border-[#E2E8F0] bg-white transition-colors hover:border-[#1456C6]"
              >
                <div className="overflow-hidden">
                  <RealPhoto
                    id={r.photo}
                    alt={r.photoAlt}
                    sizes="(max-width: 640px) 100vw, 30vw"
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>
                <div className="p-5">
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
