import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Compass, MapPin } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { Container } from '@/components/common/Container';
import { OptimizedImage } from '@/components/common/OptimizedImage';

export function DiscoverSection() {
  const prefersReducedMotion = useReducedMotion();

  const reveal = (delay = 0) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 28 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.22 },
          transition: { duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] },
        };

  return (
    <section
      id="discover"
      aria-labelledby="discover-heading"
      className="bg-cream py-24 sm:py-32 lg:py-40 text-forest-dark"
    >
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          {/* Left Column: Asymmetrical Editorial Mangrove Photography */}
          <motion.div {...reveal(0.05)} className="lg:col-span-6 relative">
            <div className="relative overflow-hidden bg-forest-dark/5 group">
              <div className="aspect-[3/4] w-full overflow-hidden">
                <OptimizedImage
                  basePath="/images/optimized/discover-mangrove-canopy"
                  alt="Tall emerald-green Sundari mangrove trees with arching stilt roots reflected in calm tidal waters inside Bhitarkanika National Park"
                  sizes="(min-width: 1024px) 48vw, 100vw"
                  width={896}
                  height={1200}
                  className="h-full w-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-[1.03]"
                />
              </div>

              {/* Subtle Architectural Gold Hairline Accent */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-4 border border-gold/35"
              />
            </div>

            <div className="mt-4 flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-olive">
              <span>Sundari Mangrove Canopy</span>
              <span>Ramsar Site No. 1205</span>
            </div>
          </motion.div>

          {/* Right Column: Editorial Narrative */}
          <div className="lg:col-span-5 lg:col-start-8 space-y-8">
            <motion.div {...reveal(0.15)} className="space-y-5">
              <p className="eyebrow-editorial text-olive">
                <span className="inline-block h-px w-8 bg-gold" aria-hidden="true" />
                <span>Discover the Wild</span>
              </p>

              <h2
                id="discover-heading"
                className="font-serif text-display-lg font-medium text-forest-dark"
              >
                A World Hidden Between Land and Water.
              </h2>
            </motion.div>

            <motion.div {...reveal(0.25)} className="space-y-5 text-base leading-[1.85] text-forest-dark/80">
              <p>
                Set across Odisha’s Kendrapara coast where the Brahmani, Baitarani, and Dhamra
                rivers meet the Bay of Bengal, Bhitarkanika spans a 672 sq km Wildlife Sanctuary
                anchored by a 145 sq km National Park core and Ramsar Wetland designation.
              </p>
              <p>
                Twice every day, coastal tides flood twisting brackish channels — nourishing over
                60 mangrove species led by towering Sundari (Heritiera fomes), Avicennia, and
                Rhizophora groves whose breathing roots shelter an entire estuarine web.
              </p>
            </motion.div>

            <motion.div {...reveal(0.32)} className="pt-1">
              <Button to="/discover" variant="forest" size="lg">
                <span>Explore Our Story</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </motion.div>

            {/* Decorative Sanctuary & Location Metadata */}
            <motion.dl
              {...reveal(0.4)}
              className="grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-forest/15 pt-8 mt-4"
            >
              <div className="space-y-1.5">
                <dt className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-olive">
                  <MapPin className="h-3.5 w-3.5 text-gold-dark" aria-hidden="true" />
                  <span>Sanctuary Location</span>
                </dt>
                <dd className="font-serif text-xl font-medium text-forest-dark">
                  Kendrapara, Odisha
                </dd>
                <dd className="text-xs text-olive">20°43′N 86°53′E · Entry via Khola &amp; Gupti</dd>
              </div>

              <div className="space-y-1.5">
                <dt className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-olive">
                  <Compass className="h-3.5 w-3.5 text-gold-dark" aria-hidden="true" />
                  <span>Protected Reserve</span>
                </dt>
                <dd className="font-serif text-xl font-medium text-forest-dark">
                  145 sq km Core
                </dd>
                <dd className="text-xs text-olive">672 sq km Sanctuary · Ramsar Site No. 1205</dd>
              </div>
            </motion.dl>
          </div>
        </div>
      </Container>
    </section>
  );
}
