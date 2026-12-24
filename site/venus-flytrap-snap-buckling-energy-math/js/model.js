export function powerAmp(tChargeS, tSnapS, eta = 0.7) {
  return (Math.max(0.01, tChargeS) * Math.max(0.1, eta)) / Math.max(0.0005, tSnapS);
}
export function snapPowerMw(energyMj, tSnapS) {
  return Math.max(0, energyMj) / Math.max(0.0005, tSnapS);
}
