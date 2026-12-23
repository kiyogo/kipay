import { Navbar } from './components/Navbar';
import { HeroSimulator } from './components/HeroSimulator';
import { MetricsAndBanks } from './components/MetricsAndBanks';

export default function App() {
  const handleOpenModal = () => {
    const el = document.getElementById('demo-truc-tiep');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#0C0F14]">
      <Navbar onOpenModal={handleOpenModal} />
      <main>
        <HeroSimulator onOpenModal={handleOpenModal} />
        <MetricsAndBanks onOpenModal={handleOpenModal} />
      </main>
    </div>
  );
}
