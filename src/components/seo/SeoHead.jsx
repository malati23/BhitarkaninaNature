import { useEffect } from 'react';
import {
  SEO_CONFIG,
  buildAssetUrl,
  buildCanonicalUrl,
  hasProductionDomain,
} from '@/config/seoConfig';
import { buildSeoStructuredData } from '@/utils/seoSchema';

function upsertMeta(attribute, key, content) {
  if (!content) return;
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

function removeMeta(attribute, key) {
  const element = document.head.querySelector(`meta[${attribute}="${key}"]`);
  if (element) {
    element.remove();
  }
}

function upsertCanonical(href) {
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!href) {
    if (link) link.remove();
    return;
  }
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function upsertStructuredData(data) {
  const scriptId = 'bhitarkanika-jsonld';
  let script = document.getElementById(scriptId);
  if (!script) {
    script = document.createElement('script');
    script.id = scriptId;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(data);
}

/**
 * Reusable SEO component managing page title, meta description, keywords,
 * robots, Open Graph, Twitter cards, JSON-LD structured data, and (when
 * VITE_SITE_URL is configured) canonical and og:url tags.
 */
export function SeoHead({
  title,
  description,
  path = '/',
  keywords,
  image = SEO_CONFIG.defaultImagePath,
  imageAlt = 'Bhitarkanika National Park mangrove forest and tidal waterways in Odisha',
  type = 'website',
  robots = 'index, follow',
  publishedTime,
  author,
  structuredData,
}) {
  useEffect(() => {
    const canonicalUrl = buildCanonicalUrl(path);
    const imageUrl = buildAssetUrl(image);

    document.title = title;
    upsertMeta('name', 'description', description);
    upsertMeta('name', 'robots', robots);
    if (keywords) upsertMeta('name', 'keywords', keywords);

    upsertCanonical(canonicalUrl);

    upsertMeta('property', 'og:site_name', SEO_CONFIG.siteName);
    upsertMeta('property', 'og:locale', 'en_IN');
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:type', type);
    upsertMeta('property', 'og:image', imageUrl);
    upsertMeta('property', 'og:image:alt', imageAlt);

    if (hasProductionDomain() && canonicalUrl) {
      upsertMeta('property', 'og:url', canonicalUrl);
    } else {
      removeMeta('property', 'og:url');
    }

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', imageUrl);

    upsertStructuredData(
      structuredData ||
        buildSeoStructuredData({
          title,
          description,
          canonicalUrl,
          imageUrl,
          path,
          type,
          publishedTime,
          author,
        })
    );
  }, [title, description, path, keywords, image, imageAlt, type, robots, publishedTime, author, structuredData]);

  return null;
}
