import { Link, useParams } from 'react-router-dom';
import { SeoHead } from '../components/SeoHead';
import { RealPhoto } from '../components/RealPhoto';
import { PRODUCT_PAGES, type ProductSpec } from '../data/siteCatalog';
import {
  LoaThongBaoView,
  MayPosView,
  QrTaiQuayView,
  StandeeQrView,
} from '../components/products/CounterProductViews';
import {
  CongThanhToanView,
  Napas247View,
  PaymentLinkView,
  QrTrucTuyenView,
  VietQrProductView,
} from '../components/products/GatewayProductViews';
import {
  HoaDonDienTuView,
  PhanMemKeToanView,
  PhanMemPosView,
  QuanLyDongTienView,
  WebhookProductView,
} from '../components/products/SoftwareProductViews';
import { NotFoundPage } from './SystemPages';

function renderBespokeProduct(product: ProductSpec) {
  switch (product.slug) {
    case 'loa-thong-bao':
      return <LoaThongBaoView product={product} />;
    case 'may-pos':
      return <MayPosView product={product} />;
    case 'standee-qr':
      return <StandeeQrView product={product} />;
    case 'qr-tai-quay':
      return <QrTaiQuayView product={product} />;
    case 'cong-thanh-toan':
      return <CongThanhToanView product={product} />;
    case 'payment-link':
      return <PaymentLinkView product={product} />;
    case 'qr-truc-tuyen':
      return <QrTrucTuyenView product={product} />;
    case 'vietqr':
      return <VietQrProductView product={product} />;
    case 'chuyen-khoan-napas-247':
      return <Napas247View product={product} />;
    case 'phan-mem-pos':
      return <PhanMemPosView product={product} />;
    case 'phan-mem-ke-toan':
      return <PhanMemKeToanView product={product} />;
    case 'hoa-don-dien-tu':
      return <HoaDonDienTuView product={product} />;
    case 'quan-ly-dong-tien':
      return <QuanLyDongTienView product={product} />;
    case 'webhook-doi-soat':
      return <WebhookProductView product={product} />;
    default:
      return <MayPosView product={product} />;
  }
}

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

      {renderBespokeProduct(product)}

      {/* Frameless Related Navigation */}
      <section className="mx-auto mt-16 max-w-6xl px-5 pt-12 sm:px-8">
        <div className="grid gap-10 sm:grid-cols-3">
          {related.map((r) => (
            <Link key={r.slug} to={`/san-pham/${r.slug}`} className="group block bg-white">
              <div className="flex items-center justify-center py-2">
                <RealPhoto
                  id={r.photo}
                  alt={r.photoAlt}
                  sizes="(max-width: 640px) 100vw, 30vw"
                  className="pointer-events-none block aspect-[4/3] w-full max-w-[260px] select-none object-contain mix-blend-multiply transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="mt-4 text-center">
                <p className="text-base font-bold text-[#0B1F3A]">{r.name}</p>
                <p className="mt-1 text-xs leading-relaxed text-[#4F5664]">{r.eyebrow}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
