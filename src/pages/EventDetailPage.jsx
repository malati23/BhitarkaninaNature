import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, MapPin, Maximize2, Phone, Users } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { Container } from '@/components/common/Container';
import { OptimizedImage } from '@/components/common/OptimizedImage';
import { PageIntro } from '@/components/common/PageIntro';
import { SeoHead } from '@/components/seo/SeoHead';
import { WEDDINGS_MEETINGS_VENUES } from '@/data/eventsData';

export function EventDetailPage() {
  const { eventId } = useParams();
  const venue =
    WEDDINGS_MEETINGS_VENUES.find((item) => item.id === eventId) || WEDDINGS_MEETINGS_VENUES[0];

  return (
    <>
      <SeoHead
        title={`${venue.title} | Weddings & Meetings — Bhitarkanika Nature Resort`}
        description={venue.description}
      />

      <PageIntro
        breadcrumb="Weddings & Meetings"
        eyebrow={`${venue.category} · ${venue.capacity}`}
        title={venue.title}
        description={venue.description}
        image={venue.image}
      />

      <section className="py-16 sm:py-24 bg-cream text-forest-dark">
        <Container>
          <div className="mb-8">
            <Link
              to="/weddings-meetings"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-olive hover:text-forest-dark transition-colors"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to Weddings &amp; Meetings</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-7 overflow-hidden bg-forest-dark border border-olive/20">
              <OptimizedImage
                basePath={venue.image.basePath}
                alt={venue.image.alt}
                sizes="(min-width: 1024px) 55vw, 100vw"
                width={venue.image.width}
                height={venue.image.height}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="lg:col-span-5 bg-white border border-olive/20 p-7 sm:p-9 space-y-6">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-olive">
                  {venue.category}
                </p>
                <h2 className="mt-2 font-serif text-3xl font-medium text-forest-dark">
                  {venue.title}
                </h2>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-forest-dark/80">
                  {venue.description}
                </p>
              </div>

              <div className="border-t border-olive/15 pt-5">
                <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-olive mb-3">
                  Venue Highlights
                </h3>
                <ul className="space-y-2.5 text-sm text-forest-dark/85">
                  {venue.highlights.map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-gold-dark shrink-0" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-olive/15 pt-5 space-y-2.5 text-xs text-forest-dark/75">
                <p className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-gold-dark shrink-0" aria-hidden="true" />
                  <span>Capacity: {venue.capacity}</span>
                </p>
                <p className="flex items-center gap-2">
                  <Maximize2 className="h-4 w-4 text-gold-dark shrink-0" aria-hidden="true" />
                  <span>Setting: {venue.area}</span>
                </p>
                <p className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-gold-dark shrink-0" aria-hidden="true" />
                  <span>Bankual, Dangamal · Rajnagar, Kendrapara, Odisha</span>
                </p>
                <p className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-gold-dark shrink-0" aria-hidden="true" />
                  <span>Events Desk: +91 83288 98151</span>
                </p>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <Button to="/contact" variant="forest" className="w-full justify-center">
                  Enquire for This Event
                </Button>
                <Button to="/weddings-meetings" variant="outlineDark" className="w-full justify-center">
                  All Venues
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
