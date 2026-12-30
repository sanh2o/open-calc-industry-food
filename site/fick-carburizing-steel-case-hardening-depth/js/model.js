export function compute({ hours = 4, tempC = 925 } = {}) {
  const t = Math.max(0.25, Number.isFinite(Number(hours)) ? Number(hours) : 4) * 3600;
  const T = Math.max(700, Math.min(1150, Number.isFinite(Number(tempC)) ? Number(tempC) : 925)) + 273.15;
  // Carbon diffusion in austenite gamma-iron: D0 = 2.0e-5 m^2/s, Q = 140 kJ/mol, R = 8.314
  const D = 2.0e-5 * Math.exp(-140000 / (8.314 * T));
  const depthMm = 2 * Math.sqrt(D * t) * 1000;
  const hrsFor1mm = Math.pow(0.001 / (2 * Math.sqrt(D)), 2) / 3600;
  return { depthMm, diffExp: D * 1e11, hrsFor1mm, depthSq: depthMm * depthMm };
}
