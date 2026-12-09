import { useEffect, useState } from 'react';
import { Crosshair, Menu, MessageCircle, Phone, X } from 'lucide-react';
import { COMPANY_CONFIG } from '../config/company';
import { buildWhatsAppUrl } from '../utils/surveyUtils';

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#featured-project' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Equipment', href: '#equipment' },
  { label: 'Locations', href: '#locations' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileMenuOpen]);

  const waHref = buildWhatsAppUrl(
    COMPANY_CONFIG.whatsappNumber,
    'Hello EYE J DIGITAL LAND SURVEY, I would like to enquire about land surveying services.'
  );

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
        scrolled || mobileMenuOpen
          ? 'bg-[#06101E]/95 backdrop-blur-md border-b border-white/10'
          : 'bg-[#06101E]/45 backdrop-blur-xs border-b border-white/5'
      }`}
    >
      {/* Strict 3-zone Top Bar Contract separated by gap-8 */}
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark (no subtitles or pills) */}
        <a
          href="#home"
          className="inline-flex items-center gap-2.5 text-white font-display font-bold tracking-tight text-sm sm:text-base whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
        >
          <Crosshair className="w-5 h-5 text-blue-400 shrink-0" aria-hidden="true" />
          <span>EYE J DIGITAL LAND SURVEY</span>
        </a>

        {/* Zone 2: 5 concise single-line text links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-200"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-white transition-colors whitespace-nowrap shrink-0 underline-offset-8 hover:underline decoration-blue-400 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary CTA on desktop + mobile menu toggle on < lg */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className="hidden lg:inline-flex items-center justify-center px-4 py-2 rounded-lg bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
          >
            Free Consultation
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            className="lg:hidden w-11 h-11 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden bg-[#06101E] border-t border-white/10 px-5 py-6"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1 mb-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-3 px-3 rounded-lg text-base font-medium text-slate-200 hover:bg-white/5 hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="py-3 px-3 rounded-lg text-base font-medium text-blue-300 hover:bg-white/5 hover:text-white transition-colors"
            >
              Free Consultation
            </a>
          </nav>

          <div className="grid grid-cols-2 gap-3 pt-4 border-t border-white/10">
            <a
              href={`tel:${COMPANY_CONFIG.phoneTel}`}
              className="inline-flex items-center justify-center gap-2 py-3 px-3 rounded-lg bg-white/10 hover:bg-white/20 text-white text-sm font-semibold transition-colors whitespace-nowrap"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              Call Now
            </a>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 py-3 px-3 rounded-lg bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-semibold transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
