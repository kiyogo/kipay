import { useEffect, type ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { KiPayLogo } from './KiPayLogo';
import { MegaHeader } from './MegaHeader';

export function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'auto' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);
  return null;
}

const RIPPLE_SELECTOR = '.kipay-btn, .kipay-btn-soft, .kipay-tile';

function useCursorRippleOrigin() {
  useEffect(() => {
    const setOrigin = (el: HTMLElement, clientX: number, clientY: number) => {
      const rect = el.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      const maxDist = Math.hypot(
        Math.max(x, rect.width - x),
        Math.max(y, rect.height - y),
      );
      el.style.setProperty('--ripple-x', `${x.toFixed(1)}px`);
      el.style.setProperty('--ripple-y', `${y.toFixed(1)}px`);
      el.style.setProperty('--ripple-d', `${Math.ceil(maxDist * 2 + 16)}px`);
    };

    const onOver = (e: PointerEvent) => {
      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>(RIPPLE_SELECTOR);
      if (!target) return;
      const related = e.relatedTarget as Node | null;
      if (related && target.contains(related)) return;
      setOrigin(target, e.clientX, e.clientY);
    };

    const onOut = (e: PointerEvent) => {
      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>(RIPPLE_SELECTOR);
      if (!target) return;
      const related = e.relatedTarget as Node | null;
      if (related && target.contains(related)) return;
      setOrigin(target, e.clientX, e.clientY);
    };

    document.addEventListener('pointerover', onOver, { passive: true });
    document.addEventListener('pointerout', onOut, { passive: true });
    return () => {
      document.removeEventListener('pointerover', onOver);
      document.removeEventListener('pointerout', onOut);
    };
  }, []);
}

export function Layout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  useCursorRippleOrigin();

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-white text-[#0B1F3A]">
      <ScrollToTop />
      <MegaHeader />

      <main id="main-content" className="flex-1">
        <div key={pathname} className="animate-page-in">
          {children}
        </div>
      </main>

      {/* Clean Footer in Official Deep Logo Navy #0B1F3A */}
      <footer className="bg-[#0B1F3A] text-[#B8C4D9]">
        <div className="mx-auto max-w-[1380px] px-5 pt-16 pb-12 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Link to="/" aria-label="KiPay Trang chủ">
                <KiPayLogo dark />
              </Link>
              <div className="mt-6 flex items-center gap-4">
                <img
                  src="/logos/vietqr-official.svg"
                  alt="VietQR"
                  width={82}
                  height={26}
                  className="h-5 w-auto brightness-0 invert opacity-80"
                />
                <img
                  src="/logos/napas247-official.svg"
                  alt="NAPAS 247"
                  width={78}
                  height={16}
                  className="h-3.5 w-auto brightness-0 invert opacity-75"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-white/55">
                  Sản phẩm
                </p>
                <ul className="mt-4 space-y-2.5 text-sm">
                  <li><Link to="/san-pham" className="inline-block transition-all duration-300 ease-out hover:translate-x-0.5 hover:text-white">Tổng quan</Link></li>
                  <li><Link to="/vietqr" className="inline-block transition-all duration-300 ease-out hover:translate-x-0.5 hover:text-white">VietQR Studio</Link></li>
                  <li><Link to="/san-pham/vietqr" className="inline-block transition-all duration-300 ease-out hover:translate-x-0.5 hover:text-white">Chuẩn VietQR</Link></li>
                  <li><Link to="/san-pham/chuyen-khoan-napas-247" className="inline-block transition-all duration-300 ease-out hover:translate-x-0.5 hover:text-white">NAPAS 247</Link></li>
                  <li><Link to="/cach-hoat-dong" className="inline-block transition-all duration-300 ease-out hover:translate-x-0.5 hover:text-white">Cách hoạt động</Link></li>
                </ul>
              </div>

              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-white/55">
                  Giải pháp
                </p>
                <ul className="mt-4 space-y-2.5 text-sm">
                  <li><Link to="/giai-phap" className="inline-block transition-all duration-300 ease-out hover:translate-x-0.5 hover:text-white">Tất cả ngành</Link></li>
                  <li><Link to="/giai-phap/quan-ca-phe" className="inline-block transition-all duration-300 ease-out hover:translate-x-0.5 hover:text-white">Quán cà phê</Link></li>
                  <li><Link to="/giai-phap/nha-hang" className="inline-block transition-all duration-300 ease-out hover:translate-x-0.5 hover:text-white">Nhà hàng</Link></li>
                  <li><Link to="/giai-phap/thuong-mai-dien-tu" className="inline-block transition-all duration-300 ease-out hover:translate-x-0.5 hover:text-white">TMĐT</Link></li>
                  <li><Link to="/giai-phap/phan-mem-saas" className="inline-block transition-all duration-300 ease-out hover:translate-x-0.5 hover:text-white">Phần mềm SaaS</Link></li>
                </ul>
              </div>

              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-white/55">
                  Tài nguyên
                </p>
                <ul className="mt-4 space-y-2.5 text-sm">
                  <li><Link to="/ngan-hang" className="inline-block transition-all duration-300 ease-out hover:translate-x-0.5 hover:text-white">78 Ngân hàng</Link></li>
                  <li><Link to="/tich-hop" className="inline-block transition-all duration-300 ease-out hover:translate-x-0.5 hover:text-white">19 Tích hợp</Link></li>
                  <li><Link to="/tai-lieu" className="inline-block transition-all duration-300 ease-out hover:translate-x-0.5 hover:text-white">Tài liệu kỹ thuật</Link></li>
                  <li><Link to="/kien-thuc" className="inline-block transition-all duration-300 ease-out hover:translate-x-0.5 hover:text-white">Kiến thức</Link></li>
                  <li><Link to="/hoi-dap" className="inline-block transition-all duration-300 ease-out hover:translate-x-0.5 hover:text-white">Hỏi đáp</Link></li>
                </ul>
              </div>

              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-white/55">
                  KiPay
                </p>
                <ul className="mt-4 space-y-2.5 text-sm">
                  <li><Link to="/ve-kipay" className="inline-block transition-all duration-300 ease-out hover:translate-x-0.5 hover:text-white">Về KiPay &amp; Nguồn</Link></li>
                  <li><Link to="/bao-mat" className="inline-block transition-all duration-300 ease-out hover:translate-x-0.5 hover:text-white">Kiến trúc an toàn</Link></li>
                  <li><Link to="/nhan-dien-thuong-hieu" className="inline-block transition-all duration-300 ease-out hover:translate-x-0.5 hover:text-white">Thương hiệu</Link></li>
                  <li><Link to="/lien-he" className="inline-block transition-all duration-300 ease-out hover:translate-x-0.5 hover:text-white">Liên hệ</Link></li>
                  <li><Link to="/so-do-trang" className="inline-block transition-all duration-300 ease-out hover:translate-x-0.5 hover:text-white">Sơ đồ trang</Link></li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-14 flex flex-col items-center justify-between gap-3 pt-8 text-xs text-[#8A909E] sm:flex-row">
            <p>kipay.vn — Website giới thiệu thương hiệu KiPay</p>
            <a
              href="https://github.com/kiyogo/kipay"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-mono hover:text-white"
            >
              github.com/kiyogo/kipay
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
