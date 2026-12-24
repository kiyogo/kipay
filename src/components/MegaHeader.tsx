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
        heading: 'Thiết bị tại quầy',
        links: [
          { to: '/san-pham/loa-thong-bao', label: 'Loa thông báo', desc: 'Loa tích hợp mã QR đọc số tiền về' },
          { to: '/san-pham/may-pos', label: 'Máy POS', desc: 'Quẹt thẻ và hiện mã VietQR động' },
          { to: '/san-pham/phan-mem-pos', label: 'Máy POS để bàn', desc: 'Màn hình cảm ứng tại quầy thu ngân' },
          { to: '/san-pham/standee-qr', label: 'Màn hình và bảng mã QR', desc: 'Standee để bàn và màn hình phụ' },
          { to: '/san-pham/qr-tai-quay', label: 'Thanh toán QR tại quầy', desc: 'Quán cà phê, bán lẻ, lễ tân' },
        ],
      },
      {
        heading: 'Cổng thanh toán',
        links: [
          { to: '/san-pham/cong-thanh-toan', label: 'Cổng thanh toán', desc: 'VietQR, thẻ nội địa và quốc tế' },
          { to: '/san-pham/payment-link', label: 'Liên kết thanh toán', desc: 'Gửi link thu tiền qua Zalo, email' },
          { to: '/vietqr', label: 'VietQR Studio', desc: 'Tạo ảnh mã QR thật từ 78 ngân hàng' },
          { to: '/san-pham/qr-truc-tuyen', label: 'Thanh toán QR trực tuyến', desc: 'Nhúng mã QR vào trang đặt hàng' },
          { to: '/san-pham/chuyen-khoan-napas-247', label: 'Chuyển khoản NAPAS 247', desc: 'Tiền về thẳng tài khoản ngân hàng' },
        ],
      },
      {
        heading: 'Phần mềm và API',
        links: [
          { to: '/san-pham/phan-mem-ke-toan', label: 'Phần mềm kế toán', desc: 'Tự phân loại thu và đối soát' },
          { to: '/san-pham/hoa-don-dien-tu', label: 'Hóa đơn điện tử', desc: 'Chứng từ gắn liền mã giao dịch' },
          { to: '/san-pham/quan-ly-dong-tien', label: 'Quản lý dòng tiền', desc: 'Quy ước cú pháp rõ theo từng quầy' },
          { to: '/san-pham/webhook-doi-soat', label: 'Webhook thanh toán', desc: 'Xác thực chữ ký HMAC-SHA256' },
        ],
      },
    ],
    spotlight: {
      to: '/san-pham',
      title: 'Tổng quan 14 sản phẩm',
      sub: 'Thiết bị quầy, cổng thanh toán và phần mềm vận hành',
      photo: 'ui-cafe-qr',
      alt: 'Giao diện tạo mã VietQR KiPay',
    },
  },
  {
    key: 'solutions',
    label: 'Giải pháp',
    columns: [
      {
        heading: 'fnb',
        links: [
          { to: '/giai-phap/quan-ca-phe', label: 'Quán cà phê' },
          { to: '/giai-phap/nha-hang', label: 'Nhà hàng và quán ăn' },
          { to: '/giai-phap/tiem-banh-do-uong', label: 'Tiệm bánh và trà sữa' },
          { to: '/giai-phap/khach-san-homestay', label: 'Khách sạn và lưu trú' },
        ],
      },
      {
        heading: 'retail',
        links: [
          { to: '/giai-phap/cua-hang-ban-le', label: 'Cửa hàng bán lẻ' },
          { to: '/giai-phap/sieu-thi-mini', label: 'Siêu thị mini' },
          { to: '/giai-phap/thoi-trang', label: 'Cửa hàng thời trang' },
          { to: '/giai-phap/ho-kinh-doanh', label: 'Hộ kinh doanh' },
        ],
      },
      {
        heading: 'services',
        links: [
          { to: '/giai-phap/spa-lam-dep', label: 'Spa và làm đẹp' },
          { to: '/giai-phap/phong-kham-nha-thuoc', label: 'Phòng khám và nhà thuốc' },
          { to: '/giai-phap/giao-duc-dao-tao', label: 'Giáo dục và đào tạo' },
          { to: '/giai-phap/logistics-van-tai', label: 'Giao nhận và vận tải' },
        ],
      },
      {
        heading: 'digital',
        links: [
          { to: '/giai-phap/thuong-mai-dien-tu', label: 'Bán hàng trực tuyến' },
          { to: '/giai-phap/dich-vu-truc-tuyen', label: 'Dịch vụ trực tuyến' },
          { to: '/giai-phap/chuoi-cua-hang', label: 'Chuỗi cửa hàng' },
          { to: '/giai-phap/phan-mem-saas', label: 'Phần mềm và dịch vụ số' },
        ],
      },
    ],
    spotlight: {
      to: '/giai-phap',
      title: 'Xem toàn bộ giải pháp',
      sub: '16 bối cảnh kinh doanh thực tế tại Việt Nam',
      photo: 'photo-u-classroom',
      alt: 'Các mô hình ứng dụng thanh toán tại Việt Nam',
    },
  },
  {
    key: 'integrations',
    label: 'Tích hợp',
    columns: [
      {
        heading: 'Ngân hàng',
        links: [
          { to: '/ngan-hang', label: 'Danh bạ 78 ngân hàng', desc: 'Logo chính thức, mã BIN' },
          { to: '/tich-hop', label: 'Tổng quan 19 công cụ', desc: 'Tất cả nền tảng kết nối chuẩn mở' },
        ],
      },
      {
        heading: 'Theo nhóm công cụ',
        links: [
          { to: '/tich-hop/thuong-mai-dien-tu', label: 'WooCommerce, Shopify, WordPress' },
          { to: '/tich-hop/thong-bao-tu-dong', label: 'Telegram, Discord, Sheets, n8n' },
          { to: '/tich-hop/cong-nghe-backend', label: 'Node.js, PHP, Laravel, Python, Go' },
        ],
      },
    ],
    spotlight: {
      to: '/ngan-hang',
      title: 'Danh bạ 78 ngân hàng',
      sub: 'Tra cứu mã BIN và mở nhanh mã VietQR từng ngân hàng.',
      photo: 'photo-u-code-screen',
      alt: 'Kết nối kỹ thuật danh bạ 78 ngân hàng',
    },
  },
  {
    key: 'resources',
    label: 'Tài nguyên',
    columns: [
      {
        heading: 'Dành cho nhà phát triển',
        links: [
          { to: '/tai-lieu', label: 'Tài liệu kỹ thuật', desc: 'Chuẩn URL img.vietqr.io' },
          { to: '/tai-lieu/ma-bin-ngan-hang', label: 'Tra cứu mã BIN' },
          { to: '/tai-lieu/kiem-tra-chu-ky-webhook', label: 'Xác thực chữ ký HMAC-SHA256' },
        ],
      },
      {
        heading: 'Kiến thức',
        links: [
          { to: '/cach-hoat-dong', label: 'Cách hoạt động' },
          { to: '/kien-thuc', label: 'Kiến thức thanh toán' },
          { to: '/hoi-dap', label: 'Câu hỏi thường gặp' },
          { to: '/bao-mat', label: 'An toàn' },
        ],
      },
    ],
    spotlight: {
      to: '/ve-kipay',
      title: 'Minh bạch dữ liệu',
      sub: 'Mọi logo, hình ảnh và số liệu đều có nguồn kiểm chứng.',
      photo: 'art-hero-iphone-vietqr',
      alt: 'Tay cầm điện thoại hiển thị mã VietQR KiPay',
    },
  },
];

export function MegaHeader() {
  const [activeMenu, setActiveMenu] = useState<MenuKey>(null);
  const [renderedIndex, setRenderedIndex] = useState(0);
  const [shouldSlide, setShouldSlide] = useState(false);
  const [panelHeight, setPanelHeight] = useState<number | undefined>(undefined);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileGroup, setMobileGroup] = useState<MenuKey>('product');
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const panelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const closeTimerRef = useRef<number | null>(null);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setActiveMenu(null);
    setMobileOpen(false);
  }, [pathname]);

  // Escape, outside click accessibility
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

  // Measure active slide height so dropdown morphs height continuously on switch
  useEffect(() => {
    const measure = () => {
      const el = panelRefs.current[renderedIndex];
      if (el) setPanelHeight(el.offsetHeight);
    };
    measure();
    window.addEventListener('resize', measure, { passive: true });
    return () => window.removeEventListener('resize', measure);
  }, [renderedIndex, activeMenu]);

  const openMenu = (key: Exclude<MenuKey, null>) => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    const nextIdx = MEGA_MENUS.findIndex((m) => m.key === key);
    if (nextIdx === -1) return;
    setShouldSlide(activeMenu !== null && activeMenu !== key);
    setRenderedIndex(nextIdx);
    setActiveMenu(key);
  };

  const toggleMenu = (key: Exclude<MenuKey, null>) => {
    if (activeMenu === key) {
      setActiveMenu(null);
      return;
    }
    openMenu(key);
  };

  const scheduleClose = () => {
    closeTimerRef.current = window.setTimeout(() => setActiveMenu(null), 180);
  };

  const isDesktopOpen = activeMenu !== null;
  const menuOpen = Boolean(activeMenu || mobileOpen);

  return (
    <header
      ref={headerRef}
      onMouseLeave={scheduleClose}
      style={menuOpen ? { boxShadow: 'none', transition: 'none', backgroundColor: '#FFFFFF' } : { backgroundColor: '#FFFFFF' }}
      className={`sticky top-0 z-50 bg-[#FFFFFF] ${
        menuOpen
          ? 'shadow-none'
          : scrolled
            ? 'transition-shadow duration-300 shadow-[0_10px_28px_-6px_rgba(0,0,0,0.14)]'
            : 'transition-shadow duration-300 shadow-none'
      }`}
    >
      {/* WCAG 2.2 AA skip link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-[6px] focus:bg-[#0B1F3A] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white"
      >
        Bỏ qua tới nội dung chính
      </a>

      <div className="mx-auto flex h-14 max-w-[1380px] items-center justify-between gap-4 px-5 sm:px-8">
        <a href="/" aria-label="KiPay Trang chủ" className="cursor-pointer">
          <KiPayLogo size="sm" />
        </a>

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
                onClick={() => toggleMenu(item.key)}
                className={`inline-flex cursor-pointer items-center gap-1 whitespace-nowrap py-1.5 text-[13.5px] font-medium ${
                  isOpen ? 'text-[#1456C6]' : 'text-[#3A271D]'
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
              `whitespace-nowrap py-1.5 text-[13.5px] font-medium ${
                isActive ? 'font-semibold text-[#1456C6]' : 'text-[#3A271D]'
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
            className="inline-flex h-8 w-8 items-center justify-center rounded-[6px] text-[#3A271D] transition-colors hover:bg-black/[0.06]"
          >
            <Search className="h-4 w-4" />
          </Link>
          <Link
            to="/vietqr"
            className="kipay-btn kipay-btn-blue whitespace-nowrap rounded-[6px] px-4 py-1.5 text-xs font-semibold"
          >
            Tạo mã QR
          </Link>
        </div>

        {/* Mobile triggers */}
        <div className="flex items-center gap-2 lg:hidden">
          <Link
            to="/tim-kiem"
            aria-label="Tìm kiếm"
            className="inline-flex h-9 w-9 items-center justify-center rounded-[6px] bg-black/[0.05] text-[#0B1F3A]"
          >
            <Search className="h-4 w-4" />
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Đóng menu' : 'Mở menu'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-[6px] bg-black/[0.05] text-[#0B1F3A]"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Desktop Mega Menu Panel — persistent wrapper with continuous left/right sliding track */}
      <div
        aria-hidden={!isDesktopOpen}
        onMouseEnter={() => {
          if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
        }}
        className={`absolute inset-x-0 top-full -mt-px z-50 hidden overflow-hidden bg-[#FFFFFF] shadow-[0_24px_48px_-14px_rgba(0,0,0,0.16)] transition-[opacity,transform,visibility] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] before:pointer-events-none before:absolute before:inset-x-0 before:-top-1 before:z-10 before:h-2 before:bg-[#FFFFFF] lg:block ${
          isDesktopOpen
            ? 'pointer-events-auto visible translate-y-0 opacity-100'
            : 'pointer-events-none invisible -translate-y-2 opacity-0'
        }`}
      >
        <div
          className="overflow-hidden"
          style={{
            height: panelHeight ? `${panelHeight}px` : 'auto',
            transition: shouldSlide ? 'height 380ms cubic-bezier(0.22, 1, 0.36, 1)' : 'none',
          }}
        >
          <div
            className="flex items-start will-change-transform"
            style={{
              width: `${MEGA_MENUS.length * 100}%`,
              transform: `translate3d(-${(renderedIndex * 100) / MEGA_MENUS.length}%, 0, 0)`,
              transition: shouldSlide
                ? 'transform 460ms cubic-bezier(0.22, 1, 0.36, 1)'
                : 'none',
            }}
          >
            {MEGA_MENUS.map((mega, idx) => {
              const isSlideActive = idx === renderedIndex;
              return (
                <div
                  key={mega.key}
                  ref={(el) => {
                    panelRefs.current[idx] = el;
                  }}
                  aria-hidden={!isSlideActive}
                  style={{
                    width: `${100 / MEGA_MENUS.length}%`,
                    opacity: isSlideActive ? 1 : 0.25,
                    transition: 'opacity 340ms cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                >
                  <div className="mx-auto grid max-w-[1380px] grid-cols-12 gap-8 px-8 py-10">
                    <div
                      className={
                        mega.columns.length === 4
                          ? 'col-span-9 grid grid-cols-4 gap-6'
                          : mega.columns.length === 3
                            ? 'col-span-9 grid grid-cols-3 gap-7'
                            : 'col-span-8 grid grid-cols-2 gap-10'
                      }
                    >
                      {mega.columns.map((col) => (
                        <div key={col.heading}>
                          <ul className="space-y-3.5">
                            {col.links.map((link) => (
                              <li key={link.to}>
                                <Link
                                  to={link.to}
                                  tabIndex={isDesktopOpen && isSlideActive ? undefined : -1}
                                  className="group block py-0.5"
                                >
                                  <span className="text-sm font-semibold text-[#0B1F3A] transition-colors">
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
                    <div className={mega.columns.length >= 3 ? 'col-span-3' : 'col-span-4'}>
                      <Link
                        to={mega.spotlight.to}
                        tabIndex={isDesktopOpen && isSlideActive ? undefined : -1}
                        className="group block overflow-hidden rounded-[6px] bg-white"
                      >
                        <div className="overflow-hidden">
                          <RealPhoto
                            id={mega.spotlight.photo}
                            alt={mega.spotlight.alt}
                            sizes="360px"
                            className="aspect-[16/10] w-full object-cover"
                          />
                        </div>
                        <div className="p-5">
                          <div className="flex items-center justify-between gap-2">
                            <p className="text-sm font-bold text-[#0B1F3A] transition-colors">
                              {mega.spotlight.title}
                            </p>
                            <ArrowRight className="h-4 w-4 text-[#6E7583] transition-colors" />
                          </div>
                          <p className="mt-1 text-xs text-[#4F5664]">{mega.spotlight.sub}</p>
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Mobile Hierarchical Drawer — ABSOLUTE overlay so opening NEVER pushes page down! */}
      {mobileOpen && (
        <div className="animate-menu-in absolute inset-x-0 top-full z-50 max-h-[calc(100vh-3.5rem)] overflow-y-auto bg-white px-5 pt-2 pb-8 shadow-[0_20px_48px_-10px_rgba(0,0,0,0.18)] lg:hidden">
          <div className="space-y-2">
            {MEGA_MENUS.map((group) => {
              const expanded = mobileGroup === group.key;
              return (
                <div key={group.key} className="rounded-[6px] bg-[#F7F9FC]">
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
                            <div className="flex flex-col gap-2">
                              {col.links.map((link) => (
                                <Link
                                  key={link.to}
                                  to={link.to}
                                  className="py-1 text-sm font-medium text-[#2A303C]"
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
                Về KiPay
              </Link>
              <Link to="/nhan-dien-thuong-hieu" className="px-4 py-2.5 text-sm font-medium text-[#4F5664]">
                Nhận diện thương hiệu
              </Link>
              <Link to="/lien-he" className="px-4 py-2.5 text-sm font-medium text-[#4F5664]">
                Liên hệ
              </Link>
            </div>

            <Link
              to="/vietqr"
              className="kipay-btn kipay-btn-blue mt-4 inline-flex w-full justify-center rounded-[6px] px-6 py-3.5 text-sm font-semibold"
            >
              Tạo mã QR
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
