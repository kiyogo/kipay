import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Volume2 } from 'lucide-react';
import { RealPhoto } from '../RealPhoto';
import type { ProductSpec } from '../../data/siteCatalog';

const SOUND_AMOUNTS = [50000, 115000, 280000, 480000];

function formatVnd(n: number) {
  return `${n.toLocaleString('vi-VN')} đ`;
}

export function LoaThongBaoView({ product }: { product: ProductSpec }) {
  const [selected, setSelected] = useState(115000);
  const [playing, setPlaying] = useState(false);

  const playChimeAndSpeak = (amount: number) => {
    setSelected(amount);
    setPlaying(true);
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        const ctx = new AudioCtx();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(660, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(990, ctx.currentTime + 0.14);
        gain.gain.setValueAtTime(0.08, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.45);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.46);
      }
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(
          `Đã nhận ${amount.toLocaleString('vi-VN')} đồng qua KiPay`
        );
        utter.lang = 'vi-VN';
        utter.rate = 1.02;
        window.speechSynthesis.speak(utter);
      }
    } catch {
      // ignore audio restrictions
    }
    window.setTimeout(() => setPlaying(false), 1600);
  };

  return (
    <div className="bg-white">
      {/* Centered Acoustic Hero with Subtle Soundwaves */}
      <section className="overflow-x-clip px-5 pt-12 pb-16 text-center sm:px-8 lg:pt-18 lg:pb-24">
        <div className="mx-auto max-w-4xl">
          <h1 className="text-4xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-6xl lg:leading-[1.06]">
            {product.headline}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#4F5664]">
            {product.lead}
          </p>

          <div className="relative mx-auto mt-10 flex max-w-[540px] items-center justify-center py-6">
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute h-[280px] w-[280px] rounded-full border transition-all duration-700 sm:h-[360px] sm:w-[360px] ${
                playing ? 'scale-125 border-[#F26522]/45 opacity-100' : 'scale-100 border-[#1456C6]/15 opacity-70'
              }`}
            />
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute h-[340px] w-[340px] rounded-full border transition-all duration-1000 sm:h-[440px] sm:w-[440px] ${
                playing ? 'scale-125 border-[#1456C6]/30 opacity-100' : 'scale-100 border-[#1456C6]/10 opacity-50'
              }`}
            />
            <RealPhoto
              id="studio-soundbox"
              alt={product.photoAlt}
              priority
              sizes="(max-width: 768px) 88vw, 480px"
              className="pointer-events-none relative z-10 mx-auto block w-full max-w-[440px] select-none object-contain mix-blend-multiply"
            />
          </div>

          {/* Interactive Sound Simulator */}
          <div className="mx-auto mt-6 max-w-xl">
            <p className="text-xs font-medium text-[#4F5664]">
              Bấm thử một mức tiền để nghe âm báo chuyển khoản mẫu
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
              {SOUND_AMOUNTS.map((amt) => {
                const active = selected === amt;
                return (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => playChimeAndSpeak(amt)}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-[6px] border bg-white px-4 py-2.5 text-sm font-semibold transition-colors ${
                      active
                        ? 'border-[#1456C6] text-[#1456C6]'
                        : 'border-[#E2E8F0] text-[#0B1F3A] hover:border-[#1456C6]'
                    }`}
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                    {formatVnd(amt)}
                  </button>
                );
              })}
            </div>
            <div
              className={`mt-5 inline-flex items-center gap-2 rounded-[6px] border px-4 py-2 text-xs font-semibold transition-colors ${
                playing
                  ? 'border-[#F26522] bg-white text-[#F26522]'
                  : 'border-[#E2E8F0] bg-white text-[#4F5664]'
              }`}
            >
              <span>
                {playing
                  ? `Đang phát: Đã nhận ${formatVnd(selected)}`
                  : `Gần nhất: Đã nhận ${formatVnd(selected)}`}
              </span>
            </div>
          </div>

          <div className="mt-9">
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

      {/* Real Cafe Context Split */}
      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:py-20">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <RealPhoto
              id="art-vn-cafe-counter"
              alt="Quầy cà phê Việt Nam sử dụng loa thông báo KiPay"
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="pointer-events-none block aspect-[16/9] w-full select-none rounded-[6px] object-cover"
            />
          </div>
          <div className="space-y-8 lg:col-span-5">
            {product.sections.map((sec) => (
              <div key={sec.heading}>
                <h2 className="text-xl font-bold text-[#0B1F3A]">{sec.heading}</h2>
                <p className="mt-2 text-sm leading-relaxed text-[#4F5664]">{sec.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

const POS_MODES = [
  {
    key: 'qr',
    label: 'Hiện mã VietQR',
    photo: 'studio-pos-terminal' as const,
    title: 'Sinh mã VietQR động đúng số tiền từng hóa đơn',
    desc: 'Thu ngân chốt đơn là mã QR xuất hiện ngay trên màn hình máy POS để khách quét từ mọi ứng dụng ngân hàng.',
  },
  {
    key: 'nfc',
    label: 'Chạm thẻ NFC',
    photo: 'studio-nfc-tap' as const,
    title: 'Chạm thẻ không tiếp xúc nhanh ngay tại bàn',
    desc: 'Hỗ trợ thao tác chạm thẻ gọn nhẹ cho nhà hàng, cửa hàng bán lẻ và quầy lễ tân không muốn khách xếp hàng.',
  },
  {
    key: 'print',
    label: 'In biên lai',
    photo: 'studio-receipt-printer' as const,
    title: 'Biên lai rõ ràng mã tham chiếu từng đơn hàng',
    desc: 'Tự động kèm mã tham chiếu ngân hàng và nội dung đơn trên phiếu in giúp cuối ca kiểm tra chênh lệch nhanh.',
  },
];

export function MayPosView({ product }: { product: ProductSpec }) {
  const [mode, setMode] = useState<'qr' | 'nfc' | 'print'>('qr');
  const current = POS_MODES.find((m) => m.key === mode) ?? POS_MODES[0];

  return (
    <div className="bg-white">
      {/* Bold Hardware Hero */}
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
              id="studio-pos-terminal"
              alt={product.photoAlt}
              priority
              sizes="(max-width: 1024px) 100vw, 56vw"
              className="pointer-events-none mx-auto block w-full max-w-[660px] select-none object-contain mix-blend-multiply"
            />
          </div>
        </div>
      </section>

      {/* Interactive 3-Mode Hardware Switcher */}
      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:py-22">
        <div className="flex flex-wrap justify-center gap-2.5">
          {POS_MODES.map((m) => {
            const active = m.key === mode;
            return (
              <button
                key={m.key}
                type="button"
                onClick={() => setMode(m.key as 'qr' | 'nfc' | 'print')}
                className={`cursor-pointer rounded-[6px] border bg-white px-5 py-2.5 text-sm font-semibold transition-colors ${
                  active
                    ? 'border-[#1456C6] text-[#1456C6]'
                    : 'border-[#E2E8F0] text-[#0B1F3A] hover:border-[#1456C6]'
                }`}
              >
                {m.label}
              </button>
            );
          })}
        </div>

        <div className="mt-10 grid items-center gap-12 lg:grid-cols-12">
          <div className="flex justify-center lg:col-span-7">
            <RealPhoto
              key={current.photo}
              id={current.photo}
              alt={current.title}
              sizes="(max-width: 1024px) 100vw, 56vw"
              className="animate-stage-swap pointer-events-none block w-full max-w-[540px] select-none object-contain mix-blend-multiply"
            />
          </div>
          <div className="lg:col-span-5">
            <h2 className="text-3xl font-extrabold tracking-tight text-[#0B1F3A]">
              {current.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4F5664]">{current.desc}</p>
          </div>
        </div>
      </section>

      {/* Espresso Contrast Strip with Real Usage Photos */}
      <section className="bg-[#1F1611] py-18 text-white lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-10 md:grid-cols-3">
            {product.sections.map((sec) => (
              <div key={sec.heading}>
                <h3 className="text-xl font-bold text-white">{sec.heading}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/75">{sec.body}</p>
              </div>
            ))}
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            <RealPhoto
              id="photo-pos-tap-orange"
              alt="Chạm thẻ trên máy POS tại quầy"
              sizes="(max-width: 640px) 100vw, 50vw"
              className="pointer-events-none aspect-[16/10] w-full select-none rounded-[6px] object-cover"
            />
            <RealPhoto
              id="photo-pos-terminal"
              alt="Cắm thẻ vào máy POS trắng tại bàn cà phê"
              sizes="(max-width: 640px) 100vw, 50vw"
              className="pointer-events-none aspect-[16/10] w-full select-none rounded-[6px] object-cover"
            />
          </div>
        </div>
      </section>
    </div>
  );
}

const QR_TEMPLATES = [
  { key: 'compact2', label: 'Đầy đủ' },
  { key: 'compact', label: 'Gọn' },
  { key: 'qr_only', label: 'Chỉ mã QR' },
  { key: 'print', label: 'Bản in' },
] as const;

export function StandeeQrView({ product }: { product: ProductSpec }) {
  const [template, setTemplate] = useState<(typeof QR_TEMPLATES)[number]['key']>('compact2');
  const qrUrl = `https://img.vietqr.io/image/970436-0000000000-${template}.png?amount=65000&addInfo=BAN04&accountName=KIPAY`;

  return (
    <div className="bg-white">
      <section className="mx-auto max-w-7xl px-5 pt-12 pb-16 sm:px-8 lg:pt-18">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <RealPhoto
              id="studio-qr-standee"
              alt={product.photoAlt}
              priority
              sizes="(max-width: 1024px) 100vw, 48vw"
              className="pointer-events-none mx-auto block w-full max-w-[540px] select-none object-contain mix-blend-multiply"
            />
          </div>
          <div className="lg:col-span-6">
            <h1 className="text-4xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-5xl lg:leading-[1.07]">
              {product.headline}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#4F5664]">
              {product.lead}
            </p>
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
        </div>
      </section>

      {/* Live 4-Template Standee Switcher */}
      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8 lg:py-20">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="text-3xl font-extrabold tracking-tight text-[#0B1F3A]">
              Chọn đúng mẫu in cho quầy của bạn
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#4F5664] sm:text-base">
              Chuyển nhanh giữa 4 bố cục chuẩn công khai VietQR để xem bản hiển thị thực tế trước khi in mica hoặc đưa lên màn hình phụ.
            </p>
            <div className="mt-7 flex flex-wrap gap-2.5">
              {QR_TEMPLATES.map((t) => (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => setTemplate(t.key)}
                  className={`cursor-pointer rounded-[6px] border bg-white px-4 py-2 text-sm font-semibold transition-colors ${
                    template === t.key
                      ? 'border-[#1456C6] text-[#1456C6]'
                      : 'border-[#E2E8F0] text-[#0B1F3A] hover:border-[#1456C6]'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
            <div className="mt-10 space-y-6">
              {product.sections.map((sec) => (
                <div key={sec.heading}>
                  <h3 className="text-base font-bold text-[#0B1F3A]">{sec.heading}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#4F5664]">{sec.body}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col items-center gap-8 lg:col-span-6">
            <img
              key={qrUrl}
              src={qrUrl}
              alt="Mẫu hiển thị mã VietQR"
              width={320}
              height={320}
              className="animate-stage-swap block w-72 max-w-full object-contain sm:w-80"
            />
          </div>
        </div>
      </section>
    </div>
  );
}

export function QrTaiQuayView({ product }: { product: ProductSpec }) {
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
              id="studio-dual-screen"
              alt={product.photoAlt}
              priority
              sizes="(max-width: 1024px) 100vw, 56vw"
              className="pointer-events-none mx-auto block w-full max-w-[620px] select-none object-contain mix-blend-multiply"
            />
          </div>
        </div>
      </section>

      {/* 3-Piece Counter Setup Rhythm */}
      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:py-20">
        <h2 className="text-center text-3xl font-extrabold tracking-tight text-[#0B1F3A]">
          Ba thành phần gọn gàng trên mặt quầy
        </h2>
        <div className="mt-12 grid items-end gap-10 md:grid-cols-3">
          {[
            { photo: 'studio-qr-standee' as const, title: 'Đặt bảng mã ngang tầm mắt', note: 'Khách tự mở ứng dụng ngân hàng quét ngay khi chốt đơn.' },
            { photo: 'studio-soundbox' as const, title: 'Nghe xác nhận bằng giọng nói', note: 'Loa đọc rõ số tiền ngay khi giao dịch thành công.' },
            { photo: 'studio-receipt-printer' as const, title: 'In phiếu giữ mã tham chiếu', note: 'Dễ dàng kiểm tra đối soát cuối ngày theo từng ca.' },
          ].map((step) => (
            <div key={step.title} className="text-center">
              <RealPhoto
                id={step.photo}
                alt={step.title}
                sizes="(max-width: 768px) 90vw, 28vw"
                className="pointer-events-none mx-auto block aspect-[4/3] w-full max-w-[290px] select-none object-contain mix-blend-multiply"
              />
              <h3 className="mt-4 text-lg font-bold text-[#0B1F3A]">{step.title}</h3>
              <p className="mx-auto mt-1.5 max-w-xs text-sm text-[#4F5664]">{step.note}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Real Cafe & Bakery Counter Gallery */}
      <section className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:py-16">
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <RealPhoto
              id="photo-pos-cafe-card"
              alt="Quầy bánh ngọt sử dụng màn hình thanh toán đôi"
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="pointer-events-none aspect-[16/10] w-full select-none rounded-[6px] object-cover"
            />
          </div>
          <div className="flex flex-col justify-center gap-6 lg:col-span-5">
            {product.sections.map((sec) => (
              <div key={sec.heading} className="flex items-start gap-3">
                <Check className="mt-1 h-4 w-4 shrink-0 text-[#1456C6]" />
                <div>
                  <h3 className="text-base font-bold text-[#0B1F3A]">{sec.heading}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#4F5664]">{sec.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
