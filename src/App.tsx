import { Suspense, lazy } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';

// Route-based code splitting for fast initial LCP and Lighthouse Performance >= 90
const ProductsOverviewPage = lazy(() =>
  import('./pages/ProductsOverviewPage').then((m) => ({ default: m.ProductsOverviewPage })),
);
const ProductDetailPage = lazy(() =>
  import('./pages/ProductDetailPage').then((m) => ({ default: m.ProductDetailPage })),
);
const HowItWorksPage = lazy(() =>
  import('./pages/HowItWorksPage').then((m) => ({ default: m.HowItWorksPage })),
);
const SolutionsPage = lazy(() =>
  import('./pages/SolutionsPage').then((m) => ({ default: m.SolutionsPage })),
);
const IndustryDetailPage = lazy(() =>
  import('./pages/IndustryDetailPage').then((m) => ({ default: m.IndustryDetailPage })),
);
const BanksPage = lazy(() =>
  import('./pages/BanksPage').then((m) => ({ default: m.BanksPage })),
);
const BankDetailPage = lazy(() =>
  import('./pages/BankDetailPage').then((m) => ({ default: m.BankDetailPage })),
);
const VietQrStudioPage = lazy(() =>
  import('./pages/VietQrStudioPage').then((m) => ({ default: m.VietQrStudioPage })),
);
const IntegrationsPage = lazy(() =>
  import('./pages/IntegrationsPage').then((m) => ({ default: m.IntegrationsPage })),
);
const CommerceIntegrationsPage = lazy(() =>
  import('./pages/IntegrationCategoryPages').then((m) => ({
    default: m.CommerceIntegrationsPage,
  })),
);
const NotifyIntegrationsPage = lazy(() =>
  import('./pages/IntegrationCategoryPages').then((m) => ({
    default: m.NotifyIntegrationsPage,
  })),
);
const BackendIntegrationsPage = lazy(() =>
  import('./pages/IntegrationCategoryPages').then((m) => ({
    default: m.BackendIntegrationsPage,
  })),
);
const DocsPage = lazy(() =>
  import('./pages/DocsPage').then((m) => ({ default: m.DocsPage })),
);
const BinReferencePage = lazy(() =>
  import('./pages/DeveloperSubPages').then((m) => ({ default: m.BinReferencePage })),
);
const WebhookSecurityGuidePage = lazy(() =>
  import('./pages/DeveloperSubPages').then((m) => ({ default: m.WebhookSecurityGuidePage })),
);
const KnowledgeHubPage = lazy(() =>
  import('./pages/KnowledgePages').then((m) => ({ default: m.KnowledgeHubPage })),
);
const KnowledgeArticlePage = lazy(() =>
  import('./pages/KnowledgePages').then((m) => ({ default: m.KnowledgeArticlePage })),
);
const FaqPage = lazy(() =>
  import('./pages/KnowledgePages').then((m) => ({ default: m.FaqPage })),
);
const SecurityPage = lazy(() =>
  import('./pages/SecurityPage').then((m) => ({ default: m.SecurityPage })),
);
const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })),
);
const BrandIdentityPage = lazy(() =>
  import('./pages/BrandIdentityPage').then((m) => ({ default: m.BrandIdentityPage })),
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })),
);
const SearchPage = lazy(() =>
  import('./pages/SystemPages').then((m) => ({ default: m.SearchPage })),
);
const SitemapHtmlPage = lazy(() =>
  import('./pages/SystemPages').then((m) => ({ default: m.SitemapHtmlPage })),
);
const NotFoundPage = lazy(() =>
  import('./pages/SystemPages').then((m) => ({ default: m.NotFoundPage })),
);

function RouteFallback() {
  return <div className="min-h-[60vh] bg-white" aria-busy="true" />;
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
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
      </Layout>
    </BrowserRouter>
  );
}
