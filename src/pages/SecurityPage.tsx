import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { BankingSecurityComposite } from '../components/CompositeArtwork';

export function SecurityPage() {
  return (
    <div className="bg-white py-14 lg:py-22">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-widest text-[#E8432E]">
              Kiến trúc dòng tiền
            </p>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-[#111318] sm:text-5xl lg:leading-[1.08]">
              Tiền không đi qua
              <span className="mt-1 block text-[#8A909E]">bất kỳ ví trung gian nào.</span>
            </h1>
            <p className="mt-5 text-sm leading-relaxed text-[#5C6270]">
              Mô hình thanh toán Account-to-Account (A2A) qua NAPAS 247 chuyển tiền thẳng từ ngân
              hàng người mua sang ngân hàng người bán.
            </p>
          </div>

          <div className="min-w-0 lg:col-span-7">
            <BankingSecurityComposite />
          </div>
        </div>

        {/* Clean Visual Direct A2A Flow using REAL Bank & NAPAS Logos */}
        <div className="mt-20 rounded-[36px] bg-[#F6F4EF] p-8 sm:p-12">
          <p className="font-mono text-xs uppercase tracking-widest text-[#8A909E]">
            Luồng thanh toán trực tiếp A2A
          </p>
          <div className="mt-8 grid items-center gap-6 md:grid-cols-5">
            <div className="flex flex-col items-start gap-3">
              <img src="/logos/banks/mb.png" alt="Ngân hàng người mua" className="h-9 w-auto object-contain" />
              <p className="text-sm font-bold text-[#111318]">Ngân hàng người mua</p>
              <p className="text-xs text-[#5C6270]">Quét mã VietQR trên ứng dụng ngân hàng.</p>
            </div>

            <div className="hidden justify-center md:flex">
              <ArrowRight className="h-6 w-6 text-[#E8432E]" />
            </div>

            <div className="flex flex-col items-start gap-3">
              <img src="/logos/napas247-official.svg" alt="NAPAS 247" className="h-6 w-auto" />
              <p className="text-sm font-bold text-[#111318]">Chuyển mạch NAPAS 247</p>
              <p className="text-xs text-[#5C6270]">Thanh toán liên ngân hàng trực tiếp 24/7.</p>
            </div>

            <div className="hidden justify-center md:flex">
              <ArrowRight className="h-6 w-6 text-[#E8432E]" />
            </div>

            <div className="flex flex-col items-start gap-3">
              <img src="/logos/banks/vcb.png" alt="Ngân hàng người bán" className="h-9 w-auto object-contain" />
              <p className="text-sm font-bold text-[#111318]">Tài khoản người bán</p>
              <p className="text-xs text-[#5C6270]">Tiền ghi có trực tiếp, không qua ví trung gian.</p>
            </div>
          </div>
        </div>

        {/* Three honest architectural principles — zero fake certifications */}
        <div className="mt-20 grid gap-10 md:grid-cols-3">
          <div>
            <span className="font-mono text-xs font-semibold text-[#E8432E]">01</span>
            <h2 className="mt-3 text-xl font-bold text-[#111318]">Không lưu giữ dòng tiền</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#5C6270]">
              Cơ chế VietQR A2A loại bỏ khâu trung gian cầm giữ tiền hộ — người bán làm chủ hoàn
              toàn dòng tiền ngay trong tài khoản ngân hàng của mình.
            </p>
          </div>

          <div>
            <span className="font-mono text-xs font-semibold text-[#E8432E]">02</span>
            <h2 className="mt-3 text-xl font-bold text-[#111318]">Xác thực HMAC-SHA256</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#5C6270]">
              Chuẩn mật mã học HMAC-SHA256 kèm so sánh constant-time giúp máy chủ đích xác minh
              nguồn gốc dữ liệu Webhook an toàn.
            </p>
            <Link
              to="/tai-lieu#spec-hmac"
              className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#111318] hover:text-[#E8432E]"
            >
              Xem mã nguồn xác thực <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div>
            <span className="font-mono text-xs font-semibold text-[#E8432E]">03</span>
            <h2 className="mt-3 text-xl font-bold text-[#111318]">Mã nguồn giao diện công khai</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#5C6270]">
              Toàn bộ mã nguồn trang giới thiệu KiPay được công khai trên GitHub để bất kỳ ai cũng
              có thể kiểm tra trực tiếp từng dòng code.
            </p>
            <a
              href="https://github.com/kiyogo/kipay"
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#111318] hover:text-[#E8432E]"
            >
              github.com/kiyogo/kipay <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
