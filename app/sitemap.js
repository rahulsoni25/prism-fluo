import { INDEXED_PATHS, SITE_URL } from '@/lib/landing';

export default function sitemap() {
  return INDEXED_PATHS.map((path) => ({ url: `${SITE_URL}${path}` }));
}
