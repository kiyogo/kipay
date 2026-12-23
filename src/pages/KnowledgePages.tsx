import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ChevronDown, ExternalLink } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { RealPhoto } from '../components/RealPhoto';
import { FAQ_LIST, KNOWLEDGE_ARTICLES } from '../data/siteCatalog';
import { NotFoundPage } from './SystemPages';

export function KnowledgeHubPage() {
  const lead = KNOWLEDGE_ARTICLES[0];
  const rest = KNOWLEDGE_ARTICLES.slice(1);

  return (
    <div className="bg-white py-14 lg:py-22">
      <SeoHead
        title="Kiến thức thanh toán VietQR"
        description="Các bài viết nền tảng có dẫn nguồn công khai về chuẩn VietQR EMVCo, NAPAS 247, mã BIN ngân hàng Việt Nam và xác thực Webhook HMAC-SHA256."
        path="/kien-thuc"
        breadcrumbs={[
          { name: 'Trang chủ', path: '/' },
          { name: 'Kiến thức', path: '/kien-thuc' },
        ]}
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <p className="font-mono text-xs text-[#E8432E]">Kiến thức chuẩn mở</p>
        <h1 className="mt-3 max-w-2xl text-4xl font-extrabold tracking-tight text-[#111318] sm:text-5xl">
          Hiểu đúng về VietQR và thanh toán trực tiếp tại Việt Nam.
        </h1>

        {/* Editorial Lead Article */}
        <Link
          to={`/kien-thuc/${lead.slug}`}
          className="group mt-12 grid items-center gap-10 lg:grid-cols-12"
        >
          <div className="overflow-hidden rounded-[34px] shadow-xl lg:col-span-7">
            <RealPhoto
              id={lead.photo}
              alt={lead.photoAlt}
              priority
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
          </div>
          <div className="lg:col-span-5">
            <span className="font-mono text-xs text-[#E8432E]">
              {lead.category} · {lead.readTime}
            </span>
            <h2 className="mt-3 text-2xl font-extrabold text-[#111318] group-hover:text-[#E8432E] sm:text-3xl">
              {lead.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#4F5664] sm:text-base">
              {lead.summary}
            </p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#111318]">
              Đọc bài viết <ArrowRight className="h-4 w-4" />
            </span>
          </div>
        </Link>

        {/* Remaining Editorial Stories */}
        <div className="mt-20 grid gap-10 md:grid-cols-3">
          {rest.map((article) => (
            <Link key={article.slug} to={`/kien-thuc/${article.slug}`} className="group block">
              <div className="overflow-hidden rounded-[26px]">
                <RealPhoto
                  id={article.photo}
                  alt={article.photoAlt}
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>
              <p className="mt-4 font-mono text-xs text-[#6E7583]">
                {article.category} · {article.readTime}
              </p>
              <h3 className="mt-2 text-lg font-bold text-[#111318] group-hover:text-[#E8432E]">
                {article.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#4F5664]">{article.summary}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export function KnowledgeArticlePage() {
  const { slug } = useParams();
  const article = KNOWLEDGE_ARTICLES.find((a) => a.slug === slug);

  if (!article) return <NotFoundPage />;

  const others = KNOWLEDGE_ARTICLES.filter((a) => a.slug !== article.slug);

  return (
    <article className="bg-white py-12 lg:py-20">
      <SeoHead
        title={article.title}
        description={article.summary}
        path={`/kien-thuc/${article.slug}`}
        breadcrumbs={[
          { name: 'Trang chủ', path: '/' },
          { name: 'Kiến thức', path: '/kien-thuc' },
          { name: article.title, path: `/kien-thuc/${article.slug}` },
        ]}
      />

      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <Link
          to="/kien-thuc"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4F5664] hover:text-[#111318]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Tất cả bài viết kiến thức
        </Link>

        <p className="mt-8 font-mono text-xs text-[#E8432E]">
          {article.category} · {article.readTime}
        </p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#111318] sm:text-5xl lg:leading-[1.1]">
          {article.title}
        </h1>
        <p className="mt-5 text-base leading-relaxed text-[#4F5664] sm:text-lg">
          {article.summary}
        </p>

        <div className="mt-10 overflow-hidden rounded-[32px] shadow-xl">
          <RealPhoto
            id={article.photo}
            alt={article.photoAlt}
            priority
            sizes="(max-width: 1024px) 100vw, 840px"
            className="aspect-[16/9] w-full object-cover"
          />
        </div>

        <div className="mt-12 space-y-10">
          {article.paragraphs.map((p) => (
            <section key={p.heading}>
              <h2 className="text-xl font-bold text-[#111318] sm:text-2xl">{p.heading}</h2>
              <p className="mt-3 text-sm leading-7 text-[#373E4C] sm:text-base">{p.content}</p>
            </section>
          ))}
        </div>

        {/* Cited Sources */}
        <div className="mt-12 rounded-3xl bg-[#F6F4EF] p-6">
          <p className="font-mono text-xs uppercase tracking-wider text-[#6E7583]">
            Nguồn tham chiếu công khai
          </p>
          <div className="mt-3 flex flex-wrap gap-4">
            {article.sources.map((src) => (
              <a
                key={src.url}
                href={src.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#111318] underline decoration-[#E8432E] underline-offset-4"
              >
                {src.label}
                <ExternalLink className="h-3 w-3" />
              </a>
            ))}
          </div>
        </div>

        {/* More Articles */}
        <div className="mt-16">
          <p className="font-mono text-xs uppercase tracking-wider text-[#6E7583]">Bài viết khác</p>
          <div className="mt-5 grid gap-5 sm:grid-cols-3">
            {others.map((item) => (
              <Link
                key={item.slug}
                to={`/kien-thuc/${item.slug}`}
                className="rounded-2xl bg-[#FAF9F6] p-5 transition-colors hover:bg-[#F3EFE6]"
              >
                <p className="text-sm font-bold text-[#111318]">{item.title}</p>
                <p className="mt-2 font-mono text-[11px] text-[#6E7583]">{item.readTime}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}

export function FaqPage() {
  const [openIdx, setOpenIdx] = useState<number>(0);

  return (
    <div className="bg-white py-14 lg:py-22">
      <SeoHead
        title="Câu hỏi thường gặp"
        description="Giải đáp minh bạch các câu hỏi về chuẩn VietQR, danh bạ 78 ngân hàng và phạm vi website giới thiệu KiPay."
        path="/hoi-dap"
        breadcrumbs={[
          { name: 'Trang chủ', path: '/' },
          { name: 'Câu hỏi thường gặp', path: '/hoi-dap' },
        ]}
      />

      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <p className="font-mono text-xs text-[#E8432E]">Giải đáp minh bạch</p>
        <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-[#111318] sm:text-5xl">
          Câu hỏi thường gặp.
        </h1>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#4F5664] sm:text-base">
          Mọi câu trả lời đều dựa trên hiện trạng thực tế của dự án KiPay và các chuẩn công khai tại
          Việt Nam.
        </p>

        <div className="mt-12 space-y-3">
          {FAQ_LIST.map((item, idx) => {
            const open = openIdx === idx;
            return (
              <div key={item.q} className="rounded-3xl bg-[#F6F4EF] px-6 py-5">
                <button
                  type="button"
                  aria-expanded={open}
                  onClick={() => setOpenIdx(open ? -1 : idx)}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 text-left"
                >
                  <span className="text-base font-bold text-[#111318]">{item.q}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#4F5664] transition-transform duration-200 ${
                      open ? 'rotate-180 text-[#E8432E]' : ''
                    }`}
                  />
                </button>
                {open && (
                  <p className="mt-3 pr-6 text-sm leading-relaxed text-[#4F5664]">{item.a}</p>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-4">
          <Link
            to="/lien-he"
            className="inline-flex items-center gap-2 rounded-full bg-[#111318] px-6 py-3 text-sm font-semibold text-white hover:bg-[#E8432E]"
          >
            Đặt câu hỏi qua GitHub <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/ve-kipay"
            className="text-sm font-semibold text-[#4F5664] hover:text-[#111318]"
          >
            Xem bảng nguồn kiểm chứng →
          </Link>
        </div>
      </div>
    </div>
  );
}
