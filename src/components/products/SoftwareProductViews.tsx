import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Copy, Minus, Plus, Printer } from 'lucide-react';
import { RealPhoto } from '../RealPhoto';
import { DEMO_VIDEOS, DemoVideoGrid } from '../DemoVideoPlayer';
import type { ProductSpec } from '../../data/siteCatalog';

const MENU_ITEMS = [
  { id: 'coffee', name: 'Cà phê sữa đá', price: 35000 },
  { id: 'peach', name: 'Trà đào cam sả', price: 45000 },
  { id: 'croissant', name: 'Bánh sừng bò bơ', price: 40000 },
];

export function PhanMemPosView({ product }: { product: ProductSpec }) {
  const [cart, setCart] = useState<Record<string, number>>({ coffee: 1, croissant: 1 });
  const total = MENU_ITEMS.reduce((sum, item) => sum + item.price * (cart[item.id] ?? 0), 0);
  const qrUrl = `https://img.vietqr.io/image/970436-0000000000-compact.png?amount=${total || 35000}&addInfo=BAN05&accountName=KIPAY`;

  const updateQty = (id: string, delta: number) => {
    setCart((prev) => ({ ...prev, [id]: Math.max(0, (prev[id] ?? 0) + delta) }));
  };

  return (
    <div className="bg-white">
      <section className="mx-auto max-w-7xl px-5 pt-12 pb-16 sm:px-8 lg:pt-18">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h1 className="text-4xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-5xl lg:leading-[1.07]">
              {product.headline}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#4F5664]">{product.lead}</p>
            <div className="mt-8">
              <Link
                to={product.ctaTo}
                className="kipay-btn kipay-btn-blue inline-flex items-center gap-2 rounded-[6px] px-7 py-3.5 text-sm font-semibold"
              >
                {product.ctaLabel}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
          <div className="lg:col-span-7">
            <RealPhoto
              id="studio-tablet-pos"
              alt={product.photoAlt}
              priority
              sizes="(max-width: 1024px) 100vw, 56vw"
              className="pointer-events-none mx-auto block w-full max-w-[600px] select-none object-contain mix-blend-multiply"
            />
          </div>
        </div>
      </section>

      {/* Live Mini Order Board -> Real Dynamic VietQR */}
      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8 lg:py-20">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="text-2xl font-extrabold text-[#0B1F3A] sm:text-3xl">
              Thử chọn món, mã VietQR tự cập nhật đúng tổng bill
            </h2>
            <div className="mt-6 space-y-3">
              {MENU_ITEMS.map((item) => {
                const qty = cart[item.id] ?? 0;
                return (
                  <div
                    key={item.id}
                    className="flex items-center justify-between rounded-[6px] border border-[#E2E8F0] bg-white px-5 py-4"
                  >
                    <div>
                      <p className="text-base font-bold text-[#0B1F3A]">{item.name}</p>
                      <p className="font-mono text-xs text-[#4F5664]">
                        {item.price.toLocaleString('vi-VN')} đ
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        aria-label={`Bớt ${item.name}`}
                        onClick={() => updateQty(item.id, -1)}
                        className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-[6px] border border-[#E2E8F0] bg-white text-[#0B1F3A]"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-5 text-center font-mono text-sm font-bold text-[#0B1F3A]">
                        {qty}
                      </span>
                      <button
                        type="button"
                        aria-label={`Thêm ${item.name}`}
                        onClick={() => updateQty(item.id, 1)}
                        className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-[6px] border border-[#1456C6] bg-white text-[#1456C6]"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="mt-5 flex items-baseline justify-between px-1">
              <span className="text-sm font-medium text-[#4F5664]">Tổng hóa đơn</span>
              <span className="font-mono text-2xl font-extrabold text-[#0B1F3A]">
                {(total || 35000).toLocaleString('vi-VN')} đ
              </span>
            </div>
          </div>

          <div className="flex flex-col items-center lg:col-span-5">
            <img
              src={qrUrl}
              alt="Mã VietQR động tính theo giỏ hàng POS"
              width={280}
              height={280}
              className="block w-68 max-w-full object-contain"
            />
          </div>
        </div>

        <div className="mt-20 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              photo: 'art-v5-cafe-human-kipay' as const,
              title: 'Gọi món tại quầy cà phê Việt Nam',
              desc: 'Nhân viên chốt món xong là màn hình KiPay hiện ngay mã VietQR đúng tổng đơn hàng để khách quét.',
            },
            {
              photo: 'art-v5-restaurant-kipay' as const,
              title: 'Màn hình thanh toán rõ từng hóa đơn',
              desc: 'Hiển thị rõ số bàn, tổng tiền và mã QR ngân hàng kèm logo KiPay giúp khách kiểm tra nhanh.',
            },
            {
              photo: 'art-v5-shop-kipay' as const,
              title: 'Thu tiền gọn gàng tại quầy bán lẻ',
              desc: 'Hỗ trợ đồng thời chuyển khoản VietQR, thẻ ngân hàng và ví ngay trên cùng một giao diện.',
            },
          ].map((scene) => (
            <div key={scene.title}>
              <RealPhoto
                id={scene.photo}
                alt={scene.title}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 31vw"
                className="pointer-events-none block aspect-[4/3] w-full select-none rounded-[6px] object-cover"
              />
              <h3 className="mt-4 text-lg font-bold text-[#0B1F3A]">{scene.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#4F5664]">{scene.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-20 space-y-10">
          {product.sections.map((sec) => (
            <div key={sec.heading} className="grid items-baseline gap-4 md:grid-cols-12 md:gap-8">
              <h2 className="text-balance text-xl font-bold leading-snug text-[#0B1F3A] md:col-span-5">
                {sec.heading}
              </h2>
              <p className="text-pretty text-sm leading-relaxed text-[#4F5664] sm:text-base md:col-span-7">
                {sec.body}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export function PhanMemKeToanView({ product }: { product: ProductSpec }) {
  return (
    <div className="bg-white">
      <section className="mx-auto max-w-7xl px-5 pt-12 pb-12 text-center sm:px-8 lg:pt-18">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-4xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-5xl lg:leading-[1.07]">
            {product.headline}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#4F5664]">
            {product.lead}
          </p>
        </div>
        <div className="mt-10 flex justify-center">
          <RealPhoto
            id="studio-accounting-laptop"
            alt={product.photoAlt}
            priority
            sizes="(max-width: 1024px) 100vw, 760px"
            className="pointer-events-none block w-full max-w-[740px] select-none object-contain mix-blend-multiply"
          />
        </div>
      </section>

      {/* Clean Real Dashboard Capture + Editorial Explanation */}
      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:py-20">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <RealPhoto
              id="ui-dashboard"
              alt="Bảng tổng quan giao dịch và đối soát KiPay"
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="pointer-events-none block h-auto w-full select-none rounded-[6px] bg-white"
            />
          </div>
          <div className="space-y-8 lg:col-span-5">
            {product.sections.map((sec) => (
              <div key={sec.heading}>
                <h2 className="text-xl font-bold text-[#0B1F3A]">{sec.heading}</h2>
                <p className="mt-2 text-sm leading-relaxed text-[#4F5664]">{sec.body}</p>
              </div>
            ))}
            <Link
              to={product.ctaTo}
              className="kipay-btn kipay-btn-blue inline-flex items-center gap-2 rounded-[6px] px-7 py-3.5 text-sm font-semibold"
            >
              {product.ctaLabel}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export function HoaDonDienTuView({ product }: { product: ProductSpec }) {
  return (
    <div className="bg-white">
      <section className="mx-auto max-w-7xl px-5 pt-12 pb-16 sm:px-8 lg:pt-18">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <RealPhoto
              id="studio-receipt-printer"
              alt={product.photoAlt}
              priority
              sizes="(max-width: 1024px) 100vw, 48vw"
              className="pointer-events-none mx-auto block w-full max-w-[520px] select-none object-contain mix-blend-multiply"
            />
          </div>
          <div className="lg:col-span-6">
            <h1 className="text-4xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-5xl lg:leading-[1.07]">
              {product.headline}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#4F5664]">
              {product.lead}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex cursor-pointer items-center gap-2 rounded-[6px] border border-[#E2E8F0] bg-white px-5 py-3.5 text-sm font-semibold text-[#0B1F3A] transition-colors hover:border-[#1456C6]"
              >
                <Printer className="h-4 w-4" />
                Xem bản in trang
              </button>
              <Link
                to={product.ctaTo}
                className="kipay-btn kipay-btn-blue inline-flex items-center gap-2 rounded-[6px] px-7 py-3.5 text-sm font-semibold"
              >
                {product.ctaLabel}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8 lg:py-20">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-6">
            {product.sections.map((sec) => (
              <div key={sec.heading}>
                <h2 className="text-xl font-bold text-[#0B1F3A]">{sec.heading}</h2>
                <p className="mt-2 text-sm leading-relaxed text-[#4F5664] sm:text-base">{sec.body}</p>
              </div>
            ))}
          </div>
          <div className="lg:col-span-6">
            <RealPhoto
              id="ui-paid-card"
              alt="Biên nhận xác nhận thanh toán mẫu trên KiPay"
              sizes="(max-width: 1024px) 100vw, 44vw"
              className="pointer-events-none mx-auto block h-auto w-full max-w-[420px] select-none bg-white"
            />
          </div>
        </div>
      </section>
    </div>
  );
}

const BRANCH_OPTIONS = ['Q1', 'Q3', 'HN', 'ONL'];
const CHANNEL_OPTIONS = ['POS', 'BAN', 'WEB'];

export function QuanLyDongTienView({ product }: { product: ProductSpec }) {
  const [branch, setBranch] = useState('Q1');
  const [channel, setChannel] = useState('POS');
  const [orderNum, setOrderNum] = useState('1042');
  const [copied, setCopied] = useState(false);

  const memo = `${branch} ${channel} ${orderNum.replace(/\D/g, '').slice(0, 8) || '1042'}`;
  const qrUrl = `https://img.vietqr.io/image/970436-0000000000-compact2.png?amount=150000&addInfo=${encodeURIComponent(memo)}&accountName=KIPAY`;

  const copyMemo = () => {
    navigator.clipboard?.writeText(memo).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="bg-white">
      <section className="mx-auto max-w-7xl px-5 pt-12 pb-16 sm:px-8 lg:pt-18">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h1 className="text-4xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-5xl lg:leading-[1.07]">
              {product.headline}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#4F5664]">{product.lead}</p>

            {/* Interactive Transfer Memo Builder */}
            <div className="mt-8 space-y-4">
              <div className="flex flex-wrap gap-2">
                {BRANCH_OPTIONS.map((b) => (
                  <button
                    key={b}
                    type="button"
                    onClick={() => setBranch(b)}
                    className={`cursor-pointer rounded-[6px] border bg-white px-3.5 py-2 font-mono text-xs font-bold transition-colors ${
                      branch === b
                        ? 'border-[#1456C6] text-[#1456C6]'
                        : 'border-[#E2E8F0] text-[#0B1F3A]'
                    }`}
                  >
                    {b}
                  </button>
                ))}
              </div>
              <div className="flex flex-wrap gap-2">
                {CHANNEL_OPTIONS.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setChannel(c)}
                    className={`cursor-pointer rounded-[6px] border bg-white px-3.5 py-2 font-mono text-xs font-bold transition-colors ${
                      channel === c
                        ? 'border-[#F26522] text-[#F26522]'
                        : 'border-[#E2E8F0] text-[#0B1F3A]'
                    }`}
                  >
                    {c}
                  </button>
                ))}
                <input
                  type="text"
                  value={orderNum}
                  onChange={(e) => setOrderNum(e.target.value)}
                  aria-label="Số đơn hàng"
                  className="w-28 rounded-[6px] border border-[#E2E8F0] bg-white px-3 py-2 font-mono text-xs font-bold text-[#0B1F3A] outline-none focus:border-[#1456C6]"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <span className="rounded-[6px] border border-[#E2E8F0] bg-white px-4 py-2.5 font-mono text-base font-bold text-[#0B1F3A]">
                  {memo}
                </span>
                <button
                  type="button"
                  onClick={copyMemo}
                  className="kipay-btn kipay-btn-blue inline-flex cursor-pointer items-center gap-2 rounded-[6px] px-5 py-2.5 text-sm font-semibold"
                >
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  {copied ? 'Đã sao chép' : 'Sao chép mã'}
                </button>
              </div>
            </div>
          </div>

          <div className="flex justify-center lg:col-span-6">
            <img
              src={qrUrl}
              alt="Xem trước mã VietQR với cú pháp chuyển khoản"
              width={320}
              height={320}
              className="block w-72 max-w-full object-contain sm:w-80"
            />
          </div>
        </div>
      </section>

      <DemoVideoGrid
        heading="Video demo quy ước cú pháp và đối soát tự động"
        videos={[DEMO_VIDEOS.cashflowReconcile, DEMO_VIDEOS.webhookHmac]}
      />

      <section className="mx-auto max-w-5xl px-5 py-14 sm:px-8 lg:py-20">
        <div className="space-y-10">
          {product.sections.map((sec) => (
            <div key={sec.heading} className="grid items-baseline gap-4 md:grid-cols-12 md:gap-8">
              <h2 className="text-balance text-xl font-bold leading-snug text-[#0B1F3A] md:col-span-5">
                {sec.heading}
              </h2>
              <p className="text-pretty text-sm leading-relaxed text-[#4F5664] sm:text-base md:col-span-7">
                {sec.body}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

const HMAC_SNIPPETS: Record<string, string> = {
  'Node.js': `import crypto from 'node:crypto';

export function verifyWebhook(rawBody, signature, secret) {
  const expected = crypto
    .createHmac('sha256', secret)
    .update(rawBody)
    .digest('hex');

  return crypto.timingSafeEqual(
    Buffer.from(signature, 'utf8'),
    Buffer.from(expected, 'utf8')
  );
}`,
  Python: `import hmac, hashlib

def verify_webhook(raw_body: bytes, signature: str, secret: str) -> bool:
    expected = hmac.new(
        secret.encode('utf-8'),
        raw_body,
        hashlib.sha256
    ).hexdigest()
    return hmac.compare_digest(signature, expected)`,
  PHP: `<?php
function verifyWebhook(string $rawBody, string $signature, string $secret): bool {
    $expected = hash_hmac('sha256', $rawBody, $secret);
    return hash_equals($expected, $signature);
}`,
  Go: `func verifyWebhook(rawBody []byte, signature, secret string) bool {
    mac := hmac.New(sha256.New, []byte(secret))
    mac.Write(rawBody)
    expected := hex.EncodeToString(mac.Sum(nil))
    return hmac.Equal([]byte(signature), []byte(expected))
}`,
};

export function WebhookProductView({ product }: { product: ProductSpec }) {
  const [copiedLang, setCopiedLang] = useState<string | null>(null);

  const copyCode = (lang: string) => {
    navigator.clipboard?.writeText(HMAC_SNIPPETS[lang]).catch(() => {});
    setCopiedLang(lang);
    window.setTimeout(() => setCopiedLang(null), 1500);
  };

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
                to={product.ctaTo}
                className="kipay-btn kipay-btn-blue inline-flex items-center gap-2 rounded-[6px] px-7 py-3.5 text-sm font-semibold"
              >
                {product.ctaLabel}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
          <div className="lg:col-span-6">
            <RealPhoto
              id="studio-webhook-cube"
              alt={product.photoAlt}
              priority
              sizes="(max-width: 1024px) 100vw, 48vw"
              className="pointer-events-none mx-auto block w-full max-w-[520px] select-none object-contain mix-blend-multiply"
            />
          </div>
        </div>
      </section>

      {/* Deep Navy Engineering Code Stage — ALL 4 Languages Shown Simultaneously */}
      <section className="bg-[#0B1F3A] py-20 text-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-6 lg:grid-cols-2">
            {Object.entries(HMAC_SNIPPETS).map(([lang, code]) => (
              <div key={lang} className="overflow-hidden rounded-[6px] bg-black/40 p-5">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-xs font-bold text-white">{lang}</span>
                  <button
                    type="button"
                    onClick={() => copyCode(lang)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-[6px] bg-white/10 px-3 py-1.5 text-xs font-semibold text-white"
                  >
                    {copiedLang === lang ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    {copiedLang === lang ? 'Đã sao chép' : 'Sao chép'}
                  </button>
                </div>
                <pre className="mt-4 overflow-x-auto font-mono text-[12.5px] leading-relaxed text-[#E2E8F0]">
                  <code>{code}</code>
                </pre>
              </div>
            ))}
          </div>
        </div>
      </section>

      <DemoVideoGrid
        heading="Video thao tác thực tế Webhook và API"
        subtitle="Từ bắn sự kiện HMAC-SHA256, xử lý gửi lại khi lỗi mạng đến gọi API tra cứu danh bạ 78 ngân hàng."
        videos={[DEMO_VIDEOS.webhookHmac, DEMO_VIDEOS.webhookRetry, DEMO_VIDEOS.apiBanks]}
        columns={3}
      />

      <section className="mx-auto max-w-5xl px-5 py-18 sm:px-8 lg:py-22">
        <div className="grid gap-10 md:grid-cols-3">
          {product.sections.map((sec) => (
            <div key={sec.heading}>
              <h2 className="text-lg font-bold text-[#0B1F3A]">{sec.heading}</h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#4F5664]">{sec.body}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
