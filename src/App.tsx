import { useCallback, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Preloader } from './components/Preloader';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MarqueeTicker } from './components/MarqueeTicker';
import { Gallery } from './components/Gallery';
import { Lightbox } from './components/Lightbox';
import { About } from './components/About';
import { AdditionalWorks } from './components/AdditionalWorks';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import {
  GALLERY_ITEMS,
  SERVICE_OPTIONS,
  type GalleryItem,
} from './data/studioData';

export default function App() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);
  const [selectedService, setSelectedService] = useState<string>(
    SERVICE_OPTIONS[0]
  );

  const handlePreloaderComplete = useCallback(() => {
    setPreloaderDone(true);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleEnquireService = (serviceOption: string) => {
    setSelectedService(serviceOption);
    scrollToSection('contact');
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#0B0B0D] text-[#F5F5F7] selection:bg-[#D4AF37]/30 selection:text-[#F5F5F7]">
        <Preloader onComplete={handlePreloaderComplete} />
        <CustomCursor />

        <Navbar onBookClick={() => scrollToSection('contact')} />

        <main>
          <Hero
            ready={preloaderDone}
            onExploreGallery={() => scrollToSection('gallery')}
            onBookDate={() => scrollToSection('contact')}
          />

          <MarqueeTicker />

          <Gallery onSelectPhoto={setLightboxItem} />

          <MarqueeTicker />

          <About />

          <AdditionalWorks onEnquireService={handleEnquireService} />

          <Contact
            selectedService={selectedService}
            onServiceChange={setSelectedService}
          />
        </main>

        <Footer />

        <Lightbox
          item={lightboxItem}
          items={GALLERY_ITEMS}
          onClose={() => setLightboxItem(null)}
          onChange={setLightboxItem}
        />
      </div>
    </MotionConfig>
  );
}
