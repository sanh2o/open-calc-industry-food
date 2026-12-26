export function tierVarianceMult(leadL, windowP) {
  const r = Math.max(0, leadL) / Math.max(1, windowP);
  return 1 + 2 * r + 2 * r * r;
}
export function chainVarianceMult(tiers, leadL, windowP) {
  return Math.pow(tierVarianceMult(leadL, windowP), Math.max(1, tiers));
}
export function chainStdMult(tiers, leadL, windowP) {
  return Math.sqrt(chainVarianceMult(tiers, leadL, windowP));
}
