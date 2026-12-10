import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Maximize2, Users } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { Container } from '@/components/common/Container';
import { OptimizedImage } from '@/components/common/OptimizedImage';
import { PageIntro } from '@/components/common/PageIntro';
import { SeoHead } from '@/components/seo/SeoHead';
import { WEDDINGS_MEETINGS_VENUES } from '@/data/eventsData';

export function WeddingsMeetingsPage() {
  const prefersReducedMotion = useReducedMotion();

  const reveal = (delay = 0) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 22 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.15 },
          transition: { duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] },
        };

  return (
    <>
      <SeoHead
        title="Weddings & Meetings | Bhitarkanika Nature Resort"
        description="Host destination weddings, family celebrations, and corporate eco-retreats amid the tranquil mangroves of Bhitarkanika Nature Resort in Dangamala."
      />

      <PageIntro
        breadcrumb="Weddings & Meetings"
        eyebrow="Celebrations & Retreats"
        title="Weddings &"
        titleAccent="Meetings."
        description="From palm-fringed garden weddings to focused corporate offsites beside the mangrove sanctuary, celebrate life’s milestones at Bhitarkanika Nature Resort."
        image={{
          basePath: '/images/optimized/wedding-mandap',
          alt: 'Floral outdoor wedding mandap setup at Bhitarkanika Nature Resort',
          width: 547,
          height: 365,
        }}
        captionLeft="Bankual, Dangamala · Rajnagar"
        captionRight="Up to 250 Guests"
        actions={
          <Button to="/contact" variant="forest" size="md">
            <span>Enquire for Events</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        }
      />

      <section className="bg-cream py-20 sm:py-28 text-forest-dark">
        <Container>
          <motion.div {...reveal(0.05)} className="text-center max-w-2xl mx-auto mb-14 sm:mb-18">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-olive mb-3">
              Event Venues
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-medium uppercase tracking-[0.06em] text-forest-dark">
              Weddings &amp; Meetings
            </h2>
            <div className="mx-auto mt-4 h-px w-16 bg-gold" aria-hidden="true" />
            <p className="mt-4 text-sm sm:text-base text-forest-dark/75 leading-relaxed">
              Select a venue below to explore capacity, setup options, and tailored hospitality
              packages.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {WEDDINGS_MEETINGS_VENUES.map((venue, idx) => (
              <motion.article
                key={venue.id}
                {...reveal(0.06 * (idx % 2))}
                className="group bg-white border border-olive/20 shadow-sm flex flex-col justify-between overflow-hidden"
              >
                <div>
                  <Link
                    to={`/weddings-meetings/${venue.id}`}
                    className="block aspect-[4/3] w-full overflow-hidden bg-forest-dark rounded-t-[80px] sm:rounded-t-[140px]"
                  >
                    <OptimizedImage
                      basePath={venue.image.basePath}
                      alt={venue.image.alt}
                      sizes="(min-width: 768px) 48vw, 100vw"
                      width={venue.image.width}
                      height={venue.image.height}
                      className="h-full w-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                    />
                  </Link>

                  <div className="p-7 sm:p-8">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-olive">
                      {venue.category}
                    </p>
                    <h3 className="mt-2 font-serif text-2xl sm:text-[28px] font-medium text-forest-dark">
                      <Link
                        to={`/weddings-meetings/${venue.id}`}
                        className="hover:text-olive transition-colors"
                      >
                        {venue.title}
                      </Link>
                    </h3>
                    <p className="mt-3 text-sm leading-[1.8] text-forest-dark/75">
                      {venue.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 border-t border-olive/15 pt-4 text-xs text-forest-dark/80">
                      <span className="inline-flex items-center gap-2">
                        <Users className="h-3.5 w-3.5 text-gold-dark" aria-hidden="true" />
                        <span>{venue.capacity}</span>
                      </span>
                      <span className="inline-flex items-center gap-2">
                        <Maximize2 className="h-3.5 w-3.5 text-gold-dark" aria-hidden="true" />
                        <span>{venue.area}</span>
                      </span>
                    </div>
                  </div>
                </div>

                <div className="px-7 sm:px-8 pb-7 pt-1">
                  <Button
                    to={`/weddings-meetings/${venue.id}`}
                    variant="forest"
                    size="md"
                    className="w-full"
                  >
                    <span>View Venue Details</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </div>
              </motion.article>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
