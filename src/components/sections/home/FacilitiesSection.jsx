import { motion, useReducedMotion } from 'framer-motion';
import {
  Car,
  Compass,
  ConciergeBell,
  HeartPulse,
  Sparkles,
  Trees,
  UtensilsCrossed,
  Wifi,
} from 'lucide-react';
import { Container } from '@/components/common/Container';

const FACILITIES = [
  {
    icon: UtensilsCrossed,
    title: 'Swad AC Family Restaurant',
    description: 'Freshly prepared Odia thalis, coastal seafood, and wholesome family dining.',
  },
  {
    icon: Compass,
    title: 'Boat Safari & Travel Desk',
    description: 'Seamless arrangements for forest-approved creek safaris and local sightseeing.',
  },
  {
    icon: Wifi,
    title: 'Wi-Fi & Power Backup',
    description: 'Complimentary Wi-Fi connectivity and uninterrupted 24-hour power backup.',
  },
  {
    icon: Car,
    title: 'Spacious Free Parking',
    description: 'Secure on-site parking facility for private cars, SUVs, and tour coaches.',
  },
  {
    icon: Trees,
    title: 'Garden Lawn & Gazebo',
    description: 'Lush palm-fringed courtyard and thatched gazebo for tranquil evenings.',
  },
  {
    icon: ConciergeBell,
    title: '24-Hour Front Desk',
    description: 'Attentive local hospitality, room service, and early-morning safari wake-up.',
  },
  {
    icon: Sparkles,
    title: 'Daily Housekeeping',
    description: 'Spotless rooms, fresh linens, and thoughtful care throughout your stay.',
  },
  {
    icon: HeartPulse,
    title: 'Doctor on Call',
    description: 'First-aid kit on premises with prompt medical assistance available on call.',
  },
];

export function FacilitiesSection() {
  const prefersReducedMotion = useReducedMotion();

  const reveal = (delay = 0) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.15 },
          transition: { duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] },
        };

  return (
    <section
      id="facilities"
      aria-labelledby="facilities-heading"
      className="bg-white py-20 sm:py-28 text-forest-dark border-y border-olive/15"
    >
      <Container>
        {/* Centered Header */}
        <motion.div {...reveal(0.05)} className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-olive mb-3">
            Hotel Facilities
          </p>
          <h2
            id="facilities-heading"
            className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-medium uppercase tracking-[0.06em] text-forest-dark"
          >
            Amenities &amp; Services
          </h2>
          <div className="mx-auto mt-4 h-px w-16 bg-gold" aria-hidden="true" />
          <p className="mt-4 text-sm sm:text-base text-forest-dark/75 leading-relaxed">
            Thoughtful comforts and sanctuary services designed for a peaceful stay at
            Bhitarkanika Nature Resort.
          </p>
        </motion.div>

        {/* Facilities Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {FACILITIES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                {...reveal(0.04 * (idx % 4))}
                className="group border border-olive/20 bg-cream-light/60 p-7 text-center transition-all duration-300 hover:border-gold hover:bg-forest-dark hover:text-cream"
              >
                <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-gold/40 bg-white text-forest-dark transition-colors duration-300 group-hover:border-gold group-hover:bg-gold group-hover:text-forest-dark">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="font-serif text-lg font-medium text-forest-dark transition-colors duration-300 group-hover:text-gold-light">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-forest-dark/75 transition-colors duration-300 group-hover:text-cream/85">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
