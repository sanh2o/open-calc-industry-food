export function waterToRemoveKg(freshKg, mcInitPct, mcFinalPct) {
  const dryKg = freshKg * (1 - mcInitPct / 100);
  const finalKg = dryKg / Math.max(0.05, 1 - mcFinalPct / 100);
  return { dryKg, finalKg, waterKg: Math.max(0, freshKg - finalKg) };
}
export function latentKwh(waterKg) {
  return (waterKg * 2.26) / 3.6; // 2.26 MJ/kg ÷ 3.6 MJ/kWh
}
export function solarAreaM2(waterKg, eff = 0.35, kwhM2Day = 5.5) {
  return latentKwh(waterKg) / (Math.max(0.05, eff) * Math.max(1, kwhM2Day));
}
