import { ArrowUpRight, CheckCircle2, MapPin } from 'lucide-react';
import { COMPANY_CONFIG } from '../config/company';
import { SurveyImage } from './SurveyImage';

const QUALITY_HIGHLIGHTS = [
  {
    title: 'Calibrated Field Instrumentation',
    detail: 'Electronic Total Stations, digital theodolites, and dual-frequency GNSS receivers.',
  },
  {
    title: 'Experienced Surveying Crew',
    detail: '15+ years executing residential, commercial, highway, and institutional layouts.',
  },
  {
    title: 'Clean Digital Deliverables',
    detail: 'Layered AutoCAD DWG, ArcGIS spatial data, and Autodesk Civil 3D surfaces.',
  },
];

export function AboutSection() {
  return (
    <section id="about" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left editorial surveying photograph */}
          <div className="lg:col-span-6 relative min-h-[340px] lg:min-h-full rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
            <SurveyImage
              src={COMPANY_CONFIG.media.gnssRtkSurvey}
              alt="EYE J Digital Land Survey engineer conducting a precision GPS GNSS RTK survey in Kerala terrain"
              className="w-full h-full object-cover lg:absolute lg:inset-0"
              objectPosition="center 22%"
            />
            <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#06101E]/90 via-[#06101E]/55 to-transparent p-6 text-white">
              <div className="flex items-center gap-2 text-xs font-mono text-blue-300 mb-1">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Headquartered at {COMPANY_CONFIG.address}</span>
              </div>
              <p className="text-sm font-medium text-slate-100">
                Field-ready teams mobilizing across Kerala, Coimbatore, Ooty, Bangalore, and Chennai.
              </p>
            </div>
          </div>

          {/* Right narrative & trust highlights */}
          <div className="lg:col-span-6 flex flex-col justify-between py-1">
            <div>
              <p className="text-xs font-mono text-[#1D4ED8] font-medium mb-3">
                About EYE J Digital Land Survey
              </p>
              <h2 className="font-display font-bold tracking-tight text-slate-900 text-balance text-3xl sm:text-4xl leading-tight mb-5">
                Engineering Accuracy. Building Trust.
              </h2>

              <p className="text-slate-600 text-base leading-relaxed mb-4">
                We are a trusted land and civil engineering survey team with over 15 years of
                experience delivering accurate site surveys across South India. From boundary
                demarcation and contour mapping to complex 3,200-point piling layouts, our team
                combines disciplined field methodology with modern digital processing.
              </p>

              <p className="text-slate-600 text-base leading-relaxed mb-8">
                Every coordinate captured in the field is verified through closed traverse checks
                and converted into clean, ready-to-use drawings in AutoCAD DWG, ArcGIS, and Civil 3D
                formats—giving architects, engineers, and property owners reliable data from day one.
              </p>

              <div className="space-y-4 border-t border-slate-200 pt-6 mb-9">
                {QUALITY_HIGHLIGHTS.map((item) => (
                  <div key={item.title} className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-5 h-5 text-[#1D4ED8] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-display font-semibold text-slate-900 text-sm sm:text-base">
                        {item.title}
                      </h3>
                      <p className="text-sm text-slate-600">{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#0B192C] hover:bg-[#132845] text-white font-semibold text-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
              >
                Discuss Your Project
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <span className="text-xs sm:text-sm text-slate-500">
                15+ Years · DWG, ArcGIS &amp; Civil 3D Outputs
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
