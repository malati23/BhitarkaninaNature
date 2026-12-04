import fs from 'node:fs/promises';
import path from 'node:path';
import { BLOG_POSTS } from '../src/data/blogData.js';

const PUBLIC_DIR = path.resolve('public');
const ROBOTS_PATH = path.join(PUBLIC_DIR, 'robots.txt');
const SITEMAP_PATH = path.join(PUBLIC_DIR, 'sitemap.xml');

const STATIC_ROUTES = [
  { path: '/', changefreq: 'weekly', priority: '1.0' },
  { path: '/about', changefreq: 'monthly', priority: '0.9' },
  { path: '/discover', changefreq: 'monthly', priority: '0.8' },
  { path: '/wildlife', changefreq: 'monthly', priority: '0.8' },
  { path: '/experiences', changefreq: 'monthly', priority: '0.8' },
  { path: '/gallery', changefreq: 'monthly', priority: '0.8' },
  { path: '/blog', changefreq: 'weekly', priority: '0.8' },
  { path: '/travel-guide', changefreq: 'monthly', priority: '0.9' },
  { path: '/homestay', changefreq: 'weekly', priority: '0.8' },
  { path: '/contact', changefreq: 'yearly', priority: '0.7' },
];

async function readEnvSiteUrl() {
  if (process.env.VITE_SITE_URL) {
    return process.env.VITE_SITE_URL;
  }

  for (const envFile of ['.env.production', '.env.local', '.env']) {
    try {
      const content = await fs.readFile(path.resolve(envFile), 'utf8');
      for (const line of content.split(/\r?\n/)) {
        const match = line.match(/^\s*VITE_SITE_URL\s*=\s*(.+?)\s*$/);
        if (match) {
          return match[1].replace(/^['"]|['"]$/g, '');
        }
      }
    } catch {
      // Ignore missing env files
    }
  }
  return '';
}

function normalizeProductionDomain(rawUrl) {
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

async function main() {
  await fs.mkdir(PUBLIC_DIR, { recursive: true });

  const rawUrl = await readEnvSiteUrl();
  const siteUrl = normalizeProductionDomain(rawUrl);

  if (!siteUrl) {
    const robotsTxt = 'User-agent: *\nAllow: /\n';
    await fs.writeFile(ROBOTS_PATH, robotsTxt, 'utf8');

    try {
      await fs.unlink(SITEMAP_PATH);
    } catch (err) {
      if (err.code !== 'ENOENT') throw err;
    }

    console.log(
      'VITE_SITE_URL not configured: generated robots.txt without Sitemap URL and omitted sitemap.xml.'
    );
    return;
  }

  const today = new Date().toISOString().slice(0, 10);
  const robotsTxt = `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`;
  await fs.writeFile(ROBOTS_PATH, robotsTxt, 'utf8');

  const allEntries = [
    ...STATIC_ROUTES,
    ...BLOG_POSTS.map((post) => ({
      path: `/blog/${post.slug}`,
      changefreq: 'monthly',
      priority: '0.7',
    })),
  ];

  const urlNodes = allEntries
    .map(
      (entry) => `  <url>
    <loc>${siteUrl}${entry.path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`
    )
    .join('\n');

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlNodes}
</urlset>
`;

  await fs.writeFile(SITEMAP_PATH, sitemapXml, 'utf8');
  console.log(`Generated robots.txt and sitemap.xml for ${siteUrl} (${allEntries.length} URLs).`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
