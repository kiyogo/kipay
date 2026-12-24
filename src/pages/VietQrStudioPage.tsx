import { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Check, ChevronDown, Copy, Search, X } from 'lucide-react';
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
  const initialAmountParam = Number(searchParams.get('amount'));
  const initialAmount =
    Number.isFinite(initialAmountParam) && initialAmountParam >= 1000 && initialAmountParam <= 500000000
      ? initialAmountParam
      : 200000;

  const [bank, setBank] = useState<RealBank>(
    () =>
      REAL_BANKS.find((b) => b.code.toUpperCase() === initialCode) ??
      REAL_BANKS.find((b) => b.code === 'VCB') ??
      REAL_BANKS[0],
  );
  const [accountNo, setAccountNo] = useState('0000000000');
  const [accountName, setAccountName] = useState('KIPAY DEMO');
  const [amount, setAmount] = useState(initialAmount);
  const [addInfo, setAddInfo] = useState('KIPAY DEMO');
  const [template, setTemplate] = useState<QrTemplate>('compact2');
  const [backdrop, setBackdrop] = useState<StageBackdrop>('cafe');
  const [copied, setCopied] = useState(false);
  const [bankPickerOpen, setBankPickerOpen] = useState(false);
  const [bankSearch, setBankSearch] = useState('');
  const bankPickerRef = useRef<HTMLDivElement>(null);
  const bankSearchInputRef = useRef<HTMLInputElement>(null);

  const filteredBanks = useMemo(() => {
    const q = bankSearch.trim().toLowerCase();
    if (!q) return REAL_BANKS;
    return REAL_BANKS.filter(
      (b) =>
        b.shortName.toLowerCase().includes(q) ||
        b.name.toLowerCase().includes(q) ||
        b.code.toLowerCase().includes(q) ||
        b.bin.includes(q),
    );
  }, [bankSearch]);

  useEffect(() => {
    if (!bankPickerOpen) return;
    window.setTimeout(() => bankSearchInputRef.current?.focus(), 40);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setBankPickerOpen(false);
    };
    const onOutside = (e: MouseEvent) => {
      if (bankPickerRef.current && !bankPickerRef.current.contains(e.target as Node)) {
        setBankPickerOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onOutside);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onOutside);
    };
  }, [bankPickerOpen]);

  useEffect(() => {
    if (!initialCode) return;
    const match = REAL_BANKS.find((b) => b.code.toUpperCase() === initialCode);
    if (match) setBank(match);
  }, [initialCode]);

  const handleSelectBank = (next: RealBank) => {
    setBank(next);
    setBankPickerOpen(false);
    setBankSearch('');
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

            <h1 className="mt-5 text-4xl font-bold tracking-tight text-[#0B1F3A]">
              Tạo mã thanh toán
            </h1>
            <p className="mt-2.5 text-sm text-[#4A5568]">
              Chọn ngân hàng, nhập số tiền và xem ngay mẫu mã QR dành cho cửa hàng của bạn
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
                      className={`flex cursor-pointer items-center justify-center rounded-[6px] border bg-white px-3 py-2.5 transition-colors ${
                        active
                          ? 'border-[#1456C6]'
                          : 'border-[#E2E8F0] opacity-80 hover:border-[#1456C6] hover:opacity-100'
                      }`}
                      title={`${item.shortName} (BIN ${item.bin})`}
                    >
                      <img src={item.logoPath} alt={item.shortName} width={64} height={24} className="h-6 w-auto object-contain" />
                    </button>
                  );
                })}
              </div>

              {/* Custom Searchable Bank Picker — single inline combobox (no nested search box) */}
              <div ref={bankPickerRef} className="relative mt-3.5">
                {bankPickerOpen ? (
                  <div className="flex w-full items-center gap-2.5 rounded-[6px] border border-[#1456C6] bg-white px-4 py-3">
                    <Search className="h-4 w-4 shrink-0 text-[#1456C6]" />
                    <input
                      ref={bankSearchInputRef}
                      type="text"
                      value={bankSearch}
                      onChange={(e) => setBankSearch(e.target.value)}
                      placeholder="Tìm tên ngân hàng, mã VCB, MB hoặc BIN..."
                      className="w-full appearance-none border-0 bg-transparent p-0 text-sm text-[#0B1F3A] placeholder-[#6B7280] shadow-none outline-none ring-0 focus:border-0 focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-0"
                    />
                    {bankSearch ? (
                      <button
                        type="button"
                        onClick={() => {
                          setBankSearch('');
                          bankSearchInputRef.current?.focus();
                        }}
                        aria-label="Xóa tìm kiếm"
                        className="cursor-pointer rounded-[6px] p-0.5 text-[#4A5568] hover:text-[#0B1F3A]"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setBankPickerOpen(false)}
                        aria-label="Đóng danh sách ngân hàng"
                        className="cursor-pointer rounded-[6px] p-0.5 text-[#4A5568] hover:text-[#0B1F3A]"
                      >
                        <ChevronDown className="h-4 w-4 rotate-180 text-[#1456C6]" />
                      </button>
                    )}
                  </div>
                ) : (
                  <button
                    type="button"
                    aria-expanded={false}
                    aria-haspopup="listbox"
                    onClick={() => setBankPickerOpen(true)}
                    className="flex w-full cursor-pointer items-center justify-between gap-3 rounded-[6px] border border-[#E2E8F0] bg-white px-4 py-3 text-left transition-colors hover:border-[#1456C6]"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <img
                        src={bank.logoPath}
                        alt={bank.shortName}
                        width={56}
                        height={22}
                        className="h-5 w-14 shrink-0 object-contain object-left"
                      />
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-[#0B1F3A]">
                          {bank.shortName}
                          <span className="ml-2 font-mono text-xs font-medium text-[#1456C6]">
                            BIN {bank.bin}
                          </span>
                        </p>
                      </div>
                    </div>
                    <ChevronDown className="h-4 w-4 shrink-0 text-[#4A5568]" />
                  </button>
                )}

                {bankPickerOpen && (
                  <div
                    role="listbox"
                    aria-label="Danh sách 78 ngân hàng Việt Nam"
                    className="absolute right-0 left-0 z-40 mt-1.5 overflow-hidden rounded-[6px] border border-[#E2E8F0] bg-white shadow-[0_18px_48px_-12px_rgba(11,31,58,0.16)]"
                  >
                    <div className="max-h-72 overflow-y-auto bg-white p-1.5">
                      {filteredBanks.length === 0 ? (
                        <p className="px-3 py-6 text-center text-xs text-[#6B7280]">
                          Không tìm thấy ngân hàng phù hợp
                        </p>
                      ) : (
                        filteredBanks.map((b) => {
                          const selected = b.code === bank.code && b.bin === bank.bin;
                          return (
                            <button
                              key={`${b.code}-${b.bin}`}
                              type="button"
                              role="option"
                              aria-selected={selected}
                              onClick={() => handleSelectBank(b)}
                              className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-[6px] border bg-white px-3 py-2.5 text-left transition-colors ${
                                selected
                                  ? 'border-[#1456C6] text-[#1456C6]'
                                  : 'border-transparent text-[#0B1F3A] hover:border-[#E2E8F0]'
                              }`}
                            >
                              <div className="flex min-w-0 items-center gap-3">
                                <img
                                  src={b.logoPath}
                                  alt={b.shortName}
                                  width={52}
                                  height={20}
                                  loading="lazy"
                                  className="h-5 w-13 shrink-0 object-contain object-left"
                                />
                                <div className="min-w-0">
                                  <p className="truncate text-sm font-semibold">{b.shortName}</p>
                                  <p className="truncate text-[11px] text-[#5C6675]">{b.name}</p>
                                </div>
                              </div>
                              <div className="flex shrink-0 items-center gap-2">
                                <span className="font-mono text-[11px] font-medium text-[#5C6675]">
                                  {b.bin}
                                </span>
                                {selected && <Check className="h-4 w-4 text-[#1456C6]" />}
                              </div>
                            </button>
                          );
                        })
                      )}
                    </div>
                  </div>
                )}
              </div>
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
                    className={`cursor-pointer rounded-[6px] border bg-white px-4 py-1.5 text-xs font-semibold transition-colors ${
                      template === key
                        ? 'border-[#1456C6] text-[#1456C6]'
                        : 'border-[#E2E8F0] text-[#373E4C] hover:border-[#1456C6]'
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
                    className={`cursor-pointer rounded-[6px] border bg-white px-3 py-1.5 text-center font-mono text-xs font-semibold transition-colors ${
                      amount === val
                        ? 'border-[#1456C6] text-[#1456C6]'
                        : 'border-[#E2E8F0] text-[#373E4C] hover:border-[#1456C6]'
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
                  className="mt-1.5 w-full rounded-[6px] border border-[#E2E8F0] bg-white px-4 py-2.5 font-mono text-sm text-[#111318] outline-none transition-colors focus:border-[#1456C6]"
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
                  className="mt-1.5 w-full rounded-[6px] border border-[#E2E8F0] bg-white px-4 py-2.5 text-sm text-[#111318] outline-none transition-colors focus:border-[#1456C6]"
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
                className="mt-1.5 w-full rounded-[6px] border border-[#E2E8F0] bg-white px-4 py-2.5 font-mono text-sm text-[#111318] outline-none transition-colors focus:border-[#1456C6]"
              />
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleCopyUrl}
                className="inline-flex cursor-pointer items-center gap-2 rounded-[6px] bg-[#1456C6] px-6 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#F26522]"
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? 'Đã sao chép liên kết mã QR' : 'Sao chép liên kết mã QR'}
              </button>
            </div>
          </div>

          <div className="min-w-0 lg:sticky lg:top-24 lg:col-span-7">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs text-[#4F5664]">
                {bank.shortName} BIN {bank.bin}
              </span>
              <div className="flex flex-wrap gap-1.5">
                {BACKDROPS.map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setBackdrop(item.key)}
                    className={`cursor-pointer rounded-[6px] border bg-white px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                      backdrop === item.key
                        ? 'border-[#1456C6] text-[#1456C6]'
                        : 'border-[#E2E8F0] text-[#373E4C] hover:border-[#1456C6]'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div
              className={`relative flex min-h-[460px] items-center justify-center overflow-hidden rounded-[6px] p-6 sm:min-h-[560px] sm:p-12 ${
                activeStage.photo ? '' : 'border border-[#E2E8F0] bg-white'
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

              <div className="relative z-10 w-68 rounded-[6px] bg-white p-3.5 sm:w-80">
                <img
                  key={qrUrl}
                  src={qrUrl}
                  alt={`Mã VietQR thật của ${bank.shortName}`}
                  width={540}
                  height={640}
                  className="h-auto w-full rounded-[6px] bg-white"
                />
              </div>

              <div className="absolute bottom-5 left-5 z-10 hidden items-center gap-3 rounded-[6px] bg-white/95 px-4 py-2 sm:flex">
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
