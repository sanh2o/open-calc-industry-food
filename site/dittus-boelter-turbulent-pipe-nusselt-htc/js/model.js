export function compute({ reynolds = 50000, prandtl = 5.0, diamMm = 25 } = {}) {
  const Re = Math.max(10000, Number(reynolds) || 50000);
  const Pr = Math.max(0.6, Number(prandtl) || 5.0);
  const dM = Math.max(5, Number(diamMm) || 25) / 1000;
  const nu = 0.023 * Math.pow(Re, 0.8) * Math.pow(Pr, 0.4);
  const kFluid = Pr < 1.5 ? 0.026 : 0.62; // air vs warm water approx
  const hWm2K = (nu * kFluid) / dM;
  return { nusselt: nu, hWm2K, kFluid, rConvCm2K: 10000 / hWm2K };
}
