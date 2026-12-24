export function haPerMwAvg(eff, insolWm2 = 200) {
  return 100 / (Math.max(50, insolWm2) * Math.max(0.001, eff));
}
export function landAdvantage(effA, effB) { return effA / Math.max(0.0001, effB); }
