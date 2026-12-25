function erfc(x) {
  const z = Math.abs(x);
  const t = 1 / (1 + 0.5 * z);
  const r = t * Math.exp(-z * z - 1.26551223 + t * (1.00002368 + t * (0.37409196 + t * (0.09678418 + t * (-0.18628806 + t * (0.27886807 + t * (-1.13520398 + t * (1.48851587 + t * (-0.82215223 + t * 0.17087277)))))))));
  return x >= 0 ? r : 2 - r;
}
export function tailProb(z) {
  return 0.5 * erfc(z / Math.SQRT2);
}
export function cpkCalc(mean, sigma, lsl, usl) {
  return Math.min((usl - mean) / (3 * sigma), (mean - lsl) / (3 * sigma));
}
export function dpmoFromBounds(mean, sigma, lsl, usl) {
  const pLow = tailProb((mean - lsl) / sigma);
  const pHigh = tailProb((usl - mean) / sigma);
  return (pLow + pHigh) * 1e6;
}
