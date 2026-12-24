export function machAngleDeg(mach) {
  const m = Math.max(1.0, mach);
  return (Math.asin(1 / m) * 180) / Math.PI;
}
export function boomLagSec(altKm, mach, cMs = 295) {
  const m = Math.max(1.0, mach);
  return ((altKm * 1000) / cMs) * (Math.sqrt(m * m - 1) / m);
}
