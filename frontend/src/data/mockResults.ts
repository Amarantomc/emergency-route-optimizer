import type { AlgorithmId, AlgorithmResults } from '../types/algorithm.types';
import type { Point, Scenario } from '../types/scenario.types';

const BASE: Point[] = [
  { id: 'P1', x: 120, y: 120 }, { id: 'P2', x: 258, y: 76 }, { id: 'P3', x: 410, y: 112 },
  { id: 'P4', x: 520, y: 190 }, { id: 'P5', x: 438, y: 310 }, { id: 'P6', x: 300, y: 345 },
  { id: 'P7', x: 165, y: 300 }, { id: 'P8', x: 78, y: 220 }, { id: 'P9', x: 225, y: 200 },
  { id: 'P10', x: 355, y: 208 }, { id: 'P11', x: 355, y: 278 }, { id: 'P12', x: 205, y: 145 },
  { id: 'P13', x: 490, y: 80 }, { id: 'P14', x: 90, y: 90 }, { id: 'P15', x: 485, y: 350 },
];
const ORDERS: Record<AlgorithmId, number[]> = {
  heldKarp: [0, 1, 2, 12, 3, 4, 14, 10, 5, 6, 7, 13, 11, 8, 9],
  doubleTree: [0, 7, 6, 5, 10, 9, 8, 11, 1, 2, 3, 4, 14, 12, 13],
  christofides: [0, 13, 7, 6, 5, 10, 4, 14, 3, 12, 2, 9, 8, 11, 1],
};
const TIMES: Record<AlgorithmId, number> = { heldKarp: 8, doubleTree: 2, christofides: 4 };

function distance(a: Point, b: Point): number {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function rotateRoute(route: string[], start: string): string[] {
  const cycle = route.slice(0, -1);
  const index = cycle.indexOf(start);
  const ordered = index < 0 ? cycle : [...cycle.slice(index), ...cycle.slice(0, index)];
  return [...ordered, ordered[0] ?? start];
}

function resultsFor(points: Point[], start: string, orders = ORDERS): AlgorithmResults {
  const byId = new Map(points.map((point) => [point.id, point]));
  const results = {} as AlgorithmResults;
  (Object.keys(orders) as AlgorithmId[]).forEach((id) => {
    const raw = orders[id].filter((index) => index < points.length).map((index) => points[index]?.id).filter((value): value is string => Boolean(value));
    const route = rotateRoute([...raw, raw[0] ?? start], start);
    const totalDistance = route.slice(1).reduce((sum, pointId, index) => {
      const from = byId.get(route[index] ?? '');
      const to = byId.get(pointId);
      return sum + (from && to ? distance(from, to) : 0);
    }, 0);
    results[id] = { route, totalDistance: Math.round(totalDistance), executionTimeMs: TIMES[id] + points.length * (id === 'heldKarp' ? 1.7 : 0.35), visitedPoints: points.length };
  });
  return results;
}

export const MOCK_SCENARIOS: Scenario[] = [5, 8, 12].map((count) => {
  const points = BASE.slice(0, count);
  const startPoint = 'P1';
  return { scenarioId: `preset-${count}`, name: count === 5 ? 'Small response' : count === 8 ? 'Regional network' : 'Wide area', pointCount: count, startPoint, points, results: resultsFor(points, startPoint) };
});

export function getScenarioById(id: string): Scenario | undefined { return MOCK_SCENARIOS.find((scenario) => scenario.scenarioId === id); }

export function getScenarioByCount(count: number, startPoint = 'P1'): Scenario {
  const safeCount = Math.max(4, Math.min(15, count));
  const points = BASE.slice(0, safeCount);
  return { scenarioId: `custom-${safeCount}`, name: 'Custom scenario', pointCount: safeCount, startPoint, points, results: resultsFor(points, startPoint) };
}

export function generateRandomScenario(count: number, seed = Math.random()): Scenario {
  const safeCount = Math.max(4, Math.min(15, count));
  let state = Math.floor(seed * 2_147_483_647) || 1;
  const random = () => { state = (state * 16807) % 2147483647; return (state - 1) / 2147483646; };
  const points = Array.from({ length: safeCount }, (_, index) => ({ id: `P${index + 1}`, x: 55 + random() * 490, y: 55 + random() * 310 }));
  const ids = points.map((point) => point.id);
  const orders = {} as Record<AlgorithmId, number[]>;
  (['heldKarp', 'doubleTree', 'christofides'] as AlgorithmId[]).forEach((algorithm) => {
    const rest = ids.slice(1).map((_, index) => index + 1);
    for (let index = rest.length - 1; index > 0; index -= 1) {
      const swap = Math.floor(random() * (index + 1));
      [rest[index], rest[swap]] = [rest[swap]!, rest[index]!];
    }
    orders[algorithm] = [0, ...rest];
  });
  return { scenarioId: `random-${Date.now()}`, name: 'Random demo', pointCount: safeCount, startPoint: ids[0]!, points, results: resultsFor(points, ids[0]!, orders), isRandom: true };
}

export function changeScenarioStart(scenario: Scenario, startPoint: string): Scenario {
  if (!scenario.points.some((point) => point.id === startPoint)) return scenario;
  const orders = {} as Record<AlgorithmId, number[]>;
  (Object.keys(scenario.results) as AlgorithmId[]).forEach((algorithm) => {
    const ids = scenario.results[algorithm].route.slice(0, -1);
    orders[algorithm] = rotateRoute([...ids, ids[0] ?? startPoint], startPoint).slice(0, -1).map((id) => scenario.points.findIndex((point) => point.id === id));
  });
  return { ...scenario, startPoint, results: resultsFor(scenario.points, startPoint, orders) };
}
