/**
 * A session is only issued for a matching password. An email address alone
 * must never sign anyone in.
 */
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { NextRequest } from 'next/server';
import { hashPassword } from '@/lib/auth/password';

const query = vi.fn();
const probe = vi.fn();
vi.mock('@/lib/db/client', () => ({
  db: { query: (...a: unknown[]) => query(...a) },
  getPool: () => ({ query: (...a: unknown[]) => probe(...a) }),
}));

import { POST } from '@/app/api/auth/login/route';

let n = 0; // a fresh IP per call keeps the rate limiter out of the way
const login = (body: object) =>
  POST(new NextRequest('http://localhost/api/auth/login', {
    method: 'POST',
    headers: { 'x-forwarded-for': `10.0.0.${++n}` },
    body: JSON.stringify(body),
  }));
const account = (email: string, password_hash: string | null) =>
  query.mockResolvedValue({ rows: [{ id: 'u1', email, name: 'A', image: null, password_hash }] });

beforeEach(() => {
  query.mockReset().mockResolvedValue({ rows: [] });
  probe.mockReset().mockResolvedValue({ rows: [] });
});

describe('email and password login', () => {
  it('refuses an account that has no password, with or without one typed', async () => {
    for (const password of ['', 'anything']) {
      account('google-user@agency.test', null);
      const res = await login({ email: 'google-user@agency.test', password });
      expect(res.status).toBe(401);
      expect(res.headers.get('set-cookie')).toBeNull();
    }
  });

  it('refuses unknown emails, including the old demo domains, and creates nobody', async () => {
    for (const email of ['new@agency.test', 'someone@fluo.ai', 'someone@wunderman.com']) {
      const res = await login({ email, password: 'anything' });
      expect(res.status).toBe(401);
      expect(res.headers.get('set-cookie')).toBeNull();
    }
    for (const [sql] of query.mock.calls) expect(sql).toMatch(/^SELECT/);
  });

  it('signs in with the right password only', async () => {
    account('a@agency.test', await hashPassword('correct-horse'));
    expect((await login({ email: 'a@agency.test', password: 'wrong' })).status).toBe(401);
    const res = await login({ email: 'a@agency.test', password: 'correct-horse' });
    expect(res.status).toBe(200);
    expect(res.headers.get('set-cookie')).toContain('prism_session=');
  });

  it('reports an outage as an outage', async () => {
    probe.mockRejectedValue(new Error('down'));
    expect((await login({ email: 'a@agency.test', password: 'x' })).status).toBe(503);
  });
});
