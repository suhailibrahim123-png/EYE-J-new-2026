import { Crosshair, ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react';
import { COMPANY_CONFIG } from '../config/company';
import { SURVEY_SERVICES } from '../data/services';
import { buildWhatsAppUrl } from '../utils/surveyUtils';

export function Footer() {
  const year = new Date().getFullYear();
  const waHref = buildWhatsAppUrl(
    COMPANY_CONFIG.whatsappNumber,
    'Hello EYE J DIGITAL LAND SURVEY, I have a land survey enquiry.'
  );

  return (
    <footer className="bg-[#06101E] text-slate-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Summary */}
          <div className="lg:col-span-4">
            <a
              href="#home"
              className="inline-flex items-center gap-2.5 text-white font-display font-bold tracking-tight text-base mb-4"
            >
              <Crosshair className="w-5 h-5 text-blue-400" aria-hidden="true" />
              <span>{COMPANY_CONFIG.name}</span>
            </a>
            <p className="text-sm text-slate-400 leading-relaxed mb-5 max-w-sm">
              15+ years of precision land surveying and civil engineering survey solutions across
              Kerala, Coimbatore, Ooty, Bangalore, Chennai, and South India.
            </p>
            <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-slate-400">
              <span>AutoCAD DWG</span>
              <span aria-hidden="true">·</span>
              <span>ArcGIS</span>
              <span aria-hidden="true">·</span>
              <span>Civil 3D</span>
            </div>
          </div>

          {/* Core Services Links */}
          <div className="lg:col-span-4">
            <h3 className="font-display font-semibold text-sm text-white mb-4">Core Services</h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-2.5 gap-x-4 text-sm">
              {SURVEY_SERVICES.slice(0, 8).map((svc) => (
                <li key={svc.id}>
                  <a
                    href="#services"
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {svc.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-display font-semibold text-sm text-white mb-4">Navigation</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#about" className="text-slate-400 hover:text-white transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#featured-project" className="text-slate-400 hover:text-white transition-colors">
                  Featured Project
                </a>
              </li>
              <li>
                <a href="#gallery" className="text-slate-400 hover:text-white transition-colors">
                  Photo Gallery
                </a>
              </li>
              <li>
                <a href="#equipment" className="text-slate-400 hover:text-white transition-colors">
                  Equipment
                </a>
              </li>
              <li>
                <a href="#reviews" className="text-slate-400 hover:text-white transition-colors">
                  Google Reviews
                </a>
              </li>
              <li>
                <a href="#locations" className="text-slate-400 hover:text-white transition-colors">
                  Service Locations
                </a>
              </li>
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="lg:col-span-2">
            <h3 className="font-display font-semibold text-sm text-white mb-4">Contact</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span className="text-slate-300">{COMPANY_CONFIG.address}</span>
              </li>
              <li>
                <a
                  href={`tel:${COMPANY_CONFIG.phoneTel}`}
                  className="inline-flex items-center gap-2.5 text-slate-300 hover:text-white transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-blue-400 shrink-0" aria-hidden="true" />
                  <span>{COMPANY_CONFIG.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-green-400 hover:text-green-300 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>WhatsApp Enquiry</span>
                </a>
              </li>
              <li>
                <a
                  href={COMPANY_CONFIG.googleProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-blue-300 hover:text-white transition-colors text-xs"
                >
                  <span>Google Business Profile</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            © {year} {COMPANY_CONFIG.name}. All rights reserved.
          </p>
          <p>
            Digital Land Survey Services · Kerala · Kozhikode · Coimbatore · Ooty · Bangalore
          </p>
        </div>
      </div>
    </footer>
  );
}
