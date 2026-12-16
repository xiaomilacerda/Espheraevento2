/**
 * SEO release gate. Never index a temporary Vercel URL or publish canonicals
 * pointing to a domain that has not been attached and verified in Vercel.
 *
 * To launch: attach/verify eventos.espheraglamping.com.br in Vercel, validate
 * HTTPS and pages, and then configure BOTH environment variables in Production:
 *   NEXT_PUBLIC_SITE_URL=https://eventos.espheraglamping.com.br
 *   NEXT_PUBLIC_ENABLE_INDEXING=true
 * Redeploy production and verify canonical, robots.txt, sitemap and Search Console.
 */
const productionOrigin = 'https://eventos.espheraglamping.com.br';
const previewOrigin = 'https://espheraglamping.vercel.app';
const configuredOrigin = (process.env.NEXT_PUBLIC_SITE_URL || '').trim().replace(/\/$/, '');
const isApprovedOrigin = configuredOrigin === productionOrigin;
const explicitlyEnabled = process.env.NEXT_PUBLIC_ENABLE_INDEXING === 'true';

export const INDEX_ENABLED = isApprovedOrigin && explicitlyEnabled;
export const SITE_URL = INDEX_ENABLED ? productionOrigin : previewOrigin;
