import { describe, expect, it } from 'vitest';
import { MOCK_SCENARIOS, generateRandomScenario, getScenarioByCount } from '../data/mockResults';
import { isValidRoute } from './routeValidation';

describe('isValidRoute', () => {
  it('accepts fixture routes that visit every point once and return to origin', () => {
    for (const scenario of MOCK_SCENARIOS) {
      for (const result of Object.values(scenario.results)) expect(isValidRoute(result.route, scenario.points, scenario.startPoint)).toBe(true);
    }
  });
  it('rejects duplicate or missing locations', () => {
    const scenario = getScenarioByCount(5);
    expect(isValidRoute(['P1', 'P2', 'P2', 'P4', 'P5', 'P1'], scenario.points, 'P1')).toBe(false);
    expect(isValidRoute(['P1', 'P2', 'P3', 'P4', 'P5'], scenario.points, 'P1')).toBe(false);
  });
  it('creates valid demonstration routes for random scenarios', () => {
    const scenario = generateRandomScenario(9, 0.41);
    for (const result of Object.values(scenario.results)) expect(isValidRoute(result.route, scenario.points, scenario.startPoint)).toBe(true);
  });
  it('keeps every configured point count and selectable origin valid', () => {
    for (let count = 4; count <= 15; count += 1) {
      const base = getScenarioByCount(count);
      for (const point of base.points) {
        const reordered = base.results.heldKarp.route;
        const startIndex = reordered.indexOf(point.id);
        const cycle = reordered.slice(0, -1);
        const route = [...cycle.slice(startIndex), ...cycle.slice(0, startIndex)];
        expect(isValidRoute([...route, point.id], base.points, point.id)).toBe(true);
      }
    }
  });
});
