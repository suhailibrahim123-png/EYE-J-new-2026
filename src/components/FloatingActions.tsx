import { useEffect, useState } from 'react';
import { ArrowUp, MessageCircle } from 'lucide-react';
import { COMPANY_CONFIG } from '../config/company';
import { buildWhatsAppUrl } from '../utils/surveyUtils';

export function FloatingActions() {
  const [showFloating, setShowFloating] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowFloating(window.scrollY > 280);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const waHref = buildWhatsAppUrl(
    COMPANY_CONFIG.whatsappNumber,
    'Hello EYE J DIGITAL LAND SURVEY, I would like to enquire about land surveying services.'
  );

  if (!showFloating) return null;

  return (
    <div className="fixed bottom-5 right-5 z-30 flex flex-col items-end gap-2.5">
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
        className="w-11 h-11 rounded-full bg-[#0B192C]/90 hover:bg-[#0B192C] text-white border border-white/15 shadow-lg flex items-center justify-center transition-colors cursor-pointer"
      >
        <ArrowUp className="w-4 h-4" aria-hidden="true" />
      </button>

      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat on WhatsApp at ${COMPANY_CONFIG.whatsappDisplay}`}
        className="inline-flex items-center gap-2 h-12 px-4 sm:px-5 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold text-sm shadow-lg transition-transform hover:scale-105 whitespace-nowrap"
      >
        <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline">WhatsApp Us</span>
      </a>
    </div>
  );
}
