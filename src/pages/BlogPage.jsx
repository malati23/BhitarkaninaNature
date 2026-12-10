import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Clock } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { Container } from '@/components/common/Container';
import { OptimizedImage } from '@/components/common/OptimizedImage';
import { PageIntro } from '@/components/common/PageIntro';
import { SeoHead } from '@/components/seo/SeoHead';
import { BLOG_CATEGORIES, BLOG_POSTS } from '@/data/blogData';
import { SEO_PAGES } from '@/data/seoMetadata';

export function BlogPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const prefersReducedMotion = useReducedMotion();

  const filteredPosts = useMemo(() => {
    if (activeCategory === 'All') return BLOG_POSTS;
    return BLOG_POSTS.filter((post) => post.category === activeCategory);
  }, [activeCategory]);

  const leadPost = filteredPosts[0];
  const remainingPosts = filteredPosts.slice(1);

  const reveal = (delay = 0) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 22 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.14 },
          transition: { duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] },
        };

  return (
    <>
      <SeoHead {...SEO_PAGES.blog} />

      <PageIntro
        breadcrumb="Blog"
        eyebrow="Sanctuary Journal · Odisha"
        title="Stories &"
        titleAccent="Travel Notes."
        description="Curated guides and local insights on Bhitarkanika National Park — from mangrove boat safaris and wildlife sightings to family stays and quiet getaways in Dangamala."
        image={{
          basePath: '/images/optimized/hero-boat-safari',
          alt: 'Traditional river boat cruising along Bhitarkanika mangrove creeks',
          width: 1000,
          height: 720,
        }}
        captionLeft={`${BLOG_POSTS.length} Featured Journal Articles`}
        captionRight="Dangamala · Kendrapara"
        actions={
          <Button to="/travel-guide" variant="forest" size="md">
            <span>Travel Guide</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        }
      />

      <section aria-label="Bhitarkanika Blog Articles" className="bg-cream py-20 sm:py-28 text-forest-dark">
        <Container>
          {/* Category Filter Header */}
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between border-b border-forest/15 pb-8 mb-14">
            <div>
              <p className="eyebrow-editorial text-olive mb-3">
                <span className="inline-block h-px w-8 bg-gold" aria-hidden="true" />
                <span>Featured Articles</span>
              </p>
              <h2 className="font-serif text-display-md font-medium text-forest-dark">
                Bhitarkanika Journal
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter blog posts by category"
              className="flex flex-wrap items-center gap-2 sm:gap-3"
            >
              {BLOG_CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] border transition-colors duration-300 ${
                      isActive
                        ? 'bg-forest text-white border-forest'
                        : 'bg-white text-forest-dark/80 border-forest/15 hover:border-forest hover:text-forest-dark'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Lead Featured Article */}
          {leadPost && (
            <motion.article
              key={leadPost.id}
              {...reveal(0)}
              className="group grid grid-cols-1 lg:grid-cols-12 border border-forest/15 bg-white mb-10"
            >
              <Link
                to={`/blog/${leadPost.slug}`}
                className="lg:col-span-7 block overflow-hidden bg-forest-dark min-h-[280px] sm:min-h-[380px]"
              >
                <OptimizedImage
                  basePath={leadPost.image.basePath}
                  alt={leadPost.image.alt}
                  sizes="(min-width: 1024px) 58vw, 100vw"
                  width={leadPost.image.width}
                  height={leadPost.image.height}
                  className="h-full w-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-[1.03]"
                />
              </Link>

              <div className="lg:col-span-5 p-8 sm:p-10 lg:p-12 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-olive">
                    <span>
                      {leadPost.category}
                      {leadPost.date ? ` · ${leadPost.date}` : ''}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-gold-dark">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{leadPost.readTime}</span>
                    </span>
                  </div>

                  <h3 className="mt-4 font-serif text-2xl sm:text-3xl font-medium leading-snug text-forest-dark">
                    <Link
                      to={`/blog/${leadPost.slug}`}
                      className="transition-colors hover:text-forest"
                    >
                      {leadPost.title}
                    </Link>
                  </h3>

                  <p className="mt-4 text-sm sm:text-base leading-[1.8] text-forest-dark/75">
                    {leadPost.excerpt}
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-forest/10 flex items-center justify-between">
                  <Link
                    to={`/blog/${leadPost.slug}`}
                    className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-forest border-b border-forest/60 pb-1 transition-colors hover:text-gold-dark hover:border-gold-dark"
                  >
                    <span>Read Full Article</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>

                  <span className="text-[11px] text-olive">{leadPost.tag}</span>
                </div>
              </div>
            </motion.article>
          )}

          {/* Remaining Articles Grid */}
          {remainingPosts.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {remainingPosts.map((post, idx) => (
                <motion.article
                  key={post.id}
                  {...reveal(0.05 * idx)}
                  className="group bg-white border border-forest/15 flex flex-col justify-between"
                >
                  <div>
                    <Link
                      to={`/blog/${post.slug}`}
                      className="block aspect-[16/10] w-full overflow-hidden bg-forest-dark"
                    >
                      <OptimizedImage
                        basePath={post.image.basePath}
                        alt={post.image.alt}
                        sizes="(min-width: 768px) 48vw, 100vw"
                        width={post.image.width}
                        height={post.image.height}
                        className="h-full w-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                      />
                    </Link>

                    <div className="p-7 sm:p-8">
                      <div className="flex items-center justify-between gap-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-olive">
                        <span>{post.category}</span>
                        <span className="inline-flex items-center gap-1.5 text-gold-dark">
                          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{post.readTime}</span>
                        </span>
                      </div>

                      <h3 className="mt-3 font-serif text-2xl font-medium leading-snug text-forest-dark">
                        <Link
                          to={`/blog/${post.slug}`}
                          className="transition-colors hover:text-forest"
                        >
                          {post.title}
                        </Link>
                      </h3>

                      <p className="mt-3 text-sm leading-[1.8] text-forest-dark/75">
                        {post.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="px-7 sm:px-8 pb-7 pt-4 border-t border-forest/10 flex items-center justify-between">
                    <Link
                      to={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-forest border-b border-forest/60 pb-1 transition-colors hover:text-gold-dark hover:border-gold-dark"
                    >
                      <span>Read Article</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                    <span className="text-[11px] text-olive">{post.tag}</span>
                  </div>
                </motion.article>
              ))}
            </div>
          )}
        </Container>
      </section>
    </>
  );
}
