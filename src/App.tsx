import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { SolutionsPage } from './pages/SolutionsPage';
import { BanksPage } from './pages/BanksPage';
import { VietQrStudioPage } from './pages/VietQrStudioPage';

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/giai-phap" element={<SolutionsPage />} />
          <Route path="/ngan-hang" element={<BanksPage />} />
          <Route path="/vietqr" element={<VietQrStudioPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
