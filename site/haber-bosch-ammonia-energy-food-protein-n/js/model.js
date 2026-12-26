export const N_FRAC_NH3 = 28.014 / (28.014 + 6.048); // exact 82.24%
export function nitrogenFromNh3Tons(nh3Tons) {
  return Math.max(0, nh3Tons) * N_FRAC_NH3;
}
export function kwhPerTonNh3(gjPerT) {
  return (Math.max(0, gjPerT) * 1000) / 3.6;
}
export function peopleFedPerTonN(nTons, gProteinPerDay = 60, nUseEff = 0.45) {
  // Protein is ~16% nitrogen -> ~6.25 g protein per g N
  const annualNPerPersonKg = (gProteinPerDay / 6.25) * 365 / 1000;
  return (Math.max(0, nTons) * 1000 * nUseEff) / annualNPerPersonKg;
}
