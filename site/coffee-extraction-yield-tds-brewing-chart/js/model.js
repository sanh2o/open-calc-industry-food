export function extractionYieldPct(doseG, bevG, tdsPct) {
  return (bevG * tdsPct) / Math.max(1, doseG);
}
export function brewRatio(doseG, bevG) {
  return bevG / Math.max(1, doseG);
}
export function flavorZone(eyPct) {
  if (eyPct < 18) return 'Under-extracted (sour / sharp)';
  if (eyPct > 22) return 'Over-extracted (bitter / dry)';
  return 'SCA Sweet Spot (18–22% EY)';
}
