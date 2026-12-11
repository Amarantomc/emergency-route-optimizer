export type AlgorithmId = 'heldKarp' | 'doubleTree' | 'christofides';

export interface AlgorithmDefinition {
  id: AlgorithmId;
  name: string;
  shortName: string;
  color: string;
  kind: string;
  theory: string;
  guarantee?: string;
}

export interface AlgorithmResult {
  route: string[];
  totalDistance: number;
  executionTimeMs: number;
  visitedPoints: number;
}

export type AlgorithmResults = Record<AlgorithmId, AlgorithmResult>;
