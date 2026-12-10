import { motion, useReducedMotion } from 'framer-motion';
import { ExternalLink, MapPin, Phone } from 'lucide-react';
import { Container } from '@/components/common/Container';
import { OptimizedImage } from '@/components/common/OptimizedImage';
import { HOMESTAY_PROMO_DATA } from '@/data/conservationAndStayData';

export function HomestayPromoSection() {
  const prefersReducedMotion = useReducedMotion();
  const { eyebrow, heading, tagline, disclaimer, description, highlights, websiteUrl, image } =
    HOMESTAY_PROMO_DATA;

  const reveal = (delay = 0) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.16 },
          transition: { duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] },
        };

  return (
    <section
      id="accommodation"
      aria-labelledby="homestay-promo-heading"
      className="bg-white py-24 sm:py-32 text-forest-dark border-t border-forest/10"
    >
      <Container>
        <motion.div
          {...reveal(0.05)}
          className="grid grid-cols-1 lg:grid-cols-12 border border-forest/15 bg-cream"
        >
          {/* Left: Editorial Information */}
          <div className="lg:col-span-7 p-8 sm:p-12 lg:p-14 flex flex-col justify-between">
            <div>
              <p className="eyebrow-editorial text-olive mb-4">
                <span className="inline-block h-px w-8 bg-gold" aria-hidden="true" />
                <span>{eyebrow}</span>
              </p>

              <h2
                id="homestay-promo-heading"
                className="font-serif text-display-md sm:text-display-lg font-medium text-forest-dark"
              >
                {heading}
              </h2>

              <p className="mt-2 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
                {tagline}
              </p>

              <p className="mt-5 text-base leading-[1.8] text-forest-dark/80">{description}</p>
              <p className="mt-3 text-xs leading-relaxed text-olive">{disclaimer}</p>

              <dl className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-5 border-t border-forest/15 pt-7">
                {highlights.map((item) => (
                  <div key={item.label}>
                    <dt className="text-[10px] font-semibold uppercase tracking-[0.2em] text-olive">
                      {item.label}
                    </dt>
                    <dd className="mt-1 text-sm leading-relaxed text-forest-dark break-words">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-4 pt-6 border-t border-forest/10">
              <a
                href={websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 bg-forest px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-colors duration-300 hover:bg-forest-dark"
              >
                <span>Visit Official Homestay Site</span>
                <ExternalLink className="h-4 w-4 text-gold-light" aria-hidden="true" />
              </a>

              <a
                href="tel:+917749900728"
                className="inline-flex items-center gap-2 border border-forest/30 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-forest-dark transition-colors hover:border-forest hover:bg-forest hover:text-white"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                <span>+91-7749900728</span>
              </a>
            </div>
          </div>

          {/* Right: Visual Frame */}
          <div className="lg:col-span-5 flex flex-col bg-forest-dark text-white">
            <div className="flex-1 min-h-[260px] sm:min-h-[320px] overflow-hidden">
              <OptimizedImage
                basePath={image.basePath}
                alt={image.alt}
                sizes="(min-width: 1024px) 42vw, 100vw"
                width={image.width}
                height={image.height}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="p-6 sm:p-7 border-t border-white/10 flex items-start gap-3 text-xs leading-relaxed text-cream/85">
              <MapPin className="h-4 w-4 text-gold shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                Convenient access to Dangamala Crocodile Centre, Khola Boat Gate, and Gupti Creek
                Jetty.
              </span>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
