import HeroSection from './components/sections/HeroSection';
import WhySection from './components/sections/WhySection';
import ChallengesSection from './components/sections/ChallengesSection';
import ProcessSection from './components/sections/ProcessSection';
import FutureSection from './components/sections/FutureSection';
import { sectorData } from './data/sectorData';

function App() {
  const currentData = sectorData.energy;

  return (
    <main className="overflow-x-hidden bg-[#f5f3fa] font-['Poppins'] text-[#141b34]">
      <HeroSection data={currentData} images={currentData.images} />
      <WhySection data={currentData} images={currentData.images} />
      <ChallengesSection data={currentData} images={currentData.images} />
      <ProcessSection data={currentData} images={currentData.images} />
      <FutureSection data={currentData} images={currentData.images} />
    </main>
  );
}

export default App;
