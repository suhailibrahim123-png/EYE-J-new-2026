import { useEffect, useRef, useState } from 'react';
import { COMPANY_CONFIG } from '../config/company';
import { easeOutCubic } from '../utils/surveyUtils';

interface MetricConfig {
  id: string;
  target: number;
  decimals: number;
  suffix: string;
  label: string;
  sublabel: string;
}

const METRICS: MetricConfig[] = [
  {
    id: 'experience',
    target: COMPANY_CONFIG.stats.experienceYears,
    decimals: 0,
    suffix: '+',
    label: 'Years of Experience',
    sublabel: 'Field & civil engineering surveying',
  },
  {
    id: 'piling',
    target: COMPANY_CONFIG.stats.pilingPoints,
    decimals: 0,
    suffix: '+',
    label: 'Piling Points – Featured Project',
    sublabel: 'Engineering college campus, Chennai',
  },
  {
    id: 'rating',
    target: COMPANY_CONFIG.stats.googleRating,
    decimals: 1,
    suffix: '/5',
    label: 'Google Rating',
    sublabel: 'Verified Google Business Profile',
  },
  {
    id: 'reviews',
    target: COMPANY_CONFIG.stats.googleReviews,
    decimals: 0,
    suffix: '',
    label: 'Google Reviews',
    sublabel: 'Client-verified accuracy & support',
  },
];

function formatMetric(value: number, decimals: number, suffix: string): string {
  if (decimals > 0) {
    return `${value.toFixed(decimals)}${suffix}`;
  }
  return `${Math.round(value).toLocaleString('en-IN')}${suffix}`;
}

export function StatsStrip() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [hasAnimated, setHasAnimated] = useState(false);
  const [values, setValues] = useState<number[]>(() => METRICS.map((m) => m.target));

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setValues(METRICS.map((m) => m.target));
      setHasAnimated(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          const duration = 1100;
          const startTime = performance.now();

          const tick = (now: number) => {
            const elapsed = now - startTime;
            const progress = Math.min(1, elapsed / duration);
            const eased = easeOutCubic(progress);
            setValues(METRICS.map((m) => m.target * eased));
            if (progress < 1) {
              requestAnimationFrame(tick);
            } else {
              setValues(METRICS.map((m) => m.target));
            }
          };

          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [hasAnimated]);

  return (
    <section
      id="metrics"
      ref={sectionRef}
      aria-label="Verified company metrics"
      className="bg-[#0B192C] border-y border-white/10 text-white"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
          {METRICS.map((metric, idx) => (
            <div key={metric.id} className="py-8 sm:py-10 sm:px-6 first:sm:pl-0 last:sm:pr-0">
              <div
                className="font-mono text-3xl sm:text-4xl font-semibold tracking-tight text-white tabular-nums mb-1.5"
                data-testid={`stat-${metric.id}`}
              >
                {formatMetric(values[idx], metric.decimals, metric.suffix)}
              </div>
              <div className="font-display text-sm sm:text-base font-semibold text-blue-300 mb-1">
                {metric.label}
              </div>
              <p className="text-xs sm:text-sm text-slate-400">{metric.sublabel}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
