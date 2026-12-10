import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, CheckCircle2, MapPin, Phone, Tag } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { Container } from '@/components/common/Container';
import { OptimizedImage } from '@/components/common/OptimizedImage';
import { PageIntro } from '@/components/common/PageIntro';
import { SeoHead } from '@/components/seo/SeoHead';
import { OFFERS } from '@/data/offersData';

export function OfferDetailPage() {
  const { offerId } = useParams();
  const offer = OFFERS.find((item) => item.id === offerId) || OFFERS[0];

  return (
    <>
      <SeoHead
        title={`${offer.title} | Special Offers — Bhitarkanika Nature Resort`}
        description={offer.description}
      />

      <PageIntro
        breadcrumb="Offers"
        eyebrow={`${offer.badge} · ${offer.validity}`}
        title={offer.title}
        description={offer.description}
        image={offer.image}
      />

      <section className="py-16 sm:py-24 bg-cream text-forest-dark">
        <Container>
          <div className="mb-8">
            <Link
              to="/offers"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-olive hover:text-forest-dark transition-colors"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to All Offers</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-7 overflow-hidden bg-forest-dark border border-olive/20">
              <OptimizedImage
                basePath={offer.image.basePath}
                alt={offer.image.alt}
                sizes="(min-width: 1024px) 55vw, 100vw"
                width={offer.image.width}
                height={offer.image.height}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="lg:col-span-5 bg-white border border-olive/20 p-7 sm:p-9 space-y-6">
              <div>
                <span className="inline-flex items-center gap-1.5 bg-forest-dark px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-light">
                  <Tag className="h-3 w-3" aria-hidden="true" />
                  <span>{offer.badge}</span>
                </span>

                <h2 className="mt-3 font-serif text-3xl font-medium text-forest-dark">
                  {offer.title}
                </h2>

                {/* Price Display */}
                <div className="mt-4 flex items-baseline gap-3 border-y border-olive/15 py-4">
                  <span className="font-serif text-3xl sm:text-4xl font-semibold text-forest-dark">
                    {offer.price}
                  </span>
                  <span className="text-sm line-through text-forest-dark/45">
                    {offer.originalPrice}
                  </span>
                  <span className="text-xs uppercase tracking-[0.16em] text-olive font-semibold">
                    {offer.priceUnit}
                  </span>
                </div>

                <p className="mt-4 text-sm sm:text-base leading-relaxed text-forest-dark/80">
                  {offer.description}
                </p>
              </div>

              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-olive mb-3">
                  Package Inclusions
                </h3>
                <ul className="space-y-2.5 text-sm text-forest-dark/85">
                  {offer.inclusions.map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-gold-dark shrink-0" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-olive/15 pt-5 space-y-2.5 text-xs text-forest-dark/75">
                <p className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-gold-dark shrink-0" aria-hidden="true" />
                  <span>{offer.validity}</span>
                </p>
                <p className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-gold-dark shrink-0" aria-hidden="true" />
                  <span>Bankual, Dangamala · Rajnagar, Kendrapara, Odisha</span>
                </p>
                <p className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-gold-dark shrink-0" aria-hidden="true" />
                  <span>Direct Booking: +91 7749900728</span>
                </p>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <Button to="/contact" variant="forest" className="w-full justify-center">
                  Book This Offer
                </Button>
                <Button to="/offers" variant="outlineDark" className="w-full justify-center">
                  All Offers
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
