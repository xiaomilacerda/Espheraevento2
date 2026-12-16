import type { MetadataRoute } from 'next';
import { INDEX_ENABLED, SITE_URL } from '@/lib/siteConfig';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      // Crawlers must read the page's noindex meta while this is a preview.
      // Blocking all crawling here would hide noindex from search engines.
      allow: '/',
    },
    ...(INDEX_ENABLED ? { sitemap: SITE_URL + '/sitemap.xml' } : {}),
  };
}
