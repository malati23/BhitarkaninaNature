import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { Container } from '@/components/common/Container';
import { OptimizedImage } from '@/components/common/OptimizedImage';
import { PageIntro } from '@/components/common/PageIntro';
import { SeoHead } from '@/components/seo/SeoHead';
import { GALLERY_CATEGORIES, GALLERY_DATA } from '@/data/galleryData';
import { SEO_PAGES } from '@/data/seoMetadata';

export function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedIndex, setSelectedIndex] = useState(null);
  const prefersReducedMotion = useReducedMotion();

  const { items } = GALLERY_DATA;

  const filteredItems = useMemo(() => {
    if (activeCategory === 'All') return items;
    return items.filter((item) => item.category === activeCategory);
  }, [activeCategory, items]);

  const selectedItem = selectedIndex !== null ? filteredItems[selectedIndex] : null;

  useEffect(() => {
    if (selectedIndex === null) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev + 1) % filteredItems.length);
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedIndex, filteredItems.length]);

  const handleCategoryChange = (category) => {
    setSelectedIndex(null);
    setActiveCategory(category);
  };

  return (
    <>
      <SeoHead {...SEO_PAGES.gallery} />

      <PageIntro
        breadcrumb="Gallery"
        eyebrow="Visual Archive · Odisha"
        title="Frames From"
        titleAccent="The Estuary."
        description="A curated photographic archive of Bhitarkanika National Park — from golden-hour mangrove creeks and traditional river boats to estuarine crocodiles, kingfishers, and coastal shores."
        image={{
          basePath: '/images/optimized/hero-mangrove-creek',
          alt: 'Golden sunlight over calm mangrove creeks in Bhitarkanika National Park',
          width: 1376,
          height: 768,
        }}
        captionLeft={`${items.length} Curated Sanctuary Plates`}
        captionRight="Kendrapara · Ramsar Site"
        actions={
          <Button to="/experiences" variant="forest" size="md">
            <span>Explore Boat Safaris</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        }
      />

      {/* Category Filter Strip */}
      <section aria-label="Gallery collection" className="bg-cream py-16 sm:py-24 text-forest-dark">
        <Container>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between border-b border-forest/15 pb-8 mb-12 sm:mb-14">
            <div>
              <p className="eyebrow-editorial text-olive mb-3">
                <span className="inline-block h-px w-8 bg-gold" aria-hidden="true" />
                <span>Curated Collections</span>
              </p>
              <h2 className="font-serif text-display-md font-medium text-forest-dark">
                Select a Sanctuary Lens
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter gallery by subject"
              className="flex flex-wrap items-center gap-2 sm:gap-3"
            >
              {GALLERY_CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                const count =
                  category === 'All'
                    ? items.length
                    : items.filter((item) => item.category === category).length;

                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleCategoryChange(category)}
                    className={`relative px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] border transition-colors duration-300 ${
                      isActive
                        ? 'bg-forest text-white border-forest'
                        : 'bg-white text-forest-dark/80 border-forest/15 hover:border-forest hover:text-forest-dark'
                    }`}
                  >
                    <span>{category}</span>
                    <span
                      className={`ml-2 text-[10px] ${
                        isActive ? 'text-gold-light' : 'text-olive'
                      }`}
                    >
                      {String(count).padStart(2, '0')}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Asymmetrical Editorial Grid for All 11 Images */}
          <motion.div
            layout={!prefersReducedMotion}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 sm:gap-6 auto-rows-[280px] sm:auto-rows-[320px]"
          >
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item, idx) => {
                const isPortrait = item.orientation === 'portrait';
                const spanKey = item.gallerySpan || item.span;
                const gridClasses =
                  activeCategory === 'All'
                    ? isPortrait
                      ? 'lg:col-span-4 lg:row-span-2'
                      : `${spanKey} lg:row-span-1`
                    : isPortrait
                      ? 'lg:col-span-4 lg:row-span-2'
                      : 'lg:col-span-6 lg:row-span-1';

                return (
                  <motion.article
                    key={item.id}
                    layout={!prefersReducedMotion}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    className={`group relative overflow-hidden bg-forest-dark border border-forest/10 ${gridClasses}`}
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedIndex(idx)}
                      aria-label={`Inspect ${item.title}`}
                      className="relative block h-full w-full text-left focus-visible:outline-none"
                    >
                      <OptimizedImage
                        basePath={item.basePath}
                        alt={item.alt}
                        sizes="(min-width: 1024px) 45vw, (min-width: 768px) 48vw, 100vw"
                        width={item.width}
                        height={item.height}
                        className="h-full w-full object-cover object-center transition-transform duration-700 ease-editorial group-hover:scale-[1.04]"
                      />

                      {/* Subtle Plate Number */}
                      <span
                        aria-hidden="true"
                        className="absolute left-4 top-4 z-10 bg-forest-dark/75 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-light border border-white/15 backdrop-blur-sm"
                      >
                        Plate {item.plate}
                      </span>
                    </button>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </Container>
      </section>

      {/* Full-Screen Lightbox Viewer */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-forest-dark/92 p-4 sm:p-8 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={selectedItem.title}
            onClick={() => setSelectedIndex(null)}
          >
            <div
              className="relative max-w-5xl w-full bg-forest-dark border border-white/15"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close image preview"
                className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center bg-forest-dark/85 border border-white/25 text-white transition-colors hover:border-gold hover:text-gold"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative max-h-[76vh] overflow-hidden bg-forest-dark">
                <OptimizedImage
                  basePath={selectedItem.basePath}
                  alt={selectedItem.alt}
                  sizes="92vw"
                  width={selectedItem.width}
                  height={selectedItem.height}
                  className="h-full max-h-[76vh] w-full object-contain"
                />

                {filteredItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedIndex(
                          (prev) => (prev - 1 + filteredItems.length) % filteredItems.length
                        )
                      }
                      aria-label="Previous photograph"
                      className="absolute left-4 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center bg-forest-dark/80 border border-white/25 text-white transition-colors hover:border-gold hover:text-gold"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedIndex((prev) => (prev + 1) % filteredItems.length)
                      }
                      aria-label="Next photograph"
                      className="absolute right-4 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center bg-forest-dark/80 border border-white/25 text-white transition-colors hover:border-gold hover:text-gold"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 px-6 py-5 bg-forest-dark border-t border-white/10 text-white">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-light">
                    Plate {selectedItem.plate} · {selectedItem.category} · {selectedItem.location}
                  </p>
                  <p className="mt-1 font-serif text-2xl font-medium">{selectedItem.title}</p>
                </div>
                <p className="text-xs tracking-[0.2em] text-gold-light shrink-0">
                  {String(selectedIndex + 1).padStart(2, '0')} /{' '}
                  {String(filteredItems.length).padStart(2, '0')}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
