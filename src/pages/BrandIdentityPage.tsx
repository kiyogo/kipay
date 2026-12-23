import { useState } from 'react';
import { Check, Copy, Download } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { KiPayLogo } from '../components/KiPayLogo';
import { RealPhoto } from '../components/RealPhoto';

const PALETTE = [
  { name: 'Trắng sứ', hex: '#FFFFFF', role: 'Nền chính thoáng đãng', darkText: true },
  { name: 'Đá ấm biên tập', hex: '#F6F4EF', role: 'Bề mặt phân tầng nhẹ, không cần viền', darkText: true },
  { name: 'Mực đen Obsidian', hex: '#111318', role: 'Tiêu đề, nút hành động chính, vùng kỹ thuật', darkText: false },
  { name: 'Đỏ cam KiPay', hex: '#E8432E', role: 'Điểm nhấn thương hiệu tiết chế, khác biệt xanh lá/xanh dương', darkText: false },
];

export function BrandIdentityPage() {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const copyHex = (hex: string) => {
    navigator.clipboard?.writeText(hex).catch(() => {});
    setCopiedHex(hex);
    window.setTimeout(() => setCopiedHex(null), 1500);
  };

  return (
    <div className="bg-white py-14 lg:py-22">
      <SeoHead
        title="Nhận diện thương hiệu KiPay"
        description="Hướng dẫn sử dụng logo, bảng màu chính thức và hệ chữ viết tiếng Việt của thương hiệu KiPay."
        path="/nhan-dien-thuong-hieu"
        breadcrumbs={[
          { name: 'Trang chủ', path: '/' },
          { name: 'Về KiPay', path: '/ve-kipay' },
          { name: 'Nhận diện thương hiệu', path: '/nhan-dien-thuong-hieu' },
        ]}
      />

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <p className="font-mono text-xs text-[#E8432E]">Brand System · kipay.vn</p>
        <h1 className="mt-3 max-w-2xl text-4xl font-extrabold tracking-tight text-[#111318] sm:text-5xl">
          Nhận diện thương hiệu KiPay.
        </h1>
        <p className="mt-4 max-w-xl text-base text-[#4F5664]">
          Ngôn ngữ thị giác tối giản, đề cao hình ảnh thực tế và bảng màu ấm khác biệt với nhóm màu
          xanh lá / xanh dương quen thuộc trên thị trường thanh toán Việt Nam.
        </p>

        {/* Light & Dark Logo Specimens */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          <div className="flex min-h-[220px] flex-col items-center justify-center rounded-[32px] bg-[#F6F4EF] p-10">
            <KiPayLogo size="lg" />
            <p className="mt-6 font-mono text-xs text-[#4F5664]">Phiên bản trên nền sáng</p>
          </div>
          <div className="flex min-h-[220px] flex-col items-center justify-center rounded-[32px] bg-[#111318] p-10">
            <KiPayLogo dark size="lg" />
            <p className="mt-6 font-mono text-xs text-white/65">Phiên bản trên nền tối</p>
          </div>
        </div>

        <div className="mt-5">
          <a
            href="/favicon.svg"
            download="kipay-mark.svg"
            className="inline-flex items-center gap-2 rounded-full bg-[#111318] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#E8432E]"
          >
            <Download className="h-3.5 w-3.5" />
            Tải biểu tượng SVG (kipay-mark.svg)
          </a>
        </div>

        {/* Color System */}
        <div className="mt-20">
          <h2 className="text-2xl font-extrabold text-[#111318]">Bảng màu cốt lõi</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PALETTE.map((c) => (
              <button
                key={c.hex}
                type="button"
                onClick={() => copyHex(c.hex)}
                className="group flex cursor-pointer flex-col justify-between rounded-3xl p-6 text-left shadow-xs ring-1 ring-black/6 transition-transform hover:-translate-y-0.5"
                style={{ backgroundColor: c.hex, color: c.darkText ? '#111318' : '#FFFFFF' }}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold">{c.hex}</span>
                  {copiedHex === c.hex ? (
                    <Check className="h-4 w-4" />
                  ) : (
                    <Copy className="h-3.5 w-3.5 opacity-60 group-hover:opacity-100" />
                  )}
                </div>
                <div className="mt-14">
                  <p className="text-base font-bold">{c.name}</p>
                  <p className="mt-1 text-xs opacity-75">{c.role}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Typography & Photography Direction */}
        <div className="mt-20 grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="text-2xl font-extrabold text-[#111318]">Hệ chữ viết tiếng Việt</h2>
            <div className="mt-6 space-y-6">
              <div>
                <p className="font-mono text-xs text-[#E8432E]">Be Vietnam Pro</p>
                <p className="mt-1 text-3xl font-extrabold tracking-tight text-[#111318]">
                  Tiền về thẳng ngân hàng.
                </p>
                <p className="mt-1 text-xs text-[#4F5664]">
                  Dùng cho toàn bộ tiêu đề và nội dung tiếng Việt — sắc nét dấu thanh ở mọi cỡ chữ.
                </p>
              </div>
              <div>
                <p className="font-mono text-xs text-[#E8432E]">JetBrains Mono</p>
                <p className="mt-1 font-mono text-xl font-semibold text-[#111318]">
                  BIN 970436 · BFTVVNVX
                </p>
                <p className="mt-1 text-xs text-[#4F5664]">
                  Dùng riêng cho mã BIN, mã SWIFT, chỉ mục và đoạn mã kỹ thuật.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-[32px] shadow-xl">
              <RealPhoto
                id="photo-saigon-skyline"
                alt="Phong cách nhiếp ảnh thực tế Việt Nam của KiPay"
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
