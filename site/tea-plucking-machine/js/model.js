export function pluckEconomics(region, { wageRs = 250, handKg = 24, shearKg = 68, qualityDiscOverride = null } = {}) {
  const disc = qualityDiscOverride ?? region.quality_disc_pct;
  const handCostKg = wageRs / handKg;
  const shearCostKg = (wageRs + 90) / shearKg; // +Rs 30 diff + Rs 60 tool amort
  const harvestSavingKg = handCostKg - shearCostKg;
  const qualityPenaltyKg = region.leaf_price * disc;
  const netGainKg = harvestSavingKg - qualityPenaltyKg;
  const breakevenDiscPct = (harvestSavingKg / Math.max(1, region.leaf_price)) * 100;
  return { ...region, discPct: disc * 100, handCostKg, shearCostKg, harvestSavingKg, qualityPenaltyKg, netGainKg, machineWins: netGainKg > 0, breakevenDiscPct };
}
export function summarizeRegions(regions, opts = {}) {
  return regions.map((r) => pluckEconomics(r, opts));
}
