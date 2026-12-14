import { redirect } from 'next/navigation';
import { getSession } from '@/lib/auth/server';
import Link from 'next/link';
import { Calistoga, Inter, JetBrains_Mono } from 'next/font/google';
import PilotForm from '@/components/landing/PilotForm';
import ProductTour from '@/components/landing/ProductTour';
import styles from './home.module.css';

// Type system (ui-ux-pro-max "PRISM" design system): editorial display
// serif for headlines, Inter for UI and body, JetBrains Mono for sources.
const display = Calistoga({ subsets: ['latin'], weight: '400', variable: '--font-display' });
const sans = Inter({ subsets: ['latin'], variable: '--font-sans' });
const mono = JetBrains_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-mono' });

/**
 * Public product landing page.
 *
 * Product-first: the hero shows what the app does (files in, verified cards
 * out) before any copy has to explain it. The longer narrative lives at
 * /story; the full feature list, pricing tiers and FAQ live at /council.
 *
 * Every number on this page is either a product fact (7 verifiers, 6
 * methods) or labelled as an example. Don't add customer stats or quotes
 * here unless they are real and approved.
 *
 * Primary buyer: network agencies and holding groups (multi-agency strategy
 * teams). The main CTA is a pilot request (#pilot), self-serve signup is the
 * secondary path.
 *
 * Logged-in users bounce to /dashboard.
 */

const TITLE = 'PRISM — Every market signal. One stronger pitch.';
const DESCRIPTION =
  'Senior strategists read every research source you have against your brief and turn ten different answers into one. AI makes it a polished deck. Every insight answers the brief, and every number is checked.';

export const metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, siteName: 'PRISM', url: 'https://prism-fluo.vercel.app' },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

const SOURCES = ['Search demand', 'Social conversation', 'Marketplace sales', 'Trend signals', 'Consumer surveys', 'Category data', 'Decks & PDFs'];

const ROLES = [
  {
    who: 'If you work in a brand team',
    when: 'Monday, 9:40 am',
    moment: 'The CMO asks why sales dipped in the South. The review is on Thursday.',
    pains: [
      'The answer is somewhere across survey, sales, social and agency reports, and none of them answers it directly',
      'Your insights team is booked for the next three weeks',
      'Each agency brings a different number for the same audience',
      'You pay for the data, but nobody has time to read it end to end',
    ],
  },
  {
    who: 'If you work in an agency',
    when: 'Wednesday, 11:15 pm',
    moment: 'The pitch is on Friday. The client data landed this afternoon.',
    pains: [
      'Hours in spreadsheets before you write a single slide',
      'A chatbot stat looked right, until the client asked where it came from',
      'Half the night goes on formatting, not thinking',
      'The story depends on which planner happened to be free',
    ],
  },
  {
    who: 'If you sit with the brand team',
    when: 'Tuesday, 3:00 pm',
    moment: 'In the client meeting: “Can you get us the numbers on that by tomorrow?”',
    pains: [
      'You promise an answer you can’t build overnight',
      'Brand data and agency data disagree, and the meeting turns into whose number is right',
      'The real insight gets lost somewhere between the brief, the data and the deck',
    ],
  },
];

const LENSES = [
  { title: 'Search demand', tells: 'What people actively want, at the moment they want it.', alone: 'Why they want it.' },
  { title: 'Social conversation', tells: 'What people say unprompted, in their own words.', alone: 'Whether the loudest voices are the typical customer.' },
  { title: 'Marketplace sales', tells: 'What people actually buy, and at what price.', alone: 'What made them choose it.' },
  { title: 'Trend signals', tells: 'What is rising and fading, and when demand peaks.', alone: 'Whether a spike will last.' },
  { title: 'Consumer surveys', tells: 'What people think, feel and value.', alone: 'Whether they act on what they say.' },
  { title: 'Category data', tells: 'How big the category is, who leads it and where it is growing.', alone: 'What is driving the change.' },
];

const RESOLVE = [
  { title: 'Triangulate', body: 'Every source is read against the same brief, not in isolation.' },
  { title: 'Reconcile', body: 'Where sources disagree, we find out why and tell you, instead of picking the convenient number.' },
  { title: 'Resolve', body: 'One answer to the brief, with the evidence behind every point and how strongly the sources agree.' },
];

const FACTS = [
  { n: 'Human', l: 'strategists find every insight' },
  { n: '7', l: 'checking agents on every analysis' },
  { n: '1 brief', l: 'every card mapped back to a question in it' },
  { n: '4', l: 'lenses: Content, Commerce, Communication, Culture' },
];

const STEPS = [
  {
    n: '01',
    title: 'Share the brief',
    body: 'Brand, category, audience and the questions to answer, plus the data you already have. Every insight we find is held against it.',
    visual: 'brief',
  },
  {
    n: '02',
    title: 'Strategists find the insights',
    body: 'Our strategists read across your survey, search, social and sales data and past decks, weigh where they agree and clash, and compile the insights your brief asks for.',
    visual: 'files',
  },
  {
    n: '03',
    title: 'AI polishes, a strategist signs off',
    body: 'AI turns the compiled insights into cards, charts and a deck, and seven checking agents review the numbers and claims. A strategist confirms each slide answers the brief.',
    visual: 'deck',
  },
];

const SAMPLE = [
  {
    c: 'culture',
    label: 'Culture',
    title: 'Snacking is a social ritual, not a hunger fix',
    stat: '1.4×',
    statLabel: 'index for “snack while gaming with friends”',
    src: 'Consumer survey · backed by social listening',
    rec: 'Pitch shareable packs and a co-streaming partnership, not a solo “midnight craving” ad.',
  },
  {
    c: 'commerce',
    label: 'Commerce',
    title: 'Multipacks are where the category is growing',
    stat: '+38%',
    statLabel: 'search growth for “party pack” terms, 12 months',
    src: 'Search demand · backed by marketplace sales',
    rec: 'Lead the launch with a 6-pack SKU and bid on party-occasion terms before the festive peak.',
  },
  {
    c: 'communication',
    label: 'Communication',
    title: 'The audience listens to creators, not brands',
    stat: '2.1×',
    statLabel: 'more positive mentions on creator posts vs. brand posts',
    src: 'Social listening · backed by consumer survey',
    rec: 'Move 40% of the launch budget from brand handles to gaming creators.',
  },
  {
    c: 'content',
    label: 'Content',
    title: 'Short, live formats beat polished films',
    stat: '64%',
    statLabel: 'of 18–24s watch live streams weekly',
    src: 'Consumer survey · backed by trend signals',
    rec: 'Build the idea around live moments on stream, then cut down for Reels.',
  },
];

const COUNCIL = [
  { name: 'StatChecker', does: 'Numbers on each card match the chart data behind them' },
  { name: 'FactAnalyzer', does: 'Claims match the data shown, and doubtful sources are flagged' },
  { name: 'MathIntegrity', does: 'Market sizes and currency figures stay in realistic ranges' },
  { name: 'BrandIsolation', does: 'Flags unexpected brand names and leftover template text' },
  { name: 'Coverage', does: 'Flags parts of the method the analysis skipped' },
  { name: 'InsightQuality', does: 'Each card has a data point, a tension and an action' },
  { name: 'ProofReader', does: 'Flags jargon and cut-off titles' },
];

const COMPARE = [
  ['Who finds the insight', 'A model guessing at patterns', 'A senior strategist'],
  ['Same answer whoever asks', 'Changes with the prompt', 'Same method every brief'],
  ['Catches mistakes', 'Up to you', 'Flagged by 7 agents, fixed by a strategist'],
  ['Same quality across the team', 'Depends on the prompt', 'Same method every brief'],
  ['Checked against your brief', 'No', 'Strategist signs off every slide'],
  ['Ends in a deck', 'Copy, paste, format', 'Editable PowerPoint'],
];

const SCALE = [
  { icon: 'layers', title: 'One method, every agency', body: 'Every brief follows the same strategist method and card format, so every agency in the group gets the same quality bar.' },
  { icon: 'shield', title: 'Brand-leak check', body: 'An automated check flags unexpected brand names and leftover template text before a deck goes out.' },
  { icon: 'list', title: 'Built for each data type', body: 'Separate analysis for surveys, search, social listening, marketplace data, trends, decks and PDFs.' },
  { icon: 'lock', title: 'A strategist on every brief', body: 'The same senior review on every brief, whichever agency in the group sends it.' },
];

const PILOT_STEPS = [
  { title: 'Pick 3–5 live briefs', body: 'Real work your team is doing now, with the exports you already have.' },
  { title: 'Agree what success means', body: 'Hours saved, cards your strategists keep, errors caught. Written down before we start.' },
  { title: 'Run them side by side', body: 'Your team works as usual, PRISM runs in parallel. You compare the output.' },
  { title: 'Decide with evidence', body: 'A short read-out against the success measures. Roll out, extend, or walk away.' },
];

const FAQ = [
  {
    q: 'What does PRISM actually do?',
    a: 'It is a human-led insight service. Our strategists find the insights in the research you already have, built around your brief. AI then turns them into insight cards (observation, number, source, recommendation) grouped into Content, Commerce, Communication and Culture, plus a PowerPoint deck.',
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

export default async function Home() {
  const session = await getSession().catch(() => null);
  if (session) redirect('/dashboard');

  return (
    <div className={`${styles.page} ${display.variable} ${sans.variable} ${mono.variable}`}>
      {/* ── NAV ── */}
      <header className={styles.nav}>
        <Link href="/" className={styles.brand} aria-label="PRISM home">
          <PrismMark />
          <span>PRISM</span>
          <small className={styles.brandTag}>Human insight, AI polish</small>
        </Link>
        <nav className={styles.navLinks} aria-label="Main">
          <a href="#human">How we work</a>
          <a href="#how">How it works</a>
          <a href="#sample">Sample report</a>
          <a href="#trust">Why trust it</a>
          <a href="#scale">For groups</a>
        </nav>
        <div className={styles.navCta}>
          <Link href="/login" className={styles.navSignIn}>Sign in</Link>
          <a href="#pilot" className={styles.btnPrimarySm}>Book a pilot</a>
          <details className={styles.menu}>
            <summary aria-label="Open menu"><span /><span /><span /></summary>
            <div className={styles.menuPanel}>
              <a href="#human">How we work</a>
              <a href="#how">How it works</a>
              <a href="#sample">Sample report</a>
              <a href="#trust">Why trust it</a>
              <a href="#scale">For groups</a>
                  <Link href="/signup">Start a brief</Link>
              <Link href="/privacy">Privacy</Link>
          <Link href="/login">Sign in</Link>
            </div>
          </details>
        </div>
      </header>

      <main>
        {/* ── HERO ── */}
        <section className={styles.hero}>
          <div className={styles.heroText}>
            <p className={styles.eyebrow}><span className={styles.pulse} aria-hidden="true" />Human-led insight · For agencies, brands and media owners</p>
            <h1>
              Every market&nbsp;signal.<br />{' '}
              <em className={styles.accentLine}>One stronger&nbsp;pitch.</em>
            </h1>
            <p className={styles.heroSub}>
              We bring together search, social, marketplace sales, trend signals, consumer
              surveys and category data, and our strategists turn them into the insight your
              brief needs. AI makes it client-ready, a team of checking agents
              tests every number, and a strategist signs off. Insights you can put your name on.
            </p>
            <div className={styles.ctas}>
              <a href="#pilot" className={styles.btnPrimary}>Book a pilot <Icon name="arrow" /></a>
              <a href="#sample" className={styles.btnSecondary}>See a sample report</a>
            </div>
            <p className={styles.heroNote}>
              Found by people · Built around your brief · Every number checked ·{' '}
              <Link href="/signup">Or start a brief yourself</Link>
            </p>
          </div>
          <HeroProduct />
        </section>

        {/* ── SOURCES + FACTS ── */}
        <section className={styles.proof} aria-label="Supported data and product facts">
          <p className={styles.proofLabel}>Works with the research your team already pays for</p>
          <ul className={styles.sources}>
            {SOURCES.map((s) => <li key={s}>{s}</li>)}
          </ul>
          <dl className={styles.facts}>
            {FACTS.map((f) => (
              <div key={f.l}>
                <dt>{f.n}</dt>
                <dd>{f.l}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* ── PROBLEM ── */}
        <section className={styles.section} id="problem">
          <div className={styles.head}>
            <p className={styles.kicker}>Sound familiar?</p>
            <h2>You have more data than ever. You still can&apos;t answer the question in the&nbsp;meeting.</h2>
            <p className={styles.lede}>
              Whether you sit in the brand team, in the agency, or in the room between them,
              the problem is the same: the answer is spread across five reports, and nobody
              has the time to join them up.
            </p>
          </div>
          <div className={styles.roles}>
            {ROLES.map((r) => (
              <article key={r.who} className={styles.role}>
                <p className={styles.roleWho}>{r.who}</p>
                <p className={styles.roleMoment}><span>{r.when}</span>{r.moment}</p>
                <ul>
                  {r.pains.map((pn) => <li key={pn}><Icon name="x" />{pn}</li>)}
                </ul>
              </article>
            ))}
          </div>
          <div className={`${styles.after} ${styles.problemAfter}`}>
            <h3>With PRISM</h3>
            <ul className={styles.afterCols}>
              <li><Icon name="check" />Strategists join up your search, social, sales, trend, survey and category data</li>
              <li><Icon name="check" />One answer to the question in your brief, not five reports</li>
              <li><Icon name="check" />Numbers reviewed by seven checking agents, then by a strategist</li>
              <li><Icon name="check" />A client-ready deck, so your time goes on the story, not the slides</li>
            </ul>
          </div>
        </section>

        {/* ── MANY TOOLS, ONE ANSWER ── */}
        <section className={styles.section} id="one-answer">
          <div className={styles.head}>
            <p className={styles.kicker}>Why it happens</p>
            <h2>Each source shows part of your market. Together they make the&nbsp;case.</h2>
            <p className={styles.lede}>
              One source gives you a fact. Six sources that point the same way give you a
              pitch the client can&apos;t argue with. Our strategists read each one against your
              brief and use the others to fill in what it can&apos;t tell you alone.
            </p>
          </div>
          <div className={styles.lenses}>
            {LENSES.map((l) => (
              <article key={l.title} className={styles.lens}>
                <h3>{l.title}</h3>
                <p className={styles.lensTells}><span>Adds to your pitch</span>{l.tells}</p>
                <p className={styles.lensBlind}><span>Can&apos;t tell you alone</span>{l.alone}</p>
              </article>
            ))}
          </div>
          <div className={styles.resolve}>
            <p className={styles.resolveLabel}>What a strategist does with them</p>
            <ol>
              {RESOLVE.map((r, i) => (
                <li key={r.title}>
                  <span>{i + 1}</span>
                  <div>
                    <h3>{r.title}</h3>
                    <p>{r.body}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className={styles.resolveNote}>
              Same method on every brief, so the answer doesn&apos;t depend on who asked or how they phrased it.
            </p>
          </div>
        </section>

        {/* ── AI + STRATEGISTS ── */}
        <section className={`${styles.section} ${styles.tint}`} id="human">
          <div className={styles.head}>
            <p className={styles.kicker}>How we work</p>
            <h2>People find the insight. AI makes it&nbsp;shine.</h2>
            <p className={styles.lede}>
              A chatbot finds a pattern. A strategist asks whether it answers the client&apos;s
              question, whether it&apos;s new, and whether it can win the pitch. So at PRISM,
              humans do the thinking and AI does the polish, never the other way round.
            </p>
          </div>
          <div className={styles.duo}>
            <div className={styles.duoHuman}>
              <p className={styles.duoLabel}>1. Our strategists find the insight</p>
              <ul>
                <li><Icon name="check" />Read your brief and the client&apos;s real question</li>
                <li><Icon name="check" />Read across your survey, search, social and sales data, and weigh where they agree</li>
                <li><Icon name="check" />Pick what matters and drop the noise</li>
                <li><Icon name="check" />Compile the story your brief asks for</li>
              </ul>
            </div>
            <div>
              <p className={styles.duoLabel}>2. AI makes it client-ready</p>
              <ul>
                <li><Icon name="check" />Turns the insights into clear cards, charts and a deck</li>
                <li><Icon name="check" />Puts the data behind every card in a chart</li>
                <li><Icon name="check" />Seven checking agents flag doubtful numbers and claims</li>
                <li><Icon name="check" />Hands back to the strategist for a final check against the brief</li>
              </ul>
            </div>
          </div>
        </section>

        {/* ── HOW IT WORKS ── */}
        <section className={styles.section} id="how">
          <div className={styles.head}>
            <p className={styles.kicker}>How it works</p>
            <h2>Three steps. No prompt writing.</h2>
          </div>
          <ol className={styles.steps}>
            {STEPS.map((s) => (
              <li key={s.n}>
                <StepVisual kind={s.visual} />
                <span className={styles.stepNum}>{s.n}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </li>
            ))}
          </ol>
          <div className={styles.inlineCta}>
            <a href="#pilot" className={styles.btnPrimary}>Pilot it on your next brief <Icon name="arrow" /></a>
          </div>
        </section>

        {/* ── PRODUCT TOUR ── */}
        <section className={`${styles.section} ${styles.tint}`} id="tour">
          <div className={styles.head}>
            <p className={styles.kicker}>Inside PRISM</p>
            <h2>What you see, screen by screen.</h2>
            <p className={styles.lede}>Product previews with sample data.</p>
          </div>
          <ProductTour />
        </section>

        {/* ── SAMPLE REPORT ── */}
        <section className={styles.section} id="sample">
          <div className={styles.head}>
            <p className={styles.kicker}>Sample report</p>
            <h2>This is what lands on your screen.</h2>
            <p className={styles.lede}>
              A snack brand targeting 18–24s, one card per lens. Each card follows the
              same shape: insight, number, sources, action.
            </p>
          </div>
          <div className={styles.cards}>
            {SAMPLE.map((c) => (
              <article key={c.title} className={`${styles.card} ${styles[c.c]}`}>
                <span className={styles.tag}>{c.label}</span>
                <h3>{c.title}</h3>
                <div className={styles.stat}>
                  <strong>{c.stat}</strong>
                  <span>{c.statLabel}</span>
                </div>
                <p className={styles.src}><Icon name="file" /> {c.src}</p>
                <p className={styles.rec}><b>So what:</b>{' '}{c.rec}</p>
                <p className={styles.verified}><Icon name="shield" /> Passed 7 of 7 checks · Strategist signed off</p>
              </article>
            ))}
          </div>
          <p className={styles.footnote}>Illustrative example. Figures are not from a real client.</p>
        </section>

        {/* ── TRUST ── */}
        <section className={`${styles.section} ${styles.dark}`} id="trust">
          <div className={styles.head}>
            <p className={styles.kicker}>Why you can trust it</p>
            <h2>A team of AI agents checks every card. A strategist checks the result.</h2>
            <p className={styles.lede}>
              Seven specialist agents each review every card on their own, then cross-check
              each other&apos;s findings, so a problem only counts when a second agent or hard
              evidence backs it. Anything they confirm is fixed by a strategist before the deck goes out.
            </p>
          </div>
          <ol className={styles.council}>
            {COUNCIL.map((a) => (
              <li key={a.name}>
                <span className={styles.check}><Icon name="check" /></span>
                <div>
                  <h3>{a.name}</h3>
                  <p>{a.does}</p>
                </div>
              </li>
            ))}
            <li className={styles.councilNote}>
              <div>
                <h3>Then the brief check.</h3>
                <p>A strategist reads the finished deck against your brief. Anything that doesn&apos;t answer it is rewritten or cut.</p>
              </div>
            </li>
          </ol>
        </section>

        {/* ── COMPARE ── */}
        <section className={styles.section}>
          <div className={styles.head}>
            <p className={styles.kicker}>Why not just ask a chatbot?</p>
            <h2>A chatbot is an engine. PRISM is the whole car.</h2>
          </div>
          <div className={styles.tableWrap}>
            <table className={styles.compare}>
              <thead>
                <tr><th scope="col"><span className={styles.srOnly}>What matters</span></th><th scope="col">General chatbot</th><th scope="col">PRISM</th></tr>
              </thead>
              <tbody>
                {COMPARE.map(([k, a, b]) => (
                  <tr key={k}>
                    <th scope="row">{k}</th>
                    <td className={styles.no}><span className={styles.cell}><Icon name="x" />{a}</span></td>
                    <td className={styles.yes}><span className={styles.cell}><Icon name="check" />{b}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* ── GROUP SCALE ── */}
        <section className={`${styles.section} ${styles.tint}`} id="scale">
          <div className={styles.head}>
            <p className={styles.kicker}>Built for networks and holding groups</p>
            <h2>One standard of insight across every agency in the group.</h2>
            <p className={styles.lede}>
              When fifty planners across six agencies read the same survey study, you should
              get one quality bar, not fifty. PRISM puts the method in the product.
            </p>
          </div>
          <div className={styles.scale}>
            {SCALE.map((f) => (
              <div key={f.title}>
                <span className={styles.scaleIcon}><Icon name={f.icon} /></span>
                <h3>{f.title}</h3>
                <p>{f.body}</p>
              </div>
            ))}
          </div>
          <div className={styles.who}>
            <div>
              <h3>Holding-group strategy &amp; data teams</h3>
              <p>A shared analyst for every agency brand, with the same method and the same checks on every brief.</p>
            </div>
            <div>
              <h3>Network agencies</h3>
              <p>Pitch teams get strategist-found insight without pulling planners off live work.</p>
            </div>
            <div>
              <h3>Specialist &amp; independent shops</h3>
              <p>Pitch with the depth of a network on a team of twenty.</p>
            </div>
          </div>
        </section>

        {/* ── PILOT ── */}
        <section className={styles.section} id="pilot">
          <div className={styles.pilot}>
            <div>
              <p className={styles.kicker}>Pilot</p>
              <h2>Prove it on your own briefs before anyone signs anything.</h2>
              <ol className={styles.pilotSteps}>
                {PILOT_STEPS.map((p, i) => (
                  <li key={p.title}>
                    <span>{i + 1}</span>
                    <div>
                      <h3>{p.title}</h3>
                      <p>{p.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div className={styles.formCard}>
              <h3 className={styles.formTitle}>Request a pilot</h3>
              <PilotForm />
            </div>
          </div>
        </section>

        {/* ── FAQ ── */}
        <section className={styles.section}>
          <div className={styles.head}>
            <p className={styles.kicker}>Questions</p>
            <h2>The short answers.</h2>
          </div>
          <div className={styles.faq}>
            {FAQ.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* ── FINAL CTA ── */}
        <section className={styles.final}>
          <h2>Every source sees part of the story. We bring the whole one to your&nbsp;pitch.</h2>
          <p>Run PRISM on your own live briefs and judge it on the output, not the pitch.</p>
          <div className={styles.ctas}>
            <a href="#pilot" className={styles.btnLight}>Book a pilot <Icon name="arrow" /></a>
            <Link href="/signup" className={styles.btnGhost}>Start a brief yourself</Link>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.brand}><PrismMark /><span>PRISM</span></div>
        <nav aria-label="Footer">
          <Link href="/privacy">Privacy</Link>
          <Link href="/login">Sign in</Link>
        </nav>
        <span>© {new Date().getFullYear()} Fluo Digital</span>
      </footer>
    </div>
  );
}

/** Hero visual: a product window showing files detected, the pipeline, and a verified card. */
function HeroProduct() {
  return (
    <figure className={styles.window} aria-label="A strategist-found insight from four data files, polished into a verified card">
      <div className={styles.winBar}>
        <span /><span /><span />
        <em>Brief · Snack brand · 18–24</em>
      </div>
      <div className={styles.winBody}>
        <div className={styles.winFiles}>
          <p className={styles.winLabel}>Uploads</p>
          {[
            ['consumer_survey.xlsx', 'Survey'],
            ['search_demand.csv', 'Search'],
            ['social_listening.xlsx', 'Social'],
            ['client_review.pptx', 'Deck'],
          ].map(([f, t], i) => (
            <div key={f} className={styles.winFile} style={{ animationDelay: `${0.15 * i}s` }}>
              <span className={styles.fileName}>{f}</span>
              <span className={styles.fileTag}><Icon name="check" /> {t}</span>
            </div>
          ))}
          <ol className={styles.pipeline} aria-label="Pipeline">
            {['Brief', 'Strategist', 'Compile', 'AI polish', 'Brief check'].map((p, i) => (
              <li key={p} style={{ animationDelay: `${0.5 + 0.2 * i}s` }}><Icon name="check" />{p}</li>
            ))}
          </ol>
        </div>
        <div className={`${styles.card} ${styles.culture} ${styles.heroCard}`}>
          <span className={styles.tag}>Culture</span>
          <h3>Snacking is a social ritual, not a hunger fix</h3>
          <div className={styles.stat}>
            <strong>1.4×</strong>
            <span>index for “snack while gaming with friends”</span>
          </div>
          <p className={styles.src}><Icon name="file" /> Consumer survey · backed by social</p>
          <div className={styles.miniBars} aria-hidden="true">
            <i style={{ height: '40%' }} /><i style={{ height: '62%' }} /><i style={{ height: '100%' }} /><i style={{ height: '48%' }} />
          </div>
          <p className={styles.verified}><Icon name="shield" /> 7 of 7 checks · Strategist signed off</p>
        </div>
      </div>
    </figure>
  );
}

function StepVisual({ kind }) {
  if (kind === 'brief') {
    return (
      <div className={styles.stepVis} aria-hidden="true">
        <div className={styles.field}><b>Brand</b><span>Crunch Co.</span></div>
        <div className={styles.field}><b>Audience</b><span>18–24, urban India</span></div>
        <div className={styles.field}><b>Question</b><span>Why would they switch?</span></div>
      </div>
    );
  }
  if (kind === 'files') {
    return (
      <div className={`${styles.stepVis} ${styles.drop}`} aria-hidden="true">
        <span>Survey</span><span>Search</span><span>Social</span><span>Deck</span>
        <p>Drop files here</p>
      </div>
    );
  }
  return (
    <div className={`${styles.stepVis} ${styles.slide}`} aria-hidden="true">
      <div className={styles.slideTitle} />
      <div className={styles.slideRow}><i /><i /><i /><i /></div>
      <p>deck.pptx ready</p>
    </div>
  );
}

/** Lucide-style stroke icons, inline so the page ships no icon font. Decorative: aria-hidden. */
const ICONS = {
  check: <path d="M20 6 9 17l-5-5" />,
  x: <><path d="M18 6 6 18" /><path d="m6 6 12 12" /></>,
  arrow: <><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></>,
  file: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><path d="M14 2v6h6" /></>,
  shield: <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="m9 12 2 2 4-4" /></>,
  layers: <><path d="m12 2 10 5-10 5L2 7z" /><path d="m2 17 10 5 10-5" /><path d="m2 12 10 5 10-5" /></>,
  list: <><path d="M8 6h13" /><path d="M8 12h13" /><path d="M8 18h13" /><path d="M3 6h.01" /><path d="M3 12h.01" /><path d="M3 18h.01" /></>,
  lock: <><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></>,
};

function Icon({ name }) {
  return (
    <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {ICONS[name]}
    </svg>
  );
}

function PrismMark() {
  return (
    <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true">
      <path d="M13 2 L24 22 H2 Z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="M13 9 L18 18 H8 Z" fill="url(#pmHome)" />
      <defs>
        <linearGradient id="pmHome" x1="0" x2="1">
          <stop offset="0" stopColor="#6366f1" />
          <stop offset="0.35" stopColor="#f59e0b" />
          <stop offset="0.7" stopColor="#14b8a6" />
          <stop offset="1" stopColor="#ec4899" />
        </linearGradient>
      </defs>
    </svg>
  );
}
