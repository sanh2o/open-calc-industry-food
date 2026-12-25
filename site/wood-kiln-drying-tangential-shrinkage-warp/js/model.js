export function woodMoveMm(widthMm, coeffPerPct, deltaMcPct) {
  return widthMm * coeffPerPct * deltaMcPct;
}
export function totalShrinkPct(coeffPerPct, mcFrom = 28, mcTo = 8) {
  return coeffPerPct * Math.max(0, mcFrom - mcTo) * 100;
}
