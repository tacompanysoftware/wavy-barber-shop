import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import {
  GALLERY_CATEGORIES,
  GALLERY_PHOTOS,
  SHOP_CONFIG,
  type GalleryCategory,
} from '../data/shopData';
import {
  filterGalleryPhotos,
  getNextGalleryIndex,
  getPrevGalleryIndex,
} from '../utils/gallery';

export function GallerySection() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visiblePhotos = filterGalleryPhotos(GALLERY_PHOTOS, activeCategory);
  const activePhoto = lightboxIndex !== null ? visiblePhotos[lightboxIndex] ?? null : null;

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxIndex(null);
      } else if (event.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : getNextGalleryIndex(prev, visiblePhotos.length)
        );
      } else if (event.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : getPrevGalleryIndex(prev, visiblePhotos.length)
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, visiblePhotos.length]);

  const handleCategoryChange = (category: GalleryCategory) => {
    setActiveCategory(category);
    setLightboxIndex(null);
  };

  return (
    <section
      id="gallery"
      className="border-t border-white/10 bg-[#0B0C0E] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-medium tracking-wide text-[#C4A468]">
              Haircut Portfolio
            </p>
            <h2
              className="mt-2 font-display text-[clamp(1.85rem,3.4vw,2.75rem)] font-bold leading-tight tracking-tight text-[#F5F2ED]"
              style={{ textWrap: 'balance' }}
            >
              Authentic Work From the Chair &amp; On the Road
            </h2>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter haircut gallery by category"
            className="inline-flex w-fit max-w-full flex-wrap sm:flex-nowrap items-center gap-1 rounded-xl border border-white/10 bg-[#14161A] p-1 shrink-0"
          >
            {GALLERY_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleCategoryChange(category)}
                  className={`rounded-lg px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00A8E8] ${
                    isSelected
                      ? 'bg-[#00A8E8] text-[#071117] font-semibold'
                      : 'text-[#A8A6A1] hover:text-[#F5F2ED]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Editorial Bento Gallery Grid */}
        <div
          className={`mt-10 grid grid-cols-1 gap-5 ${
            activeCategory === 'All'
              ? 'md:grid-cols-6 md:auto-rows-[260px]'
              : 'md:grid-cols-2 md:auto-rows-[320px]'
          }`}
        >
          {visiblePhotos.map((photo, index) => {
            let spanClasses = 'min-h-[260px]';
            if (activeCategory === 'All') {
              if (index === 0) {
                spanClasses = 'md:col-span-4 md:row-span-2 min-h-[340px]';
              } else if (index === 1 || index === 2) {
                spanClasses = 'md:col-span-2 md:row-span-1 min-h-[260px]';
              } else {
                spanClasses = 'md:col-span-3 md:row-span-1 min-h-[280px]';
              }
            }

            const objectPositionClass =
              photo.id === 'studio-taper-finish' || photo.id === 'studio-clipper-prep'
                ? 'object-[center_18%]'
                : 'object-center';

            return (
              <button
                key={photo.id}
                type="button"
                onClick={() => setLightboxIndex(index)}
                aria-label={`View ${photo.title} in full screen`}
                className={`group relative overflow-hidden rounded-xl border border-white/10 bg-[#14161A] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00A8E8] ${spanClasses}`}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className={`h-full w-full object-cover ${objectPositionClass} transition-transform duration-300 ease-out group-hover:scale-[1.03]`}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0B0C0E]/90 via-[#0B0C0E]/20 to-transparent opacity-85 transition-opacity duration-200 group-hover:opacity-95"
                />

                <div className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-[#0B0C0E]/70 text-[#F5F2ED] opacity-80 transition-opacity duration-150 group-hover:opacity-100">
                  <Expand className="h-4 w-4" aria-hidden="true" />
                </div>

                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="text-xs text-[#C4A468]">{photo.category}</p>
                  <p className="mt-1 font-display text-lg font-semibold text-[#F5F2ED]">
                    {photo.title}
                  </p>
                  <p className="mt-1 text-xs text-[#D0CEC9] line-clamp-1">
                    {photo.context}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-sm text-[#A8A6A1]">
          <p>
            Every photograph shown above is from <span className="text-[#F5F2ED]">{SHOP_CONFIG.instagramHandle}</span>.
          </p>
          <a
            href={SHOP_CONFIG.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-[#00A8E8] hover:text-[#33BCFF] transition-colors whitespace-nowrap"
          >
            See more reels &amp; cuts on Instagram →
          </a>
        </div>
      </div>

      {/* Accessible Fullscreen Lightbox */}
      {activePhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Photo viewer: ${activePhoto.title}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#07080A]/95 p-4 sm:p-6 backdrop-blur-sm"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative flex w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#121418]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
              <div className="flex items-center gap-3 text-xs sm:text-sm">
                <span className="font-medium text-[#C4A468] tabular-nums">
                  {lightboxIndex + 1} / {visiblePhotos.length}
                </span>
                <span aria-hidden="true" className="text-white/30">·</span>
                <span className="text-[#A8A6A1]">{activePhoto.category}</span>
              </div>

              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close photo lightbox"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-[#1B1E24] text-[#F5F2ED] hover:border-white/40 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00A8E8]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative flex max-h-[70vh] min-h-[300px] items-center justify-center bg-[#07080A]">
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                referrerPolicy="no-referrer"
                className="max-h-[70vh] w-auto max-w-full object-contain"
              />

              {visiblePhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(getPrevGalleryIndex(lightboxIndex, visiblePhotos.length))
                    }
                    aria-label="Previous photo"
                    className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#0B0C0E]/85 text-[#F5F2ED] hover:border-[#00A8E8] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00A8E8]"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(getNextGalleryIndex(lightboxIndex, visiblePhotos.length))
                    }
                    aria-label="Next photo"
                    className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#0B0C0E]/85 text-[#F5F2ED] hover:border-[#00A8E8] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00A8E8]"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            <div className="border-t border-white/10 px-5 py-4">
              <h3 className="font-display text-lg font-semibold text-[#F5F2ED]">
                {activePhoto.title}
              </h3>
              <p className="mt-1 text-sm text-[#A8A6A1]">{activePhoto.context}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
