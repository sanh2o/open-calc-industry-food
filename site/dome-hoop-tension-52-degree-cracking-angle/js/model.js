export function hoopNorm(deg) {
  const c = Math.cos((Math.max(0, Math.min(90, deg)) * Math.PI) / 180);
  const v = c - 1 / (1 + c);
  return Math.abs(v) < 1e-12 ? 0 : v;
}
export function goldenCrackDeg() {
  return (Math.acos((Math.sqrt(5) - 1) / 2) * 180) / Math.PI;
}
