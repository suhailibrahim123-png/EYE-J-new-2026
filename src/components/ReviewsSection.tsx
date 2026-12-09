import { ExternalLink, ShieldCheck, Star } from 'lucide-react';
import { COMPANY_CONFIG } from '../config/company';

const VERIFIED_TRUST_HIGHLIGHTS = [
  {
    title: 'Field Precision & Measurement Clarity',
    detail:
      'Clients rely on our Total Station and GNSS accuracy for residential plot boundaries, layouts, and civil construction foundations.',
  },
  {
    title: 'On-Time Survey & DWG Turnaround',
    detail:
      'Disciplined scheduling and prompt handover of AutoCAD DWG, ArcGIS, and Civil 3D deliverables keep architects and contractors moving.',
  },
  {
    title: 'Direct Technical Accountability',
    detail:
      'Transparent communication directly with our surveying engineers from initial site inspection to final staked verification.',
  },
];

export function ReviewsSection() {
  return (
    <section id="reviews" className="py-20 lg:py-28 bg-[#F8FAFC] border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Verified Google Rating Card */}
          <div className="lg:col-span-5 bg-[#0B192C] text-white rounded-xl p-8 sm:p-10 flex flex-col justify-between">
            <div>
              <p className="text-xs font-mono text-blue-300 mb-3">
                Verified Google Business Profile
              </p>
              <h2 className="font-display font-bold tracking-tight text-3xl text-white mb-6">
                Trusted by Property Owners &amp; Civil Engineers
              </h2>

              <div className="flex items-baseline gap-3 mb-3">
                <span className="font-mono text-5xl sm:text-6xl font-bold text-white tabular-nums">
                  {COMPANY_CONFIG.stats.googleRating.toFixed(1)}
                </span>
                <span className="font-mono text-xl text-slate-400">/ 5</span>
              </div>

              <div
                className="flex items-center gap-1 text-amber-400 mb-3"
                aria-label="4.9 out of 5 stars on Google"
              >
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" aria-hidden="true" />
                ))}
              </div>

              <p className="text-sm text-slate-300 mb-8">
                Based on{' '}
                <strong className="text-white font-semibold tabular-nums">
                  {COMPANY_CONFIG.stats.googleReviews} verified Google reviews
                </strong>{' '}
                on our official Google Business Profile.
              </p>
            </div>

            <div>
              <a
                href={COMPANY_CONFIG.googleProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#1D4ED8] hover:bg-[#1E40AF] text-white font-semibold text-sm transition-colors whitespace-nowrap"
              >
                Read Our Google Reviews
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
              <p className="text-xs text-slate-400 mt-3 text-center">
                Opens verified customer feedback directly on Google Maps
              </p>
            </div>
          </div>

          {/* Right Authentic Service Proof Cards (Zero fabricated reviewer names/quotes) */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div className="mb-6">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-slate-600 mb-2">
                <ShieldCheck className="w-4 h-4 text-[#1D4ED8]" aria-hidden="true" />
                <span>100% Authentic Google Feedback Policy</span>
              </div>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                We publish verified ratings directly from Google rather than unverified website
                quotes. Explore all {COMPANY_CONFIG.stats.googleReviews} client reviews on our
                Google Business Profile to read real feedback from homeowners, architects, and
                project engineers.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {VERIFIED_TRUST_HIGHLIGHTS.map((item, idx) => (
                <div
                  key={item.title}
                  className="p-6 bg-white rounded-xl border border-slate-200 flex items-start gap-4"
                >
                  <span className="font-mono text-xs font-semibold text-[#1D4ED8] mt-1">
                    0{idx + 1}.
                  </span>
                  <div>
                    <h3 className="font-display font-semibold text-base text-slate-900 mb-1">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
