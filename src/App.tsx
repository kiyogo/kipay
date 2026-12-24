import { Component, Suspense, lazy, type ComponentType, type ReactNode } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';

function isChunkLoadError(err: unknown): boolean {
  const msg = err instanceof Error ? err.message : String(err ?? '');
  return /Failed to fetch dynamically imported module|Importing a module script failed|Loading chunk|ChunkLoadError/i.test(
    msg,
  );
}

function lazyWithRetry<T extends ComponentType<unknown>>(
  importer: () => Promise<{ default: T }>,
) {
  return lazy(async () => {
    try {
      return await importer();
    } catch (err) {
      if (isChunkLoadError(err)) {
        const key = 'kipay_chunk_reload';
        if (!sessionStorage.getItem(key)) {
          sessionStorage.setItem(key, '1');
          window.location.reload();
          return new Promise<{ default: T }>(() => {});
        }
      }
      throw err;
    }
  });
}

class RouteErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: unknown) {
    if (isChunkLoadError(error)) {
      const key = 'kipay_chunk_reload';
      if (!sessionStorage.getItem(key)) {
        sessionStorage.setItem(key, '1');
        window.location.reload();
      }
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-[60vh] flex-col items-center justify-center bg-white px-6 text-center">
          <p className="text-lg font-bold text-[#0B1F3A]">Trang đang cập nhật phiên bản mới</p>
          <p className="mt-2 max-w-md text-sm text-[#4F5664]">
            Bấm tải lại để hiển thị đầy đủ nội dung mới nhất của KiPay.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-6 cursor-pointer rounded-[6px] bg-[#1456C6] px-6 py-3 text-sm font-semibold text-white"
          >
            Tải lại trang
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

// Route-based code splitting with automatic stale-chunk recovery
const ProductsOverviewPage = lazyWithRetry(() =>
  import('./pages/ProductsOverviewPage').then((m) => ({ default: m.ProductsOverviewPage })),
);
const ProductDetailPage = lazyWithRetry(() =>
  import('./pages/ProductDetailPage').then((m) => ({ default: m.ProductDetailPage })),
);
const HowItWorksPage = lazyWithRetry(() =>
  import('./pages/HowItWorksPage').then((m) => ({ default: m.HowItWorksPage })),
);
const SolutionsPage = lazyWithRetry(() =>
  import('./pages/SolutionsPage').then((m) => ({ default: m.SolutionsPage })),
);
const IndustryDetailPage = lazyWithRetry(() =>
  import('./pages/IndustryDetailPage').then((m) => ({ default: m.IndustryDetailPage })),
);
const BanksPage = lazyWithRetry(() =>
  import('./pages/BanksPage').then((m) => ({ default: m.BanksPage })),
);
const BankDetailPage = lazyWithRetry(() =>
  import('./pages/BankDetailPage').then((m) => ({ default: m.BankDetailPage })),
);
const VietQrStudioPage = lazyWithRetry(() =>
  import('./pages/VietQrStudioPage').then((m) => ({ default: m.VietQrStudioPage })),
);
const IntegrationsPage = lazyWithRetry(() =>
  import('./pages/IntegrationsPage').then((m) => ({ default: m.IntegrationsPage })),
);
const CommerceIntegrationsPage = lazyWithRetry(() =>
  import('./pages/IntegrationCategoryPages').then((m) => ({
    default: m.CommerceIntegrationsPage,
  })),
);
const NotifyIntegrationsPage = lazyWithRetry(() =>
  import('./pages/IntegrationCategoryPages').then((m) => ({
    default: m.NotifyIntegrationsPage,
  })),
);
const BackendIntegrationsPage = lazyWithRetry(() =>
  import('./pages/IntegrationCategoryPages').then((m) => ({
    default: m.BackendIntegrationsPage,
  })),
);
const DocsPage = lazyWithRetry(() =>
  import('./pages/DocsPage').then((m) => ({ default: m.DocsPage })),
);
const BinReferencePage = lazyWithRetry(() =>
  import('./pages/DeveloperSubPages').then((m) => ({ default: m.BinReferencePage })),
);
const WebhookSecurityGuidePage = lazyWithRetry(() =>
  import('./pages/DeveloperSubPages').then((m) => ({ default: m.WebhookSecurityGuidePage })),
);
const KnowledgeHubPage = lazyWithRetry(() =>
  import('./pages/KnowledgePages').then((m) => ({ default: m.KnowledgeHubPage })),
);
const KnowledgeArticlePage = lazyWithRetry(() =>
  import('./pages/KnowledgePages').then((m) => ({ default: m.KnowledgeArticlePage })),
);
const FaqPage = lazyWithRetry(() =>
  import('./pages/KnowledgePages').then((m) => ({ default: m.FaqPage })),
);
const SecurityPage = lazyWithRetry(() =>
  import('./pages/SecurityPage').then((m) => ({ default: m.SecurityPage })),
);
const AboutPage = lazyWithRetry(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })),
);
const BrandIdentityPage = lazyWithRetry(() =>
  import('./pages/BrandIdentityPage').then((m) => ({ default: m.BrandIdentityPage })),
);
const ContactPage = lazyWithRetry(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })),
);
const SearchPage = lazyWithRetry(() =>
  import('./pages/SystemPages').then((m) => ({ default: m.SearchPage })),
);
const SitemapHtmlPage = lazyWithRetry(() =>
  import('./pages/SystemPages').then((m) => ({ default: m.SitemapHtmlPage })),
);
const NotFoundPage = lazyWithRetry(() =>
  import('./pages/SystemPages').then((m) => ({ default: m.NotFoundPage })),
);

function RouteFallback() {
  return <div className="min-h-[60vh] bg-white" aria-busy="true" />;
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <RouteErrorBoundary>
          <Suspense fallback={<RouteFallback />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/san-pham" element={<ProductsOverviewPage />} />
              <Route path="/san-pham/:slug" element={<ProductDetailPage />} />
              <Route path="/cach-hoat-dong" element={<HowItWorksPage />} />
              <Route path="/giai-phap" element={<SolutionsPage />} />
              <Route path="/giai-phap/:slug" element={<IndustryDetailPage />} />
              <Route path="/ngan-hang" element={<BanksPage />} />
              <Route path="/ngan-hang/:code" element={<BankDetailPage />} />
              <Route path="/vietqr" element={<VietQrStudioPage />} />
              <Route path="/tich-hop" element={<IntegrationsPage />} />
              <Route path="/tich-hop/thuong-mai-dien-tu" element={<CommerceIntegrationsPage />} />
              <Route path="/tich-hop/thong-bao-tu-dong" element={<NotifyIntegrationsPage />} />
              <Route path="/tich-hop/cong-nghe-backend" element={<BackendIntegrationsPage />} />
              <Route path="/tai-lieu" element={<DocsPage />} />
              <Route path="/tai-lieu/ma-bin-ngan-hang" element={<BinReferencePage />} />
              <Route path="/tai-lieu/kiem-tra-chu-ky-webhook" element={<WebhookSecurityGuidePage />} />
              <Route path="/kien-thuc" element={<KnowledgeHubPage />} />
              <Route path="/kien-thuc/:slug" element={<KnowledgeArticlePage />} />
              <Route path="/hoi-dap" element={<FaqPage />} />
              <Route path="/bao-mat" element={<SecurityPage />} />
              <Route path="/ve-kipay" element={<AboutPage />} />
              <Route path="/nhan-dien-thuong-hieu" element={<BrandIdentityPage />} />
              <Route path="/lien-he" element={<ContactPage />} />
              <Route path="/tim-kiem" element={<SearchPage />} />
              <Route path="/so-do-trang" element={<SitemapHtmlPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </RouteErrorBoundary>
      </Layout>
    </BrowserRouter>
  );
}
