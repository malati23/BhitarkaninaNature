import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { Container } from '@/components/common/Container';
import { OptimizedImage } from '@/components/common/OptimizedImage';

export function PageIntro({
  breadcrumb,
  eyebrow,
  title,
  titleAccent,
  description,
  image,
  captionLeft = 'Bhitarkanika National Park',
  captionRight = 'Kendrapara · Odisha',
  actions,
}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-label={title}
      className="bg-cream text-forest-dark border-b border-forest/10 pt-32 pb-16 sm:pt-40 sm:pb-24"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <nav
              aria-label="Breadcrumb"
              className="mb-6 text-[11px] uppercase tracking-[0.22em] text-olive"
            >
              <Link to="/" className="transition-colors hover:text-forest-dark">
                Home
              </Link>
              <span className="mx-2.5 text-gold-dark">/</span>
              <span className="text-forest-dark font-semibold">{breadcrumb}</span>
            </nav>

            <p className="eyebrow-editorial text-olive mb-4">
              <span className="inline-block h-px w-8 bg-gold" aria-hidden="true" />
              <span>{eyebrow}</span>
            </p>

            <h1 className="font-serif text-display-lg sm:text-hero-xl font-medium uppercase tracking-[0.02em] text-forest-dark">
              {title}{' '}
              {titleAccent && (
                <span className="block italic font-normal text-forest">{titleAccent}</span>
              )}
            </h1>

            <p className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-forest-dark/80">
              {description}
            </p>

            {actions && <div className="mt-8 flex flex-wrap items-center gap-4">{actions}</div>}
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div
              className={`relative overflow-hidden border border-gold/45 shadow-md group ${
                image.height > image.width
                  ? 'mx-auto max-w-[360px] sm:max-w-[400px] aspect-[2/3] rounded-t-[160px] rounded-b-2xl'
                  : 'rounded-xl h-[340px] sm:h-[440px] lg:h-[480px] w-full'
              }`}
            >
              <OptimizedImage
                basePath={image.basePath}
                alt={image.alt}
                sizes="(min-width: 1024px) 48vw, 100vw"
                width={image.width}
                height={image.height}
                priority
                className="h-full w-full object-cover object-center transition-transform duration-700 ease-editorial group-hover:scale-[1.03]"
              />
            </div>
            <div className="mt-3.5 flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-olive">
              <span>{captionLeft}</span>
              <span>{captionRight}</span>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
