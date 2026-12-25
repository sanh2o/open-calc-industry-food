// vc in m/min, diamMm in mm
export function spindleRpm(vcMmin, diamMm) {
  return (1000 * vcMmin) / (Math.PI * Math.max(0.5, diamMm));
}
export function feedMmMin(rpm, flutes, chipLoadMm) {
  return rpm * flutes * chipLoadMm;
}
export function mrrCm3Min(feed, depthMm, widthMm) {
  return (feed * depthMm * widthMm) / 1000;
}
