import { motion, useReducedMotion } from 'framer-motion';
import { Award, Clock, Compass, Home, Route } from 'lucide-react';
import { Container } from '@/components/common/Container';

const HIGHLIGHTS = [
  {
    icon: Clock,
    text: 'Check-in - 10:30 AM & Check-out - 9:00 AM',
  },
  {
    icon: Route,
    text: 'Minutes from Khola & Dangamala Sanctuary Gates',
  },
  {
    icon: Award,
    text: '672 sq km Mangrove & Estuarine Sanctuary',
  },
  {
    icon: Home,
    text: 'VIP Suites, AC & Non-AC Nature Cottages',
  },
  {
    icon: Compass,
    text: 'Home-cooked Odia Dining & Boat Safari Desk',
  },
];

export function DiscoverSection() {
  const prefersReducedMotion = useReducedMotion();

  const reveal = (delay = 0) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.2 },
          transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] },
        };

  return (
    <section
      id="discover"
      aria-labelledby="discover-heading"
      className="relative overflow-hidden bg-cream py-20 sm:py-28 text-forest-dark"
    >
      {/* Subtle blurred crocodile background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 scale-105 bg-cover bg-center opacity-50 blur-[2px]"
        style={{
          backgroundImage: "url('/images/optimized/hero-saltwater-crocodile-1920.webp')",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-cream/75 via-cream/55 to-cream/70"
      />

      <Container className="relative z-10">
        {/* Centered Uppercase Section Heading */}
        <motion.div {...reveal(0.05)} className="text-center mb-12 sm:mb-16">
          <h2
            id="discover-heading"
            className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-medium uppercase tracking-[0.06em] text-forest-dark"
          >
            Experience the Charm of Bhitarkanika
          </h2>
        </motion.div>

        {/* Two-Column Layout: Left Narrative + Right Dark-Green Highlights Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Editorial Narrative */}
          <motion.div
            {...reveal(0.1)}
            className="lg:col-span-7 space-y-6 text-[15px] sm:text-base leading-[1.9] text-forest-dark/85"
          >
            <p>
              Bhitarkanika is India’s second-largest mangrove ecosystem and a Ramsar Wetland of
              international importance, sheltering towering Sundari forests, saltwater crocodiles,
              spotted deer, and hundreds of resident and migratory bird species across 672 sq km of
              winding tidal creeks.
            </p>
            <p>
              Nestled away from the bustle of the city in Bankual, Dangamala,{' '}
              <strong className="font-semibold text-forest-dark">Bhitarkanika Nature Resort</strong>{' '}
              is an embodiment of tranquil eco-hospitality inspired by its wild surroundings —
              uncluttered, warm, and deeply connected to the rhythm of the estuary.
            </p>
            <p>
              Visit our sanctuary stay graced with the same charm of the mangrove land it stands
              on. Come,{' '}
              <span className="font-medium text-olive">
                experience the charm of Bhitarkanika
              </span>{' '}
              with us!
            </p>
          </motion.div>

          {/* Right Column: Dark-Green Highlights Card */}
          <motion.div
            {...reveal(0.18)}
            className="lg:col-span-5 bg-forest-dark px-6 py-8 sm:px-8 sm:py-10 shadow-lg"
          >
            <h3 className="text-center font-serif text-xl sm:text-2xl font-medium uppercase tracking-[0.14em] text-gold mb-7">
              Highlights
            </h3>

            <div className="border border-gold/25 divide-y divide-gold/25">
              {HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.text} className="flex items-stretch">
                    <div className="flex w-14 shrink-0 items-center justify-center border-r border-gold/25 py-4 text-gold">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="flex flex-1 items-center justify-center px-4 py-4 text-center text-sm leading-relaxed text-gold-light">
                      {item.text}
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
