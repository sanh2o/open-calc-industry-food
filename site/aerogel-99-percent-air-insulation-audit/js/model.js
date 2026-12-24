export function equivCm(rValue, kWmK) {
  return 100 * Math.max(0.1, rValue) * Math.max(0.005, kWmK);
}
