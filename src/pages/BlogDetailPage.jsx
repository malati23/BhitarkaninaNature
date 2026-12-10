import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  MapPin,
  MessageSquare,
  Phone,
  Send,
} from 'lucide-react';
import { Button } from '@/components/common/Button';
import { Container } from '@/components/common/Container';
import { OptimizedImage } from '@/components/common/OptimizedImage';
import { SeoHead } from '@/components/seo/SeoHead';
import { BLOG_POSTS } from '@/data/blogData';
import { HOMESTAY_PROMO_DATA } from '@/data/conservationAndStayData';

export function BlogDetailPage() {
  const { slug } = useParams();
  const currentIndex = Math.max(
    0,
    BLOG_POSTS.findIndex((entry) => entry.slug === slug)
  );
  const post = BLOG_POSTS[currentIndex];
  const prevPost = currentIndex > 0 ? BLOG_POSTS[currentIndex - 1] : null;
  const nextPost = currentIndex < BLOG_POSTS.length - 1 ? BLOG_POSTS[currentIndex + 1] : null;
  const relatedPosts = BLOG_POSTS.filter((entry) => entry.slug !== post.slug).slice(0, 2);

  const [comments, setComments] = useState([]);
  const [commentForm, setCommentForm] = useState({
    name: '',
    email: '',
    website: '',
    body: '',
  });
  const [commentSubmitted, setCommentSubmitted] = useState(false);

  const handleCommentChange = (e) => {
    const { name, value } = e.target;
    setCommentForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleCommentSubmit = (e) => {
    e.preventDefault();
    if (!commentForm.name.trim() || !commentForm.body.trim()) return;
    setComments((prev) => [
      ...prev,
      {
        id: `${Date.now()}`,
        name: commentForm.name.trim(),
        website: commentForm.website.trim(),
        body: commentForm.body.trim(),
        date: 'Just now',
      },
    ]);
    setCommentForm({ name: '', email: '', website: '', body: '' });
    setCommentSubmitted(true);
  };

  return (
    <>
      <SeoHead
        title={`${post.title} | Bhitarkanika Blog`}
        description={post.excerpt}
        path={`/blog/${post.slug}`}
        image={`${post.image.basePath}-1280.jpg`}
        imageAlt={post.image.alt}
        type="article"
        publishedTime="2025-09-12"
        author={post.author || 'Bhitarkanika Nature & Wildlife'}
      />

      <article className="bg-cream text-forest-dark pt-32 pb-20 sm:pt-40 sm:pb-28">
        <Container>
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-8 text-[11px] uppercase tracking-[0.22em] text-olive"
          >
            <Link to="/" className="transition-colors hover:text-forest-dark">
              Home
            </Link>
            <span className="mx-2.5 text-gold-dark">/</span>
            <Link to="/blog" className="transition-colors hover:text-forest-dark">
              Blog
            </Link>
            <span className="mx-2.5 text-gold-dark">/</span>
            <span className="text-forest-dark font-semibold">{post.category}</span>
          </nav>

          {/* Article Header */}
          <header className="max-w-4xl">
            <div className="flex flex-wrap items-center gap-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-olive mb-4">
              <span>{post.tag}</span>
              {post.date && (
                <>
                  <span className="text-gold-dark">·</span>
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-gold-dark" aria-hidden="true" />
                    <span>{post.date}</span>
                  </span>
                </>
              )}
              <span className="text-gold-dark">·</span>
              <span className="inline-flex items-center gap-1.5 text-gold-dark">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{post.readTime}</span>
              </span>
            </div>

            <h1 className="font-serif text-display-md sm:text-display-lg font-medium leading-tight text-forest-dark">
              {post.title}
            </h1>

            <p className="mt-5 text-base sm:text-lg leading-relaxed text-forest-dark/80">
              {post.excerpt}
            </p>
          </header>

          {/* Featured Photograph */}
          <div className="mt-10 overflow-hidden bg-forest-dark border border-forest/15">
            <div className="aspect-[16/9] max-h-[560px] w-full overflow-hidden">
              <OptimizedImage
                basePath={post.image.basePath}
                alt={post.image.alt}
                sizes="100vw"
                width={post.image.width}
                height={post.image.height}
                priority
                className="h-full w-full object-cover object-center"
              />
            </div>
          </div>

          {/* Article Body + Sidebar */}
          <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-8 space-y-10">
              {post.sections.map((section) => (
                <section key={section.heading} className="space-y-4">
                  <h2 className="font-serif text-2xl sm:text-3xl font-medium text-forest-dark">
                    {section.heading}
                  </h2>

                  {section.paragraphs &&
                    section.paragraphs.map((paragraph) => (
                      <p
                        key={paragraph}
                        className="text-base leading-[1.9] text-forest-dark/85"
                      >
                        {paragraph}
                      </p>
                    ))}

                  {section.bullets && (
                    <ul className="space-y-3 border-l-2 border-gold pl-5 py-1">
                      {section.bullets.map((bullet) => (
                        <li
                          key={bullet.label}
                          className="text-base leading-[1.8] text-forest-dark/85"
                        >
                          <strong className="font-semibold text-forest-dark">
                            {bullet.label}:{' '}
                          </strong>
                          <span>{bullet.text}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}

              {/* Post Navigation */}
              <div className="pt-8 border-t border-forest/15 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {prevPost ? (
                  <Link
                    to={`/blog/${prevPost.slug}`}
                    className="group border border-forest/15 bg-white p-5 transition-colors hover:border-forest"
                  >
                    <p className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-olive">
                      <ArrowLeft className="h-3 w-3" aria-hidden="true" />
                      <span>Previous Post</span>
                    </p>
                    <p className="mt-2 font-serif text-lg font-medium text-forest-dark group-hover:text-forest line-clamp-2">
                      {prevPost.title}
                    </p>
                  </Link>
                ) : (
                  <div />
                )}

                {nextPost && (
                  <Link
                    to={`/blog/${nextPost.slug}`}
                    className="group border border-forest/15 bg-white p-5 text-left sm:text-right transition-colors hover:border-forest"
                  >
                    <p className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-olive">
                      <span>Next Post</span>
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </p>
                    <p className="mt-2 font-serif text-lg font-medium text-forest-dark group-hover:text-forest line-clamp-2">
                      {nextPost.title}
                    </p>
                  </Link>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <Button to="/blog" variant="outlineDark" size="md">
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Back to All Blog Articles</span>
                </Button>

                <a
                  href={post.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-forest border-b border-forest/60 pb-1 transition-colors hover:text-gold-dark hover:border-gold-dark"
                >
                  <span>View Source Article</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              {/* Reader Comments / Leave a Reply */}
              <div className="mt-12 border-t border-forest/15 pt-10 space-y-8">
                <div>
                  <p className="eyebrow-editorial text-olive mb-2">
                    <MessageSquare className="h-3.5 w-3.5 text-gold-dark" aria-hidden="true" />
                    <span>
                      {comments.length === 0
                        ? 'Comments · No comments yet'
                        : `Comments (${comments.length})`}
                    </span>
                  </p>
                  <h2 className="font-serif text-3xl font-medium text-forest-dark">
                    Leave a Reply
                  </h2>
                  <p className="mt-2 text-xs text-olive">
                    Your email address will not be published. Required fields are marked *
                  </p>
                </div>

                {comments.length > 0 && (
                  <div className="space-y-4">
                    {comments.map((c) => (
                      <div key={c.id} className="bg-white border border-forest/15 p-6">
                        <div className="flex items-center justify-between text-xs text-olive mb-2">
                          <span className="font-semibold text-forest-dark">{c.name}</span>
                          <span>{c.date}</span>
                        </div>
                        <p className="text-sm leading-relaxed text-forest-dark/85">{c.body}</p>
                      </div>
                    ))}
                  </div>
                )}

                {commentSubmitted && (
                  <div className="flex items-center gap-2.5 bg-forest/10 border border-forest/25 px-4 py-3 text-sm text-forest-dark">
                    <CheckCircle2 className="h-4 w-4 text-forest shrink-0" aria-hidden="true" />
                    <span>Your comment has been added to this session view.</span>
                  </div>
                )}

                <form
                  onSubmit={handleCommentSubmit}
                  className="bg-white border border-forest/15 p-6 sm:p-8 space-y-5"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label
                        htmlFor="comment-name"
                        className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-olive mb-2"
                      >
                        Name *
                      </label>
                      <input
                        id="comment-name"
                        name="name"
                        type="text"
                        required
                        value={commentForm.name}
                        onChange={handleCommentChange}
                        className="w-full border border-forest/20 bg-cream-50 px-3.5 py-2.5 text-sm text-forest-dark focus:border-forest focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="comment-email"
                        className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-olive mb-2"
                      >
                        Email *
                      </label>
                      <input
                        id="comment-email"
                        name="email"
                        type="email"
                        required
                        value={commentForm.email}
                        onChange={handleCommentChange}
                        className="w-full border border-forest/20 bg-cream-50 px-3.5 py-2.5 text-sm text-forest-dark focus:border-forest focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="comment-website"
                        className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-olive mb-2"
                      >
                        Website
                      </label>
                      <input
                        id="comment-website"
                        name="website"
                        type="url"
                        value={commentForm.website}
                        onChange={handleCommentChange}
                        className="w-full border border-forest/20 bg-cream-50 px-3.5 py-2.5 text-sm text-forest-dark focus:border-forest focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="comment-body"
                      className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-olive mb-2"
                    >
                      Comment *
                    </label>
                    <textarea
                      id="comment-body"
                      name="body"
                      rows={4}
                      required
                      value={commentForm.body}
                      onChange={handleCommentChange}
                      placeholder="Share your Bhitarkanika safari questions or travel notes..."
                      className="w-full border border-forest/20 bg-cream-50 px-3.5 py-2.5 text-sm text-forest-dark focus:border-forest focus:outline-none"
                    />
                  </div>

                  <Button type="submit" variant="forest" size="md">
                    <Send className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Post Comment</span>
                  </Button>
                </form>
              </div>
            </div>

            {/* Sidebar: Key Takeaways + Verified Homestay Reference */}
            <aside className="lg:col-span-4 space-y-6">
              <div className="bg-white border border-forest/15 p-7">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-olive mb-4">
                  Article Highlights
                </p>
                <ul className="space-y-3 text-sm leading-relaxed text-forest-dark/85">
                  {post.highlights.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 bg-gold-dark shrink-0" aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-forest text-white p-7 space-y-4">
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-light">
                  Featured Stay Reference
                </p>
                <h3 className="font-serif text-2xl font-medium">
                  Bhitarkanika Mangroves Home Stay
                </h3>
                <p className="text-xs leading-relaxed text-cream/85 flex items-start gap-2">
                  <MapPin className="h-4 w-4 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Bankual, Dangamala, Rajnagar, Kendrapara, Odisha - 754248, India</span>
                </p>
                <p className="text-xs text-cream/90 flex items-center gap-2">
                  <Phone className="h-3.5 w-3.5 text-gold shrink-0" aria-hidden="true" />
                  <a href="tel:+917749900728" className="hover:text-gold-light">
                    +91-7749900728
                  </a>
                </p>
                <div className="pt-2">
                  <a
                    href={HOMESTAY_PROMO_DATA.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-gold px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-forest-dark transition-colors hover:bg-gold-light"
                  >
                    <span>Visit Homestay Site</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </aside>
          </div>

          {/* Related Articles */}
          <div className="mt-20 border-t border-forest/15 pt-14">
            <h2 className="font-serif text-3xl font-medium text-forest-dark mb-8">
              More From Bhitarkanika Journal
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {relatedPosts.map((item) => (
                <Link
                  key={item.id}
                  to={`/blog/${item.slug}`}
                  className="group bg-white border border-forest/15 p-6 flex flex-col justify-between transition-colors hover:border-forest"
                >
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-olive">
                      {item.category} · {item.readTime}
                    </p>
                    <h3 className="mt-2 font-serif text-xl font-medium text-forest-dark group-hover:text-forest">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-4 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
                    Read Article →
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </Container>
      </article>
    </>
  );
}
