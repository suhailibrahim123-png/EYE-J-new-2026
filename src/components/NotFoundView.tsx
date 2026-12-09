import { ArrowLeft, Compass } from 'lucide-react';
import { COMPANY_CONFIG } from '../config/company';

interface NotFoundViewProps {
  onReturnHome: () => void;
}

export function NotFoundView({ onReturnHome }: NotFoundViewProps) {
  return (
    <div className="min-h-screen bg-[#06101E] text-white flex items-center justify-center p-6 bg-survey-grid">
      <div className="max-w-md w-full text-center p-8 rounded-xl bg-[#0B192C] border border-white/10">
        <Compass className="w-10 h-10 text-blue-400 mx-auto mb-4" strokeWidth={1.5} aria-hidden="true" />
        <p className="text-xs font-mono text-blue-300 mb-2">Coordinate Not Found · 404</p>
        <h1 className="font-display font-bold text-2xl sm:text-3xl text-white mb-3">
          This Page Is Off the Survey Grid
        </h1>
        <p className="text-sm text-slate-300 leading-relaxed mb-7">
          The page you requested does not exist. Return to the main {COMPANY_CONFIG.name} website to
          explore our services or request a survey consultation.
        </p>
        <button
          type="button"
          onClick={onReturnHome}
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#1D4ED8] hover:bg-[#1E40AF] text-white font-semibold text-sm transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Return to Home
        </button>
      </div>
    </div>
  );
}
