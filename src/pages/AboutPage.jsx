import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Compass, Leaf, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { Container } from '@/components/common/Container';
import { OptimizedImage } from '@/components/common/OptimizedImage';
import { SectionHeading } from '@/components/common/SectionHeading';
import { SeoHead } from '@/components/seo/SeoHead';
import { ABOUT_DATA } from '@/data/aboutData';
import { SEO_PAGES } from '@/data/seoMetadata';

const PILLAR_ICONS = {
  wetlands: Leaf,
  wildlife: ShieldCheck,
  stewardship: Compass,
};

export function AboutPage() {
  const prefersReducedMotion = useReducedMotion();
  const { hero, story, milestones, pillars, invitation } = ABOUT_DATA;

  const reveal = (delay = 0) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.18 },
          transition: { duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] },
        };

  return (
    <>
      <SeoHead {...SEO_PAGES.about} />

      {/* 1. Half-Split Editorial Page Banner */}
      <section
        aria-label="About Bhitarkanika National Park"
        className="bg-cream text-forest-dark border-b border-forest/10 pt-32 pb-16 sm:pt-40 sm:pb-24"
      >
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Half: Editorial Typography */}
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
                <span className="text-forest-dark font-semibold">About</span>
              </nav>

              <p className="eyebrow-editorial text-olive mb-4">
                <span className="inline-block h-px w-8 bg-gold" aria-hidden="true" />
                <span>{hero.eyebrow}</span>
              </p>

              <h1 className="font-serif text-display-lg sm:text-hero-xl font-medium uppercase tracking-[0.02em] text-forest-dark">
                {hero.title}{' '}
                <span className="block italic font-normal text-forest">{hero.titleAccent}</span>
              </h1>

              <p className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-forest-dark/80">
                {hero.description}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Button to="/experiences" variant="forest" size="md">
                  <span>Explore Experiences</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button to="/travel-guide" variant="outlineDark" size="md">
                  <span>Travel Guide</span>
                </Button>
              </div>
            </motion.div>

            {/* Right Half: Framed Half-Width Nature Photograph */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6"
            >
              <div className="relative overflow-hidden bg-forest-dark group">
                <div className="h-[320px] sm:h-[420px] lg:h-[480px] w-full overflow-hidden">
                  <OptimizedImage
                    basePath={hero.image.basePath}
                    alt={hero.image.alt}
                    sizes="(min-width: 1024px) 48vw, 100vw"
                    width={hero.image.width}
                    height={hero.image.height}
                    priority
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-editorial group-hover:scale-[1.03]"
                  />
                </div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-4 border border-gold/40"
                />
              </div>
              <div className="mt-3.5 flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-olive">
                <span>Bhitarkanika National Park</span>
                <span>Kendrapara · Odisha</span>
              </div>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* 2. Sanctuary Story — Asymmetrical Editorial Split */}
      <section aria-labelledby="about-story-heading" className="bg-cream py-24 sm:py-32 text-forest-dark">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
            <motion.div {...reveal(0.05)} className="lg:col-span-5 relative">
              <div className="relative overflow-hidden bg-forest-dark/5 group">
                <div className="aspect-[3/4] w-full overflow-hidden">
                  <OptimizedImage
                    basePath={story.image.basePath}
                    alt={story.image.alt}
                    sizes="(min-width: 1024px) 42vw, 100vw"
                    width={story.image.width}
                    height={story.image.height}
                    className="h-full w-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-[1.03]"
                  />
                </div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-4 border border-gold/35"
                />
              </div>
              <p className="mt-4 text-[11px] uppercase tracking-[0.2em] text-olive">
                {story.image.caption}
              </p>
            </motion.div>

            <div className="lg:col-span-6 lg:col-start-7 space-y-7">
              <motion.div {...reveal(0.1)}>
                <SectionHeading
                  headingId="about-story-heading"
                  eyebrow={story.eyebrow}
                  title={story.heading}
                />
              </motion.div>

              <motion.div {...reveal(0.18)} className="space-y-5 text-base leading-[1.85] text-forest-dark/80">
                {story.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </motion.div>

              <motion.dl
                {...reveal(0.24)}
                className="grid grid-cols-1 sm:grid-cols-3 gap-6 border-t border-forest/15 pt-8 mt-4"
              >
                {story.stats.map((stat) => (
                  <div key={stat.label}>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.2em] text-olive">
                      {stat.label}
                    </dt>
                    <dd className="mt-1.5 font-serif text-3xl font-medium text-forest-dark">
                      {stat.value}
                    </dd>
                  </div>
                ))}
              </motion.dl>
            </div>
          </div>
        </Container>
      </section>

      {/* 3. Conservation Timeline — Sticky Image Left / Milestones Right */}
      <section
        aria-labelledby="about-timeline-heading"
        className="bg-cream-50 overflow-x-clip border-y border-forest/10 py-24 sm:py-32 text-forest-dark"
      >
        <Container>
          <motion.div {...reveal(0)}>
            <SectionHeading
              headingId="about-timeline-heading"
              eyebrow={milestones.eyebrow}
              title={milestones.heading}
              subtitle={milestones.subtitle}
              className="mb-14 sm:mb-18"
            />
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-6 lg:sticky lg:top-28">
              <div className="relative overflow-hidden bg-forest-dark">
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <OptimizedImage
                    basePath={milestones.image.basePath}
                    alt={milestones.image.alt}
                    sizes="(min-width: 1024px) 48vw, 100vw"
                    width={milestones.image.width}
                    height={milestones.image.height}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="border-t border-white/10 bg-forest-dark px-6 py-4 flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-cream/85">
                  <span>{milestones.image.caption}</span>
                  <span className="text-gold-light">Project Crocodile</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 divide-y divide-forest/15 border-t border-b border-forest/15">
              {milestones.items.map((item, index) => (
                <motion.article key={item.year} {...reveal(0.05 * index)} className="py-7 sm:py-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-dark">
                    {item.year}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl sm:text-[28px] font-medium text-forest-dark">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base leading-[1.8] text-forest-dark/75">
                    {item.description}
                  </p>
                </motion.article>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* 4. Three Pillars of Conservation */}
      <section aria-labelledby="about-pillars-heading" className="bg-forest py-24 sm:py-32 text-white">
        <Container>
          <motion.div {...reveal(0)}>
            <SectionHeading
              headingId="about-pillars-heading"
              eyebrow={pillars.eyebrow}
              title={pillars.heading}
              theme="dark"
              className="mb-14 sm:mb-16"
            />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-white/15">
            {pillars.items.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[pillar.id] || Leaf;
              return (
                <motion.article
                  key={pillar.id}
                  {...reveal(0.06 * idx)}
                  className="border-b md:border-b-0 md:border-r last:border-r-0 border-white/15 py-10 md:px-8 first:md:pl-0 last:md:pr-0 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <span className="text-xs font-semibold tracking-[0.24em] text-gold-light">
                        {pillar.number}
                      </span>
                      <Icon className="h-5 w-5 text-gold" aria-hidden="true" />
                    </div>
                    <h3 className="font-serif text-2xl sm:text-[28px] font-medium text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-4 text-sm leading-[1.85] text-cream/85">
                      {pillar.description}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </Container>
      </section>

      {/* 5. Closing Sanctuary Invitation */}
      <section aria-labelledby="about-invite-heading" className="bg-cream py-24 sm:py-32 text-forest-dark">
        <Container>
          <motion.div
            {...reveal(0.05)}
            className="grid grid-cols-1 lg:grid-cols-12 border border-forest/15 bg-cream-50"
          >
            <div className="lg:col-span-6 p-8 sm:p-12 lg:p-14 flex flex-col justify-between">
              <div>
                <p className="eyebrow-editorial text-olive mb-4">
                  <span className="inline-block h-px w-8 bg-gold" aria-hidden="true" />
                  <span>{invitation.eyebrow}</span>
                </p>
                <h2
                  id="about-invite-heading"
                  className="font-serif text-display-md font-medium text-forest-dark"
                >
                  {invitation.heading}
                </h2>
                <p className="mt-4 text-base leading-[1.8] text-forest-dark/75">
                  {invitation.description}
                </p>
              </div>

              <div className="mt-9 flex flex-wrap gap-4">
                <Button to="/travel-guide" variant="forest" size="lg">
                  <span>Plan Your Visit</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button to="/wildlife" variant="outlineDark" size="lg">
                  <span>Explore Wildlife</span>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6 min-h-[280px] sm:min-h-[340px] overflow-hidden bg-forest-dark">
              <OptimizedImage
                basePath={invitation.image.basePath}
                alt={invitation.image.alt}
                sizes="(min-width: 1024px) 48vw, 100vw"
                width={invitation.image.width}
                height={invitation.image.height}
                className="h-full w-full object-cover"
              />
            </div>
          </motion.div>
        </Container>
      </section>
    </>
  );
}
