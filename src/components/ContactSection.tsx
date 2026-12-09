import { useEffect, useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { COMPANY_CONFIG } from '../config/company';
import { SURVEY_SERVICES } from '../data/services';
import {
  buildContactEnquiryMessage,
  buildWhatsAppUrl,
  validateContactForm,
  type ContactFormData,
  type ContactFormErrors,
} from '../utils/surveyUtils';
import { SurveyImage } from './SurveyImage';

interface ContactSectionProps {
  preselectedService: string;
}

const INITIAL_FORM: ContactFormData = {
  fullName: '',
  phone: '',
  location: '',
  service: '',
  description: '',
};

export function ContactSection({ preselectedService }: ContactSectionProps) {
  const [form, setForm] = useState<ContactFormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submittedPayload, setSubmittedPayload] = useState<{
    whatsappUrl: string;
    summary: ContactFormData;
  } | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setForm((prev) => ({ ...prev, service: preselectedService }));
      setSubmittedPayload(null);
    }
  }, [preselectedService]);

  const handleFieldChange = (field: keyof ContactFormData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = validateContactForm(form);
    if (!result.valid) {
      setErrors(result.errors);
      setSubmittedPayload(null);
      return;
    }

    const message = buildContactEnquiryMessage(form);
    const whatsappUrl = buildWhatsAppUrl(COMPANY_CONFIG.whatsappNumber, message);
    setErrors({});
    setSubmittedPayload({
      whatsappUrl,
      summary: { ...form },
    });
  };

  const directWhatsAppUrl = buildWhatsAppUrl(
    COMPANY_CONFIG.whatsappNumber,
    'Hello EYE J DIGITAL LAND SURVEY, I would like to discuss a land surveying requirement.'
  );

  return (
    <section
      id="contact"
      className="relative py-20 lg:py-28 bg-[#06101E] text-white overflow-hidden"
    >
      {/* Subtle photographic background with dark engineering scrim */}
      <div className="absolute inset-0 z-0 opacity-20">
        <SurveyImage
          src={COMPANY_CONFIG.media.cadGisDeliverables}
          alt=""
          className="w-full h-full object-cover"
        />
      </div>
      <div
        className="absolute inset-0 z-0 bg-gradient-to-b from-[#06101E]/95 via-[#0B192C]/92 to-[#06101E]"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Headline & Direct Contact Channels */}
          <div className="lg:col-span-5">
            <p className="text-xs font-mono text-blue-300 mb-3">
              Survey Consultation &amp; Quotation
            </p>
            <h2 className="font-display font-bold tracking-tight text-white text-balance text-3xl sm:text-4xl leading-tight mb-4">
              Planning Your Next Project? Let&apos;s Survey It Right.
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-8">
              Share your site location and surveying requirement for a fast quotation and field
              scheduling directly with our technical team.
            </p>

            {/* Primary Direct Action Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-8">
              <a
                href={`tel:${COMPANY_CONFIG.phoneTel}`}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg bg-white text-[#0B192C] hover:bg-slate-100 font-semibold text-sm transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4 text-[#1D4ED8]" aria-hidden="true" />
                Call Now
              </a>
              <a
                href={directWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold text-sm transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                WhatsApp {COMPANY_CONFIG.whatsappDisplay}
              </a>
            </div>

            {/* Verified Contact Details */}
            <div className="space-y-4 border-t border-white/10 pt-6 text-sm">
              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-blue-400 shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <div className="text-xs font-mono text-slate-400">Phone &amp; WhatsApp</div>
                  <a
                    href={`tel:${COMPANY_CONFIG.phoneTel}`}
                    className="text-white font-medium hover:text-blue-300 transition-colors tabular-nums"
                  >
                    {COMPANY_CONFIG.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-blue-400 shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <div className="text-xs font-mono text-slate-400">Office Location</div>
                  <p className="text-white font-medium">{COMPANY_CONFIG.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-blue-400 shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <div className="text-xs font-mono text-slate-400">Email</div>
                  {COMPANY_CONFIG.emailPlaceholder ? (
                    <a
                      href={`mailto:${COMPANY_CONFIG.emailPlaceholder}`}
                      className="text-white font-medium hover:text-blue-300 transition-colors"
                    >
                      {COMPANY_CONFIG.emailPlaceholder}
                    </a>
                  ) : (
                    <p className="text-slate-300">
                      Available on request via phone or WhatsApp enquiry
                    </p>
                  )}
                </div>
              </div>

              <div className="pt-2">
                <a
                  href={COMPANY_CONFIG.googleProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-semibold text-blue-300 hover:text-white transition-colors"
                >
                  Open Verified Google Business Profile (4.9/5 · 47 Reviews)
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Validated Survey Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-white text-slate-900 rounded-xl p-6 sm:p-8 lg:p-10 shadow-xl">
              {submittedPayload ? (
                <div className="py-4" data-testid="enquiry-confirmation" role="status">
                  <div className="flex items-center gap-3 text-[#15803D] mb-4">
                    <CheckCircle2 className="w-7 h-7 shrink-0" aria-hidden="true" />
                    <h3 className="font-display font-bold text-2xl text-slate-900">
                      Enquiry Ready for WhatsApp Dispatch
                    </h3>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed mb-6">
                    Your survey consultation request has been formatted with your exact project
                    details. Tap the button below to send it directly to EYE J DIGITAL LAND SURVEY
                    on WhatsApp (<span className="font-mono">{COMPANY_CONFIG.whatsappDisplay}</span>).
                  </p>

                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-5 rounded-lg bg-[#F8FAFC] border border-slate-200 text-sm mb-6">
                    <div>
                      <dt className="text-xs font-mono text-slate-500">Full Name</dt>
                      <dd className="font-medium text-slate-900 mt-0.5">
                        {submittedPayload.summary.fullName}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-mono text-slate-500">Phone Number</dt>
                      <dd className="font-medium text-slate-900 mt-0.5 tabular-nums">
                        {submittedPayload.summary.phone}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-mono text-slate-500">Location</dt>
                      <dd className="font-medium text-slate-900 mt-0.5">
                        {submittedPayload.summary.location}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-mono text-slate-500">Required Service</dt>
                      <dd className="font-medium text-slate-900 mt-0.5">
                        {submittedPayload.summary.service}
                      </dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="text-xs font-mono text-slate-500">Project Description</dt>
                      <dd className="text-slate-700 mt-0.5">
                        {submittedPayload.summary.description}
                      </dd>
                    </div>
                  </dl>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <a
                      href={submittedPayload.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-testid="whatsapp-dispatch-link"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold text-sm transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      Open WhatsApp &amp; Send Now
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmittedPayload(null)}
                      className="px-5 py-3.5 rounded-lg border border-slate-300 hover:bg-slate-50 text-slate-700 font-semibold text-sm transition-colors whitespace-nowrap cursor-pointer"
                    >
                      Edit Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <h3 className="font-display font-bold text-xl sm:text-2xl text-slate-900 mb-1">
                      Request a Free Survey Consultation
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-500">
                      All fields are required so our team can prepare an accurate site plan &amp;
                      quote.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="enquiry-name"
                        className="block text-sm font-medium text-slate-800 mb-1.5"
                      >
                        Full Name
                      </label>
                      <input
                        id="enquiry-name"
                        name="fullName"
                        type="text"
                        autoComplete="name"
                        value={form.fullName}
                        onChange={(e) => handleFieldChange('fullName', e.target.value)}
                        placeholder="Your full name"
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={errors.fullName ? 'error-name' : undefined}
                        className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] ${
                          errors.fullName ? 'border-red-500 bg-red-50/40' : 'border-slate-300'
                        }`}
                      />
                      {errors.fullName && (
                        <p id="error-name" role="alert" className="text-xs text-red-600 mt-1">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-phone"
                        className="block text-sm font-medium text-slate-800 mb-1.5"
                      >
                        Phone Number
                      </label>
                      <input
                        id="enquiry-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        value={form.phone}
                        onChange={(e) => handleFieldChange('phone', e.target.value)}
                        placeholder="e.g., 95679 19466"
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'error-phone' : undefined}
                        className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] ${
                          errors.phone ? 'border-red-500 bg-red-50/40' : 'border-slate-300'
                        }`}
                      />
                      {errors.phone && (
                        <p id="error-phone" role="alert" className="text-xs text-red-600 mt-1">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="enquiry-location"
                        className="block text-sm font-medium text-slate-800 mb-1.5"
                      >
                        Location
                      </label>
                      <input
                        id="enquiry-location"
                        name="location"
                        type="text"
                        value={form.location}
                        onChange={(e) => handleFieldChange('location', e.target.value)}
                        placeholder="e.g., Kozhikode, Coimbatore, Bangalore"
                        aria-invalid={Boolean(errors.location)}
                        aria-describedby={errors.location ? 'error-location' : undefined}
                        className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] ${
                          errors.location ? 'border-red-500 bg-red-50/40' : 'border-slate-300'
                        }`}
                      />
                      {errors.location && (
                        <p id="error-location" role="alert" className="text-xs text-red-600 mt-1">
                          {errors.location}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-service"
                        className="block text-sm font-medium text-slate-800 mb-1.5"
                      >
                        Required Survey Service
                      </label>
                      <select
                        id="enquiry-service"
                        name="service"
                        value={form.service}
                        onChange={(e) => handleFieldChange('service', e.target.value)}
                        aria-invalid={Boolean(errors.service)}
                        aria-describedby={errors.service ? 'error-service' : undefined}
                        className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] ${
                          errors.service ? 'border-red-500 bg-red-50/40' : 'border-slate-300'
                        }`}
                      >
                        <option value="">Select a survey service</option>
                        {SURVEY_SERVICES.map((svc) => (
                          <option key={svc.id} value={svc.title}>
                            {svc.title}
                          </option>
                        ))}
                        <option value="Multiple / Custom Engineering Survey">
                          Multiple / Custom Engineering Survey
                        </option>
                      </select>
                      {errors.service && (
                        <p id="error-service" role="alert" className="text-xs text-red-600 mt-1">
                          {errors.service}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-description"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      Project Description
                    </label>
                    <textarea
                      id="enquiry-description"
                      name="description"
                      rows={4}
                      value={form.description}
                      onChange={(e) => handleFieldChange('description', e.target.value)}
                      placeholder="Mention approximate plot area, terrain, required deliverables (DWG, GIS, Civil 3D), and preferred timeline."
                      aria-invalid={Boolean(errors.description)}
                      aria-describedby={errors.description ? 'error-description' : undefined}
                      className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] resize-y ${
                        errors.description ? 'border-red-500 bg-red-50/40' : 'border-slate-300'
                      }`}
                    />
                    {errors.description && (
                      <p id="error-description" role="alert" className="text-xs text-red-600 mt-1">
                        {errors.description}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#1D4ED8] hover:bg-[#1E40AF] text-white font-semibold text-sm sm:text-base transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    Send Survey Enquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
