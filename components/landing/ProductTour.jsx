/**
 * Product tour for the landing page: coded "screenshots" of the four PRISM
 * screens a client actually touches (brief + data, insight board, the
 * checking agents' report, the deck). Built in HTML/CSS rather than images so
 * they stay sharp, load instantly and never show real client data.
 * All figures are sample data and are labelled as such on the page.
 */
import styles from './ProductTour.module.css';

const LENS = {
  content: { label: 'Content', cls: styles.content },
  commerce: { label: 'Commerce', cls: styles.commerce },
  communication: { label: 'Communication', cls: styles.communication },
  culture: { label: 'Culture', cls: styles.culture },
};

function Frame({ title, children }) {
  return (
    <div className={styles.frame}>
      <div className={styles.bar}>
        <span /><span /><span />
        <em>{title}</em>
      </div>
      <div className={styles.body}>{children}</div>
    </div>
  );
}

function Tick() {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

function BriefScreen() {
  return (
    <Frame title="New brief · Snack brand · 18–24">
      <div className={styles.briefGrid}>
        <div>
          <p className={styles.label}>Brief</p>
          <div className={styles.field}><span>Brand</span>Snack brand (sample)</div>
          <div className={styles.field}><span>Audience</span>18–24, metro India</div>
          <p className={styles.label}>Questions to answer</p>
          <ol className={styles.questions}>
            <li>Why is the 18–24 segment growing?</li>
            <li>Which occasions should the launch own?</li>
            <li>Where should the media budget go?</li>
          </ol>
        </div>
        <div>
          <p className={styles.label}>Data</p>
          {[
            ['Consumer survey', 'consumer_survey.xlsx'],
            ['Search demand', 'search_demand.csv'],
            ['Social conversation', 'social_listening.xlsx'],
            ['Marketplace sales', 'marketplace_sales.csv'],
            ['Trend signals', 'trends.csv'],
          ].map(([kind, file]) => (
            <div key={file} className={styles.file}>
              <div>
                <b>{kind}</b>
                <small>{file}</small>
              </div>
              <span className={styles.ok}><Tick /> Read</span>
            </div>
          ))}
        </div>
      </div>
    </Frame>
  );
}

const CARDS = [
  { c: 'culture', title: 'Snacking is a social ritual', stat: '1.4×', bars: [30, 55, 90, 40] },
  { c: 'commerce', title: 'Multipacks drive growth', stat: '+38%', bars: [25, 40, 60, 85] },
  { c: 'communication', title: 'Creators beat brand posts', stat: '2.1×', bars: [35, 80, 45, 30] },
  { c: 'content', title: 'Live formats win', stat: '64%', bars: [70, 50, 85, 60] },
];

function BoardScreen() {
  return (
    <Frame title="Insights · 4 lenses · 12 cards">
      <div className={styles.tabs}>
        {Object.values(LENS).map((l, i) => (
          <span key={l.label} className={`${styles.tab} ${l.cls} ${i === 0 ? styles.tabOn : ''}`}>{l.label}</span>
        ))}
      </div>
      <div className={styles.cards}>
        {CARDS.map((k) => (
          <div key={k.title} className={`${styles.card} ${LENS[k.c].cls}`}>
            <span className={styles.cardTag}>{LENS[k.c].label}</span>
            <b>{k.title}</b>
            <strong>{k.stat}</strong>
            <div className={styles.bars} aria-hidden="true">
              {k.bars.map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}
            </div>
          </div>
        ))}
      </div>
    </Frame>
  );
}

const AGENTS = ['ProofReader', 'StatChecker', 'FactAnalyzer', 'MathIntegrity', 'Coverage', 'BrandIsolation', 'InsightQuality'];

function CheckScreen() {
  return (
    <Frame title="Verification · 7 agents">
      <div className={styles.checkGrid}>
        <ul className={styles.agents}>
          {AGENTS.map((a) => (
            <li key={a}><span className={styles.ok}><Tick /></span>{a}</li>
          ))}
        </ul>
        <div className={styles.findings}>
          <p className={styles.label}>Findings</p>
          <div className={styles.finding}>
            <span className={styles.pillWarn}>Confirmed · 2 agents</span>
            <p>Card 7: the 22% figure doesn&apos;t match the chart (19%).</p>
            <small>Sent to the strategist to fix</small>
          </div>
          <div className={styles.finding}>
            <span className={styles.pillMuted}>Disputed · 1 agent</span>
            <p>Card 3: title may be cut off.</p>
            <small>Second agent did not confirm</small>
          </div>
          <div className={styles.summary}><Tick /> 10 of 12 cards clean</div>
        </div>
      </div>
    </Frame>
  );
}

function DeckScreen() {
  return (
    <Frame title="Deck · client_pitch.pptx">
      <div className={styles.deck}>
        <div className={styles.mainSlide}>
          <span className={styles.slideKicker}>Culture</span>
          <b>Snacking is a social ritual, not a hunger fix</b>
          <div className={styles.slideBody}>
            <div className={styles.slideBars} aria-hidden="true">
              <i style={{ height: '35%' }} /><i style={{ height: '55%' }} /><i style={{ height: '95%' }} /><i style={{ height: '45%' }} />
            </div>
            <p><strong>1.4×</strong> index for snacking while gaming with friends</p>
          </div>
        </div>
        <div className={styles.thumbs}>
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className={`${styles.thumb} ${i === 0 ? styles.thumbOn : ''}`}>
              <i /><i /><i />
            </div>
          ))}
        </div>
      </div>
    </Frame>
  );
}

const SHOTS = [
  {
    kicker: '1 · Brief and data',
    title: 'Start with the question, not the spreadsheet.',
    body: 'Your brief and its questions sit next to every data source. Each file is read with an analysis built for that type of data.',
    Screen: BriefScreen,
  },
  {
    kicker: '2 · Insight board',
    title: 'Every insight in its lens, with the number behind it.',
    body: 'Insights are sorted into Content, Commerce, Communication and Culture, each with its data point, chart and recommendation.',
    Screen: BoardScreen,
  },
  {
    kicker: '3 · Checking agents',
    title: 'Seven agents check the work, and each other.',
    body: 'A problem only counts when a second agent or hard evidence backs it. Confirmed problems go to a strategist to fix.',
    Screen: CheckScreen,
  },
  {
    kicker: '4 · Client-ready deck',
    title: 'A PowerPoint you can edit, not one you have to build.',
    body: 'Charts, layout and formatting are done, so the time goes on the story you tell in the room.',
    Screen: DeckScreen,
  },
];

export default function ProductTour() {
  return (
    <div className={styles.tour}>
      {SHOTS.map(({ kicker, title, body, Screen }, i) => (
        <div key={kicker} className={`${styles.row} ${i % 2 ? styles.flip : ''}`}>
          <div className={styles.copy}>
            <p className={styles.kicker}>{kicker}</p>
            <h3>{title}</h3>
            <p>{body}</p>
          </div>
          <Screen />
        </div>
      ))}
    </div>
  );
}
