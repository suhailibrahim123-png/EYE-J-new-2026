import {
  Award,
  Clock,
  Compass,
  Crosshair,
  FileCode2,
  Headphones,
  MapPin,
  Users,
} from 'lucide-react';
import { WHY_CHOOSE_ITEMS } from '../data/equipment';

const ICONS = [Award, Compass, Crosshair, Users, Clock, FileCode2, Headphones, MapPin];

export function WhyChooseUsSection() {
  return (
    <section id="why-choose-us" className="py-20 lg:py-28 bg-[#F8FAFC] border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12 lg:mb-16">
          <p className="text-xs font-mono text-[#1D4ED8] font-medium mb-3">
            Why Choose EYE J Digital Land Survey
          </p>
          <h2 className="font-display font-bold tracking-tight text-slate-900 text-balance text-3xl sm:text-4xl leading-tight mb-4">
            Built for Engineering Tolerances &amp; Project Deadlines
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Architects, civil contractors, and landowners across South India rely on our field
            discipline and clean digital survey outputs.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {WHY_CHOOSE_ITEMS.map((item, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <div
                key={item.id}
                className="flex flex-col justify-between p-6 bg-white rounded-xl border border-slate-200 hover:border-slate-300 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="font-mono text-xs font-medium text-slate-400">
                      {item.number}.
                    </span>
                    <Icon className="w-5 h-5 text-[#1D4ED8]" strokeWidth={1.75} aria-hidden="true" />
                  </div>
                  <h3 className="font-display font-semibold text-base text-slate-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
