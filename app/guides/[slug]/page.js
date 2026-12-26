import Link from 'next/link';
import { notFound } from 'next/navigation';
import { GUIDES } from '@/lib/guides';
import { guidePath } from '@/lib/public-paths';
import { SHARE_IMAGE, guideStructuredData, jsonLd } from '@/lib/landing';
import styles from './guide.module.css';

export const dynamicParams = false;
export const generateStaticParams = () => GUIDES.map(({ slug }) => ({ slug }));

const find = async (params) => {
  const { slug } = await params;
  return GUIDES.find((g) => g.slug === slug);
};

export async function generateMetadata({ params }) {
  const guide = await find(params);
  if (!guide) return {};
  const { title, description, slug } = guide;
  return {
    title,
    description,
    alternates: { canonical: guidePath(slug) },
    openGraph: { type: 'article', locale: 'en_IN', title, description, siteName: 'PRISM', url: guidePath(slug), images: [SHARE_IMAGE] },
    twitter: { card: 'summary_large_image', title, description, images: [SHARE_IMAGE] },
  };
}

export default async function Guide({ params }) {
  const guide = await find(params);
  if (!guide) notFound();
  return (
    <main className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(guideStructuredData(guide)) }} />
      <p><Link href="/">&larr; PRISM</Link></p>
      <article>
        <h1>{guide.title}</h1>
        <p className={styles.by}>By Fluo Digital, the team behind PRISM</p>
        <p className={styles.answer}>{guide.answer}</p>
        {guide.sections.map((s) => (
          <section key={s.h}>
            <h2>{s.h}</h2>
            {s.p?.map((t) => <p key={t}>{t}</p>)}
            {s.ordered && <ol>{s.ordered.map((t) => <li key={t}>{t}</li>)}</ol>}
            {s.list && <ul>{s.list.map((t) => <li key={t}>{t}</li>)}</ul>}
            {s.table && (
              <div className={styles.tableWrap}>
                <table>
                  <thead><tr>{s.table.head.map((t) => <th key={t} scope="col">{t}</th>)}</tr></thead>
                  <tbody>
                    {s.table.rows.map(([first, ...rest]) => (
                      <tr key={first}><th scope="row">{first}</th>{rest.map((t) => <td key={t}>{t}</td>)}</tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            {s.after && <p>{s.after}</p>}
          </section>
        ))}
      </article>
      <p className={styles.cta}><Link href="/#pilot">Book a PRISM pilot on your own brief</Link></p>
      <nav aria-label="More guides">
        <h2>More guides</h2>
        <ul>
          {GUIDES.filter((g) => g.slug !== guide.slug).map((g) => (
            <li key={g.slug}><Link href={guidePath(g.slug)}>{g.title}</Link></li>
          ))}
        </ul>
      </nav>
    </main>
  );
}
