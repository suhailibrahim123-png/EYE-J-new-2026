import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { FeaturedProjectSection } from './components/FeaturedProjectSection';
import { FloatingActions } from './components/FloatingActions';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { Hero } from './components/Hero';
import { LocationsSection } from './components/LocationsSection';
import { Navbar } from './components/Navbar';
import { NotFoundView } from './components/NotFoundView';
import { ReviewsSection } from './components/ReviewsSection';
import { ServicesSection } from './components/ServicesSection';
import { StatsStrip } from './components/StatsStrip';
import { TechnologySection } from './components/TechnologySection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';

export default function App() {
  const [preselectedService, setPreselectedService] = useState('');
  const [isNotFound, setIsNotFound] = useState(() => {
    if (typeof window === 'undefined') return false;
    const path = window.location.pathname.toLowerCase();
    return path.endsWith('/404') || path.endsWith('/404.html');
  });

  useEffect(() => {
    // Dynamically maintain canonical and og:url tags for SEO
    if (typeof window === 'undefined') return;
    const canonicalUrl = `${window.location.origin}${window.location.pathname}`;
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;
  }, [isNotFound]);

  const handleSelectServiceForContact = (serviceTitle: string) => {
    setPreselectedService(serviceTitle);
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (isNotFound) {
    return (
      <NotFoundView
        onReturnHome={() => {
          window.history.pushState({}, '', '/');
          setIsNotFound(false);
        }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#1D4ED8] focus:text-white focus:text-sm focus:font-semibold"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        <Hero />
        <StatsStrip />
        <AboutSection />
        <ServicesSection onSelectServiceForContact={handleSelectServiceForContact} />
        <FeaturedProjectSection />
        <GallerySection />
        <WhyChooseUsSection />
        <TechnologySection />
        <ReviewsSection />
        <LocationsSection />
        <ContactSection preselectedService={preselectedService} />
      </main>

      <Footer />
      <FloatingActions />
    </div>
  );
}
