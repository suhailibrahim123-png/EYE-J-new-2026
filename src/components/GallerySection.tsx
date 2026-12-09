import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, MessageCircle, X } from 'lucide-react';
import { COMPANY_CONFIG } from '../config/company';
import { GALLERY_CATEGORIES, GALLERY_ITEMS } from '../data/gallery';
import {
  buildServiceEnquiryMessage,
  buildWhatsAppUrl,
  filterGalleryItems,
  getNextLightboxIndex,
  type GalleryCategory,
} from '../utils/surveyUtils';
import { SurveyBlueprintGraphic } from './SurveyBlueprintGraphic';
import { SurveyImage } from './SurveyImage';

export function GallerySection() {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory | 'All'>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = useMemo(
    () => filterGalleryItems(GALLERY_ITEMS, selectedCategory),
    [selectedCategory]
  );

  const activeItem =
    lightboxIndex !== null && lightboxIndex >= 0 && lightboxIndex < filteredItems.length
      ? filteredItems[lightboxIndex]
      : null;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxIndex(null);
      } else if (event.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : getNextLightboxIndex(prev, filteredItems.length, 'next')
        );
      } else if (event.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : getNextLightboxIndex(prev, filteredItems.length, 'prev')
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, filteredItems.length]);

  const handleCategoryChange = (category: GalleryCategory | 'All') => {
    setSelectedCategory(category);
    setLightboxIndex(null);
  };

  return (
    <section id="gallery" className="py-20 lg:py-28 bg-white border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-mono text-[#1D4ED8] font-medium mb-3">
              Project &amp; Field Portfolio
            </p>
            <h2 className="font-display font-bold tracking-tight text-slate-900 text-balance text-3xl sm:text-4xl leading-tight">
              Field Execution &amp; Digital Survey Gallery
            </h2>
          </div>
          <p className="text-sm text-slate-600 font-mono tabular-nums" data-testid="gallery-count">
            Showing {filteredItems.length} of {GALLERY_ITEMS.length} project slots
          </p>
        </div>

        {/* Interactive Category Filter Controls (Functional buttons, scrollable on narrow screens) */}
        <div
          className="flex flex-wrap items-center gap-2 mb-10 pb-2"
          role="tablist"
          aria-label="Filter project gallery by survey category"
        >
          {GALLERY_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleCategoryChange(category)}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] ${
                  isActive
                    ? 'bg-[#0B192C] text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 hover:text-slate-900'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Asymmetric Bento-Masonry Grid (sequential left-to-right reading order) */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 auto-rows-[260px] grid-flow-dense"
          data-testid="gallery-grid"
        >
          {filteredItems.map((item, idx) => {
            const spanClass =
              filteredItems.length >= 6 && item.aspect === 'wide' && idx % 5 === 0
                ? 'sm:col-span-2 lg:col-span-2'
                : filteredItems.length >= 4 && item.aspect === 'tall'
                  ? 'sm:row-span-2'
                  : '';

            return (
              <figure
                key={item.id}
                className={`group relative rounded-xl overflow-hidden border border-slate-200 bg-[#0B192C] ${spanClass}`}
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`Inspect ${item.title} (${item.category})`}
                  className="block w-full h-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                >
                  <div className="relative w-full h-full overflow-hidden">
                    {item.mediaType === 'photo' && item.imageSrc ? (
                      <SurveyImage
                        src={item.imageSrc}
                        alt={`${item.title} – ${item.category} in ${item.location}`}
                        objectPosition={item.objectPosition}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <SurveyBlueprintGraphic
                        variant={item.blueprintVariant ?? 'topographic-contours'}
                        className="transition-transform duration-300 group-hover:scale-105"
                      />
                    )}

                    {/* Strong measured gradient scrim for guaranteed caption legibility */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#06101E]/95 via-[#06101E]/45 to-transparent" />

                    <span
                      className="absolute top-3.5 right-3.5 w-9 h-9 rounded-lg bg-[#06101E]/75 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                      aria-hidden="true"
                    >
                      <Expand className="w-4 h-4" />
                    </span>

                    <figcaption className="absolute bottom-0 inset-x-0 p-4 sm:p-5 text-white">
                      <div className="text-[11px] font-mono text-blue-200 mb-1">
                        {item.slotNumber} · {item.category}
                      </div>
                      <div className="font-display font-semibold text-sm sm:text-base leading-snug text-white">
                        {item.title}
                      </div>
                      <div className="text-xs text-slate-300 mt-0.5">{item.location}</div>
                    </figcaption>
                  </div>
                </button>
              </figure>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Keyboard-Accessible Lightbox */}
      {activeItem && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#06101E]/92 backdrop-blur-sm p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative w-full max-w-5xl bg-[#0B192C] border border-white/15 rounded-xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Lightbox Controls */}
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-white/10 text-white">
              <div className="text-xs font-mono text-slate-300 tabular-nums">
                {lightboxIndex + 1} / {filteredItems.length} · {activeItem.category}
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close gallery lightbox"
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Lightbox Media Canvas */}
            <div className="relative bg-[#06101E] aspect-[16/10] sm:aspect-[16/9] max-h-[62vh] w-full flex items-center justify-center overflow-hidden">
              {activeItem.mediaType === 'photo' && activeItem.imageSrc ? (
                <SurveyImage
                  src={activeItem.imageSrc}
                  alt={activeItem.title}
                  objectPosition={activeItem.objectPosition}
                  className="w-full h-full object-contain"
                />
              ) : (
                <SurveyBlueprintGraphic
                  variant={activeItem.blueprintVariant ?? 'topographic-contours'}
                />
              )}

              {/* Previous / Next Navigation Buttons */}
              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((prev) =>
                        prev === null
                          ? null
                          : getNextLightboxIndex(prev, filteredItems.length, 'prev')
                      )
                    }
                    aria-label="Previous gallery image"
                    className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-lg bg-[#06101E]/80 hover:bg-[#1D4ED8] text-white flex items-center justify-center border border-white/15 transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((prev) =>
                        prev === null
                          ? null
                          : getNextLightboxIndex(prev, filteredItems.length, 'next')
                      )
                    }
                    aria-label="Next gallery image"
                    className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-lg bg-[#06101E]/80 hover:bg-[#1D4ED8] text-white flex items-center justify-center border border-white/15 transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            {/* Lightbox Caption & Enquiry Footer */}
            <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-white">
              <div>
                <h3 id="lightbox-title" className="font-display font-semibold text-lg text-white">
                  {activeItem.title}
                </h3>
                <p className="text-sm text-slate-300 mt-1">{activeItem.description}</p>
                <p className="text-xs font-mono text-slate-400 mt-2">
                  Location: {activeItem.location} · Slot: {activeItem.replacementSlot}
                </p>
              </div>

              <a
                href={buildWhatsAppUrl(
                  COMPANY_CONFIG.whatsappNumber,
                  buildServiceEnquiryMessage(activeItem.category, activeItem.location)
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold text-xs sm:text-sm transition-colors whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                Enquire Similar Survey
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
