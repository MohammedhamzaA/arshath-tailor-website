import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GALLERY_ITEMS, type GalleryCategory, type GalleryItem } from '../data/tailorData';
import { ResilientImage } from './ResilientImage';

const FILTER_CATEGORIES: GalleryCategory[] = [
  'All',
  'Suits',
  'Shirts',
  'Trousers',
  'Fabrics',
  'Workshop',
];

export function Gallery() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const visibleItems =
    activeCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  const activeItem: GalleryItem | null =
    selectedIndex !== null ? visibleItems[selectedIndex] ?? null : null;

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedIndex(null);
      } else if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length
        );
      } else if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedIndex, visibleItems.length]);

  const handleCategoryChange = (category: GalleryCategory) => {
    setActiveCategory(category);
    setSelectedIndex(null);
  };

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="bg-white text-[#141414] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Header + Interactive Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 pb-10 border-b border-[#E5E2DA] reveal-section">
          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#8B6A2C] mb-3">
              Our Gallery
            </p>
            <h2
              id="gallery-heading"
              className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.1] tracking-tight text-[#0A0A0A] text-balance"
            >
              Finished garments, fine fabrics, and workshop detail.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter gallery by category"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#F3F1EC]"
          >
            {FILTER_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => handleCategoryChange(category)}
                  className={`px-3.5 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B6A2C] ${
                    isActive
                      ? 'bg-[#0A0A0A] text-white'
                      : 'text-[#4A4A4A] hover:text-[#0A0A0A]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 reveal-section">
          {visibleItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className="group text-left flex flex-col cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8B6A2C]"
              aria-label={`View ${item.title} in full size`}
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#141414]">
                <ResilientImage
                  src={item.src}
                  alt={item.alt}
                  fallbackTitle={item.title}
                  className={`h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] ${
                    item.aspect === 'portrait' ? 'object-top' : 'object-center'
                  }`}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-200 flex items-center justify-center"
                >
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 inline-flex items-center gap-1.5 bg-[#0A0A0A]/85 px-3.5 py-2 text-xs font-medium text-white border border-white/20">
                    <Expand className="w-3.5 h-3.5 text-[#C6A15B]" />
                    <span>View Photo</span>
                  </span>
                </div>
              </div>

              <div className="pt-3.5 flex flex-col gap-1">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-display text-xl font-semibold text-[#0A0A0A] group-hover:text-[#8B6A2C] transition-colors">
                    {item.title}
                  </h3>
                  <span className="text-xs text-[#6B6B6B] shrink-0">{item.category}</span>
                </div>
                <p className="text-xs sm:text-sm text-[#575757] leading-relaxed line-clamp-2">
                  {item.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Viewer */}
      {activeItem && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 p-4 sm:p-8"
          onClick={() => setSelectedIndex(null)}
        >
          <button
            type="button"
            onClick={() => setSelectedIndex(null)}
            aria-label="Close image viewer"
            className="absolute top-4 right-4 sm:top-6 sm:right-6 inline-flex h-11 w-11 items-center justify-center border border-white/20 bg-black/60 text-white hover:border-[#C6A15B] hover:text-[#C6A15B] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {visibleItems.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedIndex(
                    (selectedIndex - 1 + visibleItems.length) % visibleItems.length
                  );
                }}
                aria-label="Previous image"
                className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center border border-white/20 bg-black/60 text-white hover:border-[#C6A15B] hover:text-[#C6A15B] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedIndex((selectedIndex + 1) % visibleItems.length);
                }}
                aria-label="Next image"
                className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center border border-white/20 bg-black/60 text-white hover:border-[#C6A15B] hover:text-[#C6A15B] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}

          <div
            className="max-w-4xl w-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full max-h-[72vh] flex items-center justify-center overflow-hidden bg-[#111111]">
              <ResilientImage
                src={activeItem.src}
                alt={activeItem.alt}
                fallbackTitle={activeItem.title}
                className="max-h-[72vh] w-auto object-contain"
              />
            </div>

            <div className="w-full mt-5 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 text-white">
              <div>
                <h3 className="font-display text-2xl font-semibold text-white">
                  {activeItem.title}
                </h3>
                <p className="mt-1 text-sm text-white/75 max-w-2xl">
                  {activeItem.caption}
                </p>
              </div>
              <p className="text-xs text-[#D7B87A] tabular-nums whitespace-nowrap shrink-0">
                {activeItem.category} · {selectedIndex + 1} / {visibleItems.length}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
