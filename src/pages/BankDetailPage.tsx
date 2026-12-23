import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { RealPhoto } from '../components/RealPhoto';
import { REAL_BANKS, REAL_BANKS_META } from '../data/realEcosystem';
import { NotFoundPage } from './SystemPages';

export function BankDetailPage() {
  const { code } = useParams();
  const bank = REAL_BANKS.find(
    (b) => b.code.toLowerCase() === (code ?? '').toLowerCase(),
  );

  if (!bank) return <NotFoundPage />;

  const qrUrl = `https://img.vietqr.io/image/${bank.bin}-0000000000-compact2.png?amount=200000&addInfo=KIPAY%20DEMO&accountName=${encodeURIComponent(bank.shortName.toUpperCase())}`;
  const currentIdx = REAL_BANKS.findIndex((b) => b.code === bank.code);
  const neighbors = REAL_BANKS.filter((_, idx) => idx !== currentIdx).slice(0, 6);

  return (
    <div className="bg-white py-12 lg:py-20">
      <SeoHead
        title={`${bank.shortName} (BIN ${bank.bin}) — Tra cứu chuẩn VietQR`}
        description={`Thông tin chính thức của ${bank.name} (${bank.shortName}): mã BIN ${bank.bin}${bank.swiftCode ? `, SWIFT ${bank.swiftCode}` : ''} từ danh bạ VietQR.`}
        path={`/ngan-hang/${bank.code.toLowerCase()}`}
        breadcrumbs={[
          { name: 'Trang chủ', path: '/' },
          { name: 'Danh bạ 78 ngân hàng', path: '/ngan-hang' },
          { name: bank.shortName, path: `/ngan-hang/${bank.code.toLowerCase()}` },
        ]}
      />

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Link
          to="/ngan-hang"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4F5664] hover:text-[#111318]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Quay lại danh bạ {REAL_BANKS.length} ngân hàng
        </Link>

        <div className="mt-10 grid items-center gap-12 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-6">
            <img
              src={bank.logoPath}
              alt={bank.shortName}
              width={180}
              height={68}
              className="h-14 w-auto object-contain"
            />
            <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-[#111318] sm:text-4xl">
              {bank.shortName}
            </h1>
            <p className="mt-2 text-base text-[#4F5664]">{bank.name}</p>

            {/* Verified Factual Metadata from api.vietqr.io/v2/banks */}
            <dl className="mt-8 grid grid-cols-2 gap-6 rounded-3xl bg-[#F6F4EF] p-6">
              <div>
                <dt className="font-mono text-[11px] uppercase text-[#6E7583]">Mã BIN (NAPAS)</dt>
                <dd className="mt-1 font-mono text-xl font-bold text-[#111318]">{bank.bin}</dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase text-[#6E7583]">Mã định danh</dt>
                <dd className="mt-1 font-mono text-xl font-bold text-[#111318]">{bank.code}</dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase text-[#6E7583]">Mã SWIFT</dt>
                <dd className="mt-1 font-mono text-sm font-semibold text-[#111318]">
                  {bank.swiftCode || 'Không có trong danh bạ'}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase text-[#6E7583]">Chuyển nhanh 247</dt>
                <dd className="mt-1 text-sm font-semibold text-[#111318]">
                  {bank.transferSupported ? 'Hỗ trợ theo danh bạ VietQR' : 'Tra cứu hạn chế'}
                </dd>
              </div>
            </dl>

            <p className="mt-4 text-xs leading-relaxed text-[#6E7583]">
              Nguồn dữ liệu công khai:{' '}
              <a
                href={REAL_BANKS_META.source}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-mono text-[#111318] underline underline-offset-2"
              >
                api.vietqr.io/v2/banks <ExternalLink className="h-3 w-3" />
              </a>
              . Trang mang tính tra cứu chuẩn VietQR, không tuyên bố quan hệ đối tác ngân hàng.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to={`/vietqr?bank=${encodeURIComponent(bank.code)}`}
                className="inline-flex items-center gap-2 rounded-full bg-[#111318] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#E8432E]"
              >
                Tạo mã VietQR cho {bank.shortName}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-6">
            <div className="relative flex min-h-[430px] items-center justify-center overflow-hidden rounded-[34px] p-6 sm:p-10">
              <RealPhoto
                id="photo-office"
                alt="Không gian kiến trúc ngân hàng"
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div aria-hidden="true" className="absolute inset-0 bg-[#111318]/45" />
              <div className="relative z-10 w-64 rounded-3xl bg-white p-3 shadow-2xl sm:w-72">
                <img
                  src={qrUrl}
                  alt={`Mã VietQR mẫu của ${bank.shortName}`}
                  width={540}
                  height={640}
                  className="h-auto w-full rounded-2xl"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Neighbor Banks */}
        <div className="mt-20">
          <p className="font-mono text-xs uppercase tracking-wider text-[#6E7583]">
            Tra cứu nhanh ngân hàng khác
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-4">
            {neighbors.map((b) => (
              <Link
                key={b.code}
                to={`/ngan-hang/${b.code.toLowerCase()}`}
                className="inline-flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-[0_2px_10px_rgba(17,19,24,0.06)] ring-1 ring-black/[0.04] transition-all hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(17,19,24,0.08)]"
              >
                <img src={b.logoPath} alt={b.shortName} width={64} height={24} className="h-6 w-auto object-contain" />
                <span className="font-mono text-xs text-[#4F5664]">{b.bin}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
