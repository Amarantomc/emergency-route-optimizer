import type { AlgorithmId } from './algorithm.types';

export interface ComparisonMetrics {
  shortestAlgorithm: AlgorithmId;
  distanceGapPercent: Record<AlgorithmId, number>;
  timeGapMs: Record<AlgorithmId, number>;
  qualityLabel: Record<AlgorithmId, string>;
}
