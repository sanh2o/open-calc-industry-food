export function feedKgPerEdibleKg(fcr, ediblePct) {
  return fcr / Math.max(0.05, ediblePct / 100);
}
export function feedKgPerProteinKg(fcr, ediblePct, protPct) {
  return feedKgPerEdibleKg(fcr, ediblePct) / Math.max(0.05, protPct / 100);
}
