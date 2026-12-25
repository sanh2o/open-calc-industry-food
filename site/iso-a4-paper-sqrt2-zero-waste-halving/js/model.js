export function aSeriesMm(n) {
  // Exact theoretical A_n dims keeping A0 = 1 m^2, ratio sqrt(2)
  const w = Math.pow(2, -0.25 - n / 2) * 1000;
  const h = Math.pow(2, 0.25 - n / 2) * 1000;
  return { n, w, h, ratio: h / w, areaM2: (w * h) / 1e6 };
}
export function sheetMassG(n, gsm = 80) {
  return aSeriesMm(n).areaM2 * gsm;
}
export function foldedRatio(origRatio) {
  // Fold long side in half: new ratio = max(orig/2, 1/(orig/2))
  const half = origRatio / 2;
  return half >= 1 ? half : 1 / half;
}
