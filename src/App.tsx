import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { SolutionsPage } from './pages/SolutionsPage';
import { BanksPage } from './pages/BanksPage';
import { VietQrStudioPage } from './pages/VietQrStudioPage';
import { IntegrationsPage } from './pages/IntegrationsPage';
import { DocsPage } from './pages/DocsPage';
import { SecurityPage } from './pages/SecurityPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/giai-phap" element={<SolutionsPage />} />
          <Route path="/ngan-hang" element={<BanksPage />} />
          <Route path="/vietqr" element={<VietQrStudioPage />} />
          <Route path="/tich-hop" element={<IntegrationsPage />} />
          <Route path="/tai-lieu" element={<DocsPage />} />
          <Route path="/bao-mat" element={<SecurityPage />} />
          <Route path="/ve-kipay" element={<AboutPage />} />
          <Route path="/lien-he" element={<ContactPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
