/**
 * Every route that reads a whole analysis must be scoped to the signed-in
 * user. Guards against the "relaxed ownership" queries that let any account
 * export another account's analysis.
 */
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { NextRequest } from 'next/server';

const query = vi.fn();
vi.mock('@/lib/db/client', () => ({ db: { query: (...a: unknown[]) => query(...a) }, getPool: vi.fn() }));
vi.mock('@/lib/auth/server', () => ({ getSession: async () => ({ userId: 'user-b', email: 'b@example.test' }) }));

const post = (body: object) =>
  new NextRequest('http://localhost/x', { method: 'POST', body: JSON.stringify(body) });

function expectOwnerScoped() {
  const [sql, params] = query.mock.calls[0] as [string, unknown[]];
  expect(sql).toMatch(/user_id = \$2 OR (a\.)?user_id IS NULL/);
  expect(params).toEqual(['analysis-of-a', 'user-b']);
}

beforeEach(() => {
  query.mockReset();
  query.mockResolvedValue({ rows: [] }); // what the database returns for someone else's row
});

// Route modules are heavy to import on first load.
describe('analysis access is owner-scoped', { timeout: 30000 }, () => {
  it('Excel export', async () => {
    const { GET } = await import('@/app/api/analyses/[id]/export/route');
    const res = await GET(new NextRequest('http://localhost/x'), { params: Promise.resolve({ id: 'analysis-of-a' }) });
    expect(res.status).toBe(404);
    expectOwnerScoped();
  });

  it('PDF export (POST)', async () => {
    const { POST } = await import('@/app/api/insights/export-pdf/route');
    const res = await POST(post({ analysisId: 'analysis-of-a' }));
    expect(res.status).toBe(404);
    expectOwnerScoped();
  });

  it('PDF export (GET)', async () => {
    const { GET } = await import('@/app/api/insights/export-pdf/route');
    const res = await GET(new NextRequest('http://localhost/x?id=analysis-of-a'));
    expect(res.status).toBe(404);
    expectOwnerScoped();
  });

  it('Copilot', async () => {
    const { POST } = await import('@/app/api/copilot/route');
    const res = await POST(post({ analysisId: 'analysis-of-a', question: 'what is in here?' }));
    expect(res.status).toBe(404);
    expectOwnerScoped();
  });

  it('Deck generation', async () => {
    vi.stubEnv('NODE_ENV', 'production'); // no demo-data fallback
    const { POST } = await import('@/app/api/presentations/generate/route');
    const { PRESENTATION_TEMPLATES } = await import('@/lib/templates/definitions');
    const first = Object.values(PRESENTATION_TEMPLATES)[0];
    const res = await POST(post({ templateId: first.id, analysisId: 'analysis-of-a' }));
    expect(res.status).toBe(404);
    expectOwnerScoped();
    vi.unstubAllEnvs();
  });
});
