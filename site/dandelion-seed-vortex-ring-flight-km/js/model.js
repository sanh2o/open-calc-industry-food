export function driftMeters(heightM, vFallMs, windMs) {
  return (Math.max(0.5, heightM) / Math.max(0.05, vFallMs)) * Math.max(0, windMs);
}
export function hangSeconds(heightM, vFallMs) {
  return Math.max(0.5, heightM) / Math.max(0.05, vFallMs);
}
