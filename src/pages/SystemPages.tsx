import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Search } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { ALL_STATIC_ROUTES } from '../data/siteCatalog';
import { REAL_BANKS, REAL_PLATFORMS } from '../data/realEcosystem';

export function SearchPage() {
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();

  const matchedRoutes = useMemo(() => {
    if (!q) return ALL_STATIC_ROUTES.slice(0, 12);
    return ALL_STATIC_ROUTES.filter(
      (r) =>
        r.title.toLowerCase().includes(q) ||
        r.description.toLowerCase().includes(q) ||
        r.group.toLowerCase().includes(q) ||
        r.path.toLowerCase().includes(q),
    );
  }, [q]);

  const matchedBanks = useMemo(() => {
    if (!q) return REAL_BANKS.slice(0, 6);
    return REAL_BANKS.filter(
      (b) =>
        b.shortName.toLowerCase().includes(q) ||
        b.name.toLowerCase().includes(q) ||
        b.code.toLowerCase().includes(q) ||
        b.bin.includes(q) ||
        (b.swiftCode ?? '').toLowerCase().includes(q),
    ).slice(0, 12);
  }, [q]);

  const matchedPlatforms = useMemo(() => {
    if (!q) return [];
    return REAL_PLATFORMS.filter(
      (p) => p.name.toLowerCase().includes(q) || p.note.toLowerCase().includes(q),
    );
  }, [q]);

  return (
    <div className="bg-white py-14 lg:py-22">
      <SeoHead
        title="Tìm kiếm toàn trang"
        description="Tìm kiếm nhanh mọi trang nội dung, 78 ngân hàng theo tên hoặc mã BIN và tài liệu kỹ thuật trên KiPay."
        path="/tim-kiem"
        breadcrumbs={[
          { name: 'Trang chủ', path: '/' },
          { name: 'Tìm kiếm', path: '/tim-kiem' },
        ]}
      />

      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <h1 className="text-3xl font-extrabold tracking-tight text-[#111318] sm:text-4xl">
          Tìm kiếm trên KiPay.
        </h1>

        <div className="relative mt-6">
          <Search className="pointer-events-none absolute top-1/2 left-5 h-5 w-5 -translate-y-1/2 text-[#6E7583]" />
          <input
            type="search"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Nhập tên ngân hàng, mã BIN (970436), quán cà phê, HMAC, WooCommerce..."
            className="w-full rounded-full bg-[#F6F4EF] py-4 pr-6 pl-14 text-base text-[#111318] outline-none placeholder:text-[#7E8594] focus:ring-2 focus:ring-[#111318]/20"
          />
        </div>

        {/* Matched Banks */}
        {matchedBanks.length > 0 && (
          <section className="mt-12">
            <p className="font-mono text-xs uppercase tracking-wider text-[#6E7583]">
              Ngân hàng ({matchedBanks.length})
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {matchedBanks.map((b) => (
                <Link
                  key={`${b.code}-${b.bin}`}
                  to={`/ngan-hang/${b.code.toLowerCase()}`}
                  className="flex items-center justify-between gap-3 rounded-2xl bg-white p-4 shadow-[0_2px_10px_rgba(17,19,24,0.05)] ring-1 ring-black/[0.05] transition-all hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(17,19,24,0.08)]"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <img src={b.logoPath} alt={b.shortName} width={60} height={22} className="h-5 w-auto shrink-0 object-contain" />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-[#111318]">{b.shortName}</p>
                      <p className="font-mono text-[11px] text-[#4F5664]">BIN {b.bin}</p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#5C6370]" />
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Matched Platforms */}
        {matchedPlatforms.length > 0 && (
          <section className="mt-10">
            <p className="font-mono text-xs uppercase tracking-wider text-[#6E7583]">
              Công cụ tích hợp ({matchedPlatforms.length})
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              {matchedPlatforms.map((p) => (
                <a
                  key={p.name}
                  href={p.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#F6F4EF] px-4 py-2 text-xs font-semibold text-[#111318] hover:bg-[#EDE9E0]"
                >
                  <img src={p.logo} alt={p.name} width={16} height={16} className="h-4 w-4 object-contain" />
                  {p.name}
                </a>
              ))}
            </div>
          </section>
        )}

        {/* Matched Pages */}
        <section className="mt-10">
          <p className="font-mono text-xs uppercase tracking-wider text-[#6E7583]">
            Trang nội dung ({matchedRoutes.length})
          </p>
          <div className="mt-4 divide-y divide-[#F1EFE9]">
            {matchedRoutes.map((route) => (
              <Link
                key={route.path}
                to={route.path}
                className="group flex items-center justify-between gap-4 py-4"
              >
                <div>
                  <span className="font-mono text-[11px] text-[#E8432E]">{route.group}</span>
                  <h2 className="text-base font-bold text-[#111318] group-hover:text-[#E8432E]">
                    {route.title}
                  </h2>
                  <p className="mt-0.5 text-xs text-[#4F5664]">{route.description}</p>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-[#6E7583] group-hover:text-[#E8432E]" />
              </Link>
            ))}
          </div>

          {q && matchedRoutes.length === 0 && matchedBanks.length === 0 && matchedPlatforms.length === 0 && (
            <p className="py-12 text-center text-sm text-[#4F5664]">
              Không có kết quả nào khớp với &ldquo;{query}&rdquo;.
            </p>
          )}
        </section>
      </div>
    </div>
  );
}

export function SitemapHtmlPage() {
  const groups = Array.from(new Set(ALL_STATIC_ROUTES.map((r) => r.group)));

  return (
    <div className="bg-white py-14 lg:py-22">
      <SeoHead
        title="Sơ đồ website"
        description="Danh mục đầy đủ toàn bộ các trang giới thiệu, giải pháp, tài liệu và 78 trang chi tiết ngân hàng trên kipay.vn."
        path="/so-do-trang"
        breadcrumbs={[
          { name: 'Trang chủ', path: '/' },
          { name: 'Sơ đồ trang', path: '/so-do-trang' },
        ]}
      />

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <p className="font-mono text-xs text-[#E8432E]">Sơ đồ toàn trang</p>
        <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-[#111318]">
          Toàn bộ các trang trên kipay.vn.
        </h1>
        <p className="mt-3 text-sm text-[#4F5664]">
          Gồm {ALL_STATIC_ROUTES.length} trang chuyên mục và {REAL_BANKS.length} trang tra cứu chi
          tiết ngân hàng Việt Nam (tổng {ALL_STATIC_ROUTES.length + REAL_BANKS.length} đường dẫn hoạt
          động).
        </p>

        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {groups.map((grp) => (
            <div key={grp}>
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#E8432E]">
                {grp}
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {ALL_STATIC_ROUTES.filter((r) => r.group === grp).map((r) => (
                  <li key={r.path}>
                    <Link to={r.path} className="font-medium text-[#111318] hover:text-[#E8432E]">
                      {r.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#E8432E]">
            78 trang chi tiết ngân hàng (/ngan-hang/:code)
          </h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {REAL_BANKS.map((b) => (
              <Link
                key={`${b.code}-${b.bin}`}
                to={`/ngan-hang/${b.code.toLowerCase()}`}
                className="rounded-full bg-[#F6F4EF] px-3.5 py-1.5 text-xs font-medium text-[#111318] hover:bg-[#111318] hover:text-white"
              >
                {b.shortName} ({b.bin})
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function NotFoundPage() {
  return (
    <div className="bg-white py-24 lg:py-32">
      <SeoHead
        title="Không tìm thấy trang (404)"
        description="Đường dẫn bạn truy cập không tồn tại trên kipay.vn."
        path="/404"
      />
      <div className="mx-auto max-w-2xl px-5 text-center sm:px-8">
        <p className="font-mono text-xs font-semibold text-[#E8432E]">404</p>
        <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-[#111318] sm:text-5xl">
          Không tìm thấy trang này.
        </h1>
        <p className="mt-4 text-sm text-[#4F5664]">
          Đường dẫn có thể đã thay đổi hoặc chưa tồn tại. Bạn có thể quay về trang chủ hoặc tìm kiếm
          nhanh bên dưới.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full bg-[#111318] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#E8432E]"
          >
            Về trang chủ <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/tim-kiem"
            className="inline-flex items-center gap-2 rounded-full bg-[#F6F4EF] px-6 py-3.5 text-sm font-semibold text-[#111318] hover:bg-[#EDE9E0]"
          >
            Tìm kiếm toàn trang
          </Link>
        </div>
      </div>
    </div>
  );
}
