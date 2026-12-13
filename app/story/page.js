import Link from 'next/link';
import styles from '../story.module.css';

/**
 * Public story landing page.
 *
 * Answers one question for a first-time visitor: "what exactly is PRISM?"
 * It does that by following one (composite) strategist through one brief,
 * Thursday night to Friday morning. The feature-by-feature pitch with
 * pricing lives at /council.
 *
 * Logged-in users bounce to /dashboard.
 */

export const metadata = {
  title: { absolute: 'The story of one brief · PRISM' },
  description:
    'PRISM reads the research your agency already buys (GWI, keyword plans, social listening, client decks) and turns it into a verified, cited strategy brief and deck, sorted into Content, Commerce, Communication and Culture.',
};

const PILLARS = [
  { key: 'content', name: 'Content', line: 'What story should the brand tell, and in what format?' },
  { key: 'commerce', name: 'Commerce', line: 'Where and why do people actually buy?' },
  { key: 'communication', name: 'Communication', line: 'Which channels, which voice, which moment?' },
  { key: 'culture', name: 'Culture', line: 'What is the audience living through right now?' },
];

const FILES = [
  { name: 'GWI_snacking_India.xlsx', meta: '12 tabs' },
  { name: 'keyword_planner_export.csv', meta: '4,112 rows' },
  { name: 'konnect_social_listening.xlsx', meta: '3 months' },
  { name: 'client_brand_review.pptx', meta: '33 slides' },
];

const TIMELINE = [
  { t: 'Min 0', title: 'She frames the brief', body: 'Brand, category, audience, and the two questions the pitch has to answer.' },
  { t: 'Min 2', title: 'She drops the files', body: 'All four at once. PRISM recognises each source (GWI, Keyword Planner, Konnect, a PPTX) and parses it with a reader built for that format.' },
  { t: 'Min 3', title: 'The Mapper checks the data', body: 'Before any analysis, it asks: can these files actually answer her questions? Thin sources get flagged now, not in the meeting.' },
  { t: 'Min 5', title: 'A strategy method is applied', body: 'Not a generic prompt. GWI goes through an insight-strategist method, keywords through an 8-layer keyword method, social data through a 3-lens read.' },
  { t: 'Min 12', title: 'The Council of 7 reviews every card', body: 'Seven checkers look for wrong numbers, unsupported claims, maths that doesn\'t add up, and rival brands leaking in. What fails gets fixed or dropped.' },
  { t: 'Min 20', title: 'Cards and a deck come out', body: 'Insight cards sorted by the four Cs, charts drawn, every number cited. One click exports a PowerPoint.' },
];

const COUNCIL = ['ProofReader', 'StatChecker', 'FactAnalyzer', 'MathIntegrity', 'Coverage', 'BrandIsolation', 'InsightQuality'];

export default function Story() {

  return (
    <div className={styles.page}>
      {/* ── NAV ── */}
      <header className={styles.nav}>
        <Link href="/" className={styles.brand}>
          <PrismMark />
          <span>PRISM</span>
        </Link>
        <nav className={styles.navLinks}>
          <a href="#story">The story</a>
          <a href="#what">What it is</a>
          <Link href="/council">Features &amp; pricing</Link>
        </nav>
        <div className={styles.navCta}>
          <Link href="/login" className={styles.navSignIn}>Sign in</Link>
          <Link href="/signup" className={styles.btnLight}>Start a brief</Link>
        </div>
      </header>

      {/* ── HERO ── */}
      <section className={styles.hero}>
        <div className={styles.heroText}>
          <p className={styles.eyebrow}>A short story about one brief</p>
          <h1>
            The insight that wins the pitch is already in your data.
            <span> Nobody has time to find it.</span>
          </h1>
          <p className={styles.heroSub}>
            PRISM is an AI strategy analyst for agencies. You give it the research
            files you already pay for. It gives you back a verified brief and a
            presentation, sorted into four lenses. Every number traced to its source.
          </p>
          <div className={styles.heroCtas}>
            <a href="#story" className={styles.btnLight}>Read the story ↓</a>
            <Link href="/signup" className={styles.btnGhost}>Skip to trying it</Link>
          </div>
        </div>
        <PrismDiagram />
      </section>

      <main id="story">
        {/* ── CHAPTER 1 ── */}
        <section className={`${styles.chapter} ${styles.night}`}>
          <div className={styles.chapterHead}>
            <span className={styles.chapterNum}>Chapter 1</span>
            <h2>Thursday, 11:47 pm</h2>
          </div>
          <div className={styles.split}>
            <div className={styles.prose}>
              <p>
                Meet Ananya. She&apos;s a strategist at a mid-sized agency in Mumbai.
                Tomorrow at 10 am, her team pitches a snack brand that wants to win
                over 18–24 year olds.
              </p>
              <p>
                She has everything she needs. That&apos;s the problem. Four files,
                thousands of rows, and somewhere inside them is the one observation
                that makes a client lean forward.
              </p>
              <p className={styles.pull}>She has ten hours to find it. She also needs to sleep.</p>
            </div>
            <ul className={styles.files} aria-label="Files on Ananya's desktop">
              {FILES.map((f) => (
                <li key={f.name}>
                  <span className={styles.fileIcon} aria-hidden="true" />
                  <span className={styles.fileName}>{f.name}</span>
                  <span className={styles.fileMeta}>{f.meta}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── CHAPTER 2 ── */}
        <section className={styles.chapter}>
          <div className={styles.chapterHead}>
            <span className={styles.chapterNum}>Chapter 2</span>
            <h2>The shortcut that isn&apos;t one</h2>
          </div>
          <div className={styles.split}>
            <div className={styles.prose}>
              <p>
                She does what everyone does. She pastes a chunk of the data into a
                chatbot and asks for insights.
              </p>
              <p>
                It answers in seconds, fluently and confidently. Then she spots a
                statistic she can&apos;t find in any of her files. She checks again.
                It isn&apos;t there.
              </p>
              <p className={styles.pull}>
                Now every other line is suspect. The fast answer can&apos;t be trusted,
                and checking it by hand takes as long as doing the work.
              </p>
            </div>
            <div className={styles.chat} aria-label="Illustration of a chatbot answer">
              <div className={styles.chatQ}>Give me 5 insights from this GWI data for Gen Z snacking</div>
              <div className={styles.chatA}>
                Great question! Here are 5 key insights:
                <br />
                1. <mark>68% of Gen Z</mark> snack after midnight at least 3× a week…
              </div>
              <div className={styles.chatFlag}>
                <strong>Where is 68% from?</strong> Not in any sheet. Not in any row.
              </div>
            </div>
          </div>
        </section>

        {/* ── CHAPTER 3 ── */}
        <section className={`${styles.chapter} ${styles.night}`} id="what">
          <div className={styles.chapterHead}>
            <span className={styles.chapterNum}>Chapter 3</span>
            <h2>Why it&apos;s called PRISM</h2>
          </div>
          <div className={styles.prose}>
            <p>
              A prism takes plain white light and splits it into the colours that
              were inside it all along. It doesn&apos;t invent anything.
            </p>
            <p>
              PRISM does the same with research. Raw exports go in. They come out
              separated into the four lenses every brand strategy is built on:
            </p>
          </div>
          <div className={styles.pillars}>
            {PILLARS.map((p) => (
              <div key={p.key} className={`${styles.pillar} ${styles[p.key]}`}>
                <span className={styles.pillarBar} aria-hidden="true" />
                <h3>{p.name}</h3>
                <p>{p.line}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── CHAPTER 4 ── */}
        <section className={styles.chapter}>
          <div className={styles.chapterHead}>
            <span className={styles.chapterNum}>Chapter 4</span>
            <h2>Friday, 12:05 am. Twenty minutes.</h2>
            <p className={styles.lede}>
              Ananya opens PRISM instead. Here&apos;s what happens between her first
              click and her deck.
            </p>
          </div>
          <ol className={styles.timeline}>
            {TIMELINE.map((s) => (
              <li key={s.t}>
                <span className={styles.time}>{s.t}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* ── CHAPTER 5 ── */}
        <section className={`${styles.chapter} ${styles.night}`}>
          <div className={styles.chapterHead}>
            <span className={styles.chapterNum}>Chapter 5</span>
            <h2>What lands on her screen</h2>
            <p className={styles.lede}>
              Not a wall of text. A set of cards, each built the same way:
              an observation, the number behind it, where that number came from,
              and what to do about it.
            </p>
          </div>
          <div className={styles.cardWrap}>
            <article className={styles.card}>
              <div className={styles.cardTop}>
                <span className={`${styles.tag} ${styles.culture}`}>Culture</span>
                <span className={styles.example}>Illustrative example</span>
              </div>
              <h3>Late-night snacking is a social ritual, not a hunger fix</h3>
              <p className={styles.obs}>
                18–24s in the sample over-index on snacking while gaming or streaming
                with friends, and under-index on snacking alone.
              </p>
              <div className={styles.stat}>
                <strong>1.4×</strong>
                <span>index vs. all adults for &ldquo;snack while gaming with friends&rdquo;</span>
              </div>
              <p className={styles.source}>
                Source: GWI_snacking_India.xlsx · sheet &ldquo;Occasions&rdquo; · row 42
              </p>
              <p className={styles.rec}>
                <strong>So what:</strong>{' '}Pitch shareable pack formats and a
                co-streaming partnership, not a solo &ldquo;midnight craving&rdquo; ad.
              </p>
              <div className={styles.checks}>
                {COUNCIL.map((c) => (
                  <span key={c} title={c}>✓ {c}</span>
                ))}
              </div>
            </article>
            <div className={styles.prose}>
              <p>
                Before she saw it, seven separate checkers went over this card.
                One confirmed the 1.4× matches row 42. One confirmed the claim is
                supported by the file. One made sure no rival snack brand slipped in.
              </p>
              <p>
                On another card, they caught a set of percentages that added up to 104
                and sent it back. Ananya never saw the mistake. The client never will either.
              </p>
            </div>
          </div>
        </section>

        {/* ── CHAPTER 6 ── */}
        <section className={styles.chapter}>
          <div className={styles.chapterHead}>
            <span className={styles.chapterNum}>Chapter 6</span>
            <h2>Friday, 10:00 am</h2>
          </div>
          <div className={styles.prose}>
            <p>
              She walks in with five insight cards and a deck. When the client&apos;s
              head of insights asks &ldquo;where&apos;s that number from?&rdquo;, she
              names the sheet and the row.
            </p>
            <p>
              Her thinking is still the part that wins. PRISM did the digging, sorting
              and checking that used to eat her Thursday night.
            </p>
            <p className={styles.pull}>And she slept.</p>
          </div>
        </section>

        {/* ── PLAIN ANSWER ── */}
        <section className={`${styles.chapter} ${styles.night}`}>
          <div className={styles.chapterHead}>
            <span className={styles.chapterNum}>The short version</span>
            <h2>So, what exactly is PRISM?</h2>
          </div>
          <div className={styles.isnt}>
            <div>
              <h3>It is</h3>
              <ul>
                <li>An AI analyst that reads the research you upload: GWI, keyword plans, social listening, Helium10, PDFs, decks, spreadsheets</li>
                <li>Built around real strategy methods, not one generic prompt</li>
                <li>Checked by seven verifiers before you see anything</li>
                <li>Cited: every number points back to a file, a sheet, a row</li>
                <li>Output you can use: insight cards and a PowerPoint deck</li>
              </ul>
            </div>
            <div>
              <h3>It isn&apos;t</h3>
              <ul>
                <li>A chatbot that fills gaps with plausible guesses</li>
                <li>A data provider. You bring the data, PRISM makes sense of it</li>
                <li>A replacement for the strategist. It&apos;s the analyst behind them</li>
              </ul>
            </div>
          </div>
          <p className={styles.forWho}>
            Made for agency strategy teams, independent agencies, and in-house brand
            teams. Built with strategists at Lowe Lintas as design partners.
          </p>
        </section>

        {/* ── CTA ── */}
        <section className={styles.cta}>
          <h2>Bring your next brief.</h2>
          <p>Upload the files you already have. See your first cards in about twenty minutes.</p>
          <div className={styles.heroCtas}>
            <Link href="/signup" className={styles.btnDark}>Start a brief →</Link>
            <Link href="/council" className={styles.btnOutline}>Features &amp; pricing</Link>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <span>© {new Date().getFullYear()} PRISM by Fluo Digital</span>
        <span>Ananya is a composite character. The card above is an illustrative example.</span>
      </footer>
    </div>
  );
}

function PrismMark() {
  return (
    <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true">
      <path d="M13 2 L24 22 H2 Z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="M13 9 L18 18 H8 Z" fill="url(#pm)" />
      <defs>
        <linearGradient id="pm" x1="0" x2="1">
          <stop offset="0" stopColor="#818cf8" />
          <stop offset="0.35" stopColor="#f59e0b" />
          <stop offset="0.7" stopColor="#14b8a6" />
          <stop offset="1" stopColor="#ec4899" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/** White beam of raw files enters the prism; four coloured beams leave it. */
function PrismDiagram() {
  const beams = [
    { y: 70, color: '#818cf8', label: 'Content' },
    { y: 130, color: '#f59e0b', label: 'Commerce' },
    { y: 190, color: '#14b8a6', label: 'Communication' },
    { y: 250, color: '#ec4899', label: 'Culture' },
  ];
  return (
    <figure className={styles.diagram}>
      <svg viewBox="0 0 560 320" role="img" aria-label="Raw research files enter a prism and split into four lenses: Content, Commerce, Communication, Culture">
        <text x="10" y="150" className={styles.dLabel}>GWI · keywords</text>
        <text x="10" y="170" className={styles.dLabel}>social · decks</text>
        <line x1="10" y1="185" x2="236" y2="165" stroke="#f5f5f5" strokeWidth="4" className={styles.beamIn} />
        <path d="M280 40 L360 260 H200 Z" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.7)" strokeWidth="2" strokeLinejoin="round" />
        {beams.map((b, i) => (
          <g key={b.label}>
            <line x1="318" y1={150 + i * 10} x2="430" y2={b.y} stroke={b.color} strokeWidth="4" className={styles.beamOut} style={{ animationDelay: `${0.6 + i * 0.15}s` }} />
            <text x="440" y={b.y + 5} fill={b.color} className={styles.dBeamLabel}>{b.label}</text>
          </g>
        ))}
      </svg>
    </figure>
  );
}
