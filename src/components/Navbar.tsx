import { useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { KiPayLogo } from './KiPayLogo';

interface NavbarProps {
  onOpenModal: (context?: string) => void;
}

const NAV_LINKS = [
  { href: '#tinh-nang', label: 'Giải pháp' },
  { href: '#ngan-hang', label: 'Ngân hàng' },
  { href: '#developer', label: 'Developer & API' },
  { href: '#mo-hinh', label: 'Mô hình' },
  { href: '#bang-gia', label: 'Bảng giá' },
  { href: '#hoi-dap', label: 'Hỏi đáp' },
];

export function Navbar({ onOpenModal }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#E6E2D8] bg-[#FAF9F6]/90 backdrop-blur-md">
      {/* Subtle top strip inspired by Xendit / Polar */}
      <div className="border-b border-[#E6E2D8]/80 bg-[#0C0F14] px-4 py-2 text-center text-xs text-[#E6E2D8]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-3 gap-y-1">
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#FF542E]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0EA66C] animate-pulse" />
            MỚI 2026
          </span>
          <span>
            Ra mắt gói <strong className="text-white">Khởi nghiệp 0 ₫</strong> — 100 giao dịch VietQR tự động mỗi tháng &amp; hỗ trợ MCP cho AI Agent.
          </span>
          <a
            href="#developer"
            className="inline-flex items-center gap-1 font-semibold text-white underline decoration-[#FF542E] underline-offset-4 hover:text-[#FF542E] transition-colors"
          >
            Khám phá API <ArrowRight className="h-3 w-3" />
          </a>
        </div>
      </div>

      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#" aria-label="Trang chủ KiPay" className="focus:outline-none">
          <KiPayLogo />
        </a>

        <nav className="hidden items-center gap-5 xl:gap-7 lg:flex" aria-label="Điều hướng chính">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap text-sm font-medium text-[#47505E] transition-colors hover:text-[#0C0F14]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 lg:flex">
          <a
            href="#demo-truc-tiep"
            className="inline-flex whitespace-nowrap items-center gap-1.5 rounded-full border border-[#D8D3C7] bg-white px-3.5 py-2 text-xs font-semibold text-[#0C0F14] transition-all hover:border-[#0C0F14] xl:px-4 xl:text-sm"
          >
            Thử mô phỏng QR
          </a>
          <button
            type="button"
            onClick={() => onOpenModal('Đăng ký trải nghiệm miễn phí')}
            className="inline-flex cursor-pointer whitespace-nowrap items-center gap-1.5 rounded-full bg-[#0C0F14] px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition-all hover:bg-[#FF542E] xl:px-5 xl:text-sm"
          >
            Bắt đầu miễn phí
            <ArrowRight className="h-4 w-4 shrink-0" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E6E2D8] bg-white text-[#0C0F14] lg:hidden"
          aria-label="Mở menu điều hướng"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#E6E2D8] bg-[#FAF9F6] px-4 pt-3 pb-6 lg:hidden">
          <div className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-semibold text-[#1E2430] hover:bg-[#F2EFE9]"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="mt-4 flex flex-col gap-2.5 border-t border-[#E6E2D8] pt-4">
            <a
              href="#demo-truc-tiep"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center rounded-full border border-[#D8D3C7] bg-white px-4 py-2.5 text-sm font-semibold text-[#0C0F14]"
            >
              Thử mô phỏng QR
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenModal('Đăng ký trải nghiệm miễn phí');
              }}
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#0C0F14] px-5 py-2.5 text-sm font-semibold text-white"
            >
              Bắt đầu miễn phí
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
