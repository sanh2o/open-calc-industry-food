export function compute({ radiusNm = 2.0, tempC = 25 } = {}) {
  const r = Math.max(0.5, Number(radiusNm) || 2) * 1e-9; // m
  const T = Math.max(273.15, (Number(tempC) || 25) + 273.15);
  const gamma = 0.0728; // N/m water surface tension
  const vm = 1.807e-5; // m3/mol molar volume of water
  const R = 8.31446;
  // Exact Kelvin equation for wetting water meniscus (cos theta = 1): ln(p/p0) = -2*gamma*Vm / (r*R*T)
  const lnRatio = (-2 * gamma * vm) / (r * R * T);
  const rhCondPct = Math.exp(lnRatio) * 100;
  const capPressBar = (2 * gamma / r) / 1e5;
  return { rhCondPct, capPressBar, dropPct: 100 - rhCondPct, lnRatio };
}
