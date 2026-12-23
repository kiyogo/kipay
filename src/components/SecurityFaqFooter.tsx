import { useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  Eye,
  KeyRound,
  Lock,
  Mail,
  MapPin,
  ShieldCheck,
  Wallet,
} from 'lucide-react';
import { FAQ_ITEMS } from '../data/kipayData';
import { KiPayLogo } from './KiPayLogo';

interface SecurityFaqFooterProps {
  onOpenModal: (context?: string) => void;
}

const SECURITY_PILLARS = [
  {
    icon: Wallet,
    title: 'Không bao giờ giữ tiền hộ',
    desc: 'Tiền chảy trực tiếp từ người mua vào tài khoản ngân hàng của bạn qua NAPAS 247. KiPay không trung gian dòng tiền.',
  },
  {
    icon: Eye,
    title: 'Kết nối chỉ-đọc (Read-Only)',
    desc: 'Chỉ nhận thông báo biến động số dư theo ủy quyền Open Banking — tuyệt đối không có quyền rút tiền hay chuyển khoản.',
  },
  {
    icon: KeyRound,
    title: 'Ký số HMAC-SHA256 / PS256',
    desc: 'Mọi gói tin Webhook đều được ký mật mã học để server của bạn xác minh tính toàn vẹn, chống giả mạo giao dịch.',
  },
  {
    icon: Lock,
    title: 'Mã hóa AES-256 & Hạ tầng đa vùng',
    desc: 'Dữ liệu truyền tải bảo vệ bằng TLS 1.3, sao lưu đa vùng và giám sát tự động 24/7 với cam kết SLA 99.99%.',
  },
];

export function SecurityFaqFooter({ onOpenModal }: SecurityFaqFooterProps) {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <>
      {/* Security Section */}
      <section className="border-b border-[#E6E2D8] bg-[#FAF9F6] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-[#0EA66C]">
              <ShieldCheck className="h-3.5 w-3.5" />
              AN TOÀN &amp; KIẾN TRÚC BẢO MẬT
            </div>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0C0F14] sm:text-4xl">
              An tâm tuyệt đối cho dòng tiền doanh nghiệp.
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SECURITY_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-3xl border border-[#E6E2D8] bg-white p-6 transition-all hover:border-[#0C0F14]/25"
                >
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FAF9F6] text-[#0C0F14] ring-1 ring-[#E6E2D8]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-[#0C0F14]">{pillar.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#5C6472]">{pillar.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="hoi-dap" className="border-b border-[#E6E2D8] bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#FF542E]">
              CÂU HỎI THƯỜNG GẶP
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0C0F14] sm:text-4xl">
              Hỏi đáp nhanh cùng KiPay
            </h2>
          </div>

          <div className="mt-10 divide-y divide-[#E6E2D8] rounded-3xl border border-[#E6E2D8] bg-[#FAF9F6] px-6 sm:px-8">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.question} className="py-5">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="text-sm font-bold text-[#0C0F14] sm:text-base">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#5C6472] transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#FF542E]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-3 pr-8 text-sm leading-relaxed text-[#525B69]">
                      {item.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pre-Footer CTA */}
      <section className="bg-[#FAF9F6] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-[#0C0F14] px-6 py-14 text-center sm:px-12 lg:py-18">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,84,46,0.28)_0%,rgba(255,84,46,0)_70%)]"
            />
            <div className="relative mx-auto max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#FF8566]">
                SẴN SÀNG TRONG 5 PHÚT
              </span>
              <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Tự động hóa thanh toán VietQR cho doanh nghiệp của bạn ngay hôm nay.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#A3ACB9] sm:text-base">
                Bắt đầu hoàn toàn miễn phí với 100 giao dịch/tháng. Không cần thẻ tín dụng, không
                ràng buộc hợp đồng.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onOpenModal('Đăng ký sớm tại CTA cuối trang')}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#FF542E] px-7 py-3.5 text-sm font-bold text-white shadow-lg transition-all hover:bg-[#E03E1A]"
                >
                  Đăng ký trải nghiệm miễn phí
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onOpenModal('Đặt lịch tư vấn kỹ thuật')}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-white/10"
                >
                  Liên hệ tư vấn kỹ thuật
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dark Obsidian Footer */}
      <footer className="border-t border-white/10 bg-[#0C0F14] text-[#A3ACB9]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <KiPayLogo dark />
              <p className="mt-4 max-w-xs text-xs leading-relaxed text-[#8E97A7]">
                Nền tảng hạ tầng tự động hóa thanh toán VietQR, Webhook biến động số dư và Open
                Banking dành cho doanh nghiệp &amp; lập trình viên Việt Nam.
              </p>

              <div className="mt-5 space-y-2 text-xs">
                <div className="flex items-center gap-2">
                  <Mail className="h-3.5 w-3.5 text-[#FF542E]" />
                  <span>hello@kipay.vn</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-3.5 w-3.5 text-[#FF542E]" />
                  <span>TP. Hồ Chí Minh &amp; Hà Nội, Việt Nam</span>
                </div>
              </div>

              <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#0EA66C]/30 bg-[#0EA66C]/10 px-3 py-1 font-mono text-[11px] font-semibold text-[#34D399]">
                <span className="h-2 w-2 rounded-full bg-[#34D399]" />
                Hệ thống: 99.99% Operational
              </div>
            </div>

            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8">
              <div>
                <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-white">
                  Sản phẩm
                </h4>
                <ul className="mt-4 space-y-2.5 text-xs">
                  <li><a href="#tinh-nang" className="hover:text-white transition-colors">Cổng VietQR tự động</a></li>
                  <li><a href="#tinh-nang" className="hover:text-white transition-colors">Webhook biến động số dư</a></li>
                  <li><a href="#tinh-nang" className="hover:text-white transition-colors">Tài khoản định danh VA</a></li>
                  <li><a href="#tinh-nang" className="hover:text-white transition-colors">Loa thông báo Ting-Ting</a></li>
                  <li><a href="#tinh-nang" className="hover:text-white transition-colors">Hóa đơn điện tử tự động</a></li>
                </ul>
              </div>

              <div>
                <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-white">
                  Developer
                </h4>
                <ul className="mt-4 space-y-2.5 text-xs">
                  <li><a href="#developer" className="hover:text-white transition-colors">Tài liệu REST API</a></li>
                  <li><a href="#developer" className="hover:text-white transition-colors">SDK Node.js / PHP / Python</a></li>
                  <li><a href="#developer" className="hover:text-white transition-colors">KiPay MCP &amp; CLI</a></li>
                  <li><a href="#developer" className="hover:text-white transition-colors">Plugin WooCommerce &amp; Sapo</a></li>
                  <li><a href="#demo-truc-tiep" className="hover:text-white transition-colors">Sandbox mô phỏng QR</a></li>
                </ul>
              </div>

              <div>
                <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-white">
                  Thông tin
                </h4>
                <ul className="mt-4 space-y-2.5 text-xs">
                  <li><a href="#ngan-hang" className="hover:text-white transition-colors">Danh sách 35+ ngân hàng</a></li>
                  <li><a href="#mo-hinh" className="hover:text-white transition-colors">Giải pháp theo ngành</a></li>
                  <li><a href="#bang-gia" className="hover:text-white transition-colors">Bảng giá &amp; Ước tính phí</a></li>
                  <li><a href="#hoi-dap" className="hover:text-white transition-colors">Câu hỏi thường gặp</a></li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onOpenModal('Liên hệ hợp tác từ Footer')}
                      className="cursor-pointer hover:text-white transition-colors"
                    >
                      Liên hệ tư vấn
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#6F7888] sm:flex-row">
            <p>© {new Date().getFullYear()} KiPay (kipay.vn). Trang giới thiệu sản phẩm.</p>
            <p className="font-mono text-[11px]">Built with precision in Vietnam</p>
          </div>
        </div>
      </footer>
    </>
  );
}
