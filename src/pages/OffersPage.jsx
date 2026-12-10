import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Calendar, CheckCircle2, Tag } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { Container } from '@/components/common/Container';
import { OptimizedImage } from '@/components/common/OptimizedImage';
import { PageIntro } from '@/components/common/PageIntro';
import { SeoHead } from '@/components/seo/SeoHead';
import { OFFERS } from '@/data/offersData';

export function OffersPage() {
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
        title="Special Offers & Packages | Bhitarkanika Nature Resort"
        description="Explore exclusive stay packages, early-bird discounts, and family safari deals at Bhitarkanika Nature Resort in Dangamala, Odisha."
      />

      <PageIntro
        breadcrumb="Offers"
        eyebrow="Bhitarkanika Nature’s Resort · Exclusive Deals"
        title="Stay Close"
        titleAccent="To Wild Serenity."
        description="Unlock seasonal sanctuary packages, family safari bundles, and direct-booking privileges crafted for your stay at Bhitarkanika Nature’s Resort."
        image={{
          basePath: '/images/optimized/offers-poster',
          alt: 'Bhitarkanika Nature Resort sunset banner in Dangamala, Kendrapara, Odisha',
          width: 1024,
          height: 682,
        }}
        captionLeft="Direct Booking Benefits"
        captionRight="Best Rate Guaranteed"
        actions={
          <Button to="/contact" variant="forest" size="md">
            <span>Claim an Offer</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        }
      />

      <section className="bg-cream py-20 sm:py-28 text-forest-dark">
        <Container>
          <motion.div {...reveal(0.05)} className="text-center max-w-2xl mx-auto mb-14 sm:mb-18">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-olive mb-3">
              Curated Deals
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-medium uppercase tracking-[0.06em] text-forest-dark">
              Resort Offers &amp; Packages
            </h2>
            <div className="mx-auto mt-4 h-px w-16 bg-gold" aria-hidden="true" />
            <p className="mt-4 text-sm sm:text-base text-forest-dark/75 leading-relaxed">
              Book directly with us to unlock seasonal savings, complimentary dining perks, and
              seamless safari arrangements.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {OFFERS.map((offer, idx) => (
              <motion.article
                key={offer.id}
                {...reveal(0.06 * (idx % 2))}
                className="group bg-white border border-olive/20 rounded-xl shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between overflow-hidden"
              >
                <div>
                  <Link
                    to={`/offers/${offer.id}`}
                    className="relative block aspect-[16/9] w-full overflow-hidden bg-forest-dark"
                  >
                    <OptimizedImage
                      basePath={offer.image.basePath}
                      alt={offer.image.alt}
                      sizes="(min-width: 768px) 48vw, 100vw"
                      width={offer.image.width}
                      height={offer.image.height}
                      className="h-full w-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                    />
                    <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 bg-forest-dark/90 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-light">
                      <Tag className="h-3 w-3" aria-hidden="true" />
                      <span>{offer.badge}</span>
                    </span>
                  </Link>

                  <div className="p-7 sm:p-8">
                    <div className="flex items-center justify-between gap-2">
                      <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-olive">
                        <Calendar className="h-3.5 w-3.5 text-gold-dark" aria-hidden="true" />
                        <span>{offer.validity}</span>
                      </p>
                      <span className="font-serif text-lg font-semibold text-forest-dark">
                        {offer.price}
                      </span>
                    </div>

                    <h3 className="mt-2 font-serif text-2xl sm:text-[28px] font-medium text-forest-dark">
                      <Link
                        to={`/offers/${offer.id}`}
                        className="hover:text-olive transition-colors"
                      >
                        {offer.title}
                      </Link>
                    </h3>

                    <p className="mt-3 text-sm leading-[1.8] text-forest-dark/75">
                      {offer.description}
                    </p>

                    <ul className="mt-5 space-y-2 border-t border-olive/15 pt-4 text-xs text-forest-dark/85">
                      {offer.inclusions.map((item) => (
                        <li key={item} className="flex items-center gap-2">
                          <CheckCircle2 className="h-3.5 w-3.5 text-gold-dark shrink-0" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-7 sm:px-8 pb-7 pt-1">
                  <Button to="/contact" variant="forest" size="md" className="w-full">
                    <span>Book This Offer</span>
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
