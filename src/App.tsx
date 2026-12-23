import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSimulator } from './components/HeroSimulator';
import { MetricsAndBanks } from './components/MetricsAndBanks';
import { FeaturesBento } from './components/FeaturesBento';
import { DeveloperConsole } from './components/DeveloperConsole';
import { BusinessModels } from './components/BusinessModels';
import { PricingAndSavings } from './components/PricingAndSavings';
import { SecurityFaqFooter } from './components/SecurityFaqFooter';
import { ConsultationModal } from './components/ConsultationModal';

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalContext, setModalContext] = useState('Đăng ký trải nghiệm miễn phí');

  const handleOpenModal = (context?: string) => {
    setModalContext(context ?? 'Đăng ký trải nghiệm miễn phí');
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-[#FAF9F6] text-[#0C0F14]">
      <Navbar onOpenModal={handleOpenModal} />

      <main>
        <HeroSimulator onOpenModal={handleOpenModal} />
        <MetricsAndBanks onOpenModal={handleOpenModal} />
        <FeaturesBento />
        <DeveloperConsole />
        <BusinessModels onOpenModal={handleOpenModal} />
        <PricingAndSavings onOpenModal={handleOpenModal} />
        <SecurityFaqFooter onOpenModal={handleOpenModal} />
      </main>

      <ConsultationModal
        open={modalOpen}
        context={modalContext}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
