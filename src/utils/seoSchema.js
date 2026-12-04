import { SEO_CONFIG } from '@/config/seoConfig';

/**
 * Builds schema.org JSON-LD graph for a route.
 * Absolute URLs and BreadcrumbList items are included only when a valid
 * production domain (VITE_SITE_URL) is configured.
 */
export function buildSeoStructuredData({
  title,
  description,
  canonicalUrl = '',
  imageUrl = '',
  path = '/',
  type = 'website',
  publishedTime,
  author,
}) {
  const siteNode = {
    '@type': 'WebSite',
    name: SEO_CONFIG.siteName,
    inLanguage: 'en-IN',
  };

  if (SEO_CONFIG.siteUrl) {
    siteNode['@id'] = `${SEO_CONFIG.siteUrl}/#website`;
    siteNode.url = SEO_CONFIG.siteUrl;
  }

  const graph = [siteNode];

  if (type === 'article') {
    const articleNode = {
      '@type': 'BlogPosting',
      headline: title,
      description,
      datePublished: publishedTime || '2025-09-12',
      author: {
        '@type': 'Person',
        name: author || SEO_CONFIG.siteName,
      },
      publisher: {
        '@type': 'Organization',
        name: SEO_CONFIG.siteName,
      },
    };

    if (canonicalUrl) {
      articleNode.url = canonicalUrl;
      articleNode.mainEntityOfPage = canonicalUrl;
    }
    if (imageUrl && imageUrl.startsWith('http')) {
      articleNode.image = [imageUrl];
    }
    if (SEO_CONFIG.siteUrl) {
      articleNode.publisher.logo = {
        '@type': 'ImageObject',
        url: `${SEO_CONFIG.siteUrl}/images/logo.png`,
      };
    }

    graph.push(articleNode);
  } else {
    const destinationNode = {
      '@type': 'TouristDestination',
      name: 'Bhitarkanika National Park & Wildlife Sanctuary',
      description,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Rajnagar, Kendrapara',
        addressRegion: 'Odisha',
        addressCountry: 'IN',
      },
      touristType: ['Nature Tourism', 'Wildlife Observation', 'Eco-Tourism', 'Birdwatching'],
    };

    if (canonicalUrl) {
      destinationNode.url = canonicalUrl;
    }
    if (imageUrl && imageUrl.startsWith('http')) {
      destinationNode.image = imageUrl;
    }

    graph.push(destinationNode);
  }

  if (SEO_CONFIG.siteUrl) {
    const segments = path.split('/').filter(Boolean);
    const breadcrumbItems = [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: `${SEO_CONFIG.siteUrl}/`,
      },
      ...segments.map((segment, idx) => ({
        '@type': 'ListItem',
        position: idx + 2,
        name: segment.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
        item: `${SEO_CONFIG.siteUrl}/${segments.slice(0, idx + 1).join('/')}`,
      })),
    ];

    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbItems,
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}
