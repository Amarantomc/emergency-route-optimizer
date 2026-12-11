import type { Point } from '../types/scenario.types';

export function isValidRoute(route: string[], points: Point[], startPoint: string): boolean {
  if (route.length !== points.length + 1 || route[0] !== startPoint || route.at(-1) !== startPoint) return false;
  const visited = route.slice(0, -1);
  return new Set(visited).size === points.length && points.every((point) => visited.includes(point.id));
}
