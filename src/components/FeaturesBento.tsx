import {
  ArrowRight,
  Bell,
  FileSpreadsheet,
  GitBranch,
  Layers,
  QrCode,
  Radio,
  ShieldCheck,
  Store,
} from 'lucide-react';

const STEPS = [
  {
    num: '01',
    title: 'Liên kết tài khoản ngân hàng',
    desc: 'Kết nối tài khoản cá nhân, HKD hoặc doanh nghiệp qua Open Banking chỉ-đọc trong 2 phút.',
  },
  {
    num: '02',
    title: 'Tạo mã VietQR động theo đơn',
    desc: 'Nhúng Plugin có sẵn hoặc gọi 1 API tạo QR chứa sẵn số tiền & mã giao dịch không thể sửa nhầm.',
  },
  {
    num: '03',
    title: 'Khách quét & Tiền về ngay',
    desc: 'Khách dùng bất kỳ app ngân hàng/ví nào tại VN quét mã. Tiền chảy thẳng về ngân hàng của bạn.',
  },
  {
    num: '04',
    title: 'Webhook khớp đơn & Báo loa',
    desc: 'KiPay bắn Webhook ký số trong < 3s, tự duyệt đơn, báo Telegram/Loa và xuất hóa đơn VAT.',
  },
];

export function FeaturesBento() {
  return (
    <section id="tinh-nang" className="border-b border-[#E6E2D8] bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-[#FF542E]">
            <Layers className="h-3.5 w-3.5" />
            HỆ SINH THÁI TỰ ĐỘNG HÓA
          </div>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0C0F14] sm:text-4xl lg:text-[42px] lg:leading-[1.12]">
            Một nền tảng duy nhất.{' '}
            <span className="text-[#667080]">Trọn bộ công cụ vận hành dòng tiền.</span>
          </h2>
          <p className="mt-4 text-base text-[#525B69]">
            Thiết kế riêng cho thói quen chuyển khoản VietQR tại Việt Nam, kết hợp độ chuẩn xác kỹ
            thuật của các hạ tầng thanh toán quốc tế.
          </p>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="mt-12 grid gap-5 lg:grid-cols-12">
          {/* Card 1: Smart VietQR Parsing (7 cols) */}
          <div className="flex flex-col justify-between rounded-3xl border border-[#E6E2D8] bg-[#FAF9F6] p-6 sm:p-8 lg:col-span-7">
            <div>
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0C0F14] text-white">
                <QrCode className="h-5 w-5" />
              </div>
              <h3 className="mt-5 text-xl font-bold text-[#0C0F14] sm:text-2xl">
                VietQR động &amp; Bộ bóc tách mã đơn thông minh
              </h3>
              <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[#525B69]">
                Tự động khóa cứng số tiền và nội dung chuyển khoản khi khách quét mã. Kể cả khi khách
                nhập tay kèm chữ thừa hoặc thiếu dấu, engine nhận diện cú pháp của KiPay vẫn đối chiếu
                chính xác.
              </p>
            </div>

            {/* Interactive-looking Smart Parsing Visual */}
            <div className="mt-7 rounded-2xl border border-[#E6E2D8] bg-white p-4 shadow-2xs">
              <div className="flex items-center justify-between text-[11px] font-mono text-[#6B7482]">
                <span>NỘI DUNG TỪ NGÂN HÀNG</span>
                <span className="rounded-full bg-[#0EA66C]/12 px-2 py-0.5 font-semibold text-[#0EA66C]">
                  REGEX MATCH · 99.98%
                </span>
              </div>
              <div className="mt-2.5 rounded-xl bg-[#FAF9F6] px-3.5 py-2.5 font-mono text-xs text-[#4A5362]">
                MBVCB.992104.CHUYEN KHOAN{' '}
                <span className="rounded bg-[#FF542E]/15 px-1.5 py-0.5 font-bold text-[#E03E1A]">
                  KP8842
                </span>{' '}
                ANH SON MUA HANG.CT TU 0123456
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs">
                <div className="rounded-xl border border-[#EFECE4] bg-[#FAF9F6] py-2">
                  <div className="font-mono text-[10px] text-[#6B7482]">MÃ ĐƠN</div>
                  <div className="mt-0.5 font-mono font-bold text-[#0C0F14]">KP8842</div>
                </div>
                <div className="rounded-xl border border-[#EFECE4] bg-[#FAF9F6] py-2">
                  <div className="font-mono text-[10px] text-[#6B7482]">SỐ TIỀN</div>
                  <div className="mt-0.5 font-mono font-bold text-[#0EA66C]">+1.250.000 ₫</div>
                </div>
                <div className="rounded-xl border border-[#EFECE4] bg-[#FAF9F6] py-2">
                  <div className="font-mono text-[10px] text-[#6B7482]">TRẠNG THÁI</div>
                  <div className="mt-0.5 font-bold text-[#0C0F14]">Khớp tự động</div>
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: Smart Failover & Signed Webhook (5 cols, Obsidian contrast) */}
          <div className="flex flex-col justify-between rounded-3xl bg-[#0C0F14] p-6 text-[#FAF9F6] sm:p-8 lg:col-span-5">
            <div>
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FF542E] text-white">
                <GitBranch className="h-5 w-5" />
              </div>
              <h3 className="mt-5 text-xl font-bold text-white sm:text-2xl">
                Định tuyến dự phòng &amp; Webhook ký số
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#9BA3B2]">
                Tự động chuyển kênh đọc biến động nếu cổng ngân hàng chậm cục bộ. Mỗi Webhook đều
                đính chữ ký <span className="font-mono text-white">HMAC-SHA256</span> và tự động gửi
                lại khi server của bạn đang bảo trì.
              </p>
            </div>

            {/* Xendit/Pay2S inspired Routing + Signature Diagram */}
            <div className="mt-7 space-y-2.5 rounded-2xl border border-white/10 bg-white/[0.04] p-4 font-mono text-xs">
              <div className="flex items-center justify-between rounded-xl border border-[#0EA66C]/30 bg-[#0EA66C]/10 px-3 py-2">
                <span className="flex items-center gap-2 text-white">
                  <span className="h-2 w-2 rounded-full bg-[#34D399]" />
                  Route A · Open API
                </span>
                <span className="text-[#34D399]">1.2s · Active</span>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-[#9BA3B2]">
                <span className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#FF542E]" />
                  Route B · Auto-Failover
                </span>
                <span>Standby</span>
              </div>
              <div className="flex items-center justify-between pt-1 text-[11px] text-[#9BA3B2]">
                <span className="inline-flex items-center gap-1.5 text-white">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#FF542E]" />
                  X-KiPay-Signature
                </span>
                <span>Retry 5x · 0 mất đơn</span>
              </div>
            </div>
          </div>

          {/* Card 3: Multi-channel Alerts & Soundbox (4 cols) */}
          <div className="flex flex-col justify-between rounded-3xl border border-[#E6E2D8] bg-[#FAF9F6] p-6 sm:p-7 lg:col-span-4">
            <div>
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[#E6E2D8] bg-white text-[#0C0F14]">
                <Radio className="h-5 w-5 text-[#FF542E]" />
              </div>
              <h3 className="mt-5 text-lg font-bold text-[#0C0F14]">
                Báo biến động đa kênh &amp; Loa Ting-Ting
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#525B69]">
                Tiền vào là báo tức thì tới đúng nhóm Telegram, Zalo OA, Lark, Discord và phát giọng
                đọc số tiền qua Loa quầy thu ngân.
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              {['Telegram', 'Zalo Bot', 'Loa Quầy', 'Lark', 'Discord', 'App Mobile'].map((ch) => (
                <span
                  key={ch}
                  className="inline-flex items-center gap-1 rounded-full border border-[#E6E2D8] bg-white px-3 py-1 text-xs font-semibold text-[#1E2430]"
                >
                  <Bell className="h-3 w-3 text-[#0EA66C]" />
                  {ch}
                </span>
              ))}
            </div>
          </div>

          {/* Card 4: Virtual Account & Multi-branch Permissions (4 cols) */}
          <div className="flex flex-col justify-between rounded-3xl border border-[#E6E2D8] bg-[#FAF9F6] p-6 sm:p-7 lg:col-span-4">
            <div>
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[#E6E2D8] bg-white text-[#0C0F14]">
                <Store className="h-5 w-5 text-[#0C0F14]" />
              </div>
              <h3 className="mt-5 text-lg font-bold text-[#0C0F14]">
                Tài khoản định danh (VA) &amp; Phân quyền quầy
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#525B69]">
                Cấp mã định danh riêng cho từng chi nhánh, đại lý hoặc nhân viên thu ngân — kiểm tra
                tiền vào tức thì mà tuyệt đối không lộ số dư tài khoản chính.
              </p>
            </div>
            <div className="mt-6 rounded-2xl border border-[#E6E2D8] bg-white p-3.5 text-xs">
              <div className="flex items-center justify-between py-1">
                <span className="font-semibold text-[#0C0F14]">Chi nhánh Quận 1</span>
                <span className="font-mono text-[#0EA66C]">VA · 128 giao dịch</span>
              </div>
              <div className="mt-1 flex items-center justify-between border-t border-[#F2EFE9] pt-2">
                <span className="font-semibold text-[#0C0F14]">Chi nhánh Cầu Giấy</span>
                <span className="font-mono text-[#0EA66C]">VA · 94 giao dịch</span>
              </div>
            </div>
          </div>

          {/* Card 5: Automated E-Invoice (4 cols) */}
          <div className="flex flex-col justify-between rounded-3xl border border-[#E6E2D8] bg-[#FAF9F6] p-6 sm:p-7 lg:col-span-4">
            <div>
              <div className="flex items-center justify-between">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[#E6E2D8] bg-white text-[#0C0F14]">
                  <FileSpreadsheet className="h-5 w-5 text-[#0EA66C]" />
                </div>
                <span className="rounded-full bg-[#FF542E]/12 px-2.5 py-1 font-mono text-[11px] font-bold uppercase text-[#E03E1A]">
                  MỚI
                </span>
              </div>
              <h3 className="mt-5 text-lg font-bold text-[#0C0F14]">
                Xuất hóa đơn VAT &amp; Đối soát kế toán
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#525B69]">
                Tự động khởi tạo hóa đơn điện tử chuẩn Nghị định 123 ngay khi khách thanh toán xong và
                đồng bộ sao kê sang Google Sheets / phần mềm kế toán.
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              {['MISA meInvoice', 'Viettel S-Invoice', 'FPT.eInvoice', 'Google Sheets'].map((inv) => (
                <span
                  key={inv}
                  className="rounded-lg border border-[#E6E2D8] bg-white px-2.5 py-1 font-mono text-[11px] font-semibold text-[#3F4756]"
                >
                  {inv}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* 4-Step Quickstart Pipeline */}
        <div className="mt-16 rounded-3xl border border-[#E6E2D8] bg-[#FAF9F6] p-6 sm:p-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#FF542E]">
                QUY TRÌNH 4 BƯỚC
              </span>
              <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0C0F14] sm:text-3xl">
                Từ đăng ký đến tự động nhận tiền trong 5 phút
              </h3>
            </div>
            <a
              href="#demo-truc-tiep"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0C0F14] hover:text-[#FF542E] transition-colors"
            >
              Chạy thử mô phỏng ngay <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step) => (
              <div
                key={step.num}
                className="relative rounded-2xl border border-[#E6E2D8] bg-white p-5 transition-all hover:border-[#0C0F14]/30"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#0C0F14] font-mono text-xs font-bold text-white">
                    {step.num}
                  </span>
                  <ArrowRight className="hidden h-4 w-4 text-[#C2BDB2] lg:block" />
                </div>
                <h4 className="mt-4 text-base font-bold text-[#0C0F14]">{step.title}</h4>
                <p className="mt-2 text-xs leading-relaxed text-[#5C6472]">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
