/**
 * Search visibility: crawler files must be reachable without signing in,
 * the app itself must stay gated, and the machine-readable copy must match
 * the page.
 */
import { describe, it, expect } from 'vitest';
import { existsSync } from 'fs';
import { NextRequest } from 'next/server';
import { middleware } from '@/middleware';
import nextConfig from '@/next.config.mjs';
import robots from '@/app/robots';
import sitemap from '@/app/sitemap';
import { GUIDES } from '@/lib/guides';
import { INDEXED_PATHS } from '@/lib/public-paths';
import { FAQ, SEO_DESCRIPTION, SEO_TITLE, SHARE_IMAGE, SITE_URL, llmsTxt, structuredData } from '@/lib/landing';

const visit = (path: string) => middleware(new NextRequest(`https://example.com${path}`));

describe('crawler access', () => {
  it('serves crawler files, public pages and the share image without a session', async () => {
    for (const path of ['/robots.txt', '/sitemap.xml', '/llms.txt', ...INDEXED_PATHS, SHARE_IMAGE.url]) {
      const res = await visit(path);
      expect(res.headers.get('location')).toBe(null);
      expect(res.status).toBe(200);
    }
  });

  it('still sends signed-out visitors to sign-in for the app', async () => {
    for (const path of ['/dashboard', '/insights', '/robots.txt/x', '/admin/users', '/guides/made-up', '/share/a/b']) {
      const res = await visit(path);
      expect(res.headers.get('location')).toContain('/login?next=');
    }
    expect((await visit('/api/briefs')).status).toBe(401);
  });

  it('lists only public pages in the sitemap and points robots at it', async () => {
    const urls = sitemap().map((e) => e.url);
    expect(urls).toEqual(INDEXED_PATHS.map((p) => `${SITE_URL}${p}`));
    expect(urls).toHaveLength(2 + GUIDES.length);
    expect(robots().sitemap).toBe(`${SITE_URL}/sitemap.xml`);
  });

  it('keeps forms and shared reports out of search, but not the landing page', async () => {
    const rules: any[] = await nextConfig.headers!();
    const noindexed = rules
      .filter((r) => r.headers.some((h: any) => h.key === 'X-Robots-Tag'))
      .map((r) => r.source);
    expect(noindexed).toEqual(['/login', '/signup', '/forgot-password', '/reset-password', '/share/:path*']);
  });
});

describe('machine-readable copy', () => {
  it('repeats the on-page FAQ word for word', () => {
    const faq: any = structuredData()['@graph'].find((n: any) => n['@type'] === 'FAQPage');
    expect(faq.mainEntity.map((m: any) => [m.name, m.acceptedAnswer.text])).toEqual(FAQ.map((f) => [f.q, f.a]));
    for (const f of FAQ) expect(llmsTxt()).toContain(f.a);
  });

  it('keeps guides free of live-data claims and lists them for AI tools', () => {
    for (const g of GUIDES) {
      expect(JSON.stringify(g).replace('not on a live feed', '')).not.toMatch(/live data|real[- ]time|live feed/i);
      expect(g.description.length).toBeLessThan(161);
      expect(llmsTxt()).toContain(g.title);
    }
  });

  it('makes no rating, review or price claims', () => {
    expect(JSON.stringify(structuredData())).not.toMatch(/aggregateRating|"review"|"offers"|"price"/i);
  });

  it('fits a search result and has its share image', () => {
    expect(SEO_TITLE.length).toBeLessThan(66);
    expect(SEO_DESCRIPTION.length).toBeLessThan(161);
    expect(existsSync(`public${SHARE_IMAGE.url}`)).toBe(true);
  });
});
