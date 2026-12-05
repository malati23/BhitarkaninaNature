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
      className="relative h-[300px] sm:h-[460px] md:h-[580px] lg:h-screen lg:min-h-[680px] lg:max-h-[1080px] w-full flex flex-col justify-between overflow-hidden bg-forest-dark text-white"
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

      {/* Slider Arrows */}
      <button
        type="button"
        onClick={handlePrev}
        aria-label="Previous slide"
        className="absolute left-4 sm:left-6 top-1/2 -translate-y-1/2 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/35 bg-forest-dark/40 text-white backdrop-blur-sm transition-colors hover:border-gold hover:bg-forest-dark/70 hover:text-gold-light"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>

      <button
        type="button"
        onClick={handleNext}
        aria-label="Next slide"
        className="absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/35 bg-forest-dark/40 text-white backdrop-blur-sm transition-colors hover:border-gold hover:bg-forest-dark/70 hover:text-gold-light"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      {/* Bottom Slider Indicator Symbols */}
      <div
        className="absolute bottom-6 inset-x-0 z-20 flex items-center justify-center gap-2.5"
        role="tablist"
        aria-label="Choose hero slide"
      >
        {HERO_SLIDES.map((slide, index) => (
          <button
            key={slide.id}
            type="button"
            role="tab"
            aria-selected={index === activeIndex}
            aria-label={`Slide ${index + 1}`}
            onClick={() => setActiveIndex(index)}
            className={`h-2 rounded-full transition-all duration-300 ${
              index === activeIndex
                ? 'w-8 bg-gold'
                : 'w-2.5 bg-white/50 hover:bg-white/80'
            }`}
          />
        ))}
      </div>
    </section>
  );
}
