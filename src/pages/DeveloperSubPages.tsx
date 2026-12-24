import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, Copy, ExternalLink } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { FEATURED_BANKS, REAL_BANKS_META } from '../data/realEcosystem';

export function BinReferencePage() {
  const [filter, setFilter] = useState('');
  const rows = FEATURED_BANKS.filter((b) => {
    const q = filter.trim().toLowerCase();
    if (!q) return true;
    return (
      b.shortName.toLowerCase().includes(q) ||
      b.code.toLowerCase().includes(q) ||
      b.bin.includes(q) ||
      (b.swiftCode ?? '').toLowerCase().includes(q)
    );
  });

  return (
    <div className="bg-white py-12 lg:py-20">
      <SeoHead
        title="Bảng tra cứu mã BIN & SWIFT ngân hàng Việt Nam"
        description="Tham chiếu nhanh mã BIN 6 chữ số NAPAS và mã SWIFT của các ngân hàng phổ biến tại Việt Nam theo api.vietqr.io/v2/banks."
        path="/tai-lieu/ma-bin-ngan-hang"
        breadcrumbs={[
          { name: 'Trang chủ', path: '/' },
          { name: 'Tài liệu', path: '/tai-lieu' },
          { name: 'Mã BIN & SWIFT', path: '/tai-lieu/ma-bin-ngan-hang' },
        ]}
      />

      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <Link
          to="/tai-lieu"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4F5664] hover:text-[#111318]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Quay lại Tài liệu kỹ thuật
        </Link>

        <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-[#111318] sm:text-4xl">
          Bảng mã BIN &amp; SWIFT ngân hàng phổ biến.
        </h1>
        <p className="mt-3 text-sm text-[#4F5664]">
          Trích từ danh bạ công khai{' '}
          <a
            href={REAL_BANKS_META.source}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 font-mono text-[#111318] underline decoration-[#E8432E] underline-offset-4"
          >
            api.vietqr.io/v2/banks <ExternalLink className="h-3 w-3" />
          </a>{' '}
          ({REAL_BANKS_META.totalInRegistry} tổ chức).
        </p>

        <input
          type="text"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          placeholder="Lọc theo tên ngân hàng, BIN hoặc SWIFT..."
          className="mt-8 w-full max-w-sm rounded-[6px] bg-[#F6F4EF] px-5 py-3 text-sm text-[#111318] outline-none focus:ring-2 focus:ring-[#111318]/15"
        />

        <div className="mt-8 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="font-mono text-xs text-[#6E7583]">
                <th className="py-3 pr-4">Ngân hàng</th>
                <th className="py-3 pr-4">Mã</th>
                <th className="py-3 pr-4">BIN (6 số)</th>
                <th className="py-3 pr-4">SWIFT</th>
                <th className="py-3 text-right">Thử QR</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F1EFE9]">
              {rows.map((b) => (
                <tr key={b.code} className="hover:bg-[#FAF9F6]">
                  <td className="py-3.5 pr-4">
                    <Link
                      to={`/ngan-hang/${b.code.toLowerCase()}`}
                      className="inline-flex items-center gap-3 font-semibold text-[#111318] hover:text-[#E8432E]"
                    >
                      <img src={b.logoPath} alt={b.shortName} width={60} height={22} className="h-5 w-auto object-contain" />
                      <span>{b.shortName}</span>
                    </Link>
                  </td>
                  <td className="py-3.5 pr-4 font-mono text-xs text-[#4F5664]">{b.code}</td>
                  <td className="py-3.5 pr-4 font-mono text-xs font-bold text-[#111318]">{b.bin}</td>
                  <td className="py-3.5 pr-4 font-mono text-xs text-[#4F5664]">{b.swiftCode || '—'}</td>
                  <td className="py-3.5 text-right">
                    <Link
                      to={`/vietqr?bank=${b.code}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#E8432E] hover:underline"
                    >
                      Tạo QR <ArrowRight className="h-3 w-3" />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export function WebhookSecurityGuidePage() {
  const [copied, setCopied] = useState(false);

  const sample = `import crypto from 'node:crypto';
import express from 'express';

const app = express();

// 1. Giữ nguyên rawBody dưới dạng Buffer trước khi parse JSON
app.post('/webhooks/payment', express.raw({ type: 'application/json' }), (req, res) => {
  const signature = String(req.headers['x-signature'] || '');
  const expected = crypto
    .createHmac('sha256', process.env.WEBHOOK_SECRET!)
    .update(req.body)
    .digest('hex');

  const sigBuf = Buffer.from(signature, 'utf8');
  const expBuf = Buffer.from(expected, 'utf8');
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return res.status(401).json({ error: 'Invalid signature' });
  }

  // 2. Xử lý idempotent dựa trên referenceId duy nhất của giao dịch
  const payload = JSON.parse(req.body.toString('utf8'));
  return res.status(200).json({ received: true, id: payload.referenceId });
});`;

  return (
    <div className="bg-white py-12 lg:py-20">
      <SeoHead
        title="Hướng dẫn xác thực chữ ký Webhook HMAC-SHA256"
        description="Quy chuẩn xác thực raw body bằng HMAC-SHA256, constant-time compare và chống trùng lặp idempotency cho Webhook."
        path="/tai-lieu/kiem-tra-chu-ky-webhook"
        breadcrumbs={[
          { name: 'Trang chủ', path: '/' },
          { name: 'Tài liệu', path: '/tai-lieu' },
          { name: 'Xác thực chữ ký Webhook', path: '/tai-lieu/kiem-tra-chu-ky-webhook' },
        ]}
      />

      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <Link
          to="/tai-lieu"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4F5664] hover:text-[#111318]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Quay lại Tài liệu kỹ thuật
        </Link>

        <p className="mt-6 font-mono text-xs text-[#E8432E]">RFC 2104 · HMAC-SHA256</p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#111318] sm:text-4xl">
          Kiểm tra chữ ký Webhook an toàn trên máy chủ.
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-[#4F5664] sm:text-base">
          Ba quy tắc cốt lõi giúp endpoint tiếp nhận thông báo chuyển khoản chống giả mạo và tránh
          cộng tiền trùng lặp: băm trên raw body, so sánh thời gian hằng số và khóa idempotency.
        </p>

        <div className="mt-8 overflow-hidden rounded-[6px] bg-[#111318] p-6 text-[#F3F4F6]">
          <div className="flex items-center justify-between pb-3 font-mono text-xs text-[#949AA7]">
            <span>express-webhook-hmac.ts</span>
            <button
              type="button"
              onClick={() => {
                navigator.clipboard?.writeText(sample).catch(() => {});
                setCopied(true);
                window.setTimeout(() => setCopied(false), 1500);
              }}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-[6px] bg-white/10 px-3 py-1 text-white hover:bg-white/20"
            >
              {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
              {copied ? 'Đã chép' : 'Copy'}
            </button>
          </div>
          <pre className="no-scrollbar overflow-x-auto font-mono text-xs leading-6">
            <code>{sample}</code>
          </pre>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          <div className="rounded-[6px] bg-[#F6F4EF] p-6">
            <h2 className="text-base font-bold text-[#111318]">Raw Buffer gốc</h2>
            <p className="mt-2 text-xs leading-relaxed text-[#4F5664]">
              Không giải mã JSON rồi stringify lại trước khi băm HMAC để tránh sai lệch byte.
            </p>
          </div>
          <div className="rounded-[6px] bg-[#F6F4EF] p-6">
            <h2 className="text-base font-bold text-[#111318]">Constant-time</h2>
            <p className="mt-2 text-xs leading-relaxed text-[#4F5664]">
              Dùng timingSafeEqual / hash_equals / compare_digest để loại bỏ rủi ro timing attack.
            </p>
          </div>
          <div className="rounded-[6px] bg-[#F6F4EF] p-6">
            <h2 className="text-base font-bold text-[#111318]">Idempotency Key</h2>
            <p className="mt-2 text-xs leading-relaxed text-[#4F5664]">
              Ràng buộc mã tham chiếu giao dịch là duy nhất trong database để chống ghi nhận 2 lần.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
