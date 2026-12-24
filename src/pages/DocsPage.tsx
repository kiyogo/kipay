import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Copy, ExternalLink } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { DEMO_VIDEOS, DemoVideoCard } from '../components/DemoVideoPlayer';

type LangKey = 'node' | 'php' | 'python' | 'go';

const HMAC_SNIPPETS: Record<LangKey, { label: string; logo: string; code: string }> = {
  node: {
    label: 'Node.js',
    logo: '/logos/integrations/nodedotjs.svg',
    code: `import crypto from 'node:crypto';

export function verifyWebhookSignature(rawBody: string, headerSig: string, secret: string): boolean {
  const expected = crypto
    .createHmac('sha256', secret)
    .update(rawBody, 'utf8')
    .digest('hex');

  const a = Buffer.from(expected, 'utf8');
  const b = Buffer.from(headerSig, 'utf8');
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}`,
  },
  php: {
    label: 'PHP',
    logo: '/logos/integrations/php.svg',
    code: `<?php
function verifyWebhookSignature(string $rawBody, string $headerSig, string $secret): bool
{
    $expected = hash_hmac('sha256', $rawBody, $secret);
    return hash_equals($expected, $headerSig);
}`,
  },
  python: {
    label: 'Python',
    logo: '/logos/integrations/python.svg',
    code: `import hmac
import hashlib

def verify_webhook_signature(raw_body: bytes, header_sig: str, secret: str) -> bool:
    expected = hmac.new(secret.encode("utf-8"), raw_body, hashlib.sha256).hexdigest()
    return hmac.compare_digest(expected, header_sig)`,
  },
  go: {
    label: 'Go',
    logo: '/logos/integrations/go.svg',
    code: `package webhook

import (
	"crypto/hmac"
	"crypto/sha256"
	"encoding/hex"
)

func VerifySignature(rawBody []byte, headerSig, secret string) bool {
	mac := hmac.New(sha256.New, []byte(secret))
	mac.Write(rawBody)
	expected := hex.EncodeToString(mac.Sum(nil))
	return hmac.Equal([]byte(expected), []byte(headerSig))
}`,
  },
};

const BANK_API_SAMPLE = `{
  "code": "00",
  "desc": "Get Bank list successful! Total 78 banks",
  "data": [
    {
      "id": 43,
      "name": "Ngân hàng TMCP Ngoại Thương Việt Nam",
      "code": "VCB",
      "bin": "970436",
      "shortName": "Vietcombank",
      "logo": "https://cdn.vietqr.io/img/VCB.png",
      "transferSupported": 1,
      "lookupSupported": 1,
      "swift_code": "BFTVVNVX"
    }
  ]
}`;

export function DocsPage() {
  const [lang, setLang] = useState<LangKey>('node');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const copyText = (id: string, text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedId(id);
    window.setTimeout(() => setCopiedId(null), 1600);
  };

  const vietqrTemplateUrl =
    'https://img.vietqr.io/image/<BANK_BIN>-<ACCOUNT_NO>-<TEMPLATE>.png?amount=<AMOUNT>&addInfo=<DESCRIPTION>&accountName=<ACCOUNT_NAME>';

  return (
    <div className="bg-white py-14 lg:py-20">
      <SeoHead
        title="Tài liệu kỹ thuật chuẩn VietQR, Webhook"
        description="Đặc tả công khai URL tạo ảnh img.vietqr.io, API danh bạ 78 ngân hàng api.vietqr.io/v2/banks và chuẩn xác thực chữ ký HMAC-SHA256."
        path="/tai-lieu"
        breadcrumbs={[
          { name: 'Trang chủ', path: '/' },
          { name: 'Tài liệu kỹ thuật', path: '/tai-lieu' },
        ]}
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          <aside className="min-w-0 lg:sticky lg:top-28 lg:col-span-3">
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#111318]">
              Tham chiếu VietQR &amp; Webhook.
            </h1>
            <p className="mt-3 text-xs leading-relaxed text-[#4F5664]">
              Tổng hợp các chuẩn công khai thực tế đang được dùng tại Việt Nam — không giả lập
              endpoint nội bộ.
            </p>

            <nav className="mt-8 space-y-2.5 text-sm font-medium text-[#4F5664]" aria-label="Mục lục tài liệu">
              <a href="#spec-url" className="block">Cấu trúc URL img.vietqr.io</a>
              <a href="#spec-banks" className="block">API danh bạ 78 ngân hàng</a>
              <a href="#spec-hmac" className="block">Xác thực HMAC-SHA256</a>
              <Link to="/tai-lieu/ma-bin-ngan-hang" className="block text-[#C93320] hover:underline">
                Bảng tra cứu BIN &amp; SWIFT →
              </Link>
              <Link to="/tai-lieu/kiem-tra-chu-ky-webhook" className="block text-[#C93320] hover:underline">
                Hướng dẫn bảo mật Webhook →
              </Link>
            </nav>

            <div className="mt-8">
              <Link
                to="/vietqr"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#111318]"
              >
                Mở VietQR Studio thử ngay <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </aside>

          <div className="min-w-0 space-y-16 lg:col-span-9">
            <section id="spec-url">
              <p className="font-mono text-xs font-semibold text-[#E8432E]">VIETQR QUICK LINK</p>
              <h2 className="mt-2 text-2xl font-extrabold text-[#111318]">
                Cấu trúc link ảnh VietQR công khai
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#4F5664]">
                Chuẩn Quick Link của <span className="font-mono text-[#111318]">img.vietqr.io</span>{' '}
                cho phép nhúng trực tiếp mã QR chuẩn EMVCo / NAPAS 247 bằng thẻ{' '}
                <span className="font-mono">&lt;img&gt;</span> mà không cần thư viện vẽ QR phía
                client.
              </p>

              <div className="mt-5 overflow-hidden rounded-[6px] bg-[#111318] p-5 text-[#E5E7EB]">
                <div className="flex items-center justify-between gap-2 pb-3 font-mono text-[11px] text-[#949AA7]">
                  <span>QUICK LINK SPEC</span>
                  <button
                    type="button"
                    onClick={() => copyText('url', vietqrTemplateUrl)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-[6px] bg-white/10 px-3 py-1 text-white hover:bg-white/20"
                  >
                    {copiedId === 'url' ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                    {copiedId === 'url' ? 'Đã chép' : 'Copy'}
                  </button>
                </div>
                <pre className="whitespace-pre-wrap break-all font-mono text-xs leading-6 text-white">
                  <code>{vietqrTemplateUrl}</code>
                </pre>
              </div>
            </section>

            <section id="spec-banks">
              <p className="font-mono text-xs font-semibold text-[#E8432E]">PUBLIC BANK REGISTRY</p>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-2xl font-extrabold text-[#111318]">
                  API danh sách ngân hàng Việt Nam
                </h2>
                <a
                  href="https://api.vietqr.io/v2/banks"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-xs text-[#C93320] hover:underline"
                >
                  GET api.vietqr.io/v2/banks <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>

              <div className="mt-5 overflow-hidden rounded-[6px] bg-[#111318] p-5 text-[#E5E7EB]">
                <div className="flex items-center justify-between pb-3 font-mono text-[11px] text-[#949AA7]">
                  <span>RESPONSE JSON (MẪU THỰC TẾ)</span>
                  <button
                    type="button"
                    onClick={() => copyText('banks', BANK_API_SAMPLE)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-[6px] bg-white/10 px-3 py-1 text-white hover:bg-white/20"
                  >
                    {copiedId === 'banks' ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                    {copiedId === 'banks' ? 'Đã chép' : 'Copy'}
                  </button>
                </div>
                <pre className="no-scrollbar overflow-x-auto font-mono text-xs leading-6">
                  <code>{BANK_API_SAMPLE}</code>
                </pre>
              </div>
            </section>

            <section id="spec-hmac">
              <p className="font-mono text-xs font-semibold text-[#E8432E]">WEBHOOK VERIFICATION</p>
              <h2 className="mt-2 text-2xl font-extrabold text-[#111318]">
                Chuẩn đối chiếu chữ ký HMAC-SHA256
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#4F5664]">
                Mẫu kiểm tra chữ ký theo thời gian hằng số (constant-time comparison) tránh tấn công
                timing attack khi tiếp nhận Webhook thanh toán.
              </p>

              <div className="mt-5 overflow-hidden rounded-[6px] bg-[#111318] text-[#E5E7EB]">
                <div className="flex flex-wrap items-center justify-between gap-2 bg-white/[0.04] px-5 py-3.5">
                  <div className="flex flex-wrap items-center gap-2">
                    {(Object.keys(HMAC_SNIPPETS) as LangKey[]).map((key) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setLang(key)}
                        className={`inline-flex cursor-pointer items-center gap-2 rounded-[6px] px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                          lang === key
                            ? 'bg-white text-[#111318]'
                            : 'text-[#A2A8B4] hover:bg-white/10'
                        }`}
                      >
                        <img
                          src={HMAC_SNIPPETS[key].logo}
                          alt={HMAC_SNIPPETS[key].label}
                          width={14}
                          height={14}
                          className="h-3.5 w-3.5 object-contain"
                        />
                        {HMAC_SNIPPETS[key].label}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => copyText('hmac', HMAC_SNIPPETS[lang].code)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-[6px] bg-white/10 px-3 py-1 font-mono text-[11px] text-white hover:bg-white/20"
                  >
                    {copiedId === 'hmac' ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                    {copiedId === 'hmac' ? 'Đã chép' : 'Copy'}
                  </button>
                </div>
                <pre className="no-scrollbar overflow-x-auto p-5 font-mono text-xs leading-6 text-[#F3F4F6]">
                  <code>{HMAC_SNIPPETS[lang].code}</code>
                </pre>
              </div>
            </section>

            <section id="spec-videos">
              <p className="font-mono text-xs font-semibold text-[#1456C6]">INTERACTIVE DEMO VIDEOS</p>
              <h2 className="mt-2 text-2xl font-extrabold text-[#111318]">
                Video demo API, Webhook và cổng thanh toán
              </h2>
              <div className="mt-6 grid gap-8 md:grid-cols-2">
                <DemoVideoCard video={DEMO_VIDEOS.apiBanks} />
                <DemoVideoCard video={DEMO_VIDEOS.webhookHmac} />
                <DemoVideoCard video={DEMO_VIDEOS.webhookRetry} />
                <DemoVideoCard video={DEMO_VIDEOS.qrOnline} />
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
