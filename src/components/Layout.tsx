import { useEffect, useState, type ReactNode } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { KiPayLogo } from './KiPayLogo';

const PRIMARY_NAV = [
  { to: '/giai-phap', label: 'Giải pháp' },
  { to: '/ngan-hang', label: 'Ngân hàng' },
  { to: '/vietqr', label: 'VietQR Studio' },
  { to: '/tich-hop', label: 'Tích hợp' },
  { to: '/tai-lieu', label: 'Tài liệu' },
  { to: '/bao-mat', label: 'Bảo mật' },
  { to: '/ve-kipay', label: 'Về KiPay' },
];

export function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);
  return null;
}

export function Layout({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-white text-[#111318]">
      <ScrollToTop />

      {/* Clean unboxed sticky header */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
          <Link to="/" aria-label="KiPay Trang chủ" onClick={() => setOpen(false)}>
            <KiPayLogo />
          </Link>

          <nav className="hidden items-center gap-6 lg:flex" aria-label="Điều hướng chính">
            {PRIMARY_NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `whitespace-nowrap text-sm font-medium transition-colors ${
                    isActive
                      ? 'font-semibold text-[#111318] underline decoration-[#E8432E] decoration-2 underline-offset-8'
                      : 'text-[#5C6270] hover:text-[#111318]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-3.5 lg:flex">
            <NavLink
              to="/lien-he"
              className="whitespace-nowrap text-sm font-medium text-[#5C6270] transition-colors hover:text-[#111318]"
            >
              Liên hệ
            </NavLink>
            <Link
              to="/vietqr"
              className="whitespace-nowrap rounded-full bg-[#111318] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#E8432E]"
            >
              Tạo mã VietQR
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#F5F3EE] text-[#111318] lg:hidden"
            aria-label="Mở menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile drawer */}
        {open && (
          <div className="bg-white px-5 pt-2 pb-7 shadow-xl lg:hidden">
            <div className="flex flex-col gap-2">
              {PRIMARY_NAV.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `rounded-2xl px-4 py-2.5 text-base font-medium ${
                      isActive ? 'bg-[#F5F3EE] font-semibold text-[#111318]' : 'text-[#4C5361]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <NavLink
                to="/lien-he"
                onClick={() => setOpen(false)}
                className="rounded-2xl px-4 py-2.5 text-base font-medium text-[#4C5361]"
              >
                Liên hệ
              </NavLink>
              <Link
                to="/vietqr"
                onClick={() => setOpen(false)}
                className="mt-2 inline-flex justify-center rounded-full bg-[#111318] px-5 py-3 text-sm font-semibold text-white"
              >
                Tạo mã VietQR ngay
              </Link>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>

      {/* Editorial Dark Minimal Multi-Page Footer */}
      <footer className="bg-[#111318] text-[#9A9FA9]">
        <div className="mx-auto max-w-7xl px-5 pt-16 pb-12 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Link to="/">
                <KiPayLogo dark />
              </Link>
              <p className="mt-4 max-w-xs text-xs leading-relaxed text-[#8A909E]">
                Trang giới thiệu KiPay (<span className="font-mono text-white/80">kipay.vn</span>).
                Dữ liệu ngân hàng và mã QR lấy trực tiếp từ chuẩn công khai VietQR / NAPAS 247.
              </p>
              <div className="mt-6 flex items-center gap-4">
                <img
                  src="/logos/vietqr-official.svg"
                  alt="VietQR"
                  className="h-5 w-auto brightness-0 invert opacity-80"
                />
                <img
                  src="/logos/napas247-official.svg"
                  alt="NAPAS 247"
                  className="h-3.5 w-auto brightness-0 invert opacity-75"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-white/50">
                  Khám phá
                </p>
                <ul className="mt-4 space-y-2.5 text-sm">
                  <li><Link to="/" className="hover:text-white transition-colors">Trang chủ</Link></li>
                  <li><Link to="/giai-phap" className="hover:text-white transition-colors">Giải pháp</Link></li>
                  <li><Link to="/ngan-hang" className="hover:text-white transition-colors">78 Ngân hàng</Link></li>
                  <li><Link to="/vietqr" className="hover:text-white transition-colors">VietQR Studio</Link></li>
                </ul>
              </div>

              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-white/50">
                  Kỹ thuật
                </p>
                <ul className="mt-4 space-y-2.5 text-sm">
                  <li><Link to="/tich-hop" className="hover:text-white transition-colors">Hệ sinh thái tích hợp</Link></li>
                  <li><Link to="/tai-lieu" className="hover:text-white transition-colors">Tài liệu chuẩn VietQR</Link></li>
                  <li><Link to="/bao-mat" className="hover:text-white transition-colors">Kiến trúc &amp; An toàn</Link></li>
                  <li>
                    <a
                      href="https://github.com/kiyogo/kipay"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 hover:text-white transition-colors"
                    >
                      GitHub <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-white/50">
                  Minh bạch
                </p>
                <ul className="mt-4 space-y-2.5 text-sm">
                  <li><Link to="/ve-kipay" className="hover:text-white transition-colors">Về KiPay &amp; Nguồn</Link></li>
                  <li><Link to="/lien-he" className="hover:text-white transition-colors">Liên hệ &amp; Góp ý</Link></li>
                  <li>
                    <a
                      href="https://api.vietqr.io/v2/banks"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-xs hover:text-white transition-colors"
                    >
                      api.vietqr.io <ArrowUpRight className="h-3 w-3" />
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-14 flex flex-col items-center justify-between gap-3 pt-8 text-xs text-[#6B7180] sm:flex-row">
            <p>kipay.vn — Trang giới thiệu giao diện, không chứa số liệu giả lập.</p>
            <p className="font-mono">github.com/kiyogo/kipay</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
