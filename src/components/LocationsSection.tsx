import { useState } from 'react';
import { ExternalLink, MapPin, MessageCircle } from 'lucide-react';
import { COMPANY_CONFIG } from '../config/company';
import { SERVICE_LOCATIONS, type ServiceLocation } from '../data/equipment';
import { buildServiceEnquiryMessage, buildWhatsAppUrl } from '../utils/surveyUtils';

export function LocationsSection() {
  const [selectedLoc, setSelectedLoc] = useState<ServiceLocation>(SERVICE_LOCATIONS[0]);

  return (
    <section id="locations" className="py-20 lg:py-28 bg-white border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-mono text-[#1D4ED8] font-medium mb-3">
              Regional Mobilization &amp; Coverage
            </p>
            <h2 className="font-display font-bold tracking-tight text-slate-900 text-balance text-3xl sm:text-4xl leading-tight">
              Our Surveying Services Across South India
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 max-w-md">
            Operating from our verified base in{' '}
            <strong className="font-semibold text-slate-900">{COMPANY_CONFIG.address}</strong> with
            rapid survey deployment across Kerala, Tamil Nadu, and Karnataka.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Interactive Architectural South India Coverage Map */}
          <div className="lg:col-span-6 rounded-xl bg-[#0B192C] text-white p-6 sm:p-8 flex flex-col justify-between bg-survey-grid border border-slate-200">
            <div className="flex items-center justify-between text-xs font-mono text-slate-300 mb-4">
              <span>South India Survey Coverage Map</span>
              <span className="text-blue-300">Click a region hub</span>
            </div>

            <div className="relative w-full max-w-md mx-auto my-2">
              <svg
                viewBox="0 0 420 440"
                className="w-full h-auto"
                role="img"
                aria-label="Interactive regional coverage map of South India highlighting Kakkattil, Kozhikode, Kerala, Ooty, Coimbatore, Bangalore, and Chennai"
              >
                {/* Stylized geometric South India peninsula silhouette */}
                <path
                  d="M95,45 L215,35 L345,75 L355,155 L340,210 L295,295 L255,360 L215,415 L188,395 L155,325 L125,250 L98,175 L82,110 Z"
                  fill="rgba(30, 58, 95, 0.55)"
                  stroke="rgba(148, 163, 184, 0.4)"
                  strokeWidth="1.5"
                  pointerEvents="none"
                />

                {/* Subtle latitude / longitude reference lines */}
                {[110, 210, 310].map((y) => (
                  <line
                    key={`lat-${y}`}
                    x1="40"
                    y1={y}
                    x2="380"
                    y2={y}
                    stroke="rgba(148,163,184,0.12)"
                    strokeDasharray="4 4"
                    pointerEvents="none"
                  />
                ))}
                {[140, 240, 340].map((x) => (
                  <line
                    key={`lon-${x}`}
                    x1={x}
                    y1="30"
                    x2={x}
                    y2="420"
                    stroke="rgba(148,163,184,0.12)"
                    strokeDasharray="4 4"
                    pointerEvents="none"
                  />
                ))}

                {/* Mobilization route arcs from Kakkattil HQ */}
                {SERVICE_LOCATIONS.slice(1).map((loc) => (
                  <line
                    key={`route-${loc.id}`}
                    x1={SERVICE_LOCATIONS[0].coords.x}
                    y1={SERVICE_LOCATIONS[0].coords.y}
                    x2={loc.coords.x}
                    y2={loc.coords.y}
                    stroke={selectedLoc.id === loc.id ? '#60A5FA' : 'rgba(96, 165, 250, 0.35)'}
                    strokeWidth={selectedLoc.id === loc.id ? '2' : '1.2'}
                    strokeDasharray="4 4"
                    pointerEvents="none"
                  />
                ))}

                {/* Interactive city/region pins */}
                {SERVICE_LOCATIONS.map((loc) => {
                  const isSelected = selectedLoc.id === loc.id;
                  const labelLayout: Record<
                    string,
                    { dx: number; dy: number; anchor: 'start' | 'middle' | 'end' }
                  > = {
                    'loc-kakkattil': { dx: -14, dy: 4, anchor: 'end' },
                    'loc-kerala': { dx: 14, dy: 4, anchor: 'start' },
                    'loc-ooty': { dx: 14, dy: 2, anchor: 'start' },
                    'loc-coimbatore': { dx: 14, dy: 5, anchor: 'start' },
                    'loc-bangalore': { dx: 0, dy: -16, anchor: 'middle' },
                    'loc-chennai': { dx: 12, dy: 4, anchor: 'start' },
                  };
                  const pos = labelLayout[loc.id] ?? { dx: 14, dy: 4, anchor: 'start' };
                  return (
                    <g
                      key={loc.id}
                      className="cursor-pointer focus:outline-none"
                      onClick={() => setSelectedLoc(loc)}
                      role="button"
                      tabIndex={0}
                      aria-label={`Select service area: ${loc.name}`}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedLoc(loc);
                        }
                      }}
                    >
                      <circle cx={loc.coords.x} cy={loc.coords.y} r="18" fill="transparent" />
                      {isSelected && (
                        <circle
                          cx={loc.coords.x}
                          cy={loc.coords.y}
                          r="14"
                          fill="rgba(59, 130, 246, 0.28)"
                          stroke="#60A5FA"
                          strokeWidth="1.4"
                        />
                      )}
                      <circle
                        cx={loc.coords.x}
                        cy={loc.coords.y}
                        r={loc.isPrimaryHub ? '7' : '5.5'}
                        fill={isSelected ? '#3B82F6' : loc.isPrimaryHub ? '#FFFFFF' : '#93C5FD'}
                        stroke="#0B192C"
                        strokeWidth="2"
                      />
                      <text
                        x={loc.coords.x + pos.dx}
                        y={loc.coords.y + pos.dy}
                        textAnchor={pos.anchor}
                        fill={isSelected ? '#FFFFFF' : '#CBD5E1'}
                        fontSize="11.5"
                        fontWeight={isSelected ? '700' : '500'}
                        fontFamily="Plus Jakarta Sans, sans-serif"
                      >
                        {loc.name.split(' & ')[0]}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Active Hub Summary */}
            <div className="mt-4 pt-5 border-t border-white/10">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                <h3 className="font-display font-semibold text-lg text-white">
                  {selectedLoc.name}
                </h3>
                <span className="text-xs font-mono text-blue-300">{selectedLoc.region}</span>
              </div>
              <p className="text-xs font-mono text-slate-400 mb-2">{selectedLoc.tag}</p>
              <p className="text-sm text-slate-300 leading-relaxed mb-4">{selectedLoc.summary}</p>
              <a
                href={buildWhatsAppUrl(
                  COMPANY_CONFIG.whatsappNumber,
                  buildServiceEnquiryMessage('Land Survey Services', selectedLoc.name)
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-semibold text-blue-300 hover:text-white transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                Check survey availability in {selectedLoc.name}
              </a>
            </div>
          </div>

          {/* Right Selectable Service Region List + Verified HQ Block */}
          <div className="lg:col-span-6 flex flex-col gap-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1">
              {SERVICE_LOCATIONS.map((loc) => {
                const isSelected = selectedLoc.id === loc.id;
                return (
                  <button
                    key={loc.id}
                    type="button"
                    onClick={() => setSelectedLoc(loc)}
                    className={`text-left p-5 rounded-xl border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] ${
                      isSelected
                        ? 'bg-[#F8FAFC] border-[#1D4ED8]'
                        : 'bg-white border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="font-display font-semibold text-base text-slate-900">
                        {loc.name}
                      </span>
                      <MapPin
                        className={`w-4 h-4 shrink-0 ${
                          isSelected ? 'text-[#1D4ED8]' : 'text-slate-400'
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                    <p className="text-xs font-mono text-slate-500 mb-2">{loc.region}</p>
                    <p className="text-xs text-slate-600 leading-relaxed">{loc.tag}</p>
                  </button>
                );
              })}
            </div>

            {/* Verified Base Location Card */}
            <div className="p-6 rounded-xl bg-[#F8FAFC] border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-mono text-[#1D4ED8] mb-1">Verified Office Location</p>
                <p className="font-display font-semibold text-base text-slate-900">
                  {COMPANY_CONFIG.name}
                </p>
                <p className="text-sm text-slate-600 mt-0.5">{COMPANY_CONFIG.address}</p>
              </div>
              <a
                href={COMPANY_CONFIG.googleProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#0B192C] hover:bg-[#132845] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                View on Google Maps
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
