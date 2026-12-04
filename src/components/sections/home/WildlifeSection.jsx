import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { Container } from '@/components/common/Container';
import { OptimizedImage } from '@/components/common/OptimizedImage';
import { SectionHeading } from '@/components/common/SectionHeading';
import { WILDLIFE_DATA } from '@/data/wildlifeData';

export function WildlifeSection() {
  const prefersReducedMotion = useReducedMotion();
  const { eyebrow, heading, subtitle, featured, speciesGroups } = WILDLIFE_DATA;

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
      id="wildlife"
      aria-labelledby="wildlife-heading"
      className="bg-forest-dark py-24 sm:py-32 lg:py-36 text-white"
    >
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between mb-14 sm:mb-18">
          <motion.div {...reveal(0)}>
            <SectionHeading
              headingId="wildlife-heading"
              eyebrow={eyebrow}
              title={heading}
              subtitle={subtitle}
              theme="dark"
            />
          </motion.div>

          <motion.div {...reveal(0.1)} className="shrink-0">
            <Button to="/wildlife" variant="outlineLight" size="md">
              <span>Full Species Guide</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </motion.div>
        </div>

        {/* Immersive Flagship Wildlife Feature */}
        <motion.div
          {...reveal(0.08)}
          className="grid grid-cols-1 lg:grid-cols-12 border border-white/15 bg-forest"
        >
          <div className="lg:col-span-7 overflow-hidden bg-forest-dark min-h-[280px] sm:min-h-[380px]">
            <OptimizedImage
              basePath={featured.image.basePath}
              alt={featured.image.alt}
              sizes="(min-width: 1024px) 58vw, 100vw"
              width={featured.image.width}
              height={featured.image.height}
              className="h-full w-full object-cover transition-transform duration-700 ease-editorial hover:scale-[1.03]"
            />
          </div>

          <div className="lg:col-span-5 p-8 sm:p-10 lg:p-12 flex flex-col justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-light">
                {featured.eyebrow}
              </p>
              <h3 className="mt-3 font-serif text-3xl sm:text-4xl font-medium text-white">
                {featured.title}
              </h3>
              <p className="mt-5 text-sm sm:text-base leading-[1.85] text-cream/85">
                {featured.description}
              </p>
            </div>

            <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-white/15 pt-6">
              {featured.stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="text-[10px] uppercase tracking-[0.18em] text-cream/65">
                    {stat.label}
                  </dt>
                  <dd className="mt-1 font-serif text-xl sm:text-2xl font-medium text-gold-light">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </motion.div>

        {/* Three Supporting Wildlife & Botanical Pillars */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {speciesGroups.map((group, idx) => (
            <motion.article
              key={group.id}
              {...reveal(0.06 * idx)}
              className="group border border-white/15 bg-forest-dark flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[16/10] w-full overflow-hidden bg-forest">
                  <OptimizedImage
                    basePath={group.image.basePath}
                    alt={group.image.alt}
                    sizes="(min-width: 768px) 32vw, 100vw"
                    width={group.image.width}
                    height={group.image.height}
                    className="h-full w-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                  />
                </div>

                <div className="p-7">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-light">
                    {group.category}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-medium text-white">
                    {group.title}
                  </h3>
                  <p className="mt-3 text-sm leading-[1.75] text-cream/80">
                    {group.description}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-white/10 pt-4 text-xs text-cream/75">
                    {group.highlights.map((item) => (
                      <li key={item} className="flex items-center gap-2.5">
                        <span className="h-1 w-1 bg-gold shrink-0" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-7 pb-6">
                <Link
                  to="/wildlife"
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-gold-light border-b border-gold-light/60 pb-1 transition-colors hover:text-white hover:border-white"
                >
                  <span>Discover Species</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
}
