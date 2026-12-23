import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Check, Copy, ExternalLink } from 'lucide-react';
import { RealPhoto, type PhotoId } from '../components/RealPhoto';
import { SeoHead } from '../components/SeoHead';
import { FEATURED_BANKS, REAL_BANKS, type RealBank } from '../data/realEcosystem';

type QrTemplate = 'compact2' | 'compact' | 'qr_only' | 'print';
type StageBackdrop = 'cafe' | 'office' | 'saigon' | 'clean';

const QUICK_BANKS = FEATURED_BANKS.slice(0, 9);
const AMOUNT_PRESETS = [50000, 150000, 500000, 1000000];

const BACKDROPS: { key: StageBackdrop; label: string; photo?: PhotoId }[] = [
  { key: 'cafe', label: 'Quầy cà phê', photo: 'photo-cafe-warm' },
  { key: 'office', label: 'Văn phòng', photo: 'photo-office' },
  { key: 'saigon', label: 'Phố Sài Gòn', photo: 'photo-saigon-cafe' },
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
      <SeoHead
        title="VietQR Studio — Tạo ảnh mã VietQR chuẩn công khai"
        description="Chọn từ 78 ngân hàng Việt Nam, tùy chỉnh 4 mẫu hiển thị VietQR và xem trực tiếp ảnh mã QR chuẩn img.vietqr.io."
        path="/vietqr"
        breadcrumbs={[
          { name: 'Trang chủ', path: '/' },
          { name: 'VietQR Studio', path: '/vietqr' },
        ]}
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-5">
            <div className="flex items-center gap-3">
              <img src="/logos/vietqr-official.svg" alt="VietQR" width={82} height={26} className="h-6 w-auto" />
              <img src="/logos/napas247-official.svg" alt="NAPAS 247" width={78} height={16} className="h-3.5 w-auto" />
            </div>

            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-[#111318]">
              VietQR Studio.
            </h1>
            <p className="mt-2.5 text-sm text-[#4F5664]">
              Tạo ảnh mã QR thật theo chuẩn công khai{' '}
              <span className="font-mono text-[#111318]">img.vietqr.io</span> với đầy đủ{' '}
              {REAL_BANKS.length} ngân hàng.
            </p>

            <div className="mt-8">
              <p className="text-xs font-semibold text-[#4F5664]">Chọn nhanh ngân hàng</p>
              <div className="mt-3 grid grid-cols-3 gap-2">
                {QUICK_BANKS.map((item) => {
                  const active = item.code === bank.code;
                  return (
                    <button
                      key={item.code}
                      type="button"
                      onClick={() => handleSelectBank(item)}
                      className={`flex cursor-pointer items-center justify-center rounded-2xl px-3 py-2.5 transition-all ${
                        active
                          ? 'bg-white ring-2 ring-[#111318]'
                          : 'bg-white opacity-75 hover:opacity-100'
                      }`}
                      title={`${item.shortName} (BIN ${item.bin})`}
                    >
                      <img src={item.logoPath} alt={item.shortName} width={64} height={24} className="h-6 w-auto object-contain" />
                    </button>
                  );
                })}
              </div>

              <label htmlFor="bank-select" className="sr-only">
                Chọn từ danh sách 78 ngân hàng
              </label>
              <select
                id="bank-select"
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

            <div className="mt-6">
              <p className="text-xs font-semibold text-[#4F5664]">Mẫu hiển thị VietQR</p>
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
                    className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                      template === key
                        ? 'bg-[#111318] text-white'
                        : 'bg-[#F6F4EF] text-[#373E4C] hover:bg-[#EDE9E0]'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6">
              <p className="text-xs font-semibold text-[#4F5664]">Số tiền minh họa</p>
              <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {AMOUNT_PRESETS.map((val) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setAmount(val)}
                    className={`cursor-pointer rounded-full px-3 py-1.5 text-center font-mono text-xs font-semibold transition-colors ${
                      amount === val
                        ? 'bg-[#111318] text-white'
                        : 'bg-[#F6F4EF] text-[#373E4C] hover:bg-[#EDE9E0]'
                    }`}
                  >
                    {formatVnd(val)}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <div>
                <label htmlFor="acc-no" className="text-xs font-semibold text-[#4F5664]">
                  Số tài khoản (mẫu)
                </label>
                <input
                  id="acc-no"
                  type="text"
                  value={accountNo}
                  onChange={(e) => setAccountNo(e.target.value)}
                  className="mt-1.5 w-full rounded-2xl bg-[#F6F4EF] px-4 py-2.5 font-mono text-sm text-[#111318] outline-none"
                />
              </div>
              <div>
                <label htmlFor="acc-name" className="text-xs font-semibold text-[#4F5664]">
                  Tên chủ tài khoản
                </label>
                <input
                  id="acc-name"
                  type="text"
                  value={accountName}
                  onChange={(e) => setAccountName(e.target.value)}
                  className="mt-1.5 w-full rounded-2xl bg-[#F6F4EF] px-4 py-2.5 text-sm text-[#111318] outline-none"
                />
              </div>
            </div>

            <div className="mt-3">
              <label htmlFor="qr-note" className="text-xs font-semibold text-[#4F5664]">
                Nội dung chuyển khoản
              </label>
              <input
                id="qr-note"
                type="text"
                maxLength={40}
                value={addInfo}
                onChange={(e) => setAddInfo(e.target.value)}
                className="mt-1.5 w-full rounded-2xl bg-[#F6F4EF] px-4 py-2.5 font-mono text-sm text-[#111318] outline-none"
              />
            </div>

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
                className="inline-flex items-center gap-1.5 rounded-full bg-[#F6F4EF] px-5 py-2.5 text-xs font-semibold text-[#111318] hover:bg-[#EDE9E0]"
              >
                Mở ảnh gốc
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="min-w-0 lg:sticky lg:top-24 lg:col-span-7">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs text-[#4F5664]">
                {bank.shortName} · BIN {bank.bin}
              </span>
              <div className="flex flex-wrap gap-1.5">
                {BACKDROPS.map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setBackdrop(item.key)}
                    className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                      backdrop === item.key
                        ? 'bg-[#111318] text-white'
                        : 'bg-[#F6F4EF] text-[#373E4C] hover:bg-[#EDE9E0]'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div
              className={`relative flex min-h-[460px] items-center justify-center overflow-hidden rounded-[36px] p-6 sm:min-h-[560px] sm:p-12 ${
                activeStage.photo ? '' : 'bg-[#F6F4EF]'
              }`}
            >
              {activeStage.photo && (
                <>
                  <RealPhoto
                    id={activeStage.photo}
                    alt={activeStage.label}
                    priority
                    sizes="(max-width: 1024px) 100vw, 56vw"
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
                  width={540}
                  height={640}
                  className="h-auto w-full rounded-2xl bg-white"
                />
              </div>

              <div className="absolute bottom-5 left-5 z-10 hidden items-center gap-3 rounded-full bg-white/95 px-4 py-2 shadow-lg sm:flex">
                <img src={bank.logoPath} alt={bank.shortName} width={54} height={20} className="h-5 w-auto object-contain" />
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
