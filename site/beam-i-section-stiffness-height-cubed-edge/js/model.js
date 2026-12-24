export function iRect(b, h) {
  return (b * h * h * h) / 12;
}
export function edgeStiffRatio(b, h) {
  return iRect(b, h) / Math.max(1e-9, iRect(h, b));
}
export function edgeStrengthRatio(b, h) {
  return h / Math.max(1e-9, b);
}
