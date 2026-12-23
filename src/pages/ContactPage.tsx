import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Send } from 'lucide-react';
import { RealPhoto } from '../components/RealPhoto';
import { SeoHead } from '../components/SeoHead';

export function ContactPage() {
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');

  const handleOpenGithubIssue = (e: FormEvent) => {
    e.preventDefault();
    const issueUrl = `https://github.com/kiyogo/kipay/issues/new?title=${encodeURIComponent(
      title.trim() || 'Góp ý cho trang giới thiệu KiPay',
    )}&body=${encodeURIComponent(message.trim())}`;
    window.open(issueUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="bg-white py-14 lg:py-22">
      <SeoHead
        title="Liên hệ & Góp ý"
        description="Gửi góp ý giao diện hoặc đề xuất kỹ thuật trực tiếp qua kho GitHub công khai của dự án KiPay."
        path="/lien-he"
        breadcrumbs={[
          { name: 'Trang chủ', path: '/' },
          { name: 'Liên hệ', path: '/lien-he' },
        ]}
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-12">
          <div className="relative min-w-0 pb-10 lg:col-span-6">
            <div className="overflow-hidden rounded-[36px] shadow-[0_32px_70px_-24px_rgba(17,19,24,0.22)]">
              <RealPhoto
                id="photo-studio-desk"
                alt="Không gian làm việc KiPay"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <div className="hidden w-56 overflow-hidden rounded-2xl shadow-2xl ring-4 ring-white sm:absolute sm:right-4 sm:bottom-0 sm:block">
              <RealPhoto
                id="photo-saigon-skyline"
                alt="Sài Gòn, Việt Nam"
                sizes="240px"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
          </div>

          <div className="min-w-0 lg:col-span-6 lg:pl-6">
            <p className="font-mono text-xs text-[#E8432E]">Liên hệ &amp; Góp ý</p>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-[#111318]">
              Trao đổi trực tiếp cùng dự án KiPay.
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#4F5664]">
              Kênh tiếp nhận chính thức đã xác minh của dự án hiện là GitHub Issues tại{' '}
              <a
                href="https://github.com/kiyogo/kipay"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-mono text-[#111318] underline decoration-[#E8432E] underline-offset-4"
              >
                github.com/kiyogo/kipay
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              . Biểu mẫu bên dưới mở thẳng trang tạo Issue trên GitHub (không giả lập gửi form).
            </p>

            <form onSubmit={handleOpenGithubIssue} className="mt-8 space-y-4">
              <div>
                <label htmlFor="contact-title" className="block text-xs font-semibold text-[#4F5664]">
                  Chủ đề
                </label>
                <input
                  id="contact-title"
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Ví dụ: Đề xuất bổ sung nội dung cho kipay.vn"
                  className="mt-2 w-full rounded-2xl bg-[#F6F4EF] px-5 py-3.5 text-sm text-[#111318] outline-none placeholder:text-[#6E7583] focus:ring-2 focus:ring-[#111318]/15"
                />
              </div>

              <div>
                <label htmlFor="contact-body" className="block text-xs font-semibold text-[#4F5664]">
                  Nội dung
                </label>
                <textarea
                  id="contact-body"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Mô tả ngắn gọn nhu cầu hoặc góp ý của bạn..."
                  className="mt-2 w-full rounded-2xl bg-[#F6F4EF] px-5 py-3.5 text-sm text-[#111318] outline-none placeholder:text-[#6E7583] focus:ring-2 focus:ring-[#111318]/15"
                />
              </div>

              <button
                type="submit"
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#111318] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#E8432E]"
              >
                <Send className="h-4 w-4" />
                Mở GitHub Issue gửi góp ý
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
