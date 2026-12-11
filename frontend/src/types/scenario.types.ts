import type { AlgorithmResults } from './algorithm.types';

export interface Point {
  id: string;
  x: number;
  y: number;
}

export interface Scenario {
  scenarioId: string;
  name: string;
  pointCount: number;
  startPoint: string;
  points: Point[];
  results: AlgorithmResults;
  isRandom?: boolean;
}
