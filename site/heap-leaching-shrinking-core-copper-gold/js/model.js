export function compute({ rockMm, targetRec, porosity }) {
  const d = Math.max(2, Number(rockMm)); // mm crushed ore diameter
  const X = Math.max(0.05, Math.min(0.99, Number(targetRec))); // target extraction fraction
  const fp = Math.max(0.3, Number(porosity)); // relative pore diffusivity factor
  // Complete-leach timescale tau calibrated to 450 d at d=12 mm, fp=1.0
  const tauDays = 450 * Math.pow(d / 12, 2) / fp;
  // Levenspiel shrinking-core ash/pore-diffusion control: t/tau = 1 - 3(1-X)^(2/3) + 2(1-X)
  const fracTau = 1 - 3 * Math.pow(1 - X, 2 / 3) + 2 * (1 - X);
  const leachDays = tauDays * fracTau;
  const days50 = tauDays * (1 - 3 * Math.pow(0.5, 2 / 3) + 1.0);
  const tailRatio = leachDays / Math.max(1e-9, days50);
  return { tauDays, fracTau, leachDays, tailRatio };
}
