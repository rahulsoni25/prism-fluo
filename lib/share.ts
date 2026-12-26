/**
 * lib/share.ts
 * Resolves a client share link. The token is the only credential, so this is
 * the one place that decides what a link may show: the single brief it was
 * created for, and nothing once it is expired or revoked.
 */
import { db } from '@/lib/db/client';
import { audit } from '@/lib/audit';
import { relabelAnalysisCharts } from '@/lib/insights/relabel';

const TOKEN = /^[A-Za-z0-9_-]{32}$/; // 24 random bytes, base64url

export interface SharedReport {
  brief:   { brand: string | null; category: string | null; objective: string | null };
  results: any | null;
}

export async function loadSharedReport(
  token: string,
  visitor: { ip?: string | null; userAgent?: string | null } = {},
): Promise<SharedReport | null> {
  if (!TOKEN.test(token)) return null;

  const link = (await db.query(
    `SELECT brief_id FROM share_links
      WHERE token = $1
        AND revoked_at IS NULL
        AND (expires_at IS NULL OR expires_at > NOW())`,
    [token],
  )).rows[0];
  if (!link) return null;

  const brief = (await db.query(
    'SELECT brand, category, objective, audience_labels FROM briefs WHERE id = $1',
    [link.brief_id],
  )).rows[0];
  if (!brief) return null;

  const analysis = (await db.query(
    'SELECT results_json FROM analyses WHERE brief_id = $1 ORDER BY created_at DESC LIMIT 1',
    [link.brief_id],
  )).rows[0];

  let results = analysis?.results_json ?? null;
  if (results && brief.audience_labels && Object.keys(brief.audience_labels).length > 0) {
    try { results = relabelAnalysisCharts(results, brief.audience_labels); } catch { /* keep original labels */ }
  }

  // Best effort: a failed counter must not hide the report.
  await Promise.allSettled([
    db.query('UPDATE share_links SET view_count = view_count + 1, last_viewed = NOW() WHERE token = $1', [token]),
    audit({ kind: 'share.view', targetType: 'brief', targetId: String(link.brief_id), ...visitor }),
  ]);

  return { brief: { brand: brief.brand, category: brief.category, objective: brief.objective }, results };
}
