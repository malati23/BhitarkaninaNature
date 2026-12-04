import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Calendar, Clock, Compass, ShieldAlert } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { Container } from '@/components/common/Container';
import { SectionHeading } from '@/components/common/SectionHeading';
import { TRAVEL_GUIDE_DATA } from '@/data/travelGuideData';

export function TravelGuideSection() {
  const prefersReducedMotion = useReducedMotion();
  const { eyebrow, heading, subtitle, seasons, safariTimings, howToReach, etiquette } =
    TRAVEL_GUIDE_DATA;

  const reveal = (delay = 0) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.14 },
          transition: { duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] },
        };

  return (
    <section
      id="travel-guide"
      aria-labelledby="travel-guide-heading"
      className="bg-cream py-24 sm:py-32 lg:py-36 text-forest-dark border-t border-forest/10"
    >
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between mb-14 sm:mb-18">
          <motion.div {...reveal(0)}>
            <SectionHeading
              headingId="travel-guide-heading"
              eyebrow={eyebrow}
              title={heading}
              subtitle={subtitle}
            />
          </motion.div>

          <motion.div {...reveal(0.1)} className="shrink-0">
            <Button to="/travel-guide" variant="forest" size="md">
              <span>Full Visitor Guide</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </motion.div>
        </div>

        {/* 1. Seasonal Windows */}
        <motion.div
          {...reveal(0.06)}
          className="grid grid-cols-1 md:grid-cols-3 border border-forest/15 bg-white"
        >
          {seasons.map((season) => (
            <div
              key={season.period}
              className="p-7 sm:p-8 border-b md:border-b-0 md:border-r last:border-r-0 border-forest/15"
            >
              <p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-olive">
                <Calendar className="h-3.5 w-3.5 text-gold-dark" aria-hidden="true" />
                <span>{season.status}</span>
              </p>
              <h3 className="mt-3 font-serif text-2xl sm:text-[28px] font-medium text-forest-dark">
                {season.period}
              </h3>
              <p className="mt-3 text-sm leading-[1.8] text-forest-dark/75">{season.summary}</p>
            </div>
          ))}
        </motion.div>

        {/* 2. Safari Windows + How to Reach */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Boat Safari Timings */}
          <motion.div
            {...reveal(0.1)}
            className="lg:col-span-5 bg-forest text-white p-8 sm:p-10 flex flex-col justify-between"
          >
            <div>
              <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-light">
                <Clock className="h-4 w-4" aria-hidden="true" />
                <span>Daily Boat Safari Rhythm</span>
              </p>
              <h3 className="mt-3 font-serif text-3xl font-medium text-white">
                Timed to the Tides
              </h3>

              <ul className="mt-7 space-y-6 border-t border-white/15 pt-6">
                {safariTimings.map((slot) => (
                  <li key={slot.label}>
                    <p className="font-serif text-xl text-gold-light">{slot.label}</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-cream/85">{slot.detail}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-6 border-t border-white/15 text-xs text-cream/75">
              Low tide brings estuarine crocodiles onto the mudflats, while dawn reveals peak birdlife.
            </div>
          </motion.div>

          {/* How to Reach & Visitor Etiquette */}
          <motion.div
            {...reveal(0.14)}
            className="lg:col-span-7 bg-white border border-forest/15 p-8 sm:p-10 flex flex-col justify-between"
          >
            <div>
              <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-olive">
                <Compass className="h-4 w-4 text-gold-dark" aria-hidden="true" />
                <span>Connectivity &amp; Forest Gates</span>
              </p>
              <h3 className="mt-3 font-serif text-3xl font-medium text-forest-dark">
                Reaching Bhitarkanika
              </h3>

              <div className="mt-7 divide-y divide-forest/10 border-t border-forest/10">
                {howToReach.map((item) => (
                  <div key={item.mode} className="py-5 grid sm:grid-cols-12 gap-2 sm:gap-4">
                    <p className="sm:col-span-4 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
                      {item.mode}
                    </p>
                    <div className="sm:col-span-8">
                      <p className="font-serif text-lg font-medium text-forest-dark">{item.hub}</p>
                      <p className="mt-1 text-sm leading-relaxed text-forest-dark/75">
                        {item.route}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 bg-cream-50 border border-forest/10 p-5">
              <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-forest">
                <ShieldAlert className="h-4 w-4 text-gold-dark" aria-hidden="true" />
                <span>Sanctuary Visitor Etiquette</span>
              </p>
              <ul className="mt-3 grid sm:grid-cols-2 gap-2.5 text-xs leading-relaxed text-forest-dark/80">
                {etiquette.map((rule) => (
                  <li key={rule} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1 w-1 bg-gold-dark shrink-0" aria-hidden="true" />
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
