import { Link } from 'react-router-dom';
import { Calendar, Clock, MapPin } from 'lucide-react';
import { BrandMark } from '@/components/common/BrandMark';
import { Container } from '@/components/common/Container';
import { PRIMARY_NAV_LINKS } from '@/data/navigation';

export function Footer() {
  return (
    <footer className="bg-forest-dark text-white border-t border-white/10">
      <Container className="py-16 sm:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-5 space-y-5">
            <Link to="/" aria-label="Bhitarkanika Home">
              <BrandMark isLight />
            </Link>
            <p className="max-w-md text-sm leading-[1.85] text-cream/75">
              A dedicated nature and wildlife tourism guide to Bhitarkanika National Park — India’s
              second-largest mangrove ecosystem across the Brahmani–Baitarani river delta in
              Kendrapara, Odisha.
            </p>
            <p className="text-[11px] uppercase tracking-[0.22em] text-gold-light">
              Ramsar Wetland Site No. 1205 · Plastic-Free Sanctuary
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-light">
              Explore
            </h2>
            <ul className="mt-5 space-y-3">
              {PRIMARY_NAV_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-cream/80 transition-colors hover:text-gold-light"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-5">
            <h2 className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-light">
              Sanctuary Visitor Information
            </h2>
            <ul className="space-y-4 text-sm text-cream/80">
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-gold shrink-0 mt-1" aria-hidden="true" />
                <span>
                  Entry Gates: Khola &amp; Gupti (via Rajnagar), Kendrapara District, Odisha 754225
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="h-4 w-4 text-gold shrink-0 mt-1" aria-hidden="true" />
                <span>
                  Daylight Sanctuary Entry: Morning &amp; afternoon boat slots · Forest Department
                  permit required at gate
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Calendar className="h-4 w-4 text-gold shrink-0 mt-1" aria-hidden="true" />
                <span>
                  Peak Season: October – March (Closed May 1 – July 31 for crocodile breeding;
                  January census closures apply)
                </span>
              </li>
            </ul>

            <div className="pt-3 border-t border-white/10 space-y-1.5">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-light">
                Featured Stay Partner
              </p>
              <a
                href="https://www.bhitarkanikamangroveshomestay.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block text-sm text-cream/85 underline decoration-gold/60 underline-offset-4 transition-colors hover:text-gold-light"
              >
                Bhitarkanika Mangroves Home Stay
              </a>
              <p className="text-xs text-cream/70">
                Bankual, Dangamal, Rajnagar, Kendrapara, Odisha - 754248, India
              </p>
              <p className="text-xs text-cream/80 flex flex-wrap gap-x-3 gap-y-1">
                <a href="tel:+918328898151" className="hover:text-gold-light transition-colors">
                  +91-8328898151
                </a>
                <a href="tel:+919937954728" className="hover:text-gold-light transition-colors">
                  +91-9937954728
                </a>
                <a href="tel:+916371688614" className="hover:text-gold-light transition-colors">
                  +91-6371688614
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-14 border-t border-white/10 pt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-xs text-cream/60">
          <p>© {new Date().getFullYear()} Bhitarkanika Nature &amp; Wildlife Tourism Guide.</p>
          <p>Conservation-First Coastal Eco-Tourism · Odisha, India</p>
        </div>
      </Container>
    </footer>
  );
}
