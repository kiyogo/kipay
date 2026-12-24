import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ExternalLink, Search } from 'lucide-react';
import { RealPhoto } from '../components/RealPhoto';
import { SeoHead } from '../components/SeoHead';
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
      <SeoHead
        title={`Danh bạ ${REAL_BANKS_META.totalInRegistry} ngân hàng Việt Nam (BIN, SWIFT)`}
        description="Tra cứu đầy đủ 78 ngân hàng và tổ chức thanh toán trong danh bạ công khai VietQR kèm logo chính thức, mã BIN 6 số và mã SWIFT."
        path="/ngan-hang"
        breadcrumbs={[
          { name: 'Trang chủ', path: '/' },
          { name: '78 Ngân hàng', path: '/ngan-hang' },
        ]}
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7">
            <div className="flex items-center gap-3">
              <img src="/logos/vietqr-official.svg" alt="VietQR" width={82} height={26} className="h-6 w-auto" />
              <img src="/logos/napas247-official.svg" alt="NAPAS 247" width={78} height={16} className="h-3.5 w-auto" />
            </div>
            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-[#111318] sm:text-5xl">
              Danh bạ {REAL_BANKS_META.totalInRegistry} ngân hàng Việt Nam.
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#4F5664]">
              Toàn bộ tên, mã BIN, mã SWIFT và logo ngân hàng tải trực tiếp từ{' '}
              <a
                href={REAL_BANKS_META.source}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-mono text-[#111318] underline decoration-[#E8432E] underline-offset-4"
              >
                api.vietqr.io/v2/banks
                <ExternalLink className="h-3 w-3" />
              </a>
              . Bấm từng ngân hàng để xem trang chi tiết và tạo mã VietQR riêng.
            </p>
          </div>

          <div className="hidden lg:col-span-5 lg:block">
            <div className="overflow-hidden rounded-[6px]">
              <RealPhoto
                id="art-dark-phone-vietqr"
                alt="Điện thoại hiển thị mã VietQR ngân hàng trên nền tối"
                priority
                sizes="480px"
                className="aspect-[21/9] w-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Search, Filter */}
        <div className="mt-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="relative w-full sm:max-w-sm">
            <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#6E7583]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tìm tên ngân hàng, mã BIN (970436) hoặc SWIFT..."
              className="w-full rounded-[6px] border border-[#E2E8F0] bg-white py-3 pr-5 pl-11 text-sm text-[#111318] outline-none placeholder:text-[#6E7583] focus:border-[#1456C6]"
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
                className={`cursor-pointer rounded-[6px] px-4 py-2 text-xs font-semibold transition-colors ${
                  filter === item.key
                    ? 'bg-[#111318] text-white'
                    : 'border border-[#E2E8F0] bg-white text-[#373E4C] hover:border-[#1456C6]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Open Airy Bank Grid linking to dedicated /ngan-hang/:code pages */}
        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((bank) => (
            <Link
              key={`${bank.code}-${bank.bin}`}
              to={`/ngan-hang/${bank.code.toLowerCase()}`}
              className="group flex items-center justify-between gap-4 rounded-[6px] bg-[#FAF9F6] p-5 transition-colors hover:bg-[#F3EFE6]"
            >
              <div className="flex min-w-0 items-center gap-4">
                <div className="flex h-12 w-24 shrink-0 items-center justify-center rounded-[6px] bg-white px-2.5 py-1.5">
                  <img
                    src={bank.logoPath}
                    alt={bank.shortName}
                    width={96}
                    height={36}
                    loading="lazy"
                    className="max-h-9 w-auto max-w-full object-contain"
                  />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-[#111318]">{bank.shortName}</p>
                  <p className="mt-0.5 truncate text-[11px] text-[#4F5664]">{bank.name}</p>
                  <div className="mt-1.5 flex items-center gap-3 font-mono text-[11px] text-[#373E4C]">
                    <span>BIN {bank.bin}</span>
                    {bank.swiftCode && <span className="text-[#6E7583]">{bank.swiftCode}</span>}
                  </div>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-[#6E7583]" />
            </Link>
          ))}
        </div>

        {visible.length === 0 && (
          <p className="py-16 text-center text-sm text-[#4F5664]">
            Không tìm thấy ngân hàng nào khớp với &ldquo;{query}&rdquo;.
          </p>
        )}
      </div>
    </div>
  );
}
