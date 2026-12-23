import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Check, Copy, ExternalLink } from 'lucide-react';
import { FEATURED_BANKS, REAL_BANKS, type RealBank } from '../data/realEcosystem';

type QrTemplate = 'compact2' | 'compact' | 'qr_only' | 'print';
type StageBackdrop = 'cafe' | 'office' | 'saigon' | 'clean';

const QUICK_BANKS = FEATURED_BANKS.slice(0, 10);
const AMOUNT_PRESETS = [50000, 150000, 500000, 1000000];

const BACKDROPS: { key: StageBackdrop; label: string; img?: string }[] = [
  { key: 'cafe', label: 'Quầy cà phê', img: '/images/photo-cafe-warm.jpg' },
  { key: 'office', label: 'Văn phòng', img: '/images/photo-office.jpg' },
  { key: 'saigon', label: 'Phố Sài Gòn', img: '/images/photo-saigon-cafe.jpg' },
  { key: 'clean', label: 'Nền trắng' },
];

const formatVnd = (n: number) => new Intl.NumberFormat('vi-VN').format(n) + '\u00A0₫';

export function VietQrStudioPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCode = searchParams.get('bank')?.toUpperCase();

  const [bank, setBank] = useState<RealBank>(
    () =>
      REAL_BANKS.find((b) => b.code.toUpperCase() === initialCode) ??
      REAL_BANKS.find((b) => b.code === 'VCB') ??
      REAL_BANKS[0],
  );
  const [accountNo, setAccountNo] = useState('0000000000');
  const [accountName, setAccountName] = useState('KIPAY DEMO');
  const [amount, setAmount] = useState(200000);
  const [addInfo, setAddInfo] = useState('KIPAY DEMO');
  const [template, setTemplate] = useState<QrTemplate>('compact2');
  const [backdrop, setBackdrop] = useState<StageBackdrop>('cafe');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!initialCode) return;
    const match = REAL_BANKS.find((b) => b.code.toUpperCase() === initialCode);
    if (match) setBank(match);
  }, [initialCode]);

  const handleSelectBank = (next: RealBank) => {
    setBank(next);
    setSearchParams({ bank: next.code }, { replace: true });
  };

  const cleanAcc = accountNo.replace(/[^a-zA-Z0-9]/g, '') || '0000000000';
  const qrUrl = `https://img.vietqr.io/image/${bank.bin}-${cleanAcc}-${template}.png?amount=${amount}&addInfo=${encodeURIComponent(addInfo.trim() || 'KIPAY')}&accountName=${encodeURIComponent(accountName.trim() || 'KIPAY DEMO')}`;

  const activeStage = BACKDROPS.find((b) => b.key === backdrop) ?? BACKDROPS[0];

  const handleCopyUrl = () => {
    navigator.clipboard?.writeText(qrUrl).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="bg-white py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          {/* Left: Minimal bare controls — NO nested borders */}
          <div className="min-w-0 lg:col-span-5">
            <div className="flex items-center gap-3">
              <img src="/logos/vietqr-official.svg" alt="VietQR" className="h-6 w-auto" />
              <img src="/logos/napas247-official.svg" alt="NAPAS 247" className="h-3.5 w-auto" />
            </div>

            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-[#111318]">
              VietQR Studio.
            </h1>
            <p className="mt-2.5 text-sm text-[#5C6270]">
              Tạo ảnh mã QR thật theo chuẩn công khai <span className="font-mono text-[#111318]">img.vietqr.io</span> với đầy đủ {REAL_BANKS.length} ngân hàng.
            </p>

            {/* Quick top-10 bank logo buttons */}
            <div className="mt-8">
              <p className="text-xs font-semibold text-[#8A909E]">Chọn nhanh ngân hàng</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {QUICK_BANKS.map((item) => {
                  const active = item.code === bank.code;
                  return (
                    <button
                      key={item.code}
                      type="button"
                      onClick={() => handleSelectBank(item)}
                      className={`cursor-pointer rounded-2xl px-3 py-2 transition-all ${
                        active
                          ? 'bg-[#F5F3EE] ring-2 ring-[#111318]'
                          : 'opacity-65 hover:bg-[#F5F3EE]/60 hover:opacity-100'
                      }`}
                      title={`${item.shortName} (BIN ${item.bin})`}
                    >
                      <img src={item.logoPath} alt={item.shortName} className="h-6 w-auto object-contain" />
                    </button>
                  );
                })}
              </div>

              {/* Full 78-bank dropdown */}
              <select
                aria-label="Chọn từ 78 ngân hàng"
                value={bank.code}
                onChange={(e) => {
                  const found = REAL_BANKS.find((b) => b.code === e.target.value);
                  if (found) handleSelectBank(found);
                }}
                className="mt-3.5 w-full rounded-2xl bg-[#F6F4EF] px-4 py-3 text-sm font-medium text-[#111318] outline-none"
              >
                {REAL_BANKS.map((b) => (
                  <option key={`${b.code}-${b.bin}`} value={b.code}>
                    {b.shortName} ({b.code}) — BIN {b.bin}
                  </option>
                ))}
              </select>
            </div>

            {/* Template selector */}
            <div className="mt-6">
              <p className="text-xs font-semibold text-[#8A909E]">Mẫu hiển thị VietQR</p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {(
                  [
                    ['compact2', 'Đầy đủ'],
                    ['compact', 'Gọn'],
                    ['qr_only', 'Chỉ mã QR'],
                    ['print', 'Bản in'],
                  ] as [QrTemplate, string][]
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setTemplate(key)}
                    className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                      template === key
                        ? 'bg-[#111318] text-white'
                        : 'bg-[#F6F4EF] text-[#4C5361] hover:bg-[#EAE5DB]'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* Amount */}
            <div className="mt-6">
              <p className="text-xs font-semibold text-[#8A909E]">Số tiền</p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {AMOUNT_PRESETS.map((val) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setAmount(val)}
                    className={`cursor-pointer rounded-full px-3.5 py-1.5 font-mono text-xs font-semibold transition-all ${
                      amount === val
                        ? 'bg-[#111318] text-white'
                        : 'bg-[#F6F4EF] text-[#4C5361] hover:bg-[#EAE5DB]'
                    }`}
                  >
                    {formatVnd(val)}
                  </button>
                ))}
              </div>
            </div>

            {/* Account & Note inputs */}
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <div>
                <label className="text-xs font-semibold text-[#8A909E]">Số tài khoản (mẫu)</label>
                <input
                  type="text"
                  value={accountNo}
                  onChange={(e) => setAccountNo(e.target.value)}
                  className="mt-1.5 w-full rounded-2xl bg-[#F6F4EF] px-4 py-2.5 font-mono text-sm text-[#111318] outline-none"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-[#8A909E]">Tên chủ tài khoản</label>
                <input
                  type="text"
                  value={accountName}
                  onChange={(e) => setAccountName(e.target.value)}
                  className="mt-1.5 w-full rounded-2xl bg-[#F6F4EF] px-4 py-2.5 text-sm text-[#111318] outline-none"
                />
              </div>
            </div>

            <div className="mt-3">
              <label className="text-xs font-semibold text-[#8A909E]">Nội dung chuyển khoản</label>
              <input
                type="text"
                maxLength={40}
                value={addInfo}
                onChange={(e) => setAddInfo(e.target.value)}
                className="mt-1.5 w-full rounded-2xl bg-[#F6F4EF] px-4 py-2.5 font-mono text-sm text-[#111318] outline-none"
              />
            </div>

            {/* Real URL actions */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleCopyUrl}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#111318] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#E8432E]"
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? 'Đã chép link VietQR' : 'Sao chép URL ảnh'}
              </button>
              <a
                href={qrUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#F6F4EF] px-5 py-2.5 text-xs font-semibold text-[#111318] hover:bg-[#EAE5DB]"
              >
                Mở ảnh gốc
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Right: Multi-scene real photography composite preview */}
          <div className="min-w-0 lg:sticky lg:top-24 lg:col-span-7">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs text-[#6E7482]">
                {bank.shortName} · BIN {bank.bin}
              </span>
              <div className="flex flex-wrap gap-1.5">
                {BACKDROPS.map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setBackdrop(item.key)}
                    className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                      backdrop === item.key
                        ? 'bg-[#111318] text-white'
                        : 'bg-[#F6F4EF] text-[#525866] hover:bg-[#EAE5DB]'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div
              className={`relative flex min-h-[460px] items-center justify-center overflow-hidden rounded-[36px] p-6 sm:min-h-[560px] sm:p-12 ${
                activeStage.img ? '' : 'bg-[#F6F4EF]'
              }`}
            >
              {activeStage.img && (
                <>
                  <img
                    src={activeStage.img}
                    alt={activeStage.label}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-tr from-[#111318]/60 via-[#111318]/20 to-transparent"
                  />
                </>
              )}

              <div className="relative z-10 w-68 rounded-3xl bg-white p-3.5 shadow-[0_34px_75px_-16px_rgba(0,0,0,0.45)] sm:w-80">
                <img
                  key={qrUrl}
                  src={qrUrl}
                  alt={`Mã VietQR thật của ${bank.shortName}`}
                  className="h-auto w-full rounded-2xl bg-white"
                />
              </div>

              {/* Floating real bank mark bottom-left */}
              <div className="absolute bottom-5 left-5 z-10 hidden items-center gap-3 rounded-full bg-white/92 px-4 py-2 shadow-lg backdrop-blur-md sm:flex">
                <img src={bank.logoPath} alt={bank.shortName} className="h-5 w-auto object-contain" />
                <span className="font-mono text-[11px] font-semibold text-[#111318]">
                  BIN {bank.bin}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
