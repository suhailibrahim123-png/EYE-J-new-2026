import { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, MessageCircle, X } from 'lucide-react';
import { COMPANY_CONFIG } from '../config/company';
import { SURVEY_SERVICES, type SurveyService } from '../data/services';
import { buildServiceEnquiryMessage, buildWhatsAppUrl } from '../utils/surveyUtils';
import { SurveyBlueprintGraphic } from './SurveyBlueprintGraphic';
import { SurveyImage } from './SurveyImage';

interface ServicesSectionProps {
  onSelectServiceForContact: (serviceTitle: string) => void;
}

export function ServicesSection({ onSelectServiceForContact }: ServicesSectionProps) {
  const [activeService, setActiveService] = useState<SurveyService | null>(null);

  useEffect(() => {
    if (!activeService) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveService(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeService]);

  return (
    <section id="services" className="py-20 lg:py-28 bg-[#F8FAFC] border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 lg:mb-16">
          <div className="max-w-2xl">
            <p className="text-xs font-mono text-[#1D4ED8] font-medium mb-3">
              Professional Surveying Capabilities
            </p>
            <h2 className="font-display font-bold tracking-tight text-slate-900 text-balance text-3xl sm:text-4xl leading-tight">
              Comprehensive Land &amp; Civil Engineering Survey Services
            </h2>
          </div>
          <p className="text-slate-600 text-sm sm:text-base max-w-md">
            End-to-end field data collection, construction stakeout, and CAD/GIS deliverables built
            for residential plots, highways, and institutional developments.
          </p>
        </div>

        {/* Responsive 10-Service Architectural Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SURVEY_SERVICES.map((service) => {
            const waHref = buildWhatsAppUrl(
              COMPANY_CONFIG.whatsappNumber,
              buildServiceEnquiryMessage(service.title)
            );
            return (
              <article
                key={service.id}
                className="group flex flex-col bg-white rounded-xl border border-slate-200 overflow-hidden hover:border-slate-300 transition-colors"
              >
                {/* Visual Container */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0B192C]">
                  {service.mediaType === 'photo' && service.imageSrc ? (
                    <SurveyImage
                      src={service.imageSrc}
                      alt={`${service.title} by EYE J Digital Land Survey`}
                      objectPosition={service.objectPosition}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <SurveyBlueprintGraphic
                      variant={service.blueprintVariant ?? 'topographic-contours'}
                      className="transition-transform duration-300 group-hover:scale-105"
                    />
                  )}
                </div>

                {/* Card Body */}
                <div className="flex flex-col flex-1 p-6">
                  <div className="text-xs font-mono text-slate-500 mb-2">
                    {service.number}. {service.instruments.split(' · ')[0]}
                  </div>
                  <h3 className="font-display font-semibold text-lg text-slate-900 mb-2.5">
                    {service.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-6 flex-1">
                    {service.shortDescription}
                  </p>

                  {/* Card Actions */}
                  <div className="flex items-center justify-between gap-3 pt-4 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => setActiveService(service)}
                      aria-label={`Learn more about ${service.title}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B192C] hover:text-[#1D4ED8] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                    >
                      Learn More
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>

                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`WhatsApp enquiry for ${service.title}`}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#16A34A]/10 hover:bg-[#16A34A] text-[#15803D] hover:text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16A34A]"
                    >
                      <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      WhatsApp Enquiry
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Service Detail Modal */}
      {activeService && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#06101E]/75 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
          onClick={() => setActiveService(null)}
        >
          <div
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white rounded-xl border border-slate-200 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/8] w-full bg-[#0B192C] overflow-hidden">
              {activeService.mediaType === 'photo' && activeService.imageSrc ? (
                <SurveyImage
                  src={activeService.imageSrc}
                  alt={activeService.title}
                  objectPosition={activeService.objectPosition}
                  className="w-full h-full object-cover"
                />
              ) : (
                <SurveyBlueprintGraphic
                  variant={activeService.blueprintVariant ?? 'topographic-contours'}
                />
              )}
              <button
                type="button"
                onClick={() => setActiveService(null)}
                aria-label="Close service details"
                className="absolute top-4 right-4 w-10 h-10 rounded-lg bg-[#06101E]/80 hover:bg-[#06101E] text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <p className="text-xs font-mono text-[#1D4ED8] mb-2">
                Service {activeService.number} · {activeService.instruments}
              </p>
              <h3
                id="service-modal-title"
                className="font-display font-bold text-2xl text-slate-900 mb-3"
              >
                {activeService.title}
              </h3>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-6">
                {activeService.detailedOverview}
              </p>

              <div className="mb-6">
                <h4 className="font-display font-semibold text-sm text-slate-900 mb-3">
                  Key Technical Deliverables
                </h4>
                <ul className="space-y-2.5">
                  {activeService.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-[#1D4ED8] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="text-xs text-slate-500 border-t border-slate-200 pt-4 mb-6">
                Ideal for: <span className="text-slate-700 font-medium">{activeService.idealFor}</span>
              </p>

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={buildWhatsAppUrl(
                    COMPANY_CONFIG.whatsappNumber,
                    buildServiceEnquiryMessage(activeService.title)
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold text-sm transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  WhatsApp Enquiry
                </a>
                <button
                  type="button"
                  onClick={() => {
                    onSelectServiceForContact(activeService.title);
                    setActiveService(null);
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#0B192C] hover:bg-[#132845] text-white font-semibold text-sm transition-colors whitespace-nowrap cursor-pointer"
                >
                  Request Written Quote
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
