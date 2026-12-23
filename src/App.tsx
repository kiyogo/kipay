import { Navbar } from './components/Navbar';
import { HeroEditorial } from './components/HeroEditorial';
import { RealBankShowcase } from './components/RealBankShowcase';
import { VisualStoryGallery } from './components/VisualStoryGallery';
import { RealVietQrPlayground } from './components/RealVietQrPlayground';
import { EcosystemAndSource } from './components/EcosystemAndSource';

export default function App() {
  return (
    <div className="min-h-screen overflow-x-clip bg-white text-[#111318]">
      <Navbar />
      <main>
        <HeroEditorial />
        <RealBankShowcase />
        <VisualStoryGallery />
        <RealVietQrPlayground />
        <EcosystemAndSource />
      </main>
    </div>
  );
}
