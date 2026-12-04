function normalizeSiteUrl(rawUrl) {
  if (!rawUrl || typeof rawUrl !== 'string') return '';
  const trimmed = rawUrl.trim().replace(/\/+$/, '');
  if (!trimmed) return '';

  try {
    const parsed = new URL(trimmed);
    const isHttp = parsed.protocol === 'http:' || parsed.protocol === 'https:';
    const isLocalHost =
      parsed.hostname === 'localhost' ||
      parsed.hostname === '127.0.0.1' ||
      parsed.hostname === '0.0.0.0' ||
      parsed.hostname.endsWith('.local');

    if (!isHttp || isLocalHost) return '';
    return parsed.origin;
  } catch {
    return '';
  }
}

export const SEO_CONFIG = {
  siteName: 'Bhitarkanika Nature & Wildlife',
  region: 'Kendrapara District, Odisha, India',
  siteUrl: normalizeSiteUrl(import.meta.env.VITE_SITE_URL),
  defaultImagePath: '/images/optimized/hero-i-love-bhitarkanika-1280.jpg',
};

export function hasProductionDomain() {
  return Boolean(SEO_CONFIG.siteUrl);
}

export function buildCanonicalUrl(path = '/') {
  if (!SEO_CONFIG.siteUrl) return '';
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return `${SEO_CONFIG.siteUrl}${normalizedPath}`;
}

export function buildAssetUrl(assetPath) {
  if (!assetPath) return '';
  if (assetPath.startsWith('http://') || assetPath.startsWith('https://')) {
    return assetPath;
  }
  const normalizedPath = assetPath.startsWith('/') ? assetPath : `/${assetPath}`;
  return SEO_CONFIG.siteUrl ? `${SEO_CONFIG.siteUrl}${normalizedPath}` : normalizedPath;
}
