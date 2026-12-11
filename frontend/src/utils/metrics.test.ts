import { describe, expect, it } from 'vitest';
import { MOCK_SCENARIOS } from '../data/mockResults';
import { calculateComparisonMetrics } from './metrics';

describe('calculateComparisonMetrics', () => {
  it('uses the shortest supplied distance and Held–Karp as percentage baseline', () => {
    const metrics = calculateComparisonMetrics(MOCK_SCENARIOS[0]!.results);
    expect(metrics.shortestAlgorithm).toBe('heldKarp');
    expect(metrics.distanceGapPercent.heldKarp).toBe(0);
    expect(metrics.distanceGapPercent.doubleTree).toBeGreaterThanOrEqual(0);
  });
  it('computes time differences relative to Held–Karp', () => {
    const metrics = calculateComparisonMetrics(MOCK_SCENARIOS[1]!.results);
    expect(metrics.timeGapMs.heldKarp).toBe(0);
    expect(metrics.timeGapMs.doubleTree).toBeLessThan(0);
  });
});
