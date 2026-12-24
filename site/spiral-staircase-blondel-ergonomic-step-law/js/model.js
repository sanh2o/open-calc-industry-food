export function blondelMm(rMm, tMm) {
  return 2 * Math.max(0, rMm) + Math.max(0, tMm);
}
export function stairPitchDeg(rMm, tMm) {
  return (Math.atan2(Math.max(0, rMm), Math.max(1, tMm)) * 180) / Math.PI;
}
export function blondelVerdict(b) {
  if (b < 580) return 'Too cramped';
  if (b < 600) return 'Short stride';
  if (b <= 650) return 'IDEAL!';
  return 'Too stretched';
}
