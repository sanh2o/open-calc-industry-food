export function doubleHours(tempC, q10 = 2.0, tRef = 27, dRef = 1.5) {
  return dRef * Math.pow(q10, (tRef - tempC) / 10);
}
export function doughVol(hours, tempC, cap = 3.5) {
  return Math.min(cap, Math.pow(2, Math.max(0, hours) / doubleHours(tempC)));
}
