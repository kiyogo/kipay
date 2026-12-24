import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Copy } from 'lucide-react';
import { RealPhoto } from '../RealPhoto';
import { CheckoutFloatingStage } from '../FloatingProductStages';
import { FEATURED_BANKS } from '../../data/realEcosystem';
import type { ProductSpec } from '../../data/siteCatalog';

export function CongThanhToanView({ product }: { product: ProductSpec }) {
  return (
    <div className="bg-white">
      <section className="mx-auto max-w-7xl px-5 pt-12 pb-16 sm:px-8 lg:pt-18">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h1 className="text-4xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-5xl lg:leading-[1.07]">
              {product.headline}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#4F5664]">{product.lead}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to="/vietqr"
                className="kipay-btn kipay-btn-blue inline-flex items-center gap-2 rounded-[6px] px-7 py-3.5 text-sm font-semibold"
              >
                Thử tạo mã QR
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to={product.ctaTo}
                className="inline-flex items-center rounded-[6px] border border-[#E2E8F0] bg-white px-5 py-3.5 text-sm font-semibold text-[#0B1F3A] transition-colors hover:border-[#1456C6]"
              >
                {product.ctaLabel}
              </Link>
            </div>
          </div>
          <div className="lg:col-span-7">
            <RealPhoto
              id="studio-gateway-duo"
              alt={product.photoAlt}
              priority
              sizes="(max-width: 1024px) 100vw, 56vw"
              className="pointer-events-none mx-auto block w-full max-w-[600px] select-none object-contain mix-blend-multiply"
            />
          </div>
        </div>
      </section>

      {/* Live Interactive KiPay Multi-Method Checkout Stage */}
      <section className="bg-[#1F1611] py-20 text-white lg:py-26">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Bấm thử trực tiếp trang thanh toán KiPay
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base">
            Chuyển đổi giữa các phương thức thanh toán thực tế để xem trải nghiệm VietQR, thẻ ATM nội địa, thẻ quốc tế và ví điện tử trên cùng một màn hình.
          </p>
          <CheckoutFloatingStage />
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-18 sm:px-8 lg:py-24">
        <div className="space-y-12">
          {product.sections.map((sec) => (
            <div key={sec.heading} className="grid gap-4 md:grid-cols-12">
              <h2 className="text-xl font-bold text-[#0B1F3A] md:col-span-5">{sec.heading}</h2>
              <p className="text-sm leading-relaxed text-[#4F5664] sm:text-base md:col-span-7">
                {sec.body}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export function PaymentLinkView({ product }: { product: ProductSpec }) {
  const [orderCode, setOrderCode] = useState('DH1024');
  const [amount, setAmount] = useState('250000');
  const [copied, setCopied] = useState(false);

  const safeAmount = Math.max(0, Number(amount.replace(/\D/g, '')) || 0);
  const safeCode = orderCode.replace(/[^a-zA-Z0-9 ]/g, '').toUpperCase().slice(0, 18) || 'DH1024';
  const linkUrl = `https://img.vietqr.io/image/970436-0000000000-compact2.png?amount=${safeAmount}&addInfo=${encodeURIComponent(safeCode)}&accountName=KIPAY`;

  const copyLink = () => {
    navigator.clipboard?.writeText(linkUrl).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="bg-white">
      <section className="mx-auto max-w-7xl px-5 pt-12 pb-16 sm:px-8 lg:pt-18">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h1 className="text-4xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-5xl lg:leading-[1.07]">
              {product.headline}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#4F5664]">
              {product.lead}
            </p>

            {/* Live Client-Side Link Composer */}
            <div className="mt-8 space-y-4">
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="block">
                  <span className="text-xs font-semibold text-[#0B1F3A]">Mã đơn hàng</span>
                  <input
                    type="text"
                    value={orderCode}
                    onChange={(e) => setOrderCode(e.target.value)}
                    className="mt-1.5 w-full rounded-[6px] border border-[#E2E8F0] bg-white px-3.5 py-2.5 text-sm font-medium text-[#0B1F3A] outline-none focus:border-[#1456C6]"
                  />
                </label>
                <label className="block">
                  <span className="text-xs font-semibold text-[#0B1F3A]">Số tiền (VND)</span>
                  <input
                    type="text"
                    inputMode="numeric"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="mt-1.5 w-full rounded-[6px] border border-[#E2E8F0] bg-white px-3.5 py-2.5 text-sm font-medium text-[#0B1F3A] outline-none focus:border-[#1456C6]"
                  />
                </label>
              </div>
              <button
                type="button"
                onClick={copyLink}
                className="kipay-btn kipay-btn-blue inline-flex cursor-pointer items-center gap-2 rounded-[6px] px-6 py-3 text-sm font-semibold"
              >
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                {copied ? 'Đã sao chép đường dẫn QR' : 'Sao chép đường dẫn thanh toán'}
              </button>
            </div>
          </div>

          <div className="flex flex-col items-center lg:col-span-6">
            <img
              src={linkUrl}
              alt="Xem trước mã QR tạo từ liên kết thanh toán"
              width={320}
              height={320}
              className="block w-72 max-w-full object-contain sm:w-80"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:py-20">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <RealPhoto
              id="studio-gateway-duo"
              alt="Điện thoại nhận liên kết thanh toán"
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="pointer-events-none mx-auto block w-full max-w-[400px] select-none object-contain mix-blend-multiply"
            />
          </div>
          <div className="space-y-8 lg:col-span-7">
            {product.sections.map((sec) => (
              <div key={sec.heading}>
                <h2 className="text-xl font-bold text-[#0B1F3A]">{sec.heading}</h2>
                <p className="mt-2 text-sm leading-relaxed text-[#4F5664] sm:text-base">{sec.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export function QrTrucTuyenView({ product }: { product: ProductSpec }) {
  const [device, setDevice] = useState<'desktop' | 'mobile'>('desktop');

  return (
    <div className="bg-white">
      <section className="mx-auto max-w-7xl px-5 pt-12 pb-16 sm:px-8 lg:pt-18">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-5xl lg:leading-[1.07]">
            {product.headline}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#4F5664]">
            {product.lead}
          </p>
          <div className="mt-8 flex justify-center gap-2.5">
            <button
              type="button"
              onClick={() => setDevice('desktop')}
              className={`cursor-pointer rounded-[6px] border bg-white px-5 py-2 text-sm font-semibold transition-colors ${
                device === 'desktop'
                  ? 'border-[#1456C6] text-[#1456C6]'
                  : 'border-[#E2E8F0] text-[#0B1F3A]'
              }`}
            >
              Máy tính
            </button>
            <button
              type="button"
              onClick={() => setDevice('mobile')}
              className={`cursor-pointer rounded-[6px] border bg-white px-5 py-2 text-sm font-semibold transition-colors ${
                device === 'mobile'
                  ? 'border-[#1456C6] text-[#1456C6]'
                  : 'border-[#E2E8F0] text-[#0B1F3A]'
              }`}
            >
              Điện thoại
            </button>
          </div>
        </div>

        <div className="mt-12 flex justify-center">
          {device === 'desktop' ? (
            <RealPhoto
              key="desktop"
              id="ui-ecommerce"
              alt="Giao diện thanh toán QR trực tuyến trên máy tính"
              priority
              sizes="(max-width: 1024px) 100vw, 960px"
              className="animate-stage-swap pointer-events-none block h-auto w-full max-w-[960px] select-none rounded-[6px] bg-white"
            />
          ) : (
            <RealPhoto
              key="mobile"
              id="ui-restaurant-mobile"
              alt="Giao diện thanh toán QR trực tuyến trên điện thoại"
              priority
              sizes="320px"
              className="animate-stage-swap pointer-events-none block h-auto w-72 select-none rounded-[20px] bg-white"
            />
          )}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-16 sm:px-8">
        <div className="space-y-12">
          {product.sections.map((sec) => (
            <div key={sec.heading} className="grid gap-4 md:grid-cols-12">
              <h2 className="text-xl font-bold text-[#0B1F3A] md:col-span-5">{sec.heading}</h2>
              <p className="text-sm leading-relaxed text-[#4F5664] sm:text-base md:col-span-7">
                {sec.body}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-12">
          <Link
            to={product.ctaTo}
            className="kipay-btn kipay-btn-blue inline-flex items-center gap-2 rounded-[6px] px-7 py-3.5 text-sm font-semibold"
          >
            {product.ctaLabel}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}

const EMV_FIELDS = [
  { id: '00', tag: '000201', name: 'Phiên bản chuẩn', desc: 'Định dạng dữ liệu EMVCo QR Code phiên bản 01.' },
  { id: '38', tag: 'A000000727', name: 'Mã đơn vị NAPAS', desc: 'Định danh mạng lưới chuyển mạch quốc gia VietQR NAPAS 247.' },
  { id: 'bin', tag: '970436', name: 'Mã BIN ngân hàng', desc: 'Dãy 6 chữ số phân biệt từng ngân hàng thụ hưởng (ví dụ Vietcombank là 970436).' },
  { id: '53', tag: '5303704', name: 'Mã tiền tệ VND', desc: '704 là mã ISO 4217 dành cho đồng Việt Nam.' },
  { id: '54', tag: '5406200000', name: 'Số tiền động', desc: 'Điền sẵn số tiền để khách không phải nhập tay tránh sai lệch.' },
  { id: '63', tag: '6304XXXX', name: 'Mã kiểm tra CRC16', desc: 'Chuỗi 4 ký tự cuối kiểm tra tính toàn vẹn của toàn bộ mã QR.' },
];

export function VietQrProductView({ product }: { product: ProductSpec }) {
  const [activeField, setActiveField] = useState(EMV_FIELDS[2].id);
  const current = EMV_FIELDS.find((f) => f.id === activeField) ?? EMV_FIELDS[0];

  return (
    <div className="bg-white">
      <section className="mx-auto max-w-7xl px-5 pt-12 pb-16 sm:px-8 lg:pt-18">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h1 className="text-4xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-5xl lg:leading-[1.07]">
              {product.headline}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#4F5664]">{product.lead}</p>
            <div className="mt-8">
              <Link
                to="/vietqr"
                className="kipay-btn kipay-btn-blue inline-flex items-center gap-2 rounded-[6px] px-7 py-3.5 text-sm font-semibold"
              >
                Mở VietQR Studio
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
          <div className="lg:col-span-6">
            <RealPhoto
              id="studio-qr-standee"
              alt={product.photoAlt}
              priority
              sizes="(max-width: 1024px) 100vw, 48vw"
              className="pointer-events-none mx-auto block w-full max-w-[480px] select-none object-contain mix-blend-multiply"
            />
          </div>
        </div>
      </section>

      {/* Interactive EMVCo Payload Breakdown */}
      <section className="mx-auto max-w-5xl px-5 py-14 sm:px-8 lg:py-20">
        <h2 className="text-3xl font-extrabold tracking-tight text-[#0B1F3A]">
          Cấu trúc dữ liệu bên trong một mã VietQR
        </h2>
        <div className="mt-8 flex flex-wrap gap-2">
          {EMV_FIELDS.map((f) => {
            const active = f.id === activeField;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setActiveField(f.id)}
                className={`cursor-pointer rounded-[6px] border bg-white px-3.5 py-2 font-mono text-xs font-semibold transition-colors ${
                  active
                    ? 'border-[#1456C6] text-[#1456C6]'
                    : 'border-[#E2E8F0] text-[#0B1F3A] hover:border-[#1456C6]'
                }`}
              >
                {f.tag}
              </button>
            );
          })}
        </div>
        <div className="mt-6 max-w-2xl">
          <h3 className="text-xl font-bold text-[#0B1F3A]">{current.name}</h3>
          <p className="mt-2 text-base leading-relaxed text-[#4F5664]">{current.desc}</p>
        </div>

        <div className="mt-16 space-y-12">
          {product.sections.map((sec) => (
            <div key={sec.heading} className="grid gap-4 md:grid-cols-12">
              <h2 className="text-xl font-bold text-[#0B1F3A] md:col-span-5">{sec.heading}</h2>
              <p className="text-sm leading-relaxed text-[#4F5664] sm:text-base md:col-span-7">
                {sec.body}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export function Napas247View({ product }: { product: ProductSpec }) {
  return (
    <div className="bg-white">
      <section className="mx-auto max-w-7xl px-5 pt-12 pb-16 sm:px-8 lg:pt-18">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <img src="/logos/napas247-official.svg" alt="NAPAS 247" width={108} height={22} className="h-5 w-auto" />
            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-5xl lg:leading-[1.07]">
              {product.headline}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#4F5664]">{product.lead}</p>
            <div className="mt-8">
              <Link
                to="/ngan-hang"
                className="kipay-btn kipay-btn-blue inline-flex items-center gap-2 rounded-[6px] px-7 py-3.5 text-sm font-semibold"
              >
                Tra cứu 78 ngân hàng
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
          <div className="lg:col-span-6">
            <RealPhoto
              id="studio-nfc-tap"
              alt={product.photoAlt}
              priority
              sizes="(max-width: 1024px) 100vw, 48vw"
              className="pointer-events-none mx-auto block w-full max-w-[540px] select-none object-contain mix-blend-multiply"
            />
          </div>
        </div>
      </section>

      {/* Clean A2A Direct Transfer Flow */}
      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8 lg:py-20">
        <div className="grid items-center gap-6 md:grid-cols-3">
          <div className="rounded-[6px] border border-[#E2E8F0] bg-white p-7 text-center">
            <p className="text-lg font-bold text-[#0B1F3A]">Ngân hàng người mua</p>
            <p className="mt-2 text-sm text-[#4F5664]">Quét mã trực tiếp trong ứng dụng đang dùng</p>
          </div>
          <div className="flex flex-col items-center justify-center rounded-[6px] bg-[#0B1F3A] p-7 text-center text-white">
            <img
              src="/logos/napas247-official.svg"
              alt="NAPAS 247"
              width={92}
              height={18}
              className="h-4 w-auto brightness-0 invert"
            />
            <p className="mt-3 text-sm text-white/80">Chuyển mạch trực tiếp 24/7</p>
          </div>
          <div className="rounded-[6px] border border-[#E2E8F0] bg-white p-7 text-center">
            <p className="text-lg font-bold text-[#0B1F3A]">Tài khoản người bán</p>
            <p className="mt-2 text-sm text-[#4F5664]">Nhận thẳng về ngân hàng, không giữ qua ví</p>
          </div>
        </div>

        {/* Official Vietnamese Bank Logos Strip */}
        <div className="mt-16 flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
          {FEATURED_BANKS.slice(0, 12).map((bank) => (
            <Link key={bank.code} to={`/ngan-hang/${bank.code.toLowerCase()}`} aria-label={bank.shortName}>
              <img
                src={bank.logoPath}
                alt={bank.shortName}
                loading="lazy"
                className="h-8 w-auto max-w-[110px] object-contain"
              />
            </Link>
          ))}
        </div>

        <div className="mt-18 space-y-12">
          {product.sections.map((sec) => (
            <div key={sec.heading} className="grid gap-4 md:grid-cols-12">
              <h2 className="text-xl font-bold text-[#0B1F3A] md:col-span-5">{sec.heading}</h2>
              <p className="text-sm leading-relaxed text-[#4F5664] sm:text-base md:col-span-7">
                {sec.body}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
