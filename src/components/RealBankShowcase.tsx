import { useState } from 'react';
import { ExternalLink, Search } from 'lucide-react';
import { REAL_BANKS, REAL_BANKS_META, type RealBank } from '../data/realEcosystem';

export function RealBankShowcase() {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<RealBank>(REAL_BANKS[1] ?? REAL_BANKS[0]);

  const filtered = REAL_BANKS.filter((b) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      b.shortName.toLowerCase().includes(q) ||
      b.name.toLowerCase().includes(q) ||
      b.code.toLowerCase().includes(q) ||
      b.bin.includes(q)
    );
  });

  const marqueeRow1 = [...REAL_BANKS.slice(0, 14), ...REAL_BANKS.slice(0, 14)];
  const marqueeRow2 = [...REAL_BANKS.slice(13), ...REAL_BANKS.slice(13)];

  return (
    <section id="ngan-hang" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[#111318] sm:text-4xl">
              {REAL_BANKS_META.totalInRegistry} ngân hàng trong hệ thống VietQR.
            </h2>
            <p className="mt-2 text-sm text-[#666D7B]">
              Logo và mã BIN lấy trực tiếp từ danh bạ công khai NAPAS / VietQR.
            </p>
          </div>
          <a
            href={REAL_BANKS_META.source}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#525866] transition-colors hover:text-[#E8432E]"
          >
            Nguồn: api.vietqr.io/v2/banks
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* Unboxed gliding official bank logo ribbons — pure open white, zero card spam */}
      <div className="relative mt-12 space-y-8 overflow-hidden py-4">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent sm:w-32"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent sm:w-32"
        />

        <div className="animate-logo-glide items-center gap-12 sm:gap-16">
          {marqueeRow1.map((bank, idx) => (
            <button
              key={`${bank.code}-1-${idx}`}
              type="button"
              onClick={() => setSelected(bank)}
              className="shrink-0 cursor-pointer opacity-90 transition-transform duration-200 hover:scale-110 hover:opacity-100"
              title={`${bank.shortName} · BIN ${bank.bin}`}
            >
              <img
                src={bank.logoPath}
                alt={bank.shortName}
                className="h-9 w-auto object-contain sm:h-11"
              />
            </button>
          ))}
        </div>

        <div
          className="animate-logo-glide items-center gap-12 sm:gap-16"
          style={{ animationDirection: 'reverse', animationDuration: '48s' }}
        >
          {marqueeRow2.map((bank, idx) => (
            <button
              key={`${bank.code}-2-${idx}`}
              type="button"
              onClick={() => setSelected(bank)}
              className="shrink-0 cursor-pointer opacity-90 transition-transform duration-200 hover:scale-110 hover:opacity-100"
              title={`${bank.shortName} · BIN ${bank.bin}`}
            >
              <img
                src={bank.logoPath}
                alt={bank.shortName}
                className="h-9 w-auto object-contain sm:h-11"
              />
            </button>
          ))}
        </div>
      </div>

      {/* Minimal verifiable BIN lookup bar — soft flat surface, NO nested boxes */}
      <div className="mx-auto mt-12 max-w-5xl px-5 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-[#F6F4EF] p-6 sm:flex-row sm:items-center sm:p-8">
          <div className="flex items-center gap-5">
            <img
              src={selected.logoPath}
              alt={selected.shortName}
              className="h-12 w-auto max-w-[130px] object-contain"
            />
            <div>
              <p className="text-base font-bold text-[#111318]">{selected.shortName}</p>
              <p className="mt-0.5 text-xs text-[#666D7B]">{selected.name}</p>
              <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-[#111318]">
                <span>BIN: <strong>{selected.bin}</strong></span>
                <span>Mã: <strong>{selected.code}</strong></span>
                {selected.swiftCode && <span>SWIFT: <strong>{selected.swiftCode}</strong></span>}
              </div>
            </div>
          </div>

          <div className="w-full sm:w-64">
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#8A909E]" />
              <input
                type="text"
                value={query}
                onChange={(e) => {
                  const val = e.target.value;
                  setQuery(val);
                  const first = REAL_BANKS.find(
                    (b) =>
                      b.shortName.toLowerCase().includes(val.trim().toLowerCase()) ||
                      b.code.toLowerCase().includes(val.trim().toLowerCase()) ||
                      b.bin.includes(val.trim()),
                  );
                  if (first) setSelected(first);
                }}
                placeholder="Tra cứu tên hoặc mã BIN..."
                className="w-full rounded-full bg-white py-2.5 pr-4 pl-10 text-xs text-[#111318] outline-none placeholder:text-[#989EAA] focus:ring-2 focus:ring-[#111318]/15"
              />
            </div>
            {query.trim() && (
              <p className="mt-2 pl-2 text-[11px] text-[#666D7B]">
                Tìm thấy {filtered.length} ngân hàng khớp
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
