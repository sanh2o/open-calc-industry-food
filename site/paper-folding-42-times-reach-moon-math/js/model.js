export function foldHeightM(folds, t0Mm = 0.1) {
  return (t0Mm / 1000) * Math.pow(2, Math.max(0, folds));
}
export function foldLog10M(folds, t0Mm = 0.1) {
  return Math.log10(t0Mm / 1000) + Math.max(0, folds) * Math.log10(2);
}
