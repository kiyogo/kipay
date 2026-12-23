import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { KiPayLogo } from './KiPayLogo';

const LINKS = [
  { href: '#ngan-hang', label: 'Ngân hàng' },
  { href: '#khong-gian', label: 'Ứng dụng' },
  { href: '#thu-vietqr', label: 'Thử VietQR' },
  { href: '#tich-hop', label: 'Tích hợp' },
  { href: '#nguon-du-lieu', label: 'Nguồn' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/88 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="#" aria-label="KiPay">
          <KiPayLogo />
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Điều hướng">
          {LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap text-sm font-medium text-[#525866] transition-colors hover:text-[#111318]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <a
            href="https://github.com/kiyogo/kipay"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#525866] transition-colors hover:text-[#111318]"
          >
            <img src="/logos/integrations/github.svg" alt="GitHub" className="h-4 w-4 opacity-80" />
            GitHub
          </a>
          <a
            href="#thu-vietqr"
            className="whitespace-nowrap rounded-full bg-[#111318] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#E8432E]"
          >
            Tạo thử QR
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#F4F3EF] text-[#111318] md:hidden"
          aria-label="Menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="bg-white px-5 pb-6 pt-2 shadow-lg md:hidden">
          <div className="flex flex-col gap-3">
            {LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="py-1.5 text-base font-medium text-[#111318]"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#thu-vietqr"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex justify-center rounded-full bg-[#111318] px-5 py-3 text-sm font-semibold text-white"
            >
              Tạo thử mã VietQR
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
