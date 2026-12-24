export function rainbowAngleDeg(incDeg, n = 1.333) {
  const i = (incDeg * Math.PI) / 180;
  const r = Math.asin(Math.min(1, Math.sin(i) / Math.max(1.01, n)));
  return ((4 * r - 2 * i) * 180) / Math.PI;
}
export function peakRainbowDeg(n = 1.333) {
  const cosI = Math.sqrt(Math.max(0, (n * n - 1) / 3));
  const iDeg = (Math.acos(Math.min(1, cosI)) * 180) / Math.PI;
  return rainbowAngleDeg(iDeg, n);
}
