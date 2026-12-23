import { useState, type FormEvent } from 'react';
import { CheckCircle2, Send, X } from 'lucide-react';
import { KiPayLogo } from './KiPayLogo';

interface ConsultationModalProps {
  open: boolean;
  context: string;
  onClose: () => void;
}

export function ConsultationModal({ open, context, onClose }: ConsultationModalProps) {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [model, setModel] = useState('Website / TMĐT');
  const [submitted, setSubmitted] = useState(false);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setName('');
    setContact('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0C0F14]/70 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={handleResetAndClose}
    >
      <div
        className="relative w-full max-w-md rounded-3xl border border-[#E6E2D8] bg-[#FAF9F6] p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={handleResetAndClose}
          className="absolute top-5 right-5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#E6E2D8] bg-white text-[#4A5362] hover:text-[#0C0F14]"
          aria-label="Đóng hộp thoại"
        >
          <X className="h-4 w-4" />
        </button>

        <KiPayLogo size="sm" />

        {submitted ? (
          <div className="mt-6 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0EA66C]/15 text-[#0EA66C]">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h3 id="modal-title" className="mt-4 text-xl font-extrabold text-[#0C0F14]">
              Đã ghi nhận yêu cầu trải nghiệm!
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#525B69]">
              Cảm ơn <strong className="text-[#0C0F14]">{name || 'bạn'}</strong>. Đây là bản trang
              giới thiệu KiPay — đội ngũ sẽ sớm liên hệ qua{' '}
              <strong className="text-[#0C0F14]">{contact}</strong> để gửi tài khoản Sandbox &amp;
              tư vấn tích hợp cho mô hình <strong>{model}</strong>.
            </p>
            <button
              type="button"
              onClick={handleResetAndClose}
              className="mt-6 inline-flex w-full cursor-pointer items-center justify-center rounded-full bg-[#0C0F14] px-6 py-3 text-sm font-bold text-white hover:bg-[#FF542E]"
            >
              Quay lại trang giới thiệu
            </button>
          </div>
        ) : (
          <>
            <h3 id="modal-title" className="mt-5 text-2xl font-extrabold text-[#0C0F14]">
              Nhận tài khoản trải nghiệm KiPay
            </h3>
            <p className="mt-1.5 text-xs text-[#5C6472]">
              Mục đang quan tâm:{' '}
              <span className="font-semibold text-[#FF542E]">{context || 'Đăng ký miễn phí'}</span>
            </p>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#1E2430]">Họ và tên</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Nguyễn Văn A"
                  className="mt-1.5 w-full rounded-xl border border-[#DFDBD0] bg-white px-3.5 py-2.5 text-sm text-[#0C0F14] outline-none focus:border-[#0C0F14]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1E2430]">
                  Email hoặc Số điện thoại / Zalo
                </label>
                <input
                  type="text"
                  required
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="ban@doanhnghiep.vn hoặc 09xx..."
                  className="mt-1.5 w-full rounded-xl border border-[#DFDBD0] bg-white px-3.5 py-2.5 text-sm text-[#0C0F14] outline-none focus:border-[#0C0F14]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1E2430]">
                  Mô hình kinh doanh
                </label>
                <select
                  value={model}
                  onChange={(e) => setModel(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#DFDBD0] bg-white px-3.5 py-2.5 text-sm text-[#0C0F14] outline-none focus:border-[#0C0F14]"
                >
                  <option>Website / TMĐT</option>
                  <option>Phần mềm SaaS / AI / Hosting</option>
                  <option>Cửa hàng F&amp;B / Chuỗi POS</option>
                  <option>Doanh nghiệp / ERP / Hóa đơn VAT</option>
                </select>
              </div>

              <button
                type="submit"
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#0C0F14] px-6 py-3.5 text-sm font-bold text-white transition-all hover:bg-[#FF542E]"
              >
                <Send className="h-4 w-4" />
                Gửi yêu cầu trải nghiệm
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
