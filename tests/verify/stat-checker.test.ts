import { describe, it, expect } from 'vitest';
import { checkCardStats } from '@/lib/ai/verify/stat-checker';
import type { CardInput } from '@/lib/ai/verify/types';

const baseCard: CardInput = { index: 0, title: 'X', obs: '', stat: '', rec: '' };

describe('stat-checker — number traceability', () => {
  it('passes when stat number matches chart data', () => {
    const card: CardInput = {
      ...baseCard,
      stat: '67% of women prefer fragrance',
      computedChartData: { datasets: [{ data: [67, 33] }] },
    };
    expect(checkCardStats(card)).toEqual([]);
  });

  it('flags stat number that does not trace to chart data', () => {
    const card: CardInput = {
      ...baseCard,
      stat: '99% prefer fragrance',
      computedChartData: { datasets: [{ data: [67, 33] }] },
    };
    const findings = checkCardStats(card);
    expect(findings.some(f => f.issue.includes("doesn't trace"))).toBe(true);
  });

  it('allows close-enough match (5% tolerance)', () => {
    const card: CardInput = {
      ...baseCard,
      stat: '68% prefer fragrance',
      computedChartData: { datasets: [{ data: [67, 33] }] },
    };
    expect(checkCardStats(card)).toEqual([]);
  });

  it('allows percent-vs-decimal slack (24 vs 0.24)', () => {
    const card: CardInput = {
      ...baseCard,
      stat: '24% growth',
      computedChartData: { datasets: [{ data: [0.24] }] },
    };
    expect(checkCardStats(card)).toEqual([]);
  });
});

describe('stat-checker — superlatives + percentages', () => {
  it('flags superlative without a supporting number', () => {
    const card: CardInput = { ...baseCard, obs: 'YouTube is the biggest platform for this audience.' };
    expect(checkCardStats(card).some(f => f.issue.includes('superlative'))).toBe(true);
  });

  it('flags 200% without a baseline reference', () => {
    const card: CardInput = { ...baseCard, stat: '+200% surge' };
    expect(checkCardStats(card).some(f => f.issue.includes('baseline'))).toBe(true);
  });

  it('accepts 200% when baseline is given', () => {
    const card: CardInput = { ...baseCard, obs: 'Searches grew +200% from 2024 baseline.', stat: '+200%' };
    expect(checkCardStats(card).find(f => f.issue.includes('baseline'))).toBeUndefined();
  });
});

describe('stat-checker — multipliers and shares', () => {
  const card = (stat: string, data: unknown[], obs = ''): CardInput =>
    ({ ...baseCard, stat, obs, computedChartData: { datasets: [{ data }] } } as CardInput);
  const flagged = (c: CardInput) => checkCardStats(c).some(f => f.severity === 'major');

  it('flags a multiplier the chart cannot produce', () => {
    expect(flagged(card('3.5x higher search demand in summer', [260, 260, 320], 'peaks in month 5'))).toBe(true);
  });
  it('accepts a multiplier that is a ratio of two charted values', () => {
    expect(flagged(card('2x more searches in July', [160, 320]))).toBe(false);
  });
  it('reads "1 in 7" as a share of the charted value', () => {
    expect(flagged(card('Roughly 1 in 7 prefer this, 0.7x the average', [{ x: 14.2, y: 0.7 }]))).toBe(false);
  });
  it('flags a share that does not match', () => {
    expect(flagged(card('2 in 3 prefer this', [{ x: 14.2, y: 0.7 }]))).toBe(true);
  });
  it('accepts an index written as a lift', () => {
    expect(flagged(card('62% more likely to play', [{ x: 25.9, y: 1.62 }]))).toBe(false);
  });
});

