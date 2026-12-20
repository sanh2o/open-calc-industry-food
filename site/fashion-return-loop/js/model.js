export function returnImpact(cat, { returnRateOverride = null, salvageLossPct = 0.08 } = {}) {
  const r = returnRateOverride ?? cat.return_rate;
  const tripsPerKeptOrder = 1 / Math.max(0.1, 1 - r);
  const extraReturnsPerKept = tripsPerKeptOrder - 1;
  const logisticsPerKeptRs = extraReturnsPerKept * cat.rev_cost_rs;
  const damagePerKeptRs = extraReturnsPerKept * cat.aov_rs * salvageLossPct;
  const totalTaxPerKeptRs = logisticsPerKeptRs + damagePerKeptRs;
  const taxPctOfAov = (totalTaxPerKeptRs / cat.aov_rs) * 100;
  const co2PerKeptKg = cat.fwd_co2_kg + extraReturnsPerKept * (cat.fwd_co2_kg + cat.rev_co2_kg);
  const co2Mult = co2PerKeptKg / cat.fwd_co2_kg;
  return { ...cat, rPct: r * 100, tripsPerKeptOrder, extraReturnsPerKept, logisticsPerKeptRs, damagePerKeptRs, totalTaxPerKeptRs, taxPctOfAov, co2PerKeptKg, co2Mult };
}
export function summarizeCategories(cats, opts = {}) {
  return cats.map((c) => returnImpact(c, opts));
}
