export function oeeScore(avail, perf, qual) {
  return Math.max(0, avail) * Math.max(0, perf) * Math.max(0, qual);
}
export function oeePct(avail, perf, qual) {
  return oeeScore(avail, perf, qual) * 100;
}
export function hiddenCapacityGainPct(fromOee, toOee) {
  return (toOee / Math.max(1e-6, fromOee) - 1) * 100;
}
