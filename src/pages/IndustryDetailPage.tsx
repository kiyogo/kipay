import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { RealPhoto } from '../components/RealPhoto';
import { INDUSTRY_PAGES } from '../data/siteCatalog';
import { REAL_BANKS, REAL_PLATFORMS } from '../data/realEcosystem';
import { NotFoundPage } from './SystemPages';

export function IndustryDetailPage() {
  const { slug } = useParams();
  const spec = INDUSTRY_PAGES.find((item) => item.slug === slug);

  if (!spec) return <NotFoundPage />;

  const featuredBanks = spec.featuredBankCodes
    .map((c) => REAL_BANKS.find((b) => b.code === c))
    .filter((b): b is NonNullable<typeof b> => Boolean(b));

  const primaryBank = featuredBanks[0] ?? REAL_BANKS[0];
  const sampleQrUrl = `https://img.vietqr.io/image/${primaryBank.bin}-0000000000-compact2.png?amount=${spec.exampleAmount}&addInfo=${encodeURIComponent(spec.recommendedNoteFormat)}&accountName=${encodeURIComponent('KIPAY DEMO')}`;

  const matchedPlatforms = (spec.featuredPlatforms ?? [])
    .map((name) => REAL_PLATFORMS.find((p) => p.name === name))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const siblings = INDUSTRY_PAGES.filter((i) => i.slug !== spec.slug).slice(0, 4);

  return (
    <div className="bg-white pb-24">
      <SeoHead
        title={`Giải pháp cho ${spec.name}`}
        description={spec.subtitle}
        path={`/giai-phap/${spec.slug}`}
        breadcrumbs={[
          { name: 'Trang chủ', path: '/' },
          { name: 'Giải pháp', path: '/giai-phap' },
          { name: spec.name, path: `/giai-phap/${spec.slug}` },
        ]}
      />

      {/* 5 GENUINELY DIFFERENT HERO ARCHETYPES — NEVER ONE COOKIE-CUTTER HERO */}
      {spec.layout === 'fullbleed' && (
        <section className="relative overflow-hidden bg-[#111318]">
          <RealPhoto
            id={spec.primaryPhoto}
            alt={spec.primaryAlt}
            priority
            sizes="100vw"
            className="h-[540px] w-full object-cover sm:h-[620px]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#111318]/90 via-[#111318]/45 to-[#111318]/20"
          />
          <div className="absolute inset-0 mx-auto flex max-w-7xl flex-col justify-between px-5 py-10 sm:px-8 lg:py-14">
            <Link
              to="/giai-phap"
              className="inline-flex w-fit items-center gap-1.5 rounded-full bg-white/15 px-4 py-2 text-xs font-semibold text-white backdrop-blur-md hover:bg-white/25"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Giải pháp ngành nghề
            </Link>

            <div className="max-w-2xl text-white">
              <p className="font-mono text-xs text-white/80">{spec.shortTag}</p>
              <h1 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl lg:leading-[1.06]">
                {spec.headline}
              </h1>
              <p className="mt-4 max-w-xl text-base text-white/85">{spec.subtitle}</p>
            </div>
          </div>
        </section>
      )}

      {spec.layout === 'panorama' && (
        <section className="mx-auto max-w-7xl px-5 pt-10 sm:px-8 lg:pt-16">
          <Link
            to="/giai-phap"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4F5664] hover:text-[#111318]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Giải pháp ngành nghề
          </Link>
          <div className="mt-6 grid items-end gap-6 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="font-mono text-xs text-[#E8432E]">{spec.shortTag}</p>
              <h1 className="mt-2.5 text-4xl font-extrabold tracking-tight text-[#111318] sm:text-5xl">
                {spec.headline}
              </h1>
            </div>
            <p className="text-sm leading-relaxed text-[#4F5664] lg:col-span-4">{spec.subtitle}</p>
          </div>
          <div className="mt-10 overflow-hidden rounded-[36px] shadow-2xl">
            <RealPhoto
              id={spec.primaryPhoto}
              alt={spec.primaryAlt}
              priority
              sizes="100vw"
              className="aspect-[21/9] min-h-[260px] w-full object-cover"
            />
          </div>
        </section>
      )}

      {spec.layout === 'lookbook' && (
        <section className="mx-auto max-w-7xl px-5 pt-10 sm:px-8 lg:pt-16">
          <Link
            to="/giai-phap"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4F5664] hover:text-[#111318]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Giải pháp ngành nghề
          </Link>
          <div className="mt-8 grid items-center gap-12 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-5">
              <p className="font-mono text-xs text-[#E8432E]">{spec.name}</p>
              <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-[#111318] sm:text-5xl lg:leading-[1.08]">
                {spec.headline}
              </h1>
              <p className="mt-5 text-base leading-relaxed text-[#4F5664]">{spec.subtitle}</p>
              <div className="mt-8 flex flex-wrap items-center gap-5">
                {featuredBanks.map((b) => (
                  <img key={b.code} src={b.logoPath} alt={b.shortName} width={68} height={24} className="h-6 w-auto object-contain" />
                ))}
              </div>
            </div>
            <div className="grid grid-cols-12 items-end gap-5 lg:col-span-7">
              <div className="col-span-7 overflow-hidden rounded-[30px] shadow-xl">
                <RealPhoto
                  id={spec.primaryPhoto}
                  alt={spec.primaryAlt}
                  priority
                  sizes="(max-width: 1024px) 60vw, 35vw"
                  className="aspect-[3/4] w-full object-cover"
                />
              </div>
              <div className="col-span-5 overflow-hidden rounded-[26px] shadow-lg">
                <RealPhoto
                  id={spec.secondaryPhoto}
                  alt={spec.secondaryAlt}
                  sizes="(max-width: 1024px) 40vw, 24vw"
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>
      )}

      {spec.layout === 'asymmetric-pair' && (
        <section className="bg-[#F6F4EF] pt-10 pb-20 lg:pt-16 lg:pb-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <Link
              to="/giai-phap"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4F5664] hover:text-[#111318]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Giải pháp ngành nghề
            </Link>
            <div className="mt-8 grid items-center gap-12 lg:grid-cols-12">
              <div className="relative min-w-0 pb-10 lg:col-span-7">
                <div className="overflow-hidden rounded-[34px] shadow-2xl">
                  <RealPhoto
                    id={spec.primaryPhoto}
                    alt={spec.primaryAlt}
                    priority
                    sizes="(max-width: 1024px) 100vw, 56vw"
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>
                <div className="hidden w-52 overflow-hidden rounded-2xl shadow-2xl ring-4 ring-[#F6F4EF] sm:absolute sm:right-4 sm:bottom-0 sm:block">
                  <RealPhoto
                    id={spec.secondaryPhoto}
                    alt={spec.secondaryAlt}
                    sizes="220px"
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>
              </div>
              <div className="min-w-0 lg:col-span-5">
                <p className="font-mono text-xs text-[#E8432E]">{spec.shortTag}</p>
                <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-[#111318] sm:text-5xl lg:leading-[1.08]">
                  {spec.headline}
                </h1>
                <p className="mt-5 text-base leading-relaxed text-[#4F5664]">{spec.subtitle}</p>
              </div>
            </div>
          </div>
        </section>
      )}

      {spec.layout === 'split-dark' && (
        <section className="bg-[#111318] pt-10 pb-20 text-white lg:pt-16 lg:pb-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <Link
              to="/giai-phap"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/70 hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Giải pháp ngành nghề
            </Link>
            <div className="mt-8 grid items-center gap-12 lg:grid-cols-12">
              <div className="min-w-0 lg:col-span-5">
                <p className="font-mono text-xs text-[#E8432E]">{spec.shortTag}</p>
                <h1 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl lg:leading-[1.08]">
                  {spec.headline}
                </h1>
                <p className="mt-5 text-sm leading-relaxed text-white/75 sm:text-base">
                  {spec.subtitle}
                </p>
                {matchedPlatforms.length > 0 && (
                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    {matchedPlatforms.map((p) => (
                      <div
                        key={p.name}
                        className="inline-flex items-center gap-2.5 rounded-full bg-white/10 py-1.5 pr-3.5 pl-2 text-xs font-medium text-white"
                      >
                        <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white p-1">
                          <img src={p.logo} alt={p.name} width={16} height={16} className="h-4 w-4 object-contain" />
                        </span>
                        <span>{p.name}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <div className="min-w-0 lg:col-span-7">
                <div className="overflow-hidden rounded-[34px] shadow-2xl">
                  <RealPhoto
                    id={spec.primaryPhoto}
                    alt={spec.primaryAlt}
                    priority
                    sizes="(max-width: 1024px) 100vw, 56vw"
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Practical Industry Context + Live Real VietQR Specimen */}
      <section className="mx-auto mt-20 max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-12">
          <div className="min-w-0 space-y-8 lg:col-span-6">
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight text-[#111318]">
                {spec.sectionHeading}
              </h2>
            </div>

            <div className="space-y-6">
              {spec.keyPoints.map((pt) => (
                <div key={pt.title}>
                  <h3 className="text-lg font-bold text-[#111318]">{pt.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#4F5664]">{pt.detail}</p>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <p className="text-xs font-medium text-[#6E7583]">Ngân hàng tiêu biểu theo chuẩn VietQR</p>
              <div className="mt-3 flex flex-wrap items-center gap-5">
                {featuredBanks.map((b) => (
                  <Link key={b.code} to={`/ngan-hang/${b.code.toLowerCase()}`} title={b.shortName}>
                    <img src={b.logoPath} alt={b.shortName} width={72} height={26} className="h-7 w-auto object-contain" />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Live Real img.vietqr.io Specimen Staged over Secondary Real Photo */}
          <div className="min-w-0 lg:col-span-6">
            <div className="relative flex min-h-[430px] items-center justify-center overflow-hidden rounded-[34px] p-6 sm:p-10">
              <RealPhoto
                id={spec.secondaryPhoto}
                alt={spec.secondaryAlt}
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div aria-hidden="true" className="absolute inset-0 bg-[#111318]/45" />

              <div className="relative z-10 w-64 rounded-3xl bg-white p-3 shadow-2xl sm:w-72">
                <img
                  src={sampleQrUrl}
                  alt={`Mã VietQR minh họa cho ${spec.name}`}
                  width={540}
                  height={640}
                  loading="lazy"
                  className="h-auto w-full rounded-2xl"
                />
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-[#4F5664]">
              <span className="font-mono">
                Cú pháp gợi ý: <strong className="text-[#111318]">{spec.recommendedNoteFormat}</strong>
              </span>
              <div className="flex items-center gap-4">
                <Link
                  to={`/vietqr?bank=${primaryBank.code}`}
                  className="inline-flex items-center gap-1 font-semibold text-[#E8432E] hover:underline"
                >
                  Tùy chỉnh trong Studio <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <a
                  href={sampleQrUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#111318]"
                >
                  Ảnh gốc <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Other Industries */}
        <div className="mt-24">
          <p className="font-mono text-xs uppercase tracking-wider text-[#6E7583]">
            Khám phá ngành nghề khác
          </p>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {siblings.map((item) => (
              <Link key={item.slug} to={`/giai-phap/${item.slug}`} className="group block">
                <div className="overflow-hidden rounded-2xl">
                  <RealPhoto
                    id={item.primaryPhoto}
                    alt={item.primaryAlt}
                    sizes="(max-width: 768px) 100vw, 25vw"
                    className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <p className="mt-3 text-base font-bold text-[#111318] group-hover:text-[#E8432E]">
                  {item.name}
                </p>
                <p className="mt-0.5 text-xs text-[#4F5664]">{item.shortTag}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
