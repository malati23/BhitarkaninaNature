import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Clock, MapPin } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { Container } from '@/components/common/Container';
import { OptimizedImage } from '@/components/common/OptimizedImage';
import { PageIntro } from '@/components/common/PageIntro';
import { SeoHead } from '@/components/seo/SeoHead';
import { SEO_PAGES } from '@/data/seoMetadata';

const EXPERIENCES_LIST = [
  {
    id: 'boat-safari',
    tag: 'Signature Experience',
    title: 'Brackish Creek Boat Safari',
    timing: '11:00 AM & 2:30 PM · 3–4 Hours',
    location: 'Khola & Gupti Jetties',
    description:
      'Glide quietly aboard forest-approved wooden boats through narrow creeks as shifting coastal tides reveal hidden mudbanks, basking crocodiles, and misty waterways.',
    image: {
      basePath: '/images/optimized/hero-boat-safari',
      alt: 'Wooden river boat Maa Dhamarai gliding along emerald Bhitarkanika creeks',
      width: 1000,
      height: 720,
    },
  },
  {
    id: 'crocodile-spotting',
    tag: 'Wildlife Encounter',
    title: 'Saltwater Crocodile Spotting',
    timing: '11:30 AM – 3:00 PM · Low Tide',
    location: 'Bhitarkanika River & Creeks',
    description:
      'Bhitarkanika is home to India’s largest population of estuarine saltwater crocodiles. Spot them sun-basking along quiet tidal mudbanks from the safety of your safari boat.',
    image: {
      basePath: '/images/optimized/hero-saltwater-crocodile',
      alt: 'Saltwater crocodile resting along a sunlit mangrove mudbank in Bhitarkanika',
      width: 1920,
      height: 1080,
    },
  },
  {
    id: 'forest-trails',
    tag: 'Sanctuary Wildlife',
    title: 'Spotted Deer & Nature Trails',
    timing: '6:30 AM – 8:30 AM (Before 9:00 AM Check-Out)',
    location: 'Dangamala Forest Corridor',
    description:
      'Stroll along peaceful forest clearings where herds of spotted deer graze in the morning light, accompanied by calls of monitor lizards, wild boars, and woodland birds.',
    image: {
      basePath: '/images/optimized/gallery-spotted-deer',
      alt: 'Spotted deer grazing in a sunlit clearing beside Bhitarkanika mangrove forest',
      width: 1024,
      height: 768,
    },
  },
  {
    id: 'odia-dining',
    tag: 'Resort Hospitality',
    title: 'Swad Odia Dining & Evening Lawn',
    timing: 'Lunch 12:30 PM · Dinner 7:30 PM – 10:00 PM',
    location: 'Bhitarkanika Nature Resort, Dangamala',
    description:
      'Return from your safari to freshly cooked traditional Odia thalis, coastal seafood, and peaceful evenings under our palm-fringed courtyard and thatched gazebo.',
    image: {
      basePath: '/images/optimized/gallery-dining-hall',
      alt: 'Swad AC Family Restaurant dining hall at Bhitarkanika Nature Resort',
      width: 1024,
      height: 768,
    },
  },
];

export function ExperiencesPage() {
  const prefersReducedMotion = useReducedMotion();

  const reveal = (delay = 0) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.16 },
          transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] },
        };

  return (
    <>
      <SeoHead {...SEO_PAGES.experiences} />
      <PageIntro
        breadcrumb="Experiences"
        eyebrow="Eco-Trails & Boat Safaris"
        title="Journey Into"
        titleAccent="Quiet Creeks."
        description="Drift aboard forest-approved wooden boats at 7:00 AM dawn mist or 2:00 PM low tide, walk elevated mangrove boardwalks at Dangmal, and witness Bagagahana’s heronry."
        image={{
          basePath: '/images/optimized/mosaic-entrance-arch',
          alt: 'Yellow entrance arch gate of Bhitarkanika Nature Home Stay surrounded by palms',
          width: 853,
          height: 1280,
        }}
        captionLeft="Morning & Afternoon Safaris"
        captionRight="Khola · Gupti · Dangmal"
        actions={
          <Button to="/travel-guide" variant="forest" size="md">
            <span>Permit & Gate Details</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        }
      />

      {/* Swosti-style Alternating Experiences Showcase */}
      <section className="bg-cream py-20 sm:py-28 text-forest-dark">
        <Container>
          <motion.div {...reveal(0.05)} className="text-center max-w-2xl mx-auto mb-14 sm:mb-20">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-olive mb-3">
              Curated Sanctuary Trails
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-medium uppercase tracking-[0.06em] text-forest-dark">
              Experience Bhitarkanika
            </h2>
            <div className="mx-auto mt-4 h-px w-16 bg-gold" aria-hidden="true" />
            <p className="mt-4 text-sm sm:text-base text-forest-dark/75 leading-relaxed">
              Every day at Bhitarkanika Nature Resort unfolds at the pace of the tides — from dawn
              boat safaris to tranquil evenings by the mangroves.
            </p>
          </motion.div>

          <div className="space-y-12 sm:space-y-16">
            {EXPERIENCES_LIST.map((exp, idx) => {
              const isReversed = idx % 2 === 1;
              return (
                <motion.article
                  key={exp.id}
                  {...reveal(0.05)}
                  className="grid grid-cols-1 lg:grid-cols-12 bg-white rounded-2xl border border-gold/40 shadow-md overflow-hidden"
                >
                  {/* Image Column */}
                  <div
                    className={`lg:col-span-6 relative p-3 bg-cream-light/60 ${
                      isReversed ? 'lg:order-2' : ''
                    }`}
                  >
                    <div className="h-full w-full overflow-hidden rounded-xl border border-gold/35 bg-forest-dark aspect-[16/10] lg:aspect-auto lg:min-h-[360px]">
                      <OptimizedImage
                        basePath={exp.image.basePath}
                        alt={exp.image.alt}
                        sizes="(min-width: 1024px) 48vw, 100vw"
                        width={exp.image.width}
                        height={exp.image.height}
                        className="h-full w-full object-cover transition-transform duration-700 ease-editorial hover:scale-105"
                      />
                    </div>
                  </div>

                  {/* Content Column */}
                  <div
                    className={`lg:col-span-6 p-8 sm:p-12 flex flex-col justify-center ${
                      isReversed ? 'lg:order-1' : ''
                    }`}
                  >
                    <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-olive">
                      {exp.tag}
                    </p>
                    <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-medium text-forest-dark">
                      {exp.title}
                    </h3>
                    <div className="mt-3 h-px w-12 bg-gold" aria-hidden="true" />

                    <p className="mt-5 text-sm sm:text-base leading-[1.85] text-forest-dark/80">
                      {exp.description}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-xs text-forest-dark/75 border-t border-olive/15 pt-5">
                      <span className="inline-flex items-center gap-2">
                        <Clock className="h-3.5 w-3.5 text-gold-dark" aria-hidden="true" />
                        <span>{exp.timing}</span>
                      </span>
                      <span className="inline-flex items-center gap-2">
                        <MapPin className="h-3.5 w-3.5 text-gold-dark" aria-hidden="true" />
                        <span>{exp.location}</span>
                      </span>
                    </div>

                    <div className="mt-7">
                      <Button to="/contact" variant="forest" size="md">
                        <span>Plan This Experience</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </Container>
      </section>
    </>
  );
}
