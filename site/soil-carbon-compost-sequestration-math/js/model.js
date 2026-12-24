export const CO2_C = 44 / 12;
export function co2LockedTonnes(wetTonnes, retention = 0.15, dryFrac = 0.5, cFrac = 0.4) {
  return Math.max(0, wetTonnes) * dryFrac * cFrac * Math.max(0, Math.min(1, retention)) * CO2_C;
}
