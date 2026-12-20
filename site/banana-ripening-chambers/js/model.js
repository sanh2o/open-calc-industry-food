export function crf(r, n) {
  return (r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
}
export function ripeningCostPerTonne(d, annualTonnes, { capexRs = null, carbideRs = null } = {}) {
  const capex = capexRs ?? d.chamber_capex_rs;
  const carbide = carbideRs ?? d.carbide_rs_t;
  const annFixed = capex * crf(d.wacc, d.life_yrs) + d.annual_fixed_rs;
  const ethTotalPerT = annFixed / Math.max(1, annualTonnes) + d.ethylene_var_rs_t;
  return { annualTonnes, annFixed, ethTotalPerT, ethPerKg: ethTotalPerT / 1000, carbidePerT: carbide, premiumPerKg: (ethTotalPerT - carbide) / 1000, ratio: ethTotalPerT / carbide };
}
export function summarizeVolumes(d, opts = {}) {
  return d.volumes_t_yr.map((t) => ripeningCostPerTonne(d, t, opts));
}
