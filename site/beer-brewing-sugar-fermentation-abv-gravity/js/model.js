export const ETHANOL_MASS_YIELD = (2 * 46.068) / 180.156; // 0.5114
export function abvPct(og, fg) {
  return Math.max(0, (og - fg) * 131.25);
}
export function apparentAttenuationPct(og, fg) {
  const pts = og - 1;
  return pts > 0 ? ((og - fg) / pts) * 100 : 0;
}
export function co2GramsFromSugar(sugarG) {
  return Math.max(0, sugarG) * (1 - ETHANOL_MASS_YIELD);
}
