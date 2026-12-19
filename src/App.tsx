import { useEffect, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Preloader } from './components/Preloader/Preloader';
import { Navbar } from './components/Navbar/Navbar';
import { CustomCursor } from './components/CustomCursor/CustomCursor';
import { ScrollProgress } from './components/ScrollProgress/ScrollProgress';
import { ChapterNav } from './components/ChapterNav/ChapterNav';
import { EnquiryModal, type EnquiryMode } from './components/EnquiryModal/EnquiryModal';
import { Hero } from './sections/Hero/Hero';
import { Timepiece } from './sections/Timepiece/Timepiece';
import { ExplodedView } from './sections/ExplodedView/ExplodedView';
import { Craftsmanship } from './sections/Craftsmanship/Craftsmanship';
import { MovementGallery } from './sections/MovementGallery/MovementGallery';
import { ProductExperience } from './sections/ProductExperience/ProductExperience';
import { BrandPhilosophy } from './sections/BrandPhilosophy/BrandPhilosophy';
import { PrivateEnquiry } from './sections/PrivateEnquiry/PrivateEnquiry';
import { Footer } from './sections/Footer/Footer';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import { useReducedMotion } from './hooks/useMediaPreferences';

export function App() {
  const [preloaded, setPreloaded] = useState(false);
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [enquiryMode, setEnquiryMode] = useState<EnquiryMode>('Private Viewing');

  const reducedMotion = useReducedMotion();

  // Single coordinated Lenis + GSAP ticker loop; native scrolling fallback when reducedMotion or modal open
  useSmoothScroll(preloaded && !reducedMotion && !enquiryOpen);

  useEffect(() => {
    if (!preloaded) return;
    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 120);

    const onOrientation = () => {
      window.setTimeout(() => ScrollTrigger.refresh(), 200);
    };
    window.addEventListener('orientationchange', onOrientation);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('orientationchange', onOrientation);
    };
  }, [preloaded]);

  const openEnquiry = (mode: EnquiryMode = 'Private Viewing') => {
    setEnquiryMode(mode);
    setEnquiryOpen(true);
  };

  return (
    <div className="relative min-h-screen bg-[#050505] text-[#F5F0E8] font-sans-luxury">
      {/* Subtle Film Grain Overlay */}
      <div className="film-grain fixed inset-0 z-[55]" aria-hidden="true" />

      {/* Custom Pointer Cursor (desktop fine pointer only) */}
      <CustomCursor />

      {/* Scroll Progress Hairline */}
      <ScrollProgress />

      {/* Minimal Right-Edge Chapter Navigation (Chapters 01–03) */}
      <ChapterNav />

      {/* Critical Hero Asset Preloader */}
      {!preloaded && <Preloader onComplete={() => setPreloaded(true)} />}

      {/* Fixed Minimal Luxury Navigation */}
      <Navbar onOpenEnquiry={() => openEnquiry('Private Viewing')} />

      {/* Main Editorial Product Film */}
      <main id="main-content">
        <Hero ready={preloaded} />
        <Timepiece />
        <ExplodedView />
        <Craftsmanship />
        <MovementGallery />
        <ProductExperience />
        <BrandPhilosophy />
        <PrivateEnquiry onOpenModal={openEnquiry} />
      </main>

      <Footer />

      {/* Accessible Private Enquiry Modal */}
      <EnquiryModal
        isOpen={enquiryOpen}
        initialType={enquiryMode}
        onClose={() => setEnquiryOpen(false)}
      />
    </div>
  );
}

export default App;
