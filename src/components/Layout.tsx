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
    <div className="flex min-h-screen flex-col overflow-x-clip bg-white text-[#111318]">
      <ScrollToTop />
      <MegaHeader />

      <main id="main-content" className="flex-1">
        {children}
      </main>

      {/* Clean, Factual, Zero-Fake-Certification Footer */}
      <footer className="bg-[#111318] text-[#A2A8B4]">
        <div className="mx-auto max-w-7xl px-5 pt-16 pb-12 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Link to="/" aria-label="KiPay Trang chủ">
                <KiPayLogo dark />
              </Link>
              <p className="mt-4 max-w-xs text-xs leading-relaxed text-[#949AA7]">
                Trang giới thiệu thương hiệu KiPay (<span className="font-mono text-white/85">kipay.vn</span>)
                và tài liệu tham chiếu chuẩn VietQR / NAPAS 247 tại Việt Nam.
              </p>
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
                  <li><Link to="/san-pham" className="hover:text-white transition-colors">Tổng quan</Link></li>
                  <li><Link to="/vietqr" className="hover:text-white transition-colors">VietQR Studio</Link></li>
                  <li><Link to="/san-pham/vietqr" className="hover:text-white transition-colors">Chuẩn VietQR</Link></li>
                  <li><Link to="/san-pham/chuyen-khoan-napas-247" className="hover:text-white transition-colors">NAPAS 247</Link></li>
                  <li><Link to="/cach-hoat-dong" className="hover:text-white transition-colors">Cách hoạt động</Link></li>
                </ul>
              </div>

              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-white/55">
                  Giải pháp
                </p>
                <ul className="mt-4 space-y-2.5 text-sm">
                  <li><Link to="/giai-phap" className="hover:text-white transition-colors">Tất cả ngành</Link></li>
                  <li><Link to="/giai-phap/quan-ca-phe" className="hover:text-white transition-colors">Quán cà phê</Link></li>
                  <li><Link to="/giai-phap/nha-hang" className="hover:text-white transition-colors">Nhà hàng</Link></li>
                  <li><Link to="/giai-phap/thuong-mai-dien-tu" className="hover:text-white transition-colors">TMĐT</Link></li>
                  <li><Link to="/giai-phap/phan-mem-saas" className="hover:text-white transition-colors">Phần mềm SaaS</Link></li>
                </ul>
              </div>

              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-white/55">
                  Tài nguyên
                </p>
                <ul className="mt-4 space-y-2.5 text-sm">
                  <li><Link to="/ngan-hang" className="hover:text-white transition-colors">78 Ngân hàng</Link></li>
                  <li><Link to="/tich-hop" className="hover:text-white transition-colors">19 Tích hợp</Link></li>
                  <li><Link to="/tai-lieu" className="hover:text-white transition-colors">Tài liệu kỹ thuật</Link></li>
                  <li><Link to="/kien-thuc" className="hover:text-white transition-colors">Kiến thức</Link></li>
                  <li><Link to="/hoi-dap" className="hover:text-white transition-colors">Hỏi đáp</Link></li>
                </ul>
              </div>

              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-white/55">
                  KiPay
                </p>
                <ul className="mt-4 space-y-2.5 text-sm">
                  <li><Link to="/ve-kipay" className="hover:text-white transition-colors">Về KiPay &amp; Nguồn</Link></li>
                  <li><Link to="/bao-mat" className="hover:text-white transition-colors">Kiến trúc an toàn</Link></li>
                  <li><Link to="/nhan-dien-thuong-hieu" className="hover:text-white transition-colors">Thương hiệu</Link></li>
                  <li><Link to="/lien-he" className="hover:text-white transition-colors">Liên hệ</Link></li>
                  <li><Link to="/so-do-trang" className="hover:text-white transition-colors">Sơ đồ trang</Link></li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-14 flex flex-col items-center justify-between gap-3 pt-8 text-xs text-[#8A909E] sm:flex-row">
            <p>kipay.vn — Website giới thiệu thương hiệu KiPay. Không công bố dữ liệu chưa kiểm chứng.</p>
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
