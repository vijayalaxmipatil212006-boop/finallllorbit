import { useCallback, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useOrbitSplit } from '../context/OrbitSplitContext';
import LandingNavbar from '../components/landing/LandingNavbar';
import HeroSection from '../components/landing/HeroSection';
import HowItWorksSection from '../components/landing/HowItWorksSection';
import FeaturesSection from '../components/landing/FeaturesSection';
import BeforeAfterSection from '../components/landing/BeforeAfterSection';
import ProductPreviewSection from '../components/landing/ProductPreviewSection';
import TrustClaritySection from '../components/landing/TrustClaritySection';
import FinalCtaAndFooter from '../components/landing/FinalCtaAndFooter';

export default function LandingPage() {
  const navigate = useNavigate();
  const { isAuthenticated, loginDemo } = useOrbitSplit();
  const [demoLoading, setDemoLoading] = useState(false);

  const handleTryDemo = useCallback(async () => {
    setDemoLoading(true);
    await loginDemo();
    setDemoLoading(false);
    navigate('/app');
  }, [loginDemo, navigate]);

  const handleNavigateSection = useCallback((sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <div className="orbit-mesh-bg relative min-h-screen overflow-x-clip text-[#17182B] dark:text-[#F5F5FC]">
      <LandingNavbar
        isAuthenticated={isAuthenticated}
        onNavigateSection={handleNavigateSection}
      />

      <main>
        <HeroSection onTryDemo={handleTryDemo} demoLoading={demoLoading} />
        <HowItWorksSection />
        <FeaturesSection />
        <BeforeAfterSection />
        <ProductPreviewSection />
        <TrustClaritySection />
      </main>

      <FinalCtaAndFooter
        isAuthenticated={isAuthenticated}
        onTryDemo={handleTryDemo}
        demoLoading={demoLoading}
        onNavigateSection={handleNavigateSection}
      />
    </div>
  );
}
