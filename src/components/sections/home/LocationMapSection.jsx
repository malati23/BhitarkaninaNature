import { ExternalLink, MapPin } from 'lucide-react';
import { Container } from '@/components/common/Container';

export function LocationMapSection() {
  return (
    <section
      id="location-map"
      aria-labelledby="home-map-heading"
      className="bg-cream py-20 sm:py-28 text-forest-dark border-t border-olive/15"
    >
      <Container>
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
          <div>
            <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.26em] text-olive">
              <MapPin className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
              <span>Sanctuary Location</span>
            </p>
            <h2
              id="home-map-heading"
              className="mt-2 font-serif text-3xl sm:text-4xl font-medium text-forest-dark"
            >
              Find Us in Bhitarkanika
            </h2>
            <p className="mt-2 text-sm text-forest-dark/75 max-w-xl">
              Bankual, Dangamal · Rajnagar, Kendrapara, Odisha 754248 — minutes from the
              Bhitarkanika National Park entry gate and boat safari jetty.
            </p>
          </div>
          <a
            href="https://www.google.com/maps/search/?api=1&query=Bhitarkanika+Mangroves+Home+Stay+Bankual+Dangamal+Odisha+754248"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start sm:self-auto border border-forest-dark/25 bg-white px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-forest-dark transition-colors hover:bg-forest-dark hover:text-cream"
          >
            <span>Open in Google Maps</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="overflow-hidden border border-olive/20 bg-white shadow-sm">
          <iframe
            title="Bhitarkanika Mangroves Home Stay Location Map"
            src="https://maps.google.com/maps?q=Bhitarkanika%20Mangroves%20Home%20Stay,%20Bankual,%20Dangamal,%20Odisha%20754248&t=&z=15&ie=UTF8&iwloc=&output=embed"
            className="h-[340px] sm:h-[420px] lg:h-[460px] w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </Container>
    </section>
  );
}
