import { changeScenarioStart, generateRandomScenario, getScenarioByCount, getScenarioById } from '../data/mockResults';
import type { AlgorithmResults } from '../types/algorithm.types';
import type { Scenario } from '../types/scenario.types';

export interface ComparisonRequest { scenarioId: string; startPoint?: string; scenario?: Scenario }
export interface ComparisonResponse { scenario: Scenario; results: AlgorithmResults; source: 'demo' }
export interface OptimizationService {
  getScenario(scenarioId: string): Promise<Scenario>;
  getOptimizationResults(scenarioId: string): Promise<AlgorithmResults>;
  runComparison(request: ComparisonRequest): Promise<ComparisonResponse>;
}

export const optimizationService: OptimizationService = {
  async getScenario(scenarioId) {
    const count = Number(scenarioId.match(/\d+/)?.[0] ?? 8);
    return getScenarioById(scenarioId) ?? getScenarioByCount(count);
  },
  async getOptimizationResults(scenarioId) { return (await this.getScenario(scenarioId)).results; },
  async runComparison(request) {
    const base = request.scenario ?? (request.scenarioId.startsWith('random-') ? generateRandomScenario(8) : await this.getScenario(request.scenarioId));
    const scenario = request.startPoint ? changeScenarioStart(base, request.startPoint) : base;
    await new Promise((resolve) => window.setTimeout(resolve, 750));
    return { scenario, results: scenario.results, source: 'demo' };
  },
};

export async function makeRandomScenario(count: number): Promise<Scenario> { return generateRandomScenario(count); }
export function getDefaultScenario(): Scenario { return getScenarioByCount(8); }
export function getPresetScenario(count: number): Scenario { return getScenarioById(`preset-${count}`) ?? getScenarioByCount(count); }
export function withStartPoint(scenario: Scenario, pointId: string): Scenario { return changeScenarioStart(scenario, pointId); }
