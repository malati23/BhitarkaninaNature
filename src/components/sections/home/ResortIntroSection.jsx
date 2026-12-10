import { motion, useReducedMotion } from 'framer-motion';
import { Container } from '@/components/common/Container';

export function ResortIntroSection() {
  const prefersReducedMotion = useReducedMotion();

  const reveal = (delay = 0) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.2 },
          transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] },
        };

  return (
    <section
      id="resort-intro"
      aria-labelledby="resort-intro-heading"
      className="bg-white text-forest-dark border-t border-olive/15"
    >
      {/* Centered Uppercase Heading */}
      <Container className="py-12 sm:py-16">
        <motion.h2
          id="resort-intro-heading"
          {...reveal(0.05)}
          className="text-center font-serif text-2xl sm:text-4xl font-medium uppercase tracking-[0.06em] text-forest-dark"
        >
          A Nature Resort Near Bhitarkanika
        </motion.h2>
      </Container>

      {/* Full-width Split Fade: Crocodile Image Left + Editorial Text Right */}
      <div className="relative overflow-hidden bg-white">
        {/* Left Crocodile Image with Right-Edge Gradient Fade */}
        <div
          aria-hidden="true"
          className="relative h-[260px] sm:h-[340px] lg:absolute lg:inset-y-0 lg:left-0 lg:h-full lg:w-[58%]"
        >
          <img
            src="/images/optimized/hero-saltwater-crocodile-1920.webp"
            alt="Saltwater crocodile resting along a sunlit mangrove mudbank in Bhitarkanika"
            className="h-full w-full object-cover object-center"
            loading="lazy"
          />
          <div className="hidden lg:block absolute inset-0 bg-gradient-to-r from-transparent via-white/35 to-white" />
          <div className="lg:hidden absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent" />
        </div>

        {/* Right Editorial Copy */}
        <Container className="relative z-10 py-10 sm:py-16 lg:py-24">
          <motion.div
            {...reveal(0.12)}
            className="lg:ml-auto lg:w-[50%] space-y-5 text-[15px] sm:text-base leading-[1.9] text-forest-dark/85"
          >
            <p>
              <strong className="font-semibold text-forest-dark">Bhitarkanika Nature Resort</strong>{' '}
              is a serene sanctuary stay in Bankual, Dangamala, offering the warmth of Odia
              hospitality alongside modern comforts. Surrounded by lush green gardens and coastal
              mangrove air, our resort promises guests unforgettable wildlife experiences.
            </p>
            <p>
              This peaceful eco-resort near Bhitarkanika National Park is admired for its
              unhurried beauty and tranquillity. Winding brackish creeks, ancient Sundari forests,
              basking saltwater crocodiles, and vibrant birdlife make it one of the most rewarding
              nature escapes in Odisha — complete with finely appointed{' '}
              <span className="font-medium text-olive">VIP Suites, AC &amp; Non-AC cottages</span>{' '}
              and home-cooked Odia dining.
            </p>
          </motion.div>
        </Container>
      </div>
    </section>
  );
}
