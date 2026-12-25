export function preloadKn(torqueNm, diamMm, kFactor) {
  return (torqueNm / (Math.max(0.04, kFactor) * (diamMm / 1000))) / 1000;
}
export function torqueNmFor(preloadKnVal, diamMm, kFactor) {
  return preloadKnVal * 1000 * kFactor * (diamMm / 1000);
}
