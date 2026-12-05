import { motion, useReducedMotion } from 'framer-motion';
import { Button } from '@/components/common/Button';
import { OptimizedImage } from '@/components/common/OptimizedImage';

const SHOWCASE_ROWS = [
  {
    id: 'rooms',
    title: 'LUXURIOUS ROOMS & SUITES',
    description:
      'From spacious VIP Suites to comfortable AC and Non-AC cottages, our rooms offer peaceful sanctuary views and warm hospitality. Stay in complete comfort as we care for every detail of your Bhitarkanika getaway.',
    ctaLabel: 'Explore Rooms in Bhitarkanika',
    ctaTo: '/homestay',
    bgClass: 'bg-[#f4f4f2]',
    image: {
      basePath: '/images/optimized/room-ac',
      alt: 'Air-conditioned bedroom with double bed and seating at Bhitarkanika Nature Resort',
      width: 1024,
      height: 768,
    },
  },
  {
    id: 'restaurant',
    title: 'SWAD FAMILY RESTAURANT',
    description:
      'Savour freshly prepared traditional Odia thalis, coastal seafood, and wholesome Indian favourites in our air-conditioned dining hall. Every meal is crafted with local ingredients and warm home-style care.',
    ctaLabel: 'Explore Dining & Experiences',
    ctaTo: '/experiences',
    bgClass: 'bg-[#eae7dc]',
    image: {
      basePath: '/images/optimized/gallery-dining-hall',
      alt: 'Swad AC Family Restaurant dining hall at Bhitarkanika Nature Resort',
      width: 1024,
      height: 768,
    },
  },
  {
    id: 'weddings',
    title: 'DREAM WEDDINGS REALISED',
    description:
      'Mark the beginning of a new chapter surrounded by swaying palms and tranquil nature. From intimate courtyard ceremonies to grand garden receptions, we craft memorable celebrations at Bhitarkanika.',
    ctaLabel: 'Explore Weddings & Events',
    ctaTo: '/weddings-meetings',
    bgClass: 'bg-[#f4f4f2]',
    image: {
      basePath: '/images/optimized/wedding-mandap',
      alt: 'Floral outdoor wedding mandap setup at Bhitarkanika Nature Resort',
      width: 547,
      height: 365,
    },
  },
];

export function ResortShowcaseSection() {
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
    <section aria-label="Rooms, Restaurant and Weddings" className="w-full overflow-hidden">
      {SHOWCASE_ROWS.map((row, idx) => {
        const isImageLeft = idx % 2 === 1;
        return (
          <motion.div
            key={row.id}
            {...reveal(0.05)}
            className="grid grid-cols-1 lg:grid-cols-2"
          >
            {/* Text Block */}
            <div
              className={`${row.bgClass} flex flex-col items-center justify-center px-8 py-14 sm:px-14 sm:py-20 lg:px-20 text-center ${
                isImageLeft ? 'lg:order-2' : 'lg:order-1'
              }`}
            >
              <h3 className="font-serif text-2xl sm:text-3xl font-medium uppercase tracking-[0.06em] text-forest-dark">
                {row.title}
              </h3>
              <p className="mt-5 max-w-lg text-sm sm:text-base leading-[1.85] text-forest-dark/80">
                {row.description}
              </p>
              <div className="mt-8">
                <Button to={row.ctaTo} variant="forest" size="md">
                  {row.ctaLabel}
                </Button>
              </div>
            </div>

            {/* Image Block */}
            <div
              className={`min-h-[280px] sm:min-h-[380px] lg:min-h-[440px] overflow-hidden bg-forest-dark ${
                isImageLeft ? 'lg:order-1' : 'lg:order-2'
              }`}
            >
              <OptimizedImage
                basePath={row.image.basePath}
                alt={row.image.alt}
                sizes="(min-width: 1024px) 50vw, 100vw"
                width={row.image.width}
                height={row.image.height}
                className="h-full w-full object-cover transition-transform duration-700 ease-editorial hover:scale-105"
              />
            </div>
          </motion.div>
        );
      })}
    </section>
  );
}
