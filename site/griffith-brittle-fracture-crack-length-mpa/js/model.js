export function compute({ crackUm = 10, eGpa = 70, gamma = 0.5 } = {}) {
  const a = Math.max(0.05, Number.isFinite(Number(crackUm)) ? Number(crackUm) : 10) * 1e-6; // m
  const E = Math.max(10, Number.isFinite(Number(eGpa)) ? Number(eGpa) : 70) * 1e9; // Pa
  const g = Math.max(0.1, Number.isFinite(Number(gamma)) ? Number(gamma) : 0.5); // J/m^2
  const sigmaMpa = Math.sqrt((2 * E * g) / (Math.PI * a)) / 1e6;
  const kIc = (sigmaMpa * Math.sqrt(Math.PI * a)); // MPa*sqrt(m)
  return { sigmaMpa, kIc, logCrackUm: Math.log10(a * 1e6) };
}
