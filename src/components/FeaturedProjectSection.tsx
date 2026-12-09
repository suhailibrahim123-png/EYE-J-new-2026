import { ArrowUpRight, CheckCircle2, MapPin, MessageCircle } from 'lucide-react';
import { COMPANY_CONFIG } from '../config/company';
import { buildServiceEnquiryMessage, buildWhatsAppUrl } from '../utils/surveyUtils';
import { SurveyImage } from './SurveyImage';

const CASE_STUDY_HIGHLIGHTS = [
  {
    metric: '3,200+',
    label: 'Piling Points Marked',
    detail: 'High-density institutional foundation grid staked with continuous backsight verification.',
  },
  {
    metric: 'DWG + CSV',
    label: 'As-Staked Verification',
    detail: 'Complete pre-boring stakeout schedules and deviation tracking logs for civil contractors.',
  },
  {
    metric: 'Zero Delays',
    label: 'Synchronized With Piling Rigs',
    detail: 'Phased daily layout delivery keeping rotary boring rigs operating on schedule.',
  },
];

export function FeaturedProjectSection() {
  const whatsappHref = buildWhatsAppUrl(
    COMPANY_CONFIG.whatsappNumber,
    buildServiceEnquiryMessage('Piling Point Setting & Large-Scale Layout')
  );

  return (
    <section
      id="featured-project"
      className="py-20 lg:py-28 bg-[#0B192C] text-white bg-survey-grid border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 text-xs font-mono text-blue-300 mb-3">
              <span>Featured Case Study</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                Chennai, Tamil Nadu
              </span>
            </div>
            <h2 className="font-display font-bold tracking-tight text-white text-balance text-3xl sm:text-4xl leading-tight">
              Large-Scale Piling Layout – Chennai Engineering College
            </h2>
          </div>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#1D4ED8] hover:bg-[#1E40AF] text-white font-semibold text-sm transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto"
          >
            Enquire About Piling Layouts
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        {/* Case Study Bento Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-10 items-stretch">
          {/* Primary Site Photo */}
          <div className="lg:col-span-8 relative min-h-[300px] sm:min-h-[420px] rounded-xl overflow-hidden border border-white/15 bg-[#06101E]">
            <SurveyImage
              src={COMPANY_CONFIG.media.pilingLayoutSite}
              alt="Large-scale 3,200-point piling foundation grid layout at Chennai Engineering College"
              className="w-full h-full object-cover lg:absolute lg:inset-0"
              objectPosition="center center"
            />
            <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#06101E]/90 via-[#06101E]/45 to-transparent p-6">
              <p className="text-xs font-mono text-blue-300 mb-1">
                Field Execution · Institutional Foundation Grid
              </p>
              <p className="text-sm sm:text-base text-white font-medium">
                Coordinated Total Station stakeout supporting multi-rig piling operations across the
                entire campus footprint.
              </p>
            </div>
          </div>

          {/* Secondary Equipment & Narrative Column */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-white/15 bg-[#06101E]">
              <SurveyImage
                src={COMPANY_CONFIG.media.surveyEquipmentKit}
                alt="Precision Total Station and prism instruments deployed for Chennai piling layout"
                className="w-full h-full object-cover"
                objectPosition="center 60%"
              />
            </div>

            <div className="flex-1 flex flex-col justify-between p-6 rounded-xl bg-[#132845]/80 border border-white/10">
              <div>
                <h3 className="font-display font-semibold text-lg text-white mb-3">
                  Project Scope &amp; Execution
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed mb-5">
                  Our team successfully completed a challenging 3,200-point piling layout project at
                  an engineering college in Chennai, demonstrating our technical expertise,
                  precision, and commitment to timely execution.
                </p>
                <ul className="space-y-2 text-xs sm:text-sm text-slate-200 mb-6">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>Primary control benchmarks established across campus zones</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>Exact Total Station coordinate stakeout for every pile center</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>AutoCAD DWG coordinate reconciliation with site civil engineers</span>
                  </li>
                </ul>
              </div>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold text-xs sm:text-sm transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                Discuss Similar Project
              </a>
            </div>
          </div>
        </div>

        {/* Bottom 3-Column Quantified Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CASE_STUDY_HIGHLIGHTS.map((item) => (
            <div
              key={item.label}
              className="p-6 rounded-xl bg-white/[0.04] border border-white/10"
            >
              <div className="font-mono text-2xl font-semibold text-blue-300 tabular-nums mb-1">
                {item.metric}
              </div>
              <div className="font-display font-semibold text-base text-white mb-2">
                {item.label}
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
