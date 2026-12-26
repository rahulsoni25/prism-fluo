/**
 * /share/[token] — public, no-login viewer of a brief's insight report.
 *
 * Intentionally minimal: the strategist creates the link, sends it to the
 * client, the client opens it on phone/laptop and sees the headline,
 * audience snapshot, and the insight cards. No login wall, no
 * navbar, no editor controls. Watermarked footer signals provenance.
 *
 * This is a Server Component — it fetches the data on the server so the
 * HTML is fully populated before hydration (good for sharing, good for OG
 * unfurls if a client re-shares the link in WhatsApp/Slack).
 */

import { cache } from 'react';
import Link from 'next/link';
import { headers } from 'next/headers';
import { notFound } from 'next/navigation';
import { reqMeta } from '@/lib/audit';
import { loadSharedReport } from '@/lib/share';
import styles from './share.module.css';

export const dynamic = 'force-dynamic';

// Metadata and page render share one lookup, so one visit counts once.
const load = cache(async (token) => loadSharedReport(token, reqMeta({ headers: await headers() })));

const NOINDEX = { index: false, follow: false }; // share links should not be indexed

export async function generateMetadata({ params }) {
  const data = await load((await params).token);
  if (!data) return { title: 'Link not available', robots: NOINDEX };
  const title = `${data.brief.brand || 'Strategic Brief'} — ${data.brief.objective || 'Insight Report'}`;
  const description = 'Insight report made with PRISM.';
  return { title, description, robots: NOINDEX, openGraph: { title, description } };
}

export default async function SharedReportPage({ params }) {
  const data = await load((await params).token);
  if (!data) notFound();

  const { brief } = data;
  const results  = data.results ?? {};
  const headline = results?.overview?.headline   || `${brief.brand} — Strategic Insight`;
  const audSnap  = results?.overview?.audienceSnapshot;
  const charts   = Array.isArray(results?.charts) ? results.charts : [];

  return (
    <div className={styles.page}>
      <header className={styles.topBar}>
        <div className={styles.brand}>
          <div className={styles.brandIcon}>P</div>
          <span className={styles.brandText}>PRISM</span>
        </div>
        <div className={styles.badge}>Insight report</div>
      </header>

      <main className={styles.main}>
        <div className={styles.meta}>
          <span className={styles.briefBrand}>{brief.brand}</span>
          {brief.category && <span className={styles.dot}>·</span>}
          {brief.category && <span>{brief.category}</span>}
          {brief.objective && <span className={styles.dot}>·</span>}
          {brief.objective && <span>{brief.objective}</span>}
        </div>

        <h1 className={styles.headline}>{headline}</h1>

        {audSnap && (
          <section className={styles.snapshot}>
            <div className={styles.snapshotLabel}>AUDIENCE SNAPSHOT</div>
            <p>{audSnap}</p>
          </section>
        )}

        <section className={styles.cards}>
          {charts.length === 0 && (
            <div className={styles.emptyState}>
              No published insights yet.
            </div>
          )}
          {charts.map((card, i) => (
            <article key={i} className={styles.card}>
              {card.title && <h2 className={styles.cardTitle}>{card.title}</h2>}
              {card.obs && <p className={styles.cardObs}>{card.obs}</p>}
              {card.stat && (
                <div className={styles.cardStat}>
                  <span className={styles.statLabel}>KEY STAT</span>
                  <span className={styles.statValue}>{card.stat}</span>
                </div>
              )}
              {card.rec && (
                <div className={styles.cardRec}>
                  <span className={styles.recLabel}>RECOMMENDATION</span>
                  <p>{card.rec}</p>
                </div>
              )}
            </article>
          ))}
        </section>
      </main>

      <footer className={styles.footer}>
        <div>
          Made with <strong>PRISM</strong> by Fluo Digital.
        </div>
        <Link href="/" className={styles.ctaLink}>Learn more →</Link>
      </footer>
    </div>
  );
}
