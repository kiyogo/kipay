import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowRight, ChevronDown, Menu, Search, X } from 'lucide-react';
import { KiPayLogo } from './KiPayLogo';
import { RealPhoto, type PhotoId } from './RealPhoto';

type MenuKey = 'product' | 'solutions' | 'integrations' | 'resources' | null;

interface MegaGroup {
  key: Exclude<MenuKey, null>;
  label: string;
  columns: {
    heading: string;
    links: { to: string; label: string; desc?: string }[];
  }[];
  spotlight: {
    to: string;
    title: string;
    sub: string;
    photo: PhotoId;
    alt: string;
  };
}

const MEGA_MENUS: MegaGroup[] = [
  {
    key: 'product',
    label: 'Sản phẩm',
    columns: [
      {
        heading: 'Chuẩn & Công cụ',
        links: [
          { to: '/san-pham', label: 'Tổng quan sản phẩm', desc: 'Cách KiPay tổ chức trải nghiệm VietQR' },
          { to: '/vietqr', label: 'VietQR Studio', desc: 'Tạo ảnh mã QR thật từ 78 ngân hàng' },
          { to: '/san-pham/vietqr', label: 'Chuẩn VietQR EMVCo', desc: 'Cấu trúc mã QR quốc gia' },
          { to: '/san-pham/chuyen-khoan-napas-247', label: 'Chuyển khoản NAPAS 247', desc: 'Dòng tiền trực tiếp A2A' },
        ],
      },
      {
        heading: 'Ứng dụng vận hành',
        links: [
          { to: '/san-pham/qr-tai-quay', label: 'Thanh toán QR tại quầy', desc: 'Quầy cà phê, bán lẻ, lễ tân' },
          { to: '/san-pham/qr-truc-tuyen', label: 'Thanh toán QR trực tuyến', desc: 'Nhúng mã QR vào trang checkout' },
          { to: '/san-pham/webhook-doi-soat', label: 'Kiến trúc Webhook', desc: 'Xác thực HMAC-SHA256 & idempotency' },
          { to: '/san-pham/quan-ly-dong-tien', label: 'Tổ chức mã giao dịch', desc: 'Quy ước cú pháp chuyển khoản rõ ràng' },
        ],
      },
    ],
    spotlight: {
      to: '/vietqr',
      title: 'Tạo mã thanh toán',
      sub: 'Chọn ngân hàng và xem mẫu mã QR ngay',
      photo: 'ui-dashboard',
      alt: 'Bảng tổng quan cửa hàng KiPay',
    },
  },
  {
    key: 'solutions',
    label: 'Giải pháp',
    columns: [
      {
        heading: 'Cửa hàng và dịch vụ',
        links: [
          { to: '/giai-phap/quan-ca-phe', label: 'Quán cà phê' },
          { to: '/giai-phap/nha-hang', label: 'Nhà hàng và quán ăn' },
          { to: '/giai-phap/cua-hang-ban-le', label: 'Cửa hàng bán lẻ' },
          { to: '/giai-phap/thoi-trang', label: 'Cửa hàng thời trang' },
          { to: '/giai-phap/spa-lam-dep', label: 'Spa và làm đẹp' },
        ],
      },
      {
        heading: 'Trực tuyến và doanh nghiệp',
        links: [
          { to: '/giai-phap/thuong-mai-dien-tu', label: 'Bán hàng trực tuyến' },
          { to: '/giai-phap/khach-san-homestay', label: 'Khách sạn và lưu trú' },
          { to: '/giai-phap/giao-duc-dao-tao', label: 'Giáo dục và đào tạo' },
          { to: '/giai-phap/logistics-van-tai', label: 'Giao nhận và vận tải' },
          { to: '/giai-phap/phan-mem-saas', label: 'Phần mềm và dịch vụ số' },
        ],
      },
    ],
    spotlight: {
      to: '/giai-phap',
      title: 'Xem toàn bộ giải pháp',
      sub: '10 bối cảnh kinh doanh thực tế tại Việt Nam.',
      photo: 'photo-saigon-cafe',
      alt: 'Quán cà phê tại Sài Gòn',
    },
  },
  {
    key: 'integrations',
    label: 'Tích hợp',
    columns: [
      {
        heading: 'Ngân hàng & Hệ sinh thái',
        links: [
          { to: '/ngan-hang', label: 'Danh bạ 78 ngân hàng', desc: 'Logo chính thức, mã BIN & SWIFT' },
          { to: '/tich-hop', label: 'Tổng quan 19 công cụ', desc: 'Tất cả nền tảng kết nối chuẩn mở' },
        ],
      },
      {
        heading: 'Theo nhóm công cụ',
        links: [
          { to: '/tich-hop/thuong-mai-dien-tu', label: 'WooCommerce, Shopify & WordPress' },
          { to: '/tich-hop/thong-bao-tu-dong', label: 'Telegram, Discord, Sheets & n8n' },
          { to: '/tich-hop/cong-nghe-backend', label: 'Node.js, PHP, Laravel, Python & Go' },
        ],
      },
    ],
    spotlight: {
      to: '/ngan-hang',
      title: 'Danh bạ 78 ngân hàng',
      sub: 'Tra cứu mã BIN và mở nhanh mã VietQR từng ngân hàng.',
      photo: 'photo-arch-glass',
      alt: 'Kiến trúc ngân hàng hiện đại',
    },
  },
  {
    key: 'resources',
    label: 'Tài nguyên',
    columns: [
      {
        heading: 'Dành cho nhà phát triển',
        links: [
          { to: '/tai-lieu', label: 'Tài liệu kỹ thuật', desc: 'Chuẩn URL img.vietqr.io & API ngân hàng' },
          { to: '/tai-lieu/ma-bin-ngan-hang', label: 'Tra cứu mã BIN & SWIFT' },
          { to: '/tai-lieu/kiem-tra-chu-ky-webhook', label: 'Xác thực chữ ký HMAC-SHA256' },
        ],
      },
      {
        heading: 'Kiến thức & Minh bạch',
        links: [
          { to: '/cach-hoat-dong', label: 'Cách hoạt động' },
          { to: '/kien-thuc', label: 'Kiến thức thanh toán' },
          { to: '/hoi-dap', label: 'Câu hỏi thường gặp' },
          { to: '/bao-mat', label: 'Kiến trúc & An toàn' },
        ],
      },
    ],
    spotlight: {
      to: '/ve-kipay',
      title: 'Minh bạch dữ liệu',
      sub: 'Mọi logo, hình ảnh và số liệu đều có nguồn kiểm chứng.',
      photo: 'photo-saigon-skyline',
      alt: 'Hoàng hôn thành phố Hồ Chí Minh',
    },
  },
];

export function MegaHeader() {
  const [activeMenu, setActiveMenu] = useState<MenuKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileGroup, setMobileGroup] = useState<MenuKey>('product');
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const headerRef = useRef<HTMLElement>(null);
  const closeTimerRef = useRef<number | null>(null);
  const { pathname } = useLocation();

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      setScrolled(y > 12);
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setScrollProgress(Math.max(0, Math.min(1, y / max)));
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  // Close menus on route change
  useEffect(() => {
    setActiveMenu(null);
    setMobileOpen(false);
  }, [pathname]);

  // Escape & outside click accessibility
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveMenu(null);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setActiveMenu(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  const openMenu = (key: Exclude<MenuKey, null>) => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    setActiveMenu(key);
  };

  const scheduleClose = () => {
    closeTimerRef.current = window.setTimeout(() => setActiveMenu(null), 160);
  };

  const currentMega = MEGA_MENUS.find((m) => m.key === activeMenu) ?? null;

  return (
    <header
      ref={headerRef}
      onMouseLeave={scheduleClose}
      className={`sticky top-0 z-50 bg-white/95 backdrop-blur-md transition-shadow duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        scrolled || activeMenu || mobileOpen
          ? 'shadow-[0_10px_28px_-6px_rgba(0,0,0,0.14)]'
          : 'shadow-none'
      }`}
    >
      {/* Subtle 2px KiPay Blue->Orange scroll reading progress thread */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-[2.5px] origin-left bg-gradient-to-r from-[#1456C6] to-[#F26522] transition-opacity duration-400 ${
          scrolled ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ transform: `scaleX(${scrollProgress.toFixed(4)})` }}
      />

      {/* WCAG 2.2 AA skip link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-[#0B1F3A] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white"
      >
        Bỏ qua tới nội dung chính
      </a>

      <div className="mx-auto flex h-14 max-w-[1380px] items-center justify-between gap-4 px-5 sm:px-8">
        <Link to="/" aria-label="KiPay Trang chủ">
          <KiPayLogo size="sm" />
        </Link>

        {/* Clean 5-item Desktop Navigation */}
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Điều hướng chính">
          {MEGA_MENUS.map((item) => {
            const isOpen = activeMenu === item.key;
            return (
              <button
                key={item.key}
                type="button"
                aria-expanded={isOpen}
                onMouseEnter={() => openMenu(item.key)}
                onClick={() => setActiveMenu(isOpen ? null : item.key)}
                className={`inline-flex cursor-pointer items-center gap-1 whitespace-nowrap py-1.5 text-[13.5px] font-medium transition-colors duration-300 ease-out ${
                  isOpen ? 'text-[#1456C6]' : 'text-[#3A271D] hover:text-[#1456C6]'
                }`}
              >
                {item.label}
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isOpen ? 'rotate-180 text-[#F26522]' : ''
                  }`}
                />
              </button>
            );
          })}
          <NavLink
            to="/ve-kipay"
            onMouseEnter={() => setActiveMenu(null)}
            className={({ isActive }) =>
              `whitespace-nowrap py-1.5 text-[13.5px] font-medium transition-colors duration-300 ease-out ${
                isActive ? 'font-semibold text-[#1456C6]' : 'text-[#3A271D] hover:text-[#1456C6]'
              }`
            }
          >
            Về KiPay
          </NavLink>
        </nav>

        {/* Minimal Right Actions: Search + 1 Slim Primary CTA */}
        <div className="hidden items-center gap-2.5 lg:flex">
          <Link
            to="/tim-kiem"
            aria-label="Tìm kiếm trên KiPay"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#3A271D] transition-all duration-300 ease-out hover:scale-105 hover:bg-black/[0.06] hover:text-[#1456C6]"
          >
            <Search className="h-4 w-4" />
          </Link>
          <Link
            to="/vietqr"
            className="kipay-btn kipay-btn-blue whitespace-nowrap rounded-full px-4 py-1.5 text-xs font-semibold"
          >
            Tạo mã QR
          </Link>
        </div>

        {/* Mobile triggers */}
        <div className="flex items-center gap-2 lg:hidden">
          <Link
            to="/tim-kiem"
            aria-label="Tìm kiếm"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/[0.05] text-[#0B1F3A]"
          >
            <Search className="h-4 w-4" />
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Đóng menu' : 'Mở menu'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/[0.05] text-[#0B1F3A]"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Desktop Mega Menu Panel — ABSOLUTE overlay so opening NEVER pushes page content down! */}
      {currentMega && (
        <div
          key={currentMega.key}
          onMouseEnter={() => {
            if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
          }}
          className="animate-menu-in absolute inset-x-0 top-full z-50 hidden bg-white shadow-[0_24px_56px_-12px_rgba(0,0,0,0.18)] lg:block"
        >
          <div className="mx-auto grid max-w-7xl grid-cols-12 gap-10 px-8 py-10">
            <div className="col-span-8 grid grid-cols-2 gap-10">
              {currentMega.columns.map((col) => (
                <div key={col.heading}>
                  <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#6E7583]">
                    {col.heading}
                  </p>
                  <ul className="mt-4 space-y-3">
                    {col.links.map((link) => (
                      <li key={link.to}>
                        <Link
                          to={link.to}
                          className="group block py-0.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:translate-x-1"
                        >
                          <span className="text-sm font-semibold text-[#0B1F3A] transition-colors duration-300 group-hover:text-[#1456C6]">
                            {link.label}
                          </span>
                          {link.desc && (
                            <span className="mt-0.5 block text-xs text-[#6E7583]">
                              {link.desc}
                            </span>
                          )}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Single Editorial Real-Photo Spotlight */}
            <div className="col-span-4">
              <Link
                to={currentMega.spotlight.to}
                className="group block overflow-hidden rounded-3xl bg-[#F7F9FC]"
              >
                <div className="overflow-hidden">
                  <RealPhoto
                    id={currentMega.spotlight.photo}
                    alt={currentMega.spotlight.alt}
                    sizes="360px"
                    className="aspect-[16/10] w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-bold text-[#0B1F3A] transition-colors duration-300 group-hover:text-[#1456C6]">
                      {currentMega.spotlight.title}
                    </p>
                    <ArrowRight className="h-4 w-4 text-[#6E7583] transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1.5 group-hover:text-[#F26522]" />
                  </div>
                  <p className="mt-1 text-xs text-[#4F5664]">{currentMega.spotlight.sub}</p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Hierarchical Drawer — ABSOLUTE overlay so opening NEVER pushes page down! */}
      {mobileOpen && (
        <div className="animate-menu-in absolute inset-x-0 top-full z-50 max-h-[calc(100vh-3.5rem)] overflow-y-auto bg-white px-5 pt-2 pb-8 shadow-[0_20px_48px_-10px_rgba(0,0,0,0.18)] lg:hidden">
          <div className="space-y-2">
            {MEGA_MENUS.map((group) => {
              const expanded = mobileGroup === group.key;
              return (
                <div key={group.key} className="rounded-2xl bg-[#F7F9FC]">
                  <button
                    type="button"
                    aria-expanded={expanded}
                    onClick={() => setMobileGroup(expanded ? null : group.key)}
                    className="flex w-full items-center justify-between px-4 py-3.5 text-left text-base font-semibold text-[#0B1F3A]"
                  >
                    {group.label}
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${expanded ? 'rotate-180 text-[#F26522]' : ''}`}
                    />
                  </button>
                  <div className="kipay-accordion" data-open={expanded}>
                    <div>
                      <div className="space-y-4 px-4 pb-4">
                        {group.columns.map((col) => (
                          <div key={col.heading}>
                            <p className="font-mono text-[10px] uppercase tracking-wider text-[#6E7583]">
                              {col.heading}
                            </p>
                            <div className="mt-2 flex flex-col gap-2">
                              {col.links.map((link) => (
                                <Link
                                  key={link.to}
                                  to={link.to}
                                  className="py-1 text-sm font-medium text-[#2A303C] transition-colors duration-300 hover:text-[#1456C6]"
                                >
                                  {link.label}
                                </Link>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}

            <div className="flex flex-col gap-1 pt-2">
              <Link to="/ve-kipay" className="px-4 py-2.5 text-base font-semibold text-[#0B1F3A]">
                Về KiPay &amp; Nguồn dữ liệu
              </Link>
              <Link to="/nhan-dien-thuong-hieu" className="px-4 py-2.5 text-sm font-medium text-[#4F5664]">
                Nhận diện thương hiệu
              </Link>
              <Link to="/lien-he" className="px-4 py-2.5 text-sm font-medium text-[#4F5664]">
                Liên hệ &amp; Góp ý
              </Link>
            </div>

            <Link
              to="/vietqr"
              className="kipay-btn kipay-btn-blue mt-4 inline-flex w-full justify-center rounded-full px-6 py-3.5 text-sm font-semibold"
            >
              Tạo mã QR
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
