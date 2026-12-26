/**
 * Client share links: a valid link opens its own brief without a login.
 * Anything else opens nothing.
 */
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { NextRequest } from 'next/server';

const DAY = 86_400_000;
const LIVE = 'L'.repeat(32), EXPIRED = 'E'.repeat(32), REVOKED = 'R'.repeat(32), MADE_UP = 'M'.repeat(32);
const links = [
  { token: LIVE,    brief_id: 'brief-a', expires_at: Date.now() + DAY, revoked_at: null },
  { token: EXPIRED, brief_id: 'brief-a', expires_at: Date.now() - DAY, revoked_at: null },
  { token: REVOKED, brief_id: 'brief-a', expires_at: Date.now() + DAY, revoked_at: Date.now() },
];
const briefs: Record<string, any> = {
  'brief-a': { brand: 'Brand A', category: 'Snacks', objective: 'Launch', audience_labels: null, user_id: 'secret-user' },
  'brief-b': { brand: 'Brand B', category: 'Soap', objective: 'Refresh', audience_labels: null },
};

// Small stand-in for the three tables. It applies the expiry and revoke
// conditions only when the SQL asks for them, so dropping one fails a test.
const query = vi.fn(async (sql: string, [key]: string[]) => {
  if (sql.startsWith('UPDATE')) return { rows: [] };
  if (sql.includes('FROM share_links')) {
    return { rows: links.filter((l) =>
      l.token === key
      && (!/revoked_at IS NULL/.test(sql) || l.revoked_at === null)
      && (!/expires_at > NOW\(\)/.test(sql) || l.expires_at > Date.now())) };
  }
  if (sql.includes('FROM briefs')) return { rows: briefs[key] ? [briefs[key]] : [] };
  if (sql.includes('FROM analyses')) return { rows: [{ results_json: { charts: [{ title: `Card for ${key}` }] } }] };
  throw new Error(`unexpected query: ${sql}`);
});
vi.mock('@/lib/db/client', () => ({ db: { query: (...a: any[]) => (query as any)(...a) } }));
vi.mock('@/lib/audit', () => ({ audit: vi.fn(async () => {}) }));

import { loadSharedReport } from '@/lib/share';
import { middleware } from '@/middleware';

beforeEach(() => { query.mockClear(); });

describe('share links', () => {
  it('opens for a signed-out client', async () => {
    const res = await middleware(new NextRequest(`https://example.com/share/${LIVE}`));
    expect(res.headers.get('location')).toBeNull();
    expect(res.status).toBe(200);
  });

  it('shows only the brief the link was made for', async () => {
    const report = await loadSharedReport(LIVE);
    expect(report).toEqual({
      brief: { brand: 'Brand A', category: 'Snacks', objective: 'Launch' },
      results: { charts: [{ title: 'Card for brief-a' }] },
    });
    expect(JSON.stringify(query.mock.calls)).not.toContain('brief-b');
  });

  it.each([['expired', EXPIRED], ['revoked', REVOKED], ['made-up', MADE_UP]])('opens nothing for a %s link', async (_name, token) => {
    expect(await loadSharedReport(token)).toBeNull();
    expect(query).toHaveBeenCalledTimes(1); // never reaches a brief
  });

  it('refuses malformed tokens without touching the database', async () => {
    for (const t of ['', 'short', `${LIVE}'`, `${LIVE}x`, '%25']) expect(await loadSharedReport(t)).toBeNull();
    expect(query).not.toHaveBeenCalled();
  });
});
