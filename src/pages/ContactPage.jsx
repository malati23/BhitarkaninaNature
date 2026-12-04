import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Calendar,
  CheckCircle2,
  Clock,
  Compass,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { Button } from '@/components/common/Button';
import { Container } from '@/components/common/Container';
import { OptimizedImage } from '@/components/common/OptimizedImage';
import { PageIntro } from '@/components/common/PageIntro';
import { SectionHeading } from '@/components/common/SectionHeading';
import { SeoHead } from '@/components/seo/SeoHead';
import { HOMESTAY_PROMO_DATA } from '@/data/conservationAndStayData';
import { SEO_PAGES } from '@/data/seoMetadata';

export function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    gate: 'Khola Entry Gate',
    season: 'October – March',
    message: '',
  });
  const prefersReducedMotion = useReducedMotion();

  const reveal = (delay = 0) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 22 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.14 },
          transition: { duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] },
        };

  const { hash } = useLocation();

  useEffect(() => {
    if (hash === '#enquiry-form') {
      const el = document.getElementById('enquiry-form');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, [hash]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <SeoHead {...SEO_PAGES.contact} />

      <PageIntro
        breadcrumb="Contact"
        eyebrow="Sanctuary Visitor Desk"
        title="Contact &"
        titleAccent="Visitor Info."
        description="Reach out for Bhitarkanika National Park route guidance, Khola and Gupti entry gate logistics, seasonal closure advisories, and verified local stay contacts near Dangamal."
        image={{
          basePath: '/images/optimized/hero-i-love-bhitarkanika',
          alt: 'I Love Bhitarkanika sanctuary gateway sign surrounded by palms in Kendrapara',
          width: 1600,
          height: 900,
        }}
        captionLeft="Khola · Gupti · Dangamal"
        captionRight="Kendrapara, Odisha"
      />

      {/* Section 1: About Bhitarkanika & Visitor Logistics + Enquiry Form */}
      <section className="bg-cream py-20 sm:py-28 text-forest-dark">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left Column: About Bhitarkanika & Sanctuary Logistics */}
            <motion.div {...reveal(0)} className="lg:col-span-5 space-y-8">
              <div>
                <p className="eyebrow-editorial text-olive mb-3">
                  <span className="inline-block h-px w-8 bg-gold" aria-hidden="true" />
                  <span>About Bhitarkanika &amp; Gates</span>
                </p>
                <h2 className="font-serif text-display-md font-medium text-forest-dark">
                  Sanctuary Overview &amp; Entry Info
                </h2>
                <p className="mt-4 text-sm sm:text-base leading-[1.8] text-forest-dark/80">
                  Located in Odisha’s Kendrapara district where the Brahmani, Baitarani, and Dhamra
                  rivers meet the Bay of Bengal, Bhitarkanika encompasses a 145 sq km National Park
                  core within a 672 sq km Wildlife Sanctuary and Ramsar Wetland (Site No. 1205).
                </p>
              </div>

              <div className="space-y-6 border-t border-forest/15 pt-6 text-sm leading-relaxed">
                <div className="flex items-start gap-4">
                  <MapPin className="h-5 w-5 text-gold-dark shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-forest-dark">Primary Forest Entry Gates</p>
                    <p className="mt-1 text-forest-dark/75">
                      Khola Gate &amp; Gupti Jetty (via Rajnagar), Kendrapara District, Odisha.
                      Reaching from Bhubaneswar Airport (~160 km), Bhadrak (~70 km via Chandbali),
                      or Cuttack (~130 km).
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Clock className="h-5 w-5 text-gold-dark shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-forest-dark">Permits &amp; Boat Safaris</p>
                    <p className="mt-1 text-forest-dark/75">
                      Daylight sanctuary entry only. Forest Department permits and registered river
                      boats are issued at Khola and Gupti checkpoints upon valid photo ID.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Calendar className="h-5 w-5 text-gold-dark shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-forest-dark">Seasons &amp; Annual Closures</p>
                    <p className="mt-1 text-forest-dark/75">
                      Best season runs October to March. Closed annually from May 1 to July 31 for
                      crocodile breeding, plus short January wildlife census windows.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Column: Route & Advisory Enquiry Form */}
            <motion.div
              id="enquiry-form"
              {...reveal(0.08)}
              className="lg:col-span-7 bg-white border border-forest/15 p-8 sm:p-10 scroll-mt-28"
            >
              {submitted ? (
                <div className="py-12 text-center space-y-4">
                  <CheckCircle2 className="h-10 w-10 text-forest mx-auto" aria-hidden="true" />
                  <h3 className="font-serif text-3xl font-medium text-forest-dark">
                    Enquiry Logged
                  </h3>
                  <p className="max-w-md mx-auto text-sm leading-relaxed text-forest-dark/75">
                    Thank you, {formState.name || 'Traveler'}. For immediate stay reservations or
                    forest-side logistics near Dangamal, you can also reach Bhitarkanika Mangroves
                    Home Stay directly on{' '}
                    <a
                      href="tel:+918328898151"
                      className="font-semibold text-forest underline underline-offset-4"
                    >
                      +91-8328898151
                    </a>
                    .
                  </p>
                  <div className="pt-4">
                    <Button variant="outlineDark" size="sm" onClick={() => setSubmitted(false)}>
                      Send Another Enquiry
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <h3 className="font-serif text-3xl font-medium text-forest-dark">
                      Send a Sanctuary Enquiry
                    </h3>
                    <p className="mt-2 text-sm text-forest-dark/70">
                      Share your preferred entry gate and travel season for Bhitarkanika route and
                      visitor planning guidance.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-olive mb-2"
                      >
                        Full Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        value={formState.name}
                        onChange={handleChange}
                        placeholder="Your name"
                        className="w-full border border-forest/20 bg-cream-50 px-4 py-3 text-sm text-forest-dark focus:border-forest focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-olive mb-2"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        value={formState.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        className="w-full border border-forest/20 bg-cream-50 px-4 py-3 text-sm text-forest-dark focus:border-forest focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-gate"
                        className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-olive mb-2"
                      >
                        Preferred Entry Gate
                      </label>
                      <select
                        id="contact-gate"
                        name="gate"
                        value={formState.gate}
                        onChange={handleChange}
                        className="w-full border border-forest/20 bg-cream-50 px-4 py-3 text-sm text-forest-dark focus:border-forest focus:outline-none"
                      >
                        <option>Khola Entry Gate</option>
                        <option>Gupti Jetty Gate</option>
                        <option>Chandbali Route</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-season"
                        className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-olive mb-2"
                      >
                        Travel Window
                      </label>
                      <select
                        id="contact-season"
                        name="season"
                        value={formState.season}
                        onChange={handleChange}
                        className="w-full border border-forest/20 bg-cream-50 px-4 py-3 text-sm text-forest-dark focus:border-forest focus:outline-none"
                      >
                        <option>October – March (Peak Season)</option>
                        <option>August – October (Bagagahana Heronry)</option>
                        <option>April (Early Summer Safari)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-olive mb-2"
                    >
                      Your Questions
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      required
                      value={formState.message}
                      onChange={handleChange}
                      placeholder="Ask about creek boat timings, wildlife zones, or connectivity from Bhubaneswar / Bhadrak..."
                      className="w-full border border-forest/20 bg-cream-50 px-4 py-3 text-sm text-forest-dark focus:border-forest focus:outline-none"
                    />
                  </div>

                  <Button type="submit" variant="forest" size="lg">
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Submit Enquiry</span>
                  </Button>
                </form>
              )}
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Section 2: Featured Accommodation & Direct Contact — Bhitarkanika Mangroves Home Stay */}
      <section
        aria-labelledby="contact-homestay-heading"
        className="bg-white py-20 sm:py-28 text-forest-dark border-t border-forest/10"
      >
        <Container>
          <motion.div {...reveal(0)}>
            <SectionHeading
              headingId="contact-homestay-heading"
              eyebrow="Verified Forest-Side Accommodation"
              title="Bhitarkanika Mangroves Home Stay"
              subtitle="Located in Bankual, Dangamal — a peaceful base close to the sanctuary core for early morning boat safaris, local Odia home-cooked meals, and guided delta visits."
              className="mb-12 sm:mb-14"
            />
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Direct Contact & Verified Facilities */}
            <motion.div
              {...reveal(0.06)}
              className="lg:col-span-6 bg-forest text-white p-8 sm:p-10 flex flex-col justify-between"
            >
              <div className="space-y-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-light">
                  Direct Stay Contact · Bankual, Dangamal
                </p>

                <div className="space-y-4 text-sm text-cream/90">
                  <div className="flex items-start gap-3.5">
                    <MapPin className="h-4 w-4 text-gold shrink-0 mt-1" aria-hidden="true" />
                    <span>Bankual, Dangamal, Rajnagar, Kendrapara, Odisha - 754248, India</span>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Phone className="h-4 w-4 text-gold shrink-0 mt-1" aria-hidden="true" />
                    <div className="flex flex-wrap gap-x-4 gap-y-1">
                      <a href="tel:+918328898151" className="hover:text-gold-light transition-colors">
                        +91-8328898151
                      </a>
                      <a href="tel:+919937954728" className="hover:text-gold-light transition-colors">
                        +91-9937954728
                      </a>
                      <a href="tel:+916371688614" className="hover:text-gold-light transition-colors">
                        +91-6371688614
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Mail className="h-4 w-4 text-gold shrink-0 mt-1" aria-hidden="true" />
                    <a
                      href="mailto:bhitarkanikamangroveshomestay@gmail.com"
                      className="break-all hover:text-gold-light transition-colors"
                    >
                      bhitarkanikamangroveshomestay@gmail.com
                    </a>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Compass className="h-4 w-4 text-gold shrink-0 mt-1" aria-hidden="true" />
                    <span>
                      VIP Suites, AC Rooms &amp; Non-AC Rooms · Home-cooked Odia meals, garden lawn,
                      Wi-Fi, parking &amp; boat safari travel desk
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-white/15 flex flex-wrap gap-4">
                <a
                  href={HOMESTAY_PROMO_DATA.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 bg-gold px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-forest-dark transition-colors hover:bg-gold-light"
                >
                  <span>Visit Official Website</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </motion.div>

            {/* Courtyard & Garden Lawn Photos */}
            <motion.div
              {...reveal(0.1)}
              className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              <div className="overflow-hidden bg-forest-dark min-h-[240px]">
                <OptimizedImage
                  basePath="/images/optimized/gallery-courtyard-garden"
                  alt="Palm-lined garden courtyard at Bhitarkanika Mangroves Home Stay in Dangamal"
                  sizes="(min-width: 1024px) 24vw, (min-width: 640px) 48vw, 100vw"
                  width={1280}
                  height={960}
                  className="h-full w-full object-cover transition-transform duration-700 ease-editorial hover:scale-105"
                />
              </div>
              <div className="overflow-hidden bg-forest-dark min-h-[240px]">
                <OptimizedImage
                  basePath="/images/optimized/gallery-tropical-gazebo"
                  alt="Green garden lawn and thatched gazebo at Bhitarkanika Mangroves Home Stay"
                  sizes="(min-width: 1024px) 24vw, (min-width: 640px) 48vw, 100vw"
                  width={1280}
                  height={960}
                  className="h-full w-full object-cover transition-transform duration-700 ease-editorial hover:scale-105"
                />
              </div>
            </motion.div>
          </div>
        </Container>
      </section>
    </>
  );
}
