export function compute({ moistPct = 13, tempC = 25 } = {}) {
  const M = Math.max(4, Math.min(28, Number.isFinite(Number(moistPct)) ? Number(moistPct) : 13));
  const T = (Number.isFinite(Number(tempC)) ? Number(tempC) : 25) + 273.15;
  // Henderson wheat isotherm calibrated to 13% ≈ 58% RH, 17% ≈ 83% RH at 25 °C
  const erh = Math.max(0.05, Math.min(0.999, 1 - Math.exp(-3.17e-6 * T * Math.pow(M, 2.66))));
  const rhPct = erh * 100;
  const moldRisk = rhPct >= 70 ? 1 : 0;
  return { rhPct, aw: erh, moldRisk, marginPp: 70 - rhPct };
}
