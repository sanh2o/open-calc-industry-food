export function extractPct(min, k) {
  return 100 * (1 - Math.exp(-Math.max(0, k) * Math.max(0, min)));
}
export function buzzToBitter(min, kCaff = 0.55, kTan = 0.14) {
  return extractPct(min, kCaff) / Math.max(1e-6, extractPct(min, kTan));
}
