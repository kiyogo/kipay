import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Volume2 } from 'lucide-react';
import { RealPhoto } from '../RealPhoto';
import { DEMO_PLAYLISTS, DemoVideoSection } from '../DemoVideoPlayer';
import type { ProductSpec } from '../../data/siteCatalog';

const SOUND_CLIPS = [
  { amount: 50000, label: '50.000 đ', src: '/audio/kipay-50k.mp3' },
  { amount: 115000, label: '115.000 đ', src: '/audio/kipay-115k.mp3' },
  { amount: 280000, label: '280.000 đ', src: '/audio/kipay-280k.mp3' },
  { amount: 480000, label: '480.000 đ', src: '/audio/kipay-480k.mp3' },
];

export function LoaThongBaoView({ product }: { product: ProductSpec }) {
  const [selected, setSelected] = useState(115000);
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const playVietnameseVoice = (amount: number, src: string) => {
    setSelected(amount);
    setPlaying(true);
    try {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }
      const audio = new Audio(src);
      audioRef.current = audio;
      audio.onended = () => setPlaying(false);
      audio.onerror = () => setPlaying(false);
      audio.play().catch(() => setPlaying(false));
    } catch {
      setPlaying(false);
    }
  };

  return (
    <div className="bg-white">
      {/* Centered QR Soundbox Hero with Subtle Soundwaves */}
      <section className="overflow-x-clip px-5 pt-12 pb-16 text-center sm:px-8 lg:pt-18 lg:pb-24">
        <div className="mx-auto max-w-4xl">
          <h1 className="text-4xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-6xl lg:leading-[1.06]">
            {product.headline}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#4F5664]">
            {product.lead}
          </p>

          <div className="mx-auto mt-10 flex max-w-[520px] items-center justify-center py-2">
            <RealPhoto
              id="studio-qr-soundbox"
              alt="Loa thông báo tích hợp mã QR KiPay trên nền trắng"
              priority
              sizes="(max-width: 768px) 90vw, 500px"
              className="pointer-events-none mx-auto block w-full max-w-[440px] select-none object-contain mix-blend-multiply"
            />
          </div>

          {/* Native Vietnamese MP3 Voice Trigger — Clean Single Border, Zero Double Ring */}
          <div className="mx-auto mt-6 flex flex-wrap items-center justify-center gap-2.5">
            {SOUND_CLIPS.map((clip) => {
              const active = selected === clip.amount;
              return (
                <button
                  key={clip.amount}
                  type="button"
                  onClick={() => playVietnameseVoice(clip.amount, clip.src)}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-[6px] border bg-white px-4 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-0 ${
                    active
                      ? playing
                        ? 'border-[#F26522] text-[#F26522]'
                        : 'border-[#1456C6] text-[#1456C6]'
                      : 'border-[#E2E8F0] text-[#0B1F3A] hover:border-[#1456C6]'
                  }`}
                >
                  <Volume2 className="h-3.5 w-3.5" />
                  {clip.label}
                </button>
              );
            })}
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

      <DemoVideoSection videos={DEMO_PLAYLISTS.soundbox} />

      {/* Rich Vietnamese QR Soundbox Showcase — All Shown Directly */}
      <section className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:py-16">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <RealPhoto
              id="photo-vn-cafe-soundbox"
              alt="Nhân viên và khách hàng tại quán cà phê Việt Nam quét mã QR trên loa thông báo KiPay"
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="pointer-events-none block aspect-[4/3] w-full select-none rounded-[6px] object-cover"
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

        <div className="mt-16 grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <RealPhoto
              id="studio-qr-soundbox-pair"
              alt="Hai phiên bản loa thông báo mã QR KiPay màu trắng xanh và xanh navy cam"
              sizes="(max-width: 1024px) 100vw, 48vw"
              className="pointer-events-none mx-auto block w-full max-w-[540px] select-none object-contain mix-blend-multiply"
            />
          </div>
          <div className="lg:col-span-6">
            <RealPhoto
              id="art-vn-cafe-counter"
              alt="Không gian quầy cà phê Việt Nam buổi sáng"
              sizes="(max-width: 1024px) 100vw, 48vw"
              className="pointer-events-none block aspect-[16/10] w-full select-none rounded-[6px] object-cover"
            />
          </div>
        </div>

        {/* Real People Using QR Soundbox Across Real Shops */}
        <div className="mt-20">
          <h2 className="text-2xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-3xl">
            Dùng thực tế tại quán cà phê, tiệm trà và cửa hàng
          </h2>
          <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                photo: 'photo-real-vn-barista' as const,
                title: 'Quầy trà sữa và đồ uống mang đi',
                desc: 'Nhân viên vừa pha chế vừa nghe rõ số tiền khách chuyển mà không cần mở điện thoại kiểm tra từng đơn.',
              },
              {
                photo: 'photo-vn-hanoi-bar' as const,
                title: 'Quầy cà phê Việt Nam giờ cao điểm',
                desc: 'Khách quét mã ngay trước mặt, loa đọc to chính xác số tiền giúp bàn giao ly nước nhanh hơn.',
              },
              {
                photo: 'photo-barista-pour' as const,
                title: 'Quán cà phê ít nhân sự',
                desc: 'Chỉ một người vừa đứng máy pha vừa phục vụ vẫn kiểm soát đủ từng khoản thanh toán vào tài khoản.',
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
        </div>
      </section>
    </div>
  );
}

const POS_SHOWCASES = [
  {
    photo: 'studio-pos-terminal' as const,
    title: 'Sinh mã VietQR động đúng số tiền từng hóa đơn',
    desc: 'Thu ngân chốt đơn là mã QR xuất hiện ngay trên màn hình máy POS để khách quét từ mọi ứng dụng ngân hàng.',
  },
  {
    photo: 'studio-nfc-tap' as const,
    title: 'Chạm thẻ không tiếp xúc nhanh ngay tại bàn',
    desc: 'Hỗ trợ thao tác chạm thẻ gọn nhẹ cho nhà hàng, cửa hàng bán lẻ và quầy lễ tân không muốn khách xếp hàng.',
  },
  {
    photo: 'studio-receipt-printer' as const,
    title: 'Biên lai rõ ràng mã tham chiếu từng đơn hàng',
    desc: 'Tự động kèm mã tham chiếu ngân hàng và nội dung đơn trên phiếu in giúp cuối ca kiểm tra chênh lệch nhanh.',
  },
];

export function MayPosView({ product }: { product: ProductSpec }) {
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

      <DemoVideoSection videos={DEMO_PLAYLISTS.mayPos} />

      {/* ALL 3 Hardware Capabilities Shown Directly — Zero Hidden Tabs */}
      <section className="mx-auto max-w-7xl space-y-20 px-5 py-12 sm:px-8 lg:py-20">
        {POS_SHOWCASES.map((item, idx) => (
          <div key={item.title} className="grid items-center gap-12 lg:grid-cols-12">
            <div className={`flex justify-center lg:col-span-7 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
              <RealPhoto
                id={item.photo}
                alt={item.title}
                sizes="(max-width: 1024px) 100vw, 54vw"
                className="pointer-events-none block w-full max-w-[540px] select-none object-contain mix-blend-multiply"
              />
            </div>
            <div className={`lg:col-span-5 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
              <h2 className="text-3xl font-extrabold tracking-tight text-[#0B1F3A]">
                {item.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4F5664]">{item.desc}</p>
            </div>
          </div>
        ))}
      </section>

      {/* Espresso Contrast Strip with Authentic Vietnamese Cafe Visuals */}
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
          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { photo: 'photo-pos-tablet-barista' as const, title: 'Nhân viên thao tác tại quầy' },
              { photo: 'photo-pos-billing' as const, title: 'Cắm và chạm thẻ gọn nhẹ' },
              { photo: 'photo-pos-counter-receipt' as const, title: 'Màn hình hiển thị rõ tổng tiền' },
              { photo: 'photo-pos-tap-orange' as const, title: 'Chạm thẻ không tiếp xúc nhanh' },
            ].map((item) => (
              <div key={item.title}>
                <RealPhoto
                  id={item.photo}
                  alt={item.title}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 24vw"
                  className="pointer-events-none aspect-[4/3] w-full select-none rounded-[6px] object-cover"
                />
                <p className="mt-3 text-sm font-semibold text-white">{item.title}</p>
              </div>
            ))}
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

      <DemoVideoSection videos={DEMO_PLAYLISTS.standeeQr} />

      {/* ALL 4 Live VietQR Templates Shown Simultaneously — Zero Hidden Tabs */}
      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:py-20">
        <h2 className="text-center text-3xl font-extrabold tracking-tight text-[#0B1F3A]">
          Bốn bố cục chuẩn VietQR sẵn sàng in ấn
        </h2>
        <div className="mt-12 grid items-center gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {QR_TEMPLATES.map((t) => (
            <div key={t.key} className="flex flex-col items-center">
              <img
                src={`https://img.vietqr.io/image/970436-0000000000-${t.key}.png?amount=65000&addInfo=BAN04&accountName=KIPAY`}
                alt={`Mẫu ${t.label} VietQR`}
                loading="lazy"
                width={260}
                height={260}
                className="block h-64 w-auto object-contain"
              />
              <p className="mt-3 text-sm font-bold text-[#0B1F3A]">{t.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-20 grid items-center gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-6">
            {product.sections.map((sec) => (
              <div key={sec.heading}>
                <h3 className="text-xl font-bold text-[#0B1F3A]">{sec.heading}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4F5664] sm:text-base">{sec.body}</p>
              </div>
            ))}
          </div>
          <div className="lg:col-span-6">
            <RealPhoto
              id="studio-dual-screen"
              alt="Màn hình phụ quay về phía khách hiển thị mã QR"
              sizes="(max-width: 1024px) 100vw, 48vw"
              className="pointer-events-none mx-auto block w-full max-w-[480px] select-none object-contain mix-blend-multiply"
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

      <DemoVideoSection videos={DEMO_PLAYLISTS.qrCounter} />

      {/* 3-Piece Counter Setup Rhythm with QR Soundbox */}
      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:py-20">
        <h2 className="text-center text-3xl font-extrabold tracking-tight text-[#0B1F3A]">
          Ba thành phần gọn gàng trên mặt quầy
        </h2>
        <div className="mt-12 grid items-end gap-10 md:grid-cols-3">
          {[
            { photo: 'studio-qr-standee' as const, title: 'Đặt bảng mã ngang tầm mắt', note: 'Khách tự mở ứng dụng ngân hàng quét ngay khi chốt đơn.' },
            { photo: 'studio-qr-soundbox' as const, title: 'Loa QR báo tiền giọng nói', note: 'Đọc rõ số tiền ngay khi giao dịch thành công.' },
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

      {/* Authentic Vietnamese Cafe Counter Showcase */}
      <section className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <RealPhoto
              id="photo-pos-market"
              alt="Thanh toán không tiếp xúc tại quầy bán lẻ"
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="pointer-events-none aspect-[4/3] w-full select-none rounded-[6px] object-cover"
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
