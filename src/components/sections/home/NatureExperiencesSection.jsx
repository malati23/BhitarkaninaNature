import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Container } from '@/components/common/Container';
import { OptimizedImage } from '@/components/common/OptimizedImage';
import { SectionHeading } from '@/components/common/SectionHeading';
import { EXPERIENCES_MOSAIC } from '@/data/experiencesMosaic';

function HoverCaption({ location, label }) {
  return (
    <>
      <div className="pointer-events-none absolute inset-0 bg-forest-dark/0 transition-colors duration-500 group-hover:bg-forest-dark/25" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between p-5 sm:p-6 bg-forest-dark/85 translate-y-2 opacity-0 transition-all duration-500 ease-editorial group-hover:translate-y-0 group-hover:opacity-100">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-light">
            {location}
          </p>
          <p className="mt-1 font-serif text-xl sm:text-2xl font-medium text-white">{label}</p>
        </div>
        <ArrowUpRight className="h-5 w-5 text-gold-light shrink-0" aria-hidden="true" />
      </div>
    </>
  );
}

function MosaicPhotoTile({ photo, sizes, className = '', to = '/experiences' }) {
  return (
    <Link to={to} className={`group relative block overflow-hidden bg-forest-dark ${className}`}>
      <OptimizedImage
        basePath={photo.basePath}
        alt={photo.alt}
        sizes={sizes}
        width={photo.width}
        height={photo.height}
        className="h-full w-full object-cover object-center transition-transform duration-700 ease-editorial group-hover:scale-105"
      />
      <HoverCaption location={photo.location} label={photo.label} />
    </Link>
  );
}

/**
 * Preserves full horizontal framing (ideal for wide signage such as "I Love Bhitarkanika")
 * while applying a subtle vertical scroll-parallax reveal inside the frame.
 */
function ScrollParallaxPhotoTile({ photo, sizes, className = '', to = '/experiences' }) {
  const tileRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: tileRef,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);

  return (
    <Link
      ref={tileRef}
      to={to}
      className={`group relative block overflow-hidden bg-forest-dark ${className}`}
    >
      <motion.div
        style={prefersReducedMotion ? undefined : { y }}
        className="h-[118%] -mt-[9%] w-full"
      >
        <OptimizedImage
          basePath={photo.basePath}
          alt={photo.alt}
          sizes={sizes}
          width={photo.width}
          height={photo.height}
          className="h-full w-full object-cover object-center transition-transform duration-700 ease-editorial group-hover:scale-105"
        />
      </motion.div>
      <HoverCaption location={photo.location} label={photo.label} />
    </Link>
  );
}

/**
 * Constant fixed-background window on desktop (`lg:bg-fixed`) that keeps the
 * photograph stationary while the container scrolls past it, with an
 * OptimizedImage fallback on mobile and tablet viewports.
 */
function FixedParallaxPhotoTile({
  photo,
  sizes,
  bgPosition = '50% center',
  bgSize = 'cover',
  className = '',
  to = '/experiences',
}) {
  return (
    <Link
      to={to}
      aria-label={photo.alt}
      className={`group relative block overflow-hidden bg-forest-dark ${className}`}
    >
      <div
        aria-hidden="true"
        className="hidden lg:block absolute inset-0 bg-no-repeat lg:bg-fixed"
        style={{
          backgroundImage: `url('${photo.basePath}-1920.webp')`,
          backgroundPosition: bgPosition,
          backgroundSize: bgSize,
        }}
      />

      <div className="lg:hidden h-full w-full">
        <OptimizedImage
          basePath={photo.basePath}
          alt={photo.alt}
          sizes={sizes}
          width={photo.width}
          height={photo.height}
          className="h-full w-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
        />
      </div>

      <HoverCaption location={photo.location} label={photo.label} />
    </Link>
  );
}

export function NatureExperiencesSection() {
  const prefersReducedMotion = useReducedMotion();
  const { eyebrow, heading, subtitle, rowOne, rowTwo, rowThree, rowFour } = EXPERIENCES_MOSAIC;

  const reveal = (delay = 0) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 26 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.14 },
          transition: { duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] },
        };

  return (
    <section
      id="experiences"
      aria-labelledby="experiences-heading"
      className="bg-cream overflow-x-clip pb-24 sm:pb-32 lg:pb-36 pt-6 sm:pt-10 text-forest-dark"
    >
      <Container>
        <motion.div {...reveal(0)}>
          <SectionHeading
            headingId="experiences-heading"
            eyebrow={eyebrow}
            title={heading}
            subtitle={subtitle}
            className="mb-12 sm:mb-16"
          />
        </motion.div>

        {/* ROW 1: I Love Bhitarkanika Wide Left (8) + Olive Pointer Card & Framed Small Photo Right (4) */}
        <motion.div {...reveal(0.05)} className="grid grid-cols-1 lg:grid-cols-12 gap-3">
          <FixedParallaxPhotoTile
            photo={rowOne.featuredPhoto}
            sizes="(min-width: 1024px) 64vw, 100vw"
            bgPosition="left center"
            bgSize="68vw auto"
            className="lg:col-span-8 h-[300px] sm:h-[380px] lg:h-[450px]"
          />

          <div className="lg:col-span-4 flex flex-col gap-3 lg:h-[450px]">
            <div className="relative bg-olive text-white p-7 sm:p-8 flex flex-col justify-between flex-1">
              <div>
                <h3 className="font-serif text-2xl sm:text-[28px] font-medium text-white">
                  {rowOne.card.title}
                </h3>
                <p className="mt-3 text-sm leading-[1.75] text-white/95">
                  {rowOne.card.description}
                </p>
              </div>

              <div className="mt-6">
                <Link
                  to={rowOne.card.to}
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-white border-b border-white/75 pb-1 transition-colors hover:text-cream hover:border-cream group"
                >
                  <span>{rowOne.card.ctaLabel}</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>

              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-8 -bottom-2.5 z-20 h-0 w-0 border-l-[10px] border-r-[10px] border-t-[10px] border-l-transparent border-r-transparent border-t-olive"
              />
            </div>

            <MosaicPhotoTile
              photo={rowOne.secondaryPhoto}
              sizes="(min-width: 1024px) 32vw, 100vw"
              className="h-[210px] sm:h-[240px] lg:h-[44%]"
            />
          </div>
        </motion.div>

        {/* ROW 2: Fixed-BG Boat Safari Left (4) + Gold Left-Pointer Card & Framed Small Photo Center (4) + Fixed-BG Portrait Right (4) */}
        <motion.div {...reveal(0.08)} className="mt-3 grid grid-cols-1 lg:grid-cols-12 gap-3">
          <FixedParallaxPhotoTile
            photo={rowTwo.leftPhoto}
            sizes="(min-width: 1024px) 32vw, 100vw"
            bgPosition="calc(19vw - 40vh) center"
            bgSize="auto 100vh"
            className="lg:col-span-4 h-[340px] sm:h-[400px] lg:h-[460px]"
          />

          <div className="lg:col-span-4 flex flex-col gap-3 lg:h-[460px]">
            <div className="relative bg-gold text-forest-dark p-7 sm:p-8 flex flex-col justify-between flex-1">
              <div>
                <h3 className="font-serif text-2xl sm:text-[28px] font-medium text-forest-dark">
                  {rowTwo.card.title}
                </h3>
                <p className="mt-3 text-sm leading-[1.75] text-forest-dark/90">
                  {rowTwo.card.description}
                </p>
              </div>

              <div className="mt-6">
                <Link
                  to={rowTwo.card.to}
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-forest-dark border-b border-forest-dark/75 pb-1 transition-colors hover:text-forest hover:border-forest group"
                >
                  <span>{rowTwo.card.ctaLabel}</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>

              <span
                aria-hidden="true"
                className="pointer-events-none hidden lg:block absolute -left-2.5 top-10 z-20 h-0 w-0 border-t-[10px] border-b-[10px] border-r-[10px] border-t-transparent border-b-transparent border-r-gold"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none lg:hidden absolute left-8 -bottom-2.5 z-20 h-0 w-0 border-l-[10px] border-r-[10px] border-t-[10px] border-l-transparent border-r-transparent border-t-gold"
              />
            </div>

            <MosaicPhotoTile
              photo={rowTwo.centerPhoto}
              sizes="(min-width: 1024px) 32vw, 100vw"
              className="h-[210px] sm:h-[240px] lg:h-[45%]"
            />
          </div>

          <FixedParallaxPhotoTile
            photo={rowTwo.rightPhoto}
            sizes="(min-width: 1024px) 32vw, 100vw"
            bgPosition="86% center"
            bgSize="auto 100vh"
            className="lg:col-span-4 h-[340px] sm:h-[400px] lg:h-[460px]"
          />
        </motion.div>

        {/* ROW 3: Compact Rectangle — Fixed Left Crocodile Background Window (8) + Olive Pointer Card Right (4) */}
        <motion.div {...reveal(0.1)} className="mt-3 grid grid-cols-1 lg:grid-cols-12 gap-3">
          <FixedParallaxPhotoTile
            photo={rowThree.photo}
            sizes="(min-width: 1024px) 64vw, 100vw"
            bgPosition="22% center"
            bgSize="cover"
            to="/wildlife"
            className="lg:col-span-8 h-[280px] sm:h-[340px] lg:h-[360px]"
          />

          <div className="lg:col-span-4 lg:h-[360px]">
            <div className="relative h-full bg-olive text-white p-7 sm:p-9 flex flex-col justify-between">
              <div>
                <h3 className="font-serif text-2xl sm:text-[30px] font-medium text-white">
                  {rowThree.card.title}
                </h3>
                <p className="mt-3.5 text-sm leading-[1.8] text-white/95">
                  {rowThree.card.description}
                </p>
              </div>

              <div className="mt-6">
                <Link
                  to={rowThree.card.to}
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-white border-b border-white/75 pb-1 transition-colors hover:text-cream hover:border-cream group"
                >
                  <span>{rowThree.card.ctaLabel}</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>

              <span
                aria-hidden="true"
                className="pointer-events-none hidden lg:block absolute -left-2.5 top-10 z-20 h-0 w-0 border-t-[10px] border-b-[10px] border-r-[10px] border-t-transparent border-b-transparent border-r-olive"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none lg:hidden absolute left-8 -top-2.5 z-20 h-0 w-0 border-l-[10px] border-r-[10px] border-b-[10px] border-l-transparent border-r-transparent border-b-olive"
              />
            </div>
          </div>
        </motion.div>

        {/* ROW 4: Gold Downward-Pointer Card & Framed Small Photo Left (4) + Fixed-BG Wide Photo Right (8) */}
        <motion.div {...reveal(0.12)} className="mt-3 grid grid-cols-1 lg:grid-cols-12 gap-3">
          <div className="lg:col-span-4 flex flex-col gap-3 lg:h-[450px]">
            <div className="relative bg-gold text-forest-dark p-7 sm:p-8 flex flex-col justify-between flex-1">
              <div>
                <h3 className="font-serif text-2xl sm:text-[28px] font-medium text-forest-dark">
                  {rowFour.card.title}
                </h3>
                <p className="mt-3 text-sm leading-[1.75] text-forest-dark/90">
                  {rowFour.card.description}
                </p>
              </div>

              <div className="mt-6">
                <Link
                  to={rowFour.card.to}
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-forest-dark border-b border-forest-dark/75 pb-1 transition-colors hover:text-forest hover:border-forest group"
                >
                  <span>{rowFour.card.ctaLabel}</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>

              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-8 -bottom-2.5 z-20 h-0 w-0 border-l-[10px] border-r-[10px] border-t-[10px] border-l-transparent border-r-transparent border-t-gold"
              />
            </div>

            <MosaicPhotoTile
              photo={rowFour.secondaryPhoto}
              sizes="(min-width: 1024px) 32vw, 100vw"
              to="/wildlife"
              className="h-[210px] sm:h-[240px] lg:h-[44%]"
            />
          </div>

          <FixedParallaxPhotoTile
            photo={rowFour.featuredPhoto}
            sizes="(min-width: 1024px) 64vw, 100vw"
            bgPosition="calc(66vw - 89vh) center"
            bgSize="auto 100vh"
            className="lg:col-span-8 h-[300px] sm:h-[380px] lg:h-[450px]"
          />
        </motion.div>
      </Container>
    </section>
  );
}
