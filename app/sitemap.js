import { SITE_URL } from '@/lib/landing';
import { INDEXED_PATHS } from '@/lib/public-paths';

export default function sitemap() {
  return INDEXED_PATHS.map((path) => ({ url: `${SITE_URL}${path}` }));
}
