import { motion, useReducedMotion } from 'framer-motion';
import { ShieldCheck } from 'lucide-react';
import { Container } from '@/components/common/Container';
import { SectionHeading } from '@/components/common/SectionHeading';
import { CONSERVATION_DATA } from '@/data/conservationAndStayData';

export function ConservationSection() {
  const prefersReducedMotion = useReducedMotion();
  const { eyebrow, heading, subtitle, pillars } = CONSERVATION_DATA;

  const reveal = (delay = 0) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.16 },
          transition: { duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] },
        };

  return (
    <section
      id="conservation"
      aria-labelledby="conservation-heading"
      className="bg-forest py-24 sm:py-32 text-white"
    >
      <Container>
        <motion.div {...reveal(0)}>
          <SectionHeading
            headingId="conservation-heading"
            eyebrow={eyebrow}
            title={heading}
            subtitle={subtitle}
            theme="dark"
            className="mb-14 sm:mb-16"
          />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 border-t border-white/15">
          {pillars.map((pillar, idx) => (
            <motion.article
              key={pillar.number}
              {...reveal(0.06 * idx)}
              className="border-b md:border-b-0 md:border-r last:border-r-0 border-white/15 py-10 md:px-8 first:md:pl-0 last:md:pr-0 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="text-xs font-semibold tracking-[0.24em] text-gold-light">
                    {pillar.number}
                  </span>
                  <ShieldCheck className="h-5 w-5 text-gold" aria-hidden="true" />
                </div>
                <h3 className="font-serif text-2xl sm:text-[28px] font-medium text-white">
                  {pillar.title}
                </h3>
                <p className="mt-4 text-sm leading-[1.85] text-cream/85">{pillar.description}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
}
