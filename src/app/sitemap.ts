import type { MetadataRoute } from 'next';
import { INDEX_ENABLED, SITE_URL } from '@/lib/siteConfig';
import { EXPERIENCE_SLUGS } from '@/lib/experiences';

export default function sitemap(): MetadataRoute.Sitemap {
  if (!INDEX_ENABLED) return [];
  const slugs = ['', ...EXPERIENCE_SLUGS, 'galeria', 'agendar-visita'];
  return slugs.map((slug) => ({
    url: SITE_URL + (slug ? '/' + slug : '/'),
    changeFrequency: 'monthly' as const,
    priority: slug === '' ? 1 : slug === 'agendar-visita' ? 0.7 : 0.8,
  }));
}
