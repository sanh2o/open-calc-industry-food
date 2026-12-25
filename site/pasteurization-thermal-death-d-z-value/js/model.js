// Illustrative milk pathogen reference: D_63 = 180 s (3 min), z = 6.5 C
export function dValueSec(tempC, dRef = 180, tRef = 63, zC = 6.5) {
  return dRef * Math.pow(10, (tRef - tempC) / zC);
}
export function logReduction(tempC, holdSec, dRef = 180, tRef = 63, zC = 6.5) {
  return holdSec / dValueSec(tempC, dRef, tRef, zC);
}
export function holdTimeForLog(targetLog, tempC, dRef = 180, tRef = 63, zC = 6.5) {
  return targetLog * dValueSec(tempC, dRef, tRef, zC);
}
