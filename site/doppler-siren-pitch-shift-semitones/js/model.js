export const C_SOUND = 343;
export function passRatio(speedKmh, cMs = C_SOUND) {
  const v = Math.min(cMs * 0.9, Math.max(0, speedKmh) / 3.6);
  return (cMs + v) / (cMs - v);
}
export function dropSemitones(speedKmh, cMs = C_SOUND) {
  return 12 * Math.log2(passRatio(speedKmh, cMs));
}
