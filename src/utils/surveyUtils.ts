export type GalleryCategory =
  | 'Total Station Survey'
  | 'GPS & GNSS Survey'
  | 'Land Survey'
  | 'Plot Demarcation'
  | 'Road Survey'
  | 'Piling Point Setting'
  | 'Construction Projects'
  | 'Survey Equipment'
  | 'Team & Field Work';

export type BlueprintVariant =
  | 'topographic-contours'
  | 'piling-grid'
  | 'road-profile'
  | 'plot-demarcation'
  | 'arcgis-parcel'
  | 'civil3d-tin'
  | 'layout-staking'
  | 'gnss-network';

export interface GalleryItem {
  id: string;
  slotNumber: string;
  title: string;
  category: GalleryCategory;
  location: string;
  description: string;
  aspect: 'wide' | 'tall' | 'square';
  mediaType: 'photo' | 'blueprint';
  imageSrc?: string;
  objectPosition?: string;
  blueprintVariant?: BlueprintVariant;
  replacementSlot: string;
}

export interface ContactFormData {
  fullName: string;
  phone: string;
  location: string;
  service: string;
  description: string;
}

export interface ContactFormErrors {
  fullName?: string;
  phone?: string;
  location?: string;
  service?: string;
  description?: string;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: ContactFormErrors;
}

/**
 * Strips non-digit characters and ensures an Indian country prefix (91)
 * when a 10-digit mobile number or leading-zero 11-digit number is provided.
 */
export function sanitizePhoneForWhatsApp(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 10) {
    return `91${digits}`;
  }
  if (digits.length === 11 && digits.startsWith('0')) {
    return `91${digits.slice(1)}`;
  }
  return digits;
}

/**
 * Builds a properly URL-encoded WhatsApp click-to-chat deep link.
 */
export function buildWhatsAppUrl(phoneNumber: string, message: string): string {
  const cleanPhone = sanitizePhoneForWhatsApp(phoneNumber);
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

/**
 * Builds a pre-filled WhatsApp enquiry message for a specific survey service.
 */
export function buildServiceEnquiryMessage(serviceTitle: string, location?: string): string {
  const lines = [
    'Hello EYE J DIGITAL LAND SURVEY,',
    `I would like to enquire about: ${serviceTitle}.`,
  ];
  if (location && location.trim().length > 0) {
    lines.push(`Project Location: ${location.trim()}`);
  }
  lines.push('Please share survey availability, timeline, and quotation details.');
  return lines.join('\n');
}

/**
 * Builds a structured WhatsApp enquiry message from the validated contact form.
 */
export function buildContactEnquiryMessage(form: ContactFormData): string {
  return [
    'Hello EYE J DIGITAL LAND SURVEY,',
    'I would like to request a survey consultation:',
    '',
    `Name: ${form.fullName.trim()}`,
    `Phone: ${form.phone.trim()}`,
    `Project Location: ${form.location.trim()}`,
    `Required Service: ${form.service.trim()}`,
    `Project Details: ${form.description.trim()}`,
  ].join('\n');
}

/**
 * Validates all fields of the survey enquiry form without silently substituting values.
 */
export function validateContactForm(form: ContactFormData): ContactValidationResult {
  const errors: ContactFormErrors = {};

  if (!form.fullName.trim() || form.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }

  const digits = form.phone.replace(/\D/g, '');
  if (!digits || digits.length < 10 || digits.length > 13) {
    errors.phone = 'Please enter a valid 10-digit phone or WhatsApp number.';
  }

  if (!form.location.trim() || form.location.trim().length < 2) {
    errors.location = 'Please enter the site or project location (e.g., Kozhikode, Coimbatore).';
  }

  if (!form.service.trim()) {
    errors.service = 'Please select the required surveying service.';
  }

  if (!form.description.trim() || form.description.trim().length < 10) {
    errors.description = 'Please describe your plot size, terrain, or project scope (at least 10 characters).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

/**
 * Filters gallery items by category or returns all items for 'All'.
 */
export function filterGalleryItems(
  items: readonly GalleryItem[],
  category: GalleryCategory | 'All'
): GalleryItem[] {
  if (category === 'All') {
    return [...items];
  }
  return items.filter((item) => item.category === category);
}

/**
 * Computes circular next/previous index for the gallery lightbox.
 */
export function getNextLightboxIndex(
  currentIndex: number,
  total: number,
  direction: 'next' | 'prev'
): number {
  if (total <= 0) return -1;
  const safeCurrent = ((currentIndex % total) + total) % total;
  return direction === 'next'
    ? (safeCurrent + 1) % total
    : (safeCurrent - 1 + total) % total;
}

/**
 * Clamped cubic ease-out function for smooth viewport stat counters.
 */
export function easeOutCubic(progress: number): number {
  const t = Math.min(1, Math.max(0, progress));
  return 1 - Math.pow(1 - t, 3);
}
