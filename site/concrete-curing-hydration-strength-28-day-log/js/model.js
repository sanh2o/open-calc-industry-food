export function cureRatio(days, a = 4.0, b = 0.85) {
  const t = Math.max(0, days);
  return t / (a + b * t);
}
export function cureMPa(days, f28 = 30) {
  return f28 * cureRatio(days);
}
