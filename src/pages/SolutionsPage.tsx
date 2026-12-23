import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import {
  DeveloperFlowComposite,
  SaigonCafeComposite,
  WarehouseCommerceComposite,
} from '../components/CompositeArtwork';

const SECTIONS = [
  { id: 'fb', num: '01', label: 'Quán cà phê & F&B' },
  { id: 'tmdt', num: '02', label: 'TMĐT & Kho vận' },
  { id: 'ban-le', num: '03', label: 'Cửa hàng bán lẻ' },
  { id: 'ky-thuat', num: '04', label: 'Phần mềm & Tự động hóa' },
];

export function SolutionsPage() {
  return (
    <div className="bg-white py-14 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-start gap-14 lg:grid-cols-12">
          {/* Sticky Editorial Left Column — breaks standard SaaS grid */}
          <div className="min-w-0 lg:sticky lg:top-28 lg:col-span-4">
            <img src="/logos/vietqr-official.svg" alt="VietQR" className="h-6 w-auto" />
            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-[#111318] sm:text-5xl lg:leading-[1.08]">
              Một dòng tiền.
              <span className="mt-1 block text-[#8A909E]">Nhiều bối cảnh bán hàng.</span>
            </h1>
            <p className="mt-5 text-sm leading-relaxed text-[#5C6270]">
              Mỗi điểm chạm thanh toán tại Việt Nam có nhịp vận hành khác nhau — tất cả dùng chung
              một chuẩn VietQR NAPAS 247.
            </p>

            <nav className="mt-10 hidden space-y-3 lg:block" aria-label="Mục giải pháp">
              {SECTIONS.map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  className="flex items-center gap-3 text-sm font-medium text-[#666D7B] transition-colors hover:text-[#111318]"
                >
                  <span className="font-mono text-xs text-[#E8432E]">{s.num}</span>
                  <span>{s.label}</span>
                </a>
              ))}
            </nav>

            <div className="mt-10">
              <Link
                to="/vietqr"
                className="inline-flex items-center gap-2 rounded-full bg-[#111318] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#E8432E]"
              >
                Thử tạo VietQR
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Scrolling Right Art-Directed Photo Composites */}
          <div className="min-w-0 space-y-24 lg:col-span-8">
            <article id="fb" className="scroll-mt-28">
              <SaigonCafeComposite />
              <div className="mt-6 max-w-xl">
                <span className="font-mono text-xs font-semibold text-[#E8432E]">01 · F&amp;B</span>
                <h2 className="mt-2 text-2xl font-extrabold text-[#111318] sm:text-3xl">
                  Quán cà phê &amp; Nhà hàng tại quầy
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#5C6270]">
                  Đặt mã VietQR kèm đúng số tiền từng đơn tại quầy thu ngân. Khách mở ứng dụng ngân
                  hàng quét nhanh, tiền đi thẳng vào tài khoản chủ quán.
                </p>
              </div>
            </article>

            <article id="tmdt" className="scroll-mt-28">
              <WarehouseCommerceComposite />
              <div className="mt-6 max-w-xl">
                <span className="font-mono text-xs font-semibold text-[#E8432E]">
                  02 · THƯƠNG MẠI ĐIỆN TỬ
                </span>
                <h2 className="mt-2 text-2xl font-extrabold text-[#111318] sm:text-3xl">
                  Website bán hàng &amp; Xử lý đơn kho vận
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#5C6270]">
                  Hiển thị mã QR chứa sẵn mã đơn hàng trên trang thanh toán WooCommerce, Shopify
                  hoặc website riêng để hạn chế nhập sai nội dung chuyển khoản.
                </p>
              </div>
            </article>

            <article id="ban-le" className="scroll-mt-28">
              <div className="grid items-end gap-6 sm:grid-cols-12">
                <div className="overflow-hidden rounded-[32px] shadow-xl sm:col-span-8">
                  <img
                    src="/images/photo-boutique.jpg"
                    alt="Cửa hàng thời trang bán lẻ"
                    className="aspect-[16/11] w-full object-cover"
                  />
                </div>
                <div className="overflow-hidden rounded-[26px] shadow-lg sm:col-span-4">
                  <img
                    src="/images/photo-cafe-warm.jpg"
                    alt="Khách hàng tại cửa hàng"
                    className="aspect-[4/5] w-full object-cover"
                  />
                </div>
              </div>
              <div className="mt-6 max-w-xl">
                <span className="font-mono text-xs font-semibold text-[#E8432E]">03 · BÁN LẺ</span>
                <h2 className="mt-2 text-2xl font-extrabold text-[#111318] sm:text-3xl">
                  Cửa hàng độc lập &amp; Chuỗi nhiều điểm bán
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#5C6270]">
                  Chuẩn hóa nội dung chuyển khoản theo từng chi nhánh và quầy thanh toán, dễ dàng
                  tổng hợp đối soát cuối ngày.
                </p>
              </div>
            </article>

            <article id="ky-thuat" className="scroll-mt-28">
              <DeveloperFlowComposite />
              <div className="mt-6 max-w-xl">
                <span className="font-mono text-xs font-semibold text-[#E8432E]">
                  04 · KỸ THUẬT &amp; TỰ ĐỘNG HÓA
                </span>
                <h2 className="mt-2 text-2xl font-extrabold text-[#111318] sm:text-3xl">
                  Phần mềm SaaS, Webhook &amp; Quy trình tự động
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#5C6270]">
                  Kết hợp URL ảnh VietQR chuẩn công khai với luồng xác thực chữ ký HMAC-SHA256 và
                  thông báo về Telegram, Discord hoặc n8n.
                </p>
                <div className="mt-5 flex flex-wrap gap-5">
                  <Link
                    to="/tich-hop"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#111318] hover:text-[#E8432E]"
                  >
                    Xem 19 công cụ tích hợp <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    to="/tai-lieu"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#5C6270] hover:text-[#111318]"
                  >
                    Đọc tài liệu kỹ thuật <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </div>
  );
}
