import { SITE_URL } from '@/lib/landing';

// Sign-in and share pages are not listed here on purpose: they carry a
// noindex header (next.config.mjs), which crawlers can only see if they
// are allowed to fetch the page.
export default function robots() {
  return {
    rules: { userAgent: '*', allow: '/', disallow: '/api/' },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
