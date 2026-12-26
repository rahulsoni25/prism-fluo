import { GUIDES } from './guides';

export const guidePath = (slug) => `/guides/${slug}`;

// Pages anyone can open and search engines should index. The middleware, the
// sitemap and the status banner all read this list.
export const INDEXED_PATHS = ['/', '/privacy', ...GUIDES.map((g) => guidePath(g.slug))];
