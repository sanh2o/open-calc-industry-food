export function compute({ tempC, lmpK, cConst }) {
  const Tk = Math.max(400, Number(tempC) + 273.15); // Kelvin
  const P = Math.max(15000, Number(lmpK) * 1000); // Larson-Miller parameter K
  const C = Math.max(10, Math.min(25, Number(cConst)));
  const log10Hr = P / Tk - C;
  const ruptureHr = Math.pow(10, Math.min(8, Math.max(-2, log10Hr)));
  const ruptureYr = ruptureHr / 8760;
  // Exact local delta-T that halves rupture life: d(log10 t)/dT = -P / Tk^2
  const halvingDeltaC = (Math.log10(2) * Tk * Tk) / P;
  return { ruptureHr, ruptureYr, halvingDeltaC, log10Hr };
}
