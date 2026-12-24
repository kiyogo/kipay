import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { RealPhoto } from '../components/RealPhoto';
import { DEMO_PLAYLISTS, DemoVideoSection } from '../components/DemoVideoPlayer';

const FLOW_STAGES = [
  {
    step: 'Bước một',
    title: 'Hiển thị mã VietQR chứa sẵn thông tin đơn hàng',
    body: 'Website hoặc màn hình quầy tạo ảnh VietQR theo chuẩn công khai img.vietqr.io với mã BIN ngân hàng, số tài khoản, số tiền và mã đơn hàng.',
    photo: 'art-studio-phone-vietqr' as const,
    alt: 'Tay cầm điện thoại hiển thị mã VietQR chuẩn ngân hàng',
  },
  {
    step: 'Bước hai',
    title: 'Khách hàng quét bằng ứng dụng ngân hàng quen thuộc',
    body: 'Người mua mở bất kỳ ứng dụng ngân hàng nào hỗ trợ VietQR, quét mã và kiểm tra sẵn tên người nhận, số tiền cùng nội dung chuyển khoản.',
    photo: 'photo-u-bakery-pos' as const,
    alt: 'Nhân viên quán cà phê và khách hàng thanh toán ngay tại quầy',
  },
  {
    step: 'Bước ba',
    title: 'Chuyển mạch trực tiếp qua NAPAS 247 về ngân hàng người bán',
    body: 'Tiền rời tài khoản người mua và ghi có trực tiếp vào tài khoản ngân hàng người bán mà không qua ví trung gian giữ tiền.',
    photo: 'art-v5-phone-brown' as const,
    alt: 'Màn hình xác nhận chuyển khoản trực tiếp NAPAS 247 trên KiPay',
  },
  {
    step: 'Bước bốn',
    title: 'Đối soát bằng mã đơn hàng và chữ ký mật mã học',
    body: 'Nội dung chuyển khoản chứa đúng mã đơn giúp đối chiếu rõ ràng; khi kết nối Webhook kỹ thuật, hệ thống xác thực bằng HMAC-SHA256.',
    photo: 'photo-accounting-desk' as const,
    alt: 'Không gian đối soát và kiểm tra số liệu thu chi',
  },
];

export function HowItWorksPage() {
  return (
    <div className="bg-white pb-24">
      <SeoHead
        title="Cách hoạt động của luồng thanh toán VietQR trực tiếp"
        description="Hiểu rõ luồng thanh toán trực tiếp Account-to-Account qua VietQR và NAPAS 247 trong bốn bước đơn giản."
        path="/cach-hoat-dong"
        breadcrumbs={[
          { name: 'Trang chủ', path: '/' },
          { name: 'Cách hoạt động', path: '/cach-hoat-dong' },
        ]}
      />

      <section className="mx-auto max-w-5xl px-5 pt-14 sm:px-8 lg:pt-24">
        <div className="flex items-center gap-4">
          <img src="/logos/vietqr-official.svg" alt="VietQR" width={82} height={26} className="h-6 w-auto" />
          <img src="/logos/napas247-official.svg" alt="NAPAS 247" width={78} height={16} className="h-3.5 w-auto" />
        </div>
        <h1 className="mt-6 max-w-3xl text-4xl font-extrabold tracking-tight text-[#111318] sm:text-5xl lg:leading-[1.08]">
          Từ lúc khách quét mã đến khi tiền về ngân hàng.
        </h1>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-[#4F5664]">
          Bốn chặng minh bạch của mô hình chuyển khoản trực tiếp theo chuẩn VietQR và NAPAS 247.
        </p>

        {/* Visual A2A Bank Logos Strip */}
        <div className="mt-10 flex flex-wrap items-center gap-5 rounded-[6px] border border-[#E2E8F0] bg-white px-6 py-5">
          <img src="/logos/banks/mb.png" alt="MB Bank" width={70} height={26} className="h-7 w-auto object-contain" />
          <ArrowRight className="h-4 w-4 text-[#E8432E]" />
          <img src="/logos/napas247-official.svg" alt="NAPAS 247" width={88} height={18} className="h-4 w-auto" />
          <ArrowRight className="h-4 w-4 text-[#E8432E]" />
          <img src="/logos/banks/vcb.png" alt="Vietcombank" width={76} height={26} className="h-7 w-auto object-contain" />
        </div>
      </section>

      {/* Editorial Storytelling Flow */}
      <section className="mx-auto mt-16 max-w-6xl space-y-20 px-5 sm:px-8 lg:mt-24">
        {FLOW_STAGES.map((stage, i) => (
          <div key={stage.step} className="grid items-center gap-10 lg:grid-cols-12">
            <div className={`min-w-0 lg:col-span-6 ${i % 2 === 1 ? 'lg:order-2' : ''}`}>
              <div className="overflow-hidden rounded-[6px]">
                <RealPhoto
                  id={stage.photo}
                  alt={stage.alt}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            </div>
            <div className={`min-w-0 lg:col-span-6 ${i % 2 === 1 ? 'lg:order-1 lg:pr-6' : 'lg:pl-6'}`}>
              <p className="font-mono text-xs text-[#E8432E]">{stage.step}</p>
              <h2 className="mt-3 text-2xl font-extrabold text-[#111318] sm:text-3xl">
                {stage.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4F5664] sm:text-base">
                {stage.body}
              </p>
            </div>
          </div>
        ))}
      </section>

      <DemoVideoSection videos={DEMO_PLAYLISTS.howItWorks} />

      {/* Direct Action */}
      <section className="mx-auto mt-20 max-w-5xl px-5 text-center sm:px-8">
        <Link
          to="/vietqr"
          className="inline-flex items-center gap-2 rounded-[6px] bg-[#111318] px-8 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#E8432E]"
        >
          Tự tạo thử một mã VietQR thật
          <ArrowRight className="h-4 w-4" />
        </Link>
      </section>
    </div>
  );
}
