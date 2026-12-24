export function efficiencyScore(detour, cost, wRes = 0.5, resilience = 1.0) {
  return ((1 / Math.max(1, detour)) * (1 + wRes * resilience)) / Math.max(0.5, cost);
}
