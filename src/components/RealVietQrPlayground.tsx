import { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { REAL_BANKS, type RealBank } from '../data/realEcosystem';

const PICKER_CODES = ['VCB', 'MB', 'ACB', 'BIDV', 'TCB', 'VPB', 'ICB', 'TPB', 'STB', 'OCB'];
const AMOUNTS = [50000, 200000, 500000];

const formatVnd = (n: number) => new Intl.NumberFormat('vi-VN').format(n) + '\u00A0₫';

export function RealVietQrPlayground() {
  const pickerBanks: RealBank[] = PICKER_CODES.map((c) =>
    REAL_BANKS.find((b) => b.code === c),
  ).filter((b): b is RealBank => Boolean(b));

  const [bank, setBank] = useState<RealBank>(pickerBanks[0] ?? REAL_BANKS[0]);
  const [amount, setAmount] = useState<number>(200000);
  const [note, setNote] = useState<string>('KIPAY DEMO');

  const safeNote = (note.trim() || 'KIPAY DEMO').slice(0, 32);
  // Real official public VietQR image URL using real NAPAS bank BIN & demo account 0000000000
  const qrUrl = `https://img.vietqr.io/image/${bank.bin}-0000000000-compact2.png?amount=${amount}&addInfo=${encodeURIComponent(safeNote)}&accountName=${encodeURIComponent('KIPAY DEMO')}`;

  return (
    <section id="thu-vietqr" className="bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-12">
          {/* Left: Ultra-clean minimal controls — ZERO boxes around controls */}
          <div className="min-w-0 lg:col-span-5">
            <img src="/logos/vietqr-official.svg" alt="VietQR" className="h-7 w-auto" />
            <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-[#111318] sm:text-4xl">
              Thử tạo mã VietQR thật.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5C6270]">
              Ảnh mã QR bên cạnh được tạo trực tiếp theo chuẩn công khai{' '}
              <span className="font-mono text-[#111318]">img.vietqr.io</span> với mã BIN thật của
              từng ngân hàng (dùng số tài khoản minh họa <span className="font-mono">0000000000</span>).
            </p>

            {/* Real bank logo selector */}
            <div className="mt-8">
              <p className="text-xs font-semibold text-[#8A909E]">Chọn ngân hàng</p>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                {pickerBanks.map((item) => {
                  const active = item.code === bank.code;
                  return (
                    <button
                      key={item.code}
                      type="button"
                      onClick={() => setBank(item)}
                      className={`cursor-pointer rounded-2xl px-3.5 py-2 transition-all ${
                        active
                          ? 'bg-[#F6F4EF] ring-2 ring-[#111318]'
                          : 'bg-transparent opacity-65 hover:bg-[#F6F4EF]/60 hover:opacity-100'
                      }`}
                      title={`${item.shortName} (BIN ${item.bin})`}
                    >
                      <img
                        src={item.logoPath}
                        alt={item.shortName}
                        className="h-6 w-auto object-contain"
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Amount presets */}
            <div className="mt-7">
              <p className="text-xs font-semibold text-[#8A909E]">Số tiền minh họa</p>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {AMOUNTS.map((val) => {
                  const active = amount === val;
                  return (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setAmount(val)}
                      className={`cursor-pointer rounded-full px-4 py-2 font-mono text-xs font-semibold transition-all ${
                        active
                          ? 'bg-[#111318] text-white'
                          : 'bg-[#F6F4EF] text-[#3F4552] hover:bg-[#EAE6DC]'
                      }`}
                    >
                      {formatVnd(val)}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Transfer note */}
            <div className="mt-7">
              <label htmlFor="vietqr-note" className="block text-xs font-semibold text-[#8A909E]">
                Nội dung chuyển khoản mẫu
              </label>
              <input
                id="vietqr-note"
                type="text"
                maxLength={32}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                className="mt-2.5 w-full max-w-xs rounded-full bg-[#F6F4EF] px-5 py-2.5 font-mono text-sm text-[#111318] outline-none focus:ring-2 focus:ring-[#111318]/20"
              />
            </div>

            <div className="mt-7">
              <a
                href={qrUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs text-[#5C6270] transition-colors hover:text-[#E8432E]"
              >
                Mở link ảnh VietQR thật (BIN {bank.bin})
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Right: Special editorial photo backdrop with real live VietQR floating cleanly over it */}
          <div className="relative min-w-0 lg:col-span-7">
            <div className="relative flex min-h-[420px] items-center justify-center overflow-hidden rounded-[36px] p-6 sm:min-h-[500px] sm:p-12">
              <img
                src="/images/photo-office.jpg"
                alt="Không gian kiến trúc hiện đại"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-tr from-[#111318]/55 via-[#111318]/20 to-transparent"
              />

              {/* Real live VietQR floating directly over the photograph */}
              <div className="relative z-10 w-64 rounded-3xl bg-white p-3 shadow-[0_32px_70px_-16px_rgba(0,0,0,0.45)] sm:w-72">
                <img
                  key={qrUrl}
                  src={qrUrl}
                  alt={`Mã VietQR thật của ${bank.shortName}`}
                  className="h-auto w-full rounded-2xl bg-white"
                />
              </div>

              {/* Clean bottom-left caption directly on photo */}
              <div className="absolute bottom-5 left-6 z-10 hidden text-white sm:block">
                <p className="text-sm font-bold">{bank.shortName}</p>
                <p className="font-mono text-xs text-white/80">BIN {bank.bin} · NAPAS 247</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
