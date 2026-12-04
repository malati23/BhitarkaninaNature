import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ChevronDown, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { Container } from '@/components/common/Container';
import { OptimizedImage } from '@/components/common/OptimizedImage';
import { HERO_SLIDES } from '@/data/heroSlides';

const SLIDE_DURATION_MS = 6500;

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (isPaused) return undefined;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_DURATION_MS);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  const currentSlide = HERO_SLIDES[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <section
      aria-label="Bhitarkanika National Park"
      aria-roledescription="carousel"
      className="relative min-h-[100svh] sm:h-screen sm:min-h-[680px] sm:max-h-[1080px] w-full flex flex-col justify-between overflow-hidden bg-forest-dark text-white"
    >
      {/* Full-Screen Cinematic Slideshow */}
      <div className="absolute inset-0 z-0" aria-hidden="true">
        <AnimatePresence mode="sync">
          <motion.div
            key={currentSlide.id}
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 1.04 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 h-full w-full"
          >
            <OptimizedImage
              basePath={currentSlide.basePath}
              alt={currentSlide.alt}
              sizes="100vw"
              width={1376}
              height={768}
              priority={activeIndex === 0}
              className="h-full w-full object-cover object-center"
            />
          </motion.div>
        </AnimatePresence>

        {/* Subtle Dark Overlay for Editorial Contrast */}
        <div className="absolute inset-0 z-10 bg-forest-dark/50" />
        <div
          className="absolute inset-x-0 top-0 z-10 h-40 bg-forest-dark/40"
          style={{
            maskImage: 'linear-gradient(to bottom, black, transparent)',
            WebkitMaskImage: 'linear-gradient(to bottom, black, transparent)',
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 z-10 h-64 bg-forest-dark/70"
          style={{
            maskImage: 'linear-gradient(to top, black, transparent)',
            WebkitMaskImage: 'linear-gradient(to top, black, transparent)',
          }}
        />
      </div>

      {/* Top Spacer for Fixed Header */}
      <div className="h-24 sm:h-28 shrink-0" aria-hidden="true" />

      {/* Main Editorial Content */}
      <Container className="relative z-20 my-auto py-8">
        <div className="max-w-4xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide.id}
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
              animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="eyebrow-editorial text-gold-light mb-5 sm:mb-6">
                <span className="inline-block h-px w-8 bg-gold" aria-hidden="true" />
                <span>{currentSlide.eyebrow}</span>
              </p>

              <h1 className="font-serif text-hero-xl font-medium uppercase tracking-[0.02em] text-white">
                {currentSlide.titleLineOne}
                <span className="block italic font-normal text-cream">
                  {currentSlide.titleLineTwo}
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-base sm:text-lg font-normal leading-relaxed text-cream/90">
                {currentSlide.description}
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="mt-9 sm:mt-10 flex flex-wrap items-center gap-4">
            <Button href="#discover" variant="gold" size="lg">
              <span>Explore Bhitarkanika</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </Container>

      {/* Bottom Controls: Scroll Indicator + Editorial Slide Switcher */}
      <Container className="relative z-20 pb-8 sm:pb-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between border-t border-white/15 pt-6">
          <a
            href="#discover"
            aria-label="Scroll down to Discover Bhitarkanika"
            className="inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.24em] text-cream/85 transition-colors hover:text-gold-light group w-fit"
          >
            <span className="flex h-9 w-9 items-center justify-center border border-white/30 transition-colors group-hover:border-gold">
              <motion.span
                animate={prefersReducedMotion ? undefined : { y: [0, 4, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              >
                <ChevronDown className="h-4 w-4 text-gold-light" aria-hidden="true" />
              </motion.span>
            </span>
            <span>Scroll to Discover</span>
          </a>

          <div className="flex flex-wrap items-center gap-5 sm:gap-7">
            {/* Slide Title + Counter */}
            <div className="text-left sm:text-right">
              <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-gold-light">
                0{activeIndex + 1} / 0{HERO_SLIDES.length}
              </p>
              <p className="mt-1 text-xs tracking-wide text-cream/85">{currentSlide.caption}</p>
            </div>

            {/* Slide Indicator Hairlines */}
            <div
              className="flex items-center gap-2"
              role="tablist"
              aria-label="Choose hero slide"
            >
              {HERO_SLIDES.map((slide, index) => (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={index === activeIndex}
                  aria-label={`Slide ${index + 1}: ${slide.caption}`}
                  onClick={() => setActiveIndex(index)}
                  className={`h-[2px] transition-all duration-300 ${
                    index === activeIndex
                      ? 'w-10 bg-gold'
                      : 'w-5 bg-white/35 hover:bg-white/70'
                  }`}
                />
              ))}
            </div>

            {/* Prev / Pause / Next Controls */}
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous slide"
                className="flex h-9 w-9 items-center justify-center border border-white/30 text-white transition-colors hover:border-gold hover:text-gold-light"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setIsPaused((prev) => !prev)}
                aria-label={isPaused ? 'Play slideshow' : 'Pause slideshow'}
                className="flex h-9 w-9 items-center justify-center border border-white/30 text-white transition-colors hover:border-gold hover:text-gold-light"
              >
                {isPaused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next slide"
                className="flex h-9 w-9 items-center justify-center border border-white/30 text-white transition-colors hover:border-gold hover:text-gold-light"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
