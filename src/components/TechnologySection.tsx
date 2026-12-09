import { Layers } from 'lucide-react';
import { EQUIPMENT_ITEMS, SOFTWARE_PLATFORMS } from '../data/equipment';
import { SurveyImage } from './SurveyImage';

export function TechnologySection() {
  return (
    <section id="equipment" className="py-20 lg:py-28 bg-white border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 lg:mb-16">
          <div className="max-w-2xl">
            <p className="text-xs font-mono text-[#1D4ED8] font-medium mb-3">
              Technology &amp; Instrumentation
            </p>
            <h2 className="font-display font-bold tracking-tight text-slate-900 text-balance text-3xl sm:text-4xl leading-tight">
              Calibrated Field Instruments &amp; CAD/GIS Software
            </h2>
          </div>
          <p className="text-slate-600 text-sm sm:text-base max-w-md">
            Precision begins with well-maintained hardware in the field and continues through
            industry-standard drafting and geospatial platforms.
          </p>
        </div>

        {/* 6 Equipment Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {EQUIPMENT_ITEMS.map((item) => (
            <article
              key={item.id}
              className="group rounded-xl overflow-hidden border border-slate-200 bg-white flex flex-col"
            >
              <div className="relative aspect-[16/10] bg-[#0B192C] overflow-hidden">
                <SurveyImage
                  src={item.imageSrc}
                  alt={item.name}
                  objectPosition={item.objectPosition}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <p className="text-xs font-mono text-[#1D4ED8] mb-1.5">{item.category}</p>
                <h3 className="font-display font-semibold text-lg text-slate-900 mb-1.5">
                  {item.name}
                </h3>
                <p className="text-xs font-mono text-slate-500 mb-3">{item.spec}</p>
                <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
              </div>
            </article>
          ))}
        </div>

        {/* Software & Digital Deliverable Expertise Band */}
        <div className="rounded-xl bg-[#0B192C] text-white p-7 sm:p-10 bg-survey-grid">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 pb-6 border-b border-white/10">
            <div>
              <p className="text-xs font-mono text-blue-300 mb-2">Digital Mapping Software</p>
              <h3 className="font-display font-bold text-2xl sm:text-3xl text-white">
                Clean Outputs in AutoCAD, ArcGIS &amp; Civil 3D
              </h3>
            </div>
            <div className="flex items-center gap-2 text-xs font-mono text-slate-300">
              <Layers className="w-4 h-4 text-blue-400" aria-hidden="true" />
              <span>DWG · DXF · SHP · LandXML · PDF</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SOFTWARE_PLATFORMS.map((sw, idx) => (
              <div
                key={sw.id}
                className="p-6 rounded-lg bg-white/[0.04] border border-white/10 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-display font-bold text-xl text-white">{sw.name}</span>
                    <span className="font-mono text-xs text-blue-300">0{idx + 1}</span>
                  </div>
                  <p className="text-xs font-mono text-slate-300 mb-3">{sw.formats}</p>
                  <p className="text-sm font-medium text-blue-200 mb-2">{sw.role}</p>
                  <p className="text-sm text-slate-300 leading-relaxed">{sw.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
