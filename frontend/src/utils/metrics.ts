import type { AlgorithmId, AlgorithmResults } from '../types/algorithm.types';
import type { ComparisonMetrics } from '../types/metrics.types';

const IDS: AlgorithmId[] = ['heldKarp', 'doubleTree', 'christofides'];

export function calculateComparisonMetrics(results: AlgorithmResults): ComparisonMetrics {
  const shortestAlgorithm = IDS.reduce((best, id) => results[id].totalDistance < results[best].totalDistance ? id : best, IDS[0]);
  const baseline = results.heldKarp.totalDistance || 1;
  return {
    shortestAlgorithm,
    distanceGapPercent: Object.fromEntries(IDS.map((id) => [id, Number((((results[id].totalDistance - baseline) / baseline) * 100).toFixed(1))])) as Record<AlgorithmId, number>,
    timeGapMs: Object.fromEntries(IDS.map((id) => [id, Number((results[id].executionTimeMs - results.heldKarp.executionTimeMs).toFixed(1))])) as Record<AlgorithmId, number>,
    qualityLabel: Object.fromEntries(IDS.map((id) => [id, id === shortestAlgorithm ? 'Best distance' : `${Math.max(0, ((results[id].totalDistance - results[shortestAlgorithm].totalDistance) / results[shortestAlgorithm].totalDistance * 100)).toFixed(1)}% from best`])) as Record<AlgorithmId, string>,
  };
}
