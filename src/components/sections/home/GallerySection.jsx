import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { Container } from '@/components/common/Container';
import { OptimizedImage } from '@/components/common/OptimizedImage';
import { SectionHeading } from '@/components/common/SectionHeading';
import { GALLERY_DATA } from '@/data/galleryData';

export function GallerySection() {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const prefersReducedMotion = useReducedMotion();
  const { eyebrow, heading, subtitle, items } = GALLERY_DATA;
  const homeItems = items.filter((item) => item.featuredHome);
  const selectedItem = selectedIndex !== null ? homeItems[selectedIndex] : null;

  useEffect(() => {
    if (selectedIndex === null) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev + 1) % homeItems.length);
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) => (prev - 1 + homeItems.length) % homeItems.length);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedIndex, homeItems.length]);

  const reveal = (delay = 0) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 22 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.14 },
          transition: { duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] },
        };

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="bg-white py-24 sm:py-32 lg:py-36 text-forest-dark border-t border-forest/10"
    >
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between mb-14 sm:mb-16">
          <motion.div {...reveal(0)}>
            <SectionHeading
              headingId="gallery-heading"
              eyebrow={eyebrow}
              title={heading}
              subtitle={subtitle}
            />
          </motion.div>

          <motion.div {...reveal(0.1)} className="shrink-0">
            <Button to="/gallery" variant="outlineDark" size="md">
              <span>View Full Gallery ({items.length})</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4">
          {homeItems.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              {...reveal(0.03 * idx)}
              onClick={() => setSelectedIndex(idx)}
              aria-label={`View ${item.title} in full screen`}
              className={`group relative text-left overflow-hidden bg-forest-dark ${item.span} h-[260px] sm:h-[300px] lg:h-[340px] focus-visible:outline-none`}
            >
              <OptimizedImage
                basePath={item.basePath}
                alt={item.alt}
                sizes="(min-width: 1024px) 50vw, 100vw"
                width={item.width}
                height={item.height}
                className="h-full w-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
              />

              <div className="pointer-events-none absolute inset-0 bg-forest-dark/0 transition-colors duration-500 group-hover:bg-forest-dark/35" />

              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between p-5 bg-forest-dark/80 translate-y-2 opacity-0 transition-all duration-500 ease-editorial group-hover:translate-y-0 group-hover:opacity-100">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-light">
                    {item.category}
                  </p>
                  <p className="mt-1 font-serif text-xl font-medium text-white">
                    {item.title}
                  </p>
                </div>
                <Maximize2 className="h-4 w-4 text-gold-light shrink-0" aria-hidden="true" />
              </div>
            </motion.button>
          ))}
        </div>
      </Container>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-forest-dark/90 p-4 sm:p-8 backdrop-blur-sm"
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
                className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center bg-forest-dark/80 border border-white/25 text-white transition-colors hover:border-gold hover:text-gold"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative max-h-[76vh] overflow-hidden">
                <OptimizedImage
                  basePath={selectedItem.basePath}
                  alt={selectedItem.alt}
                  sizes="90vw"
                  width={selectedItem.width}
                  height={selectedItem.height}
                  className="h-full max-h-[76vh] w-full object-contain bg-forest-dark"
                />

                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex((prev) => (prev - 1 + homeItems.length) % homeItems.length)
                  }
                  aria-label="Previous image"
                  className="absolute left-4 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center bg-forest-dark/75 border border-white/25 text-white transition-colors hover:border-gold hover:text-gold"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedIndex((prev) => (prev + 1) % homeItems.length)}
                  aria-label="Next image"
                  className="absolute right-4 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center bg-forest-dark/75 border border-white/25 text-white transition-colors hover:border-gold hover:text-gold"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 px-6 py-4 bg-forest-dark border-t border-white/10 text-white">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-light">
                    {selectedItem.category} · {selectedItem.location}
                  </p>
                  <p className="font-serif text-xl font-medium">{selectedItem.title}</p>
                </div>
                <p className="text-xs tracking-widest text-gold-light">
                  {String(selectedIndex + 1).padStart(2, '0')} /{' '}
                  {String(homeItems.length).padStart(2, '0')}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
