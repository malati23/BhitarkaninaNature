import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, MapPin } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { Container } from '@/components/common/Container';
import { OptimizedImage } from '@/components/common/OptimizedImage';
import { SectionHeading } from '@/components/common/SectionHeading';
import { PLACES_DATA } from '@/data/placesData';

export function PlacesSection() {
  const prefersReducedMotion = useReducedMotion();
  const { eyebrow, heading, subtitle, destinations } = PLACES_DATA;

  const reveal = (delay = 0) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.14 },
          transition: { duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] },
        };

  return (
    <section
      id="places"
      aria-labelledby="places-heading"
      className="bg-cream py-24 sm:py-32 lg:py-36 text-forest-dark"
    >
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between mb-14 sm:mb-18">
          <motion.div {...reveal(0)}>
            <SectionHeading
              headingId="places-heading"
              eyebrow={eyebrow}
              title={heading}
              subtitle={subtitle}
            />
          </motion.div>

          <motion.div {...reveal(0.1)} className="shrink-0">
            <Button to="/travel-guide" variant="outlineDark" size="md">
              <span>Routes &amp; Permits</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {destinations.map((place, idx) => (
            <motion.article
              key={place.id}
              {...reveal(0.04 * idx)}
              className="group bg-white border border-forest/10 flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[16/10] w-full overflow-hidden bg-forest-dark">
                  <OptimizedImage
                    basePath={place.image.basePath}
                    alt={place.image.alt}
                    sizes="(min-width: 1024px) 32vw, (min-width: 768px) 48vw, 100vw"
                    width={place.image.width}
                    height={place.image.height}
                    className="h-full w-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                  />
                </div>

                <div className="p-7">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-olive">
                    {place.zone}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-medium text-forest-dark">
                    {place.title}
                  </h3>
                  <p className="mt-3 text-sm leading-[1.8] text-forest-dark/75">
                    {place.description}
                  </p>
                </div>
              </div>

              <div className="px-7 pb-6 pt-4 border-t border-forest/10 flex items-center gap-2 text-xs text-olive">
                <MapPin className="h-3.5 w-3.5 text-gold-dark shrink-0" aria-hidden="true" />
                <span>{place.access}</span>
              </div>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
}
