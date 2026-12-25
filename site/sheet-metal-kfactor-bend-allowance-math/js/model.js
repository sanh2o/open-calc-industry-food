export function bendMetrics(angleDeg, radiusMm, thickMm, kFactor = 0.40) {
  const rad = (angleDeg * Math.PI) / 180;
  const ba = rad * (radiusMm + kFactor * thickMm);
  const ossb = Math.tan(rad / 2) * (radiusMm + thickMm);
  const bd = 2 * ossb - ba;
  return { ba, ossb, bd };
}
