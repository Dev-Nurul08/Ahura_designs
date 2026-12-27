import { useState, useEffect, useCallback } from 'react';
import { FALLBACK_STUDIO } from './data/fallbackStudio';
import type { StudioProfile } from './types';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { BrandStory } from './components/BrandStory';
import { ServicesSection } from './components/ServicesSection';
import { ClientsSection } from './components/ClientsSection';
import { LocationSection } from './components/LocationSection';
import { FaqSection } from './components/FaqSection';
import { InquirySection } from './components/InquirySection';
import { Footer } from './components/Footer';
import { Lightbox } from './components/Lightbox';

const SECTION_IDS = ['story', 'services', 'clients', 'location', 'faq', 'enquire'];

export default function App() {
  const [studio, setStudio] = useState<StudioProfile>(FALLBACK_STUDIO);
  const [activeSection, setActiveSection] = useState('');
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [serviceCategory, setServiceCategory] = useState('General Design & Print');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Hydrate verified studio profile from Express API (gracefully falls back to identical verified data)
  useEffect(() => {
    let cancelled = false;
    fetch('/api/studio')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!cancelled && data && data.business_name) {
          setStudio(data);
        }
      })
      .catch(() => {
        // Fallback already active
      });
    return () => {
      cancelled = true;
    };
  }, []);

  // Scroll-spy for sticky navigation underline
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-20% 0px -55% 0px', threshold: [0.1, 0.25, 0.5] }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const handleToggleItem = useCallback((name: string) => {
    setSelectedItems((prev) =>
      prev.includes(name) ? prev.filter((item) => item !== name) : [...prev, name]
    );
  }, []);

  const handleRemoveItem = useCallback((name: string) => {
    setSelectedItems((prev) => prev.filter((item) => item !== name));
  }, []);

  const handleClearItems = useCallback(() => {
    setSelectedItems([]);
  }, []);

  const lightboxItems = studio.core_services.map((s) => ({
    title: s.title,
    caption: s.description,
    code: s.code,
    image: s.image,
  }));

  return (
    <div className="min-h-screen bg-paper text-ink-primary">
      <Navbar studio={studio} activeSection={activeSection} />
      <main>
        <Hero studio={studio} onOpenLightbox={setLightboxIndex} />
        <BrandStory studio={studio} />
        <ServicesSection
          studio={studio}
          selectedItems={selectedItems}
          onToggleItem={handleToggleItem}
          onSelectCategory={setServiceCategory}
          onOpenLightbox={setLightboxIndex}
        />
        <ClientsSection studio={studio} />
        <LocationSection studio={studio} />
        <FaqSection />
        <InquirySection
          studio={studio}
          selectedItems={selectedItems}
          serviceCategory={serviceCategory}
          onRemoveItem={handleRemoveItem}
          onChangeCategory={setServiceCategory}
          onClearItems={handleClearItems}
        />
      </main>
      <Footer studio={studio} />
      <Lightbox
        items={lightboxItems}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </div>
  );
}
