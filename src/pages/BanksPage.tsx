import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ExternalLink, Search } from 'lucide-react';
import { REAL_BANKS, REAL_BANKS_META } from '../data/realEcosystem';

type BankFilter = 'all' | 'transfer' | 'swift';

export function BanksPage() {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<BankFilter>('all');

  const transferCount = useMemo(
    () => REAL_BANKS.filter((b) => b.transferSupported).length,
    [],
  );
  const swiftCount = useMemo(
    () => REAL_BANKS.filter((b) => Boolean(b.swiftCode)).length,
    [],
  );

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return REAL_BANKS.filter((b) => {
      if (filter === 'transfer' && !b.transferSupported) return false;
      if (filter === 'swift' && !b.swiftCode) return false;
      if (!q) return true;
      return (
        b.shortName.toLowerCase().includes(q) ||
        b.name.toLowerCase().includes(q) ||
        b.code.toLowerCase().includes(q) ||
        b.bin.includes(q) ||
        (b.swiftCode ?? '').toLowerCase().includes(q)
      );
    });
  }, [query, filter]);

  return (
    <div className="bg-white py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Asymmetric Header with architectural photo accent */}
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7">
            <div className="flex items-center gap-3">
              <img src="/logos/vietqr-official.svg" alt="VietQR" className="h-6 w-auto" />
              <img src="/logos/napas247-official.svg" alt="NAPAS 247" className="h-3.5 w-auto" />
            </div>
            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-[#111318] sm:text-5xl">
              Danh bạ {REAL_BANKS_META.totalInRegistry} ngân hàng Việt Nam.
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#5C6270]">
              Toàn bộ tên, mã BIN, mã SWIFT và logo ngân hàng đều tải trực tiếp từ nguồn công khai{' '}
              <a
                href={REAL_BANKS_META.source}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-mono text-[#111318] underline decoration-[#E8432E] underline-offset-4"
              >
                api.vietqr.io/v2/banks
                <ExternalLink className="h-3 w-3" />
              </a>
              .
            </p>
          </div>

          <div className="hidden lg:col-span-5 lg:block">
            <div className="overflow-hidden rounded-[28px] shadow-xl">
              <img
                src="/images/photo-arch-glass.jpg"
                alt="Hệ thống ngân hàng thương mại"
                className="aspect-[21/9] w-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Clean Borderless Search & Filter Bar */}
        <div className="mt-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="relative w-full sm:max-w-sm">
            <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#8A909E]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tìm tên ngân hàng, mã BIN (970436) hoặc SWIFT..."
              className="w-full rounded-full bg-[#F6F4EF] py-3 pr-5 pl-11 text-sm text-[#111318] outline-none placeholder:text-[#8A909E] focus:ring-2 focus:ring-[#111318]/15"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {[
              { key: 'all' as BankFilter, label: `Tất cả (${REAL_BANKS.length})` },
              { key: 'transfer' as BankFilter, label: `Chuyển nhanh 247 (${transferCount})` },
              { key: 'swift' as BankFilter, label: `Có mã SWIFT (${swiftCount})` },
            ].map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => setFilter(item.key)}
                className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                  filter === item.key
                    ? 'bg-[#111318] text-white'
                    : 'bg-[#F6F4EF] text-[#4C5361] hover:bg-[#EBE7DD]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Open Airy Bank Logo Grid — soft flat sand hover, ZERO nested borders */}
        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((bank) => (
            <Link
              key={`${bank.code}-${bank.bin}`}
              to={`/vietqr?bank=${encodeURIComponent(bank.code)}`}
              className="group flex items-center justify-between gap-4 rounded-3xl bg-[#FAF9F6] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#F3EFE6]"
            >
              <div className="flex min-w-0 items-center gap-4">
                <div className="flex h-12 w-24 shrink-0 items-center justify-center rounded-2xl bg-white px-2.5 py-1.5">
                  <img
                    src={bank.logoPath}
                    alt={bank.shortName}
                    loading="lazy"
                    className="max-h-9 w-auto max-w-full object-contain"
                  />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-[#111318]">{bank.shortName}</p>
                  <p className="mt-0.5 truncate text-[11px] text-[#6E7482]">{bank.name}</p>
                  <div className="mt-1.5 flex items-center gap-3 font-mono text-[11px] text-[#4C5361]">
                    <span>BIN {bank.bin}</span>
                    {bank.swiftCode && <span className="text-[#8A909E]">{bank.swiftCode}</span>}
                  </div>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-[#A0A6B2] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#E8432E]" />
            </Link>
          ))}
        </div>

        {visible.length === 0 && (
          <p className="py-16 text-center text-sm text-[#6E7482]">
            Không tìm thấy ngân hàng nào khớp với &ldquo;{query}&rdquo;.
          </p>
        )}
      </div>
    </div>
  );
}
