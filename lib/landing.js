/**
 * Facts about PRISM that search engines and AI assistants read, in one place:
 * the FAQ on the landing page, the JSON-LD and /llms.txt all come from here,
 * so they cannot disagree.
 *
 * Only state what the landing or privacy page already says. No ratings,
 * clients, prices or results unless they are real and approved.
 */

import { GUIDES } from './guides';
import { guidePath } from './public-paths';

// Set NEXT_PUBLIC_SITE_URL when the site moves to its own domain.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://prism-fluo.vercel.app').replace(/\/+$/, '');

export const DEFINITION =
  'PRISM is a human-led insight service from Fluo Digital for agencies, brands and media owners.';

export const SEO_TITLE = 'PRISM by Fluo Digital: market insight for agencies and brands';
export const SEO_DESCRIPTION =
  'Human-led insight for agencies, brands and media owners. Strategists find the insight in your research, AI builds the deck, and the numbers are checked.';

export const SHARE_IMAGE = {
  url: '/og.png',
  width: 1200,
  height: 630,
  alt: 'PRISM by Fluo Digital. Every market signal. One stronger pitch.',
};

export const FAQ = [
  {
    q: 'What does PRISM actually do?',
    a: `${DEFINITION} Our strategists find the insights in the research you already have, built around your brief. AI then turns them into insight cards (observation, number, source, recommendation) grouped into Content, Commerce, Communication and Culture, plus a PowerPoint deck.`,
  },
  {
    q: 'Who is PRISM for?',
    a: 'PRISM is for agencies, brands and media owners. It is built for agency networks and holding groups, and independent agencies and brand teams can use it too.',
  },
  {
    q: 'Do I need to bring my own data?',
    a: 'Yes. PRISM is not a data provider. It works on the research your team already pays for: consumer surveys, search data, social listening, marketplace data, trend data, client decks, PDFs and spreadsheets. If it exports to Excel or CSV, we can usually work with it.',
  },
  {
    q: 'How do you stop AI making numbers up?',
    a: 'The insights come from people, not from a model. AI only presents what our strategists found. Seven checking agents then flag doubtful numbers and claims and cross-check each other, and a strategist fixes anything flagged and checks the final deck against your brief.',
  },
  {
    q: 'Who finds the insights?',
    a: 'Senior strategists from the PRISM team. They read your brief, work through your data with the right tool for each source and compile the insights. AI then designs the deck and checks the numbers, and the same strategist confirms every slide answers the brief before it reaches you.',
  },
  {
    q: 'How does a pilot work?',
    a: 'We run PRISM on 3 to 5 of your live briefs, against success measures we agree with you up front. At the end you get a read-out and decide whether to roll out.',
  },
  {
    q: 'Can it work across several agencies in one group?',
    a: 'Yes. The method and the seven checking agents are the same for every user, so quality is consistent across agencies. An automated check also flags unexpected brand names before anything goes out.',
  },
  {
    q: 'What does it cost?',
    a: 'It depends on the number of briefs and the turnaround you need. We agree pricing with you during the pilot, once you have seen the output.',
  },
];

/** schema.org graph for the landing page. */
export function structuredData() {
  const org = `${SITE_URL}/#organization`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': org,
        name: 'Fluo Digital',
        alternateName: 'FluoDigital',
        url: 'https://fluodigital.com/',
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        name: 'PRISM',
        alternateName: ['PRISM by Fluo Digital', 'Fluo Prism'],
        url: `${SITE_URL}/`,
        inLanguage: 'en',
        publisher: { '@id': org },
      },
      {
        '@type': 'Service',
        '@id': `${SITE_URL}/#service`,
        name: 'PRISM',
        alternateName: 'Fluo Prism',
        description: SEO_DESCRIPTION,
        serviceType: 'Market insight',
        url: `${SITE_URL}/`,
        image: `${SITE_URL}${SHARE_IMAGE.url}`,
        audience: { '@type': 'BusinessAudience', audienceType: 'Agencies, brands and media owners' },
        provider: { '@id': org },
      },
      {
        '@type': 'FAQPage',
        '@id': `${SITE_URL}/#faq`,
        mainEntity: FAQ.map(({ q, a }) => ({
          '@type': 'Question',
          name: q,
          acceptedAnswer: { '@type': 'Answer', text: a },
        })),
      },
    ],
  };
}

/** schema.org graph for one guide. */
export function guideStructuredData({ slug, title, description }) {
  const url = `${SITE_URL}${guidePath(slug)}`;
  const publisher = { '@type': 'Organization', '@id': `${SITE_URL}/#organization`, name: 'Fluo Digital', url: 'https://fluodigital.com/' };
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description,
    url,
    mainEntityOfPage: url,
    image: `${SITE_URL}${SHARE_IMAGE.url}`,
    author: publisher,
    publisher,
  };
}

/** Safe to place inside a script tag. */
export const jsonLd = (data) => JSON.stringify(data).replace(/</g, '\\u003c');

/** Plain-text summary served at /llms.txt. */
export function llmsTxt() {
  return [
    '# PRISM by Fluo Digital',
    '',
    `> ${DEFINITION} ${SEO_DESCRIPTION.split('. ').slice(1).join('. ')}`,
    '',
    '## Pages',
    '',
    `- [PRISM home page](${SITE_URL}/): how it works, a sample report with illustrative figures, and the pilot request form`,
    `- [Privacy and data handling](${SITE_URL}/privacy): what PRISM stores and which services process it`,
    ...GUIDES.map((g) => `- [${g.title}](${SITE_URL}${guidePath(g.slug)}): ${g.description}`),
    '',
    '## Questions and answers',
    '',
    ...FAQ.flatMap(({ q, a }) => [`### ${q}`, '', a, '']),
  ].join('\n');
}
