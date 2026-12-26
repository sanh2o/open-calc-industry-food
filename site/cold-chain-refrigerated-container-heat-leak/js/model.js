export function heatLeakKw(tOutC, tInC, uaWk = 56) {
  return (uaWk * Math.max(0, tOutC - tInC)) / 1000;
}
export function compressorKw(tOutC, tInC, cop = 1.6, uaWk = 56) {
  return heatLeakKw(tOutC, tInC, uaWk) / Math.max(0.2, cop);
}
export function dailyKwh(tOutC, tInC, cop = 1.6, uaWk = 56) {
  return compressorKw(tOutC, tInC, cop, uaWk) * 24;
}
