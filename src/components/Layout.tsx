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

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-[#F5EFE7] text-[#0B1F3A]">
      <ScrollToTop />
      <MegaHeader />

      <main id="main-content" className="flex-1">
        {children}
      </main>

      {/* Unified Seamless Footer in #F5EFE7 with crisp top hairline */}
      <footer className="border-t border-[#0B1F3A]/15 bg-[#F5EFE7] text-[#3A271D]">
        <div className="mx-auto max-w-[1380px] px-5 pt-14 pb-12 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Link to="/" aria-label="KiPay Trang chủ">
                <KiPayLogo />
              </Link>
              <div className="mt-6 flex items-center gap-5">
                <img
                  src="/logos/vietqr-official.svg"
                  alt="VietQR"
                  width={82}
                  height={26}
                  className="h-5 w-auto object-contain mix-blend-multiply"
                />
                <img
                  src="/logos/napas247-official.svg"
                  alt="NAPAS 247"
                  width={78}
                  height={16}
                  className="h-3.5 w-auto object-contain mix-blend-multiply"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#5C493C]">
                  Sản phẩm
                </p>
                <ul className="mt-4 space-y-2.5 text-sm">
                  <li><Link to="/san-pham" className="hover:text-[#1456C6] transition-colors">Tổng quan</Link></li>
                  <li><Link to="/vietqr" className="hover:text-[#1456C6] transition-colors">VietQR Studio</Link></li>
                  <li><Link to="/san-pham/vietqr" className="hover:text-[#1456C6] transition-colors">Chuẩn VietQR</Link></li>
                  <li><Link to="/san-pham/chuyen-khoan-napas-247" className="hover:text-[#1456C6] transition-colors">NAPAS 247</Link></li>
                  <li><Link to="/cach-hoat-dong" className="hover:text-[#1456C6] transition-colors">Cách hoạt động</Link></li>
                </ul>
              </div>

              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#5C493C]">
                  Giải pháp
                </p>
                <ul className="mt-4 space-y-2.5 text-sm">
                  <li><Link to="/giai-phap" className="hover:text-[#1456C6] transition-colors">Tất cả ngành</Link></li>
                  <li><Link to="/giai-phap/quan-ca-phe" className="hover:text-[#1456C6] transition-colors">Quán cà phê</Link></li>
                  <li><Link to="/giai-phap/nha-hang" className="hover:text-[#1456C6] transition-colors">Nhà hàng</Link></li>
                  <li><Link to="/giai-phap/thuong-mai-dien-tu" className="hover:text-[#1456C6] transition-colors">TMĐT</Link></li>
                  <li><Link to="/giai-phap/phan-mem-saas" className="hover:text-[#1456C6] transition-colors">Phần mềm SaaS</Link></li>
                </ul>
              </div>

              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#5C493C]">
                  Tài nguyên
                </p>
                <ul className="mt-4 space-y-2.5 text-sm">
                  <li><Link to="/ngan-hang" className="hover:text-[#1456C6] transition-colors">78 Ngân hàng</Link></li>
                  <li><Link to="/tich-hop" className="hover:text-[#1456C6] transition-colors">19 Tích hợp</Link></li>
                  <li><Link to="/tai-lieu" className="hover:text-[#1456C6] transition-colors">Tài liệu kỹ thuật</Link></li>
                  <li><Link to="/kien-thuc" className="hover:text-[#1456C6] transition-colors">Kiến thức</Link></li>
                  <li><Link to="/hoi-dap" className="hover:text-[#1456C6] transition-colors">Hỏi đáp</Link></li>
                </ul>
              </div>

              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#5C493C]">
                  KiPay
                </p>
                <ul className="mt-4 space-y-2.5 text-sm">
                  <li><Link to="/ve-kipay" className="hover:text-[#1456C6] transition-colors">Về KiPay &amp; Nguồn</Link></li>
                  <li><Link to="/bao-mat" className="hover:text-[#1456C6] transition-colors">Kiến trúc an toàn</Link></li>
                  <li><Link to="/nhan-dien-thuong-hieu" className="hover:text-[#1456C6] transition-colors">Thương hiệu</Link></li>
                  <li><Link to="/lien-he" className="hover:text-[#1456C6] transition-colors">Liên hệ</Link></li>
                  <li><Link to="/so-do-trang" className="hover:text-[#1456C6] transition-colors">Sơ đồ trang</Link></li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-[#0B1F3A]/10 pt-8 text-xs text-[#5C493C] sm:flex-row">
            <p>kipay.vn — Website giới thiệu thương hiệu KiPay</p>
            <a
              href="https://github.com/kiyogo/kipay"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-mono hover:text-[#1456C6]"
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
