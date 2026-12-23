import { ArrowUpRight } from 'lucide-react';
import { REAL_BANKS_META, REAL_PLATFORMS } from '../data/realEcosystem';
import { KiPayLogo } from './KiPayLogo';

export function EcosystemAndSource() {
  return (
    <>
      {/* Asymmetric edge-bleeding developer photo + REAL official platform SVG logos */}
      <section id="tich-hop" className="overflow-x-clip bg-white pt-10 pb-24 lg:pb-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid items-center gap-14 lg:grid-cols-12">
            {/* Edge-bleeding real workspace photo on the left */}
            <div className="min-w-0 lg:col-span-6 lg:-ml-12">
              <div className="overflow-hidden rounded-[34px] shadow-[0_28px_65px_-26px_rgba(17,19,24,0.24)]">
                <img
                  src="/images/photo-code-laptop.jpg"
                  alt="Môi trường lập trình tích hợp API"
                  className="aspect-[16/11] w-full object-cover"
                />
              </div>
            </div>

            {/* Clean open logo wall on the right — ZERO boxes around icons */}
            <div className="min-w-0 lg:col-span-6 lg:pl-6">
              <h2 className="text-3xl font-extrabold tracking-tight text-[#111318] sm:text-4xl">
                Hướng tới hệ sinh thái công cụ quen thuộc.
              </h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-[#5C6270]">
                Kiến trúc mở cho các nền tảng thương mại điện tử, bot thông báo và ngôn ngữ lập
                trình phổ biến.
              </p>

              <div className="mt-10 grid grid-cols-3 gap-x-6 gap-y-7 sm:grid-cols-4">
                {REAL_PLATFORMS.map((item) => (
                  <a
                    key={item.name}
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex flex-col items-start gap-2.5 transition-opacity hover:opacity-100"
                  >
                    <img
                      src={item.logo}
                      alt={item.name}
                      className="h-7 w-7 object-contain transition-transform duration-200 group-hover:scale-110"
                    />
                    <span className="text-xs font-medium text-[#525866] group-hover:text-[#111318]">
                      {item.name}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full-bleed human editorial photo + 100% Verifiable Source Transparency + Clean Footer */}
      <section id="nguon-du-lieu" className="bg-[#111318] text-white">
        {/* Top wide editorial team photograph curving softly into the dark band */}
        <div className="mx-auto max-w-7xl px-5 pt-16 sm:px-8 lg:pt-24">
          <div className="relative overflow-hidden rounded-[36px]">
            <img
              src="/images/photo-team.jpg"
              alt="Đội ngũ phát triển phần mềm"
              className="aspect-[21/9] min-h-[240px] w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#111318] via-[#111318]/45 to-transparent"
            />
            <div className="absolute right-6 bottom-6 left-6 flex flex-col justify-between gap-4 sm:right-10 sm:bottom-10 sm:left-10 sm:flex-row sm:items-end">
              <div>
                <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
                  Minh bạch mọi dữ liệu hiển thị.
                </h2>
                <p className="mt-2 max-w-xl text-sm text-white/75">
                  Đây là trang giới thiệu giao diện KiPay (<span className="font-mono">kipay.vn</span>).
                  Không dùng số liệu ảo hay đánh giá giả lập.
                </p>
              </div>
              <a
                href="https://github.com/kiyogo/kipay"
                target="_blank"
                rel="noreferrer"
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#111318] transition-colors hover:bg-[#E8432E] hover:text-white"
              >
                Xem mã nguồn GitHub
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Factual Evidence Links — flat open columns, ZERO nested cards */}
          <div className="mt-14 grid gap-10 pb-16 sm:grid-cols-3">
            <div>
              <p className="font-mono text-xs text-[#8A909E]">01 · DANH BẠ NGÂN HÀNG</p>
              <a
                href={REAL_BANKS_META.source}
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-flex items-center gap-1 text-base font-bold text-white hover:text-[#E8432E]"
              >
                api.vietqr.io/v2/banks
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <p className="mt-1.5 text-xs leading-relaxed text-[#989EAA]">
                {REAL_BANKS_META.totalInRegistry} ngân hàng và tổ chức trong danh bạ VietQR kèm logo,
                mã BIN và SWIFT chính thức.
              </p>
            </div>

            <div>
              <p className="font-mono text-xs text-[#8A909E]">02 · CHUẨN MÃ VIETQR</p>
              <a
                href="https://www.vietqr.io"
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-flex items-center gap-1 text-base font-bold text-white hover:text-[#E8432E]"
              >
                vietqr.io · NAPAS 247
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <p className="mt-1.5 text-xs leading-relaxed text-[#989EAA]">
                Mã QR minh họa sinh trực tiếp qua chuẩn công khai img.vietqr.io theo định dạng
                EMVCo tại Việt Nam.
              </p>
            </div>

            <div>
              <p className="font-mono text-xs text-[#8A909E]">03 · KHO MÃ NGUỒN</p>
              <a
                href="https://github.com/kiyogo/kipay"
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-flex items-center gap-1 text-base font-bold text-white hover:text-[#E8432E]"
              >
                github.com/kiyogo/kipay
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <p className="mt-1.5 text-xs leading-relaxed text-[#989EAA]">
                Mã nguồn trang giới thiệu KiPay công khai trên GitHub, phục vụ triển khai tại
                kipay.vn.
              </p>
            </div>
          </div>

          {/* Ultra-minimal 1-row footer */}
          <footer className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-8 text-xs text-[#8A909E] sm:flex-row">
            <KiPayLogo dark size="sm" />
            <div className="flex flex-wrap items-center gap-6">
              <a href="#ngan-hang" className="hover:text-white">Ngân hàng</a>
              <a href="#khong-gian" className="hover:text-white">Ứng dụng</a>
              <a href="#thu-vietqr" className="hover:text-white">Thử VietQR</a>
              <a href="#tich-hop" className="hover:text-white">Tích hợp</a>
              <a
                href="https://github.com/kiyogo/kipay"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white"
              >
                GitHub
              </a>
            </div>
            <p className="font-mono text-[11px]">kipay.vn</p>
          </footer>
        </div>
      </section>
    </>
  );
}
