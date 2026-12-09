import { ArrowDown, ArrowUpRight, MessageCircle } from 'lucide-react';
import { COMPANY_CONFIG } from '../config/company';
import { buildWhatsAppUrl } from '../utils/surveyUtils';
import { SurveyImage } from './SurveyImage';

export function Hero() {
  const whatsappHref = buildWhatsAppUrl(
    COMPANY_CONFIG.whatsappNumber,
    'Hello EYE J DIGITAL LAND SURVEY, I would like to request a free land survey consultation.'
  );

  return (
    <section
      id="home"
      className="relative min-h-[92vh] lg:min-h-[88vh] flex items-center bg-[#06101E] text-white overflow-hidden pt-20 pb-16"
    >
      {/* Full-bleed high-resolution surveyor photograph */}
      <div className="absolute inset-0 z-0">
        <SurveyImage
          src={COMPANY_CONFIG.media.heroTotalStation}
          alt="Professional civil land surveyor operating electronic Total Station equipment at a South India construction site"
          className="w-full h-full object-cover"
          objectPosition="65% 32%"
          priority
        />
        {/* Measured multi-stop dark engineering scrim for WCAG AA legibility */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#06101E]/95 via-[#0B192C]/80 to-[#06101E]/35"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#06101E] via-transparent to-[#06101E]/55"
          aria-hidden="true"
        />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="max-w-3xl">
          {/* Quiet unboxed architectural metadata line (zero pills) */}
          <p className="text-xs sm:text-sm font-mono tracking-wide text-blue-300 mb-5">
            EYE J DIGITAL LAND SURVEY · Kakkattil, Kerala · Serving South India
          </p>

          <h1 className="font-display font-bold tracking-tight text-white text-balance text-[clamp(2.25rem,4.4vw,3.75rem)] leading-[1.08] mb-6">
            Precision in Every Point. Confidence in Every Project.
          </h1>

          <p className="text-lg sm:text-xl text-slate-200 leading-relaxed max-w-2xl mb-4">
            Professional Land Surveying &amp; Civil Engineering Solutions Across South India.
          </p>

          <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm sm:text-base text-slate-300 font-medium mb-9">
            <span>15+ Years of Expertise</span>
            <span className="text-blue-400" aria-hidden="true">|</span>
            <span>Advanced Surveying Technology</span>
            <span className="text-blue-400" aria-hidden="true">|</span>
            <span>Accurate Digital Mapping</span>
          </p>

          {/* CTA hierarchy: 1 unmistakable primary action + 2 restrained secondary actions */}
          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#1D4ED8] hover:bg-[#1E40AF] text-white font-semibold text-sm sm:text-base transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
            >
              Get a Free Survey Consultation
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold text-sm sm:text-base transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-400"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              WhatsApp Us
            </a>

            <a
              href="#services"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg border border-white/25 bg-white/5 hover:bg-white/15 backdrop-blur-sm text-white font-medium text-sm sm:text-base transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Explore Our Services
            </a>
          </div>
        </div>
      </div>

      {/* Subtle animated scroll indicator */}
      <a
        href="#metrics"
        aria-label="Scroll to company metrics"
        className="hidden sm:inline-flex items-center gap-2 absolute bottom-6 left-1/2 -translate-x-1/2 z-10 text-xs font-mono text-slate-300 hover:text-white transition-colors"
      >
        <span>Scroll to explore</span>
        <ArrowDown className="w-4 h-4 animate-scroll-indicator" aria-hidden="true" />
      </a>
    </section>
  );
}
