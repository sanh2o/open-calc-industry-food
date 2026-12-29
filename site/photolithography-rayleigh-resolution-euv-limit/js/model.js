export function compute({ lambdaNm, na, k1 }) {
  const lam = Math.max(5, Number(lambdaNm));
  const NA = Math.max(0.15, Math.min(1.45, Number(na)));
  const k = Math.max(0.25, Math.min(0.80, Number(k1)));
  const resNm = (k * lam) / NA; // Rayleigh critical dimension half-pitch
  const dofNm = (0.5 * lam) / (NA * NA); // Rayleigh depth of focus (k2 = 0.5)
  // Relative areal density vs 193nm Dry ArF baseline (79.5 nm)
  const baseRes = (0.35 * 193) / 0.85;
  const densityX = Math.pow(baseRes / resNm, 2);
  const siliconAtomsDof = dofNm / 0.543; // silicon lattice constant 0.543 nm
  return { resNm, dofNm, densityX, siliconAtomsDof };
}
