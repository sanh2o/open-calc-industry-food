export function compute({ radiusNm = 25 } = {}) {
  const r = Math.max(2, Number(radiusNm) || 25) * 1e-9; // m
  // Ice-water properties: gamma_sl = 0.033 N/m, Tm = 273.15 K, rho = 917 kg/m3, Lf = 334000 J/kg
  const gamma = 0.033, Tm = 273.15, rho = 917, Lf = 334000;
  const deltaTC = (2 * gamma * Tm) / (rho * Lf * r);
  const meltTempC = -deltaTC;
  const radiusUm = r * 1e6;
  return { deltaTC, meltTempC, radiusUm, ratioVs10nm: 10 / (r * 1e9) };
}
