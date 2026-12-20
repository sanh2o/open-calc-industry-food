export function kilnConversion(d, { coalRsT = 9500, kilns = 100000, bricksPerKilnM = 4.0 } = {}) {
  const coalSavedPer1k = d.fcbtk_coal_t_per_1k - d.zigzag_coal_t_per_1k;
  const coalSavedPerKilnT = coalSavedPer1k * (bricksPerKilnM * 1000);
  const annualFuelSavingLakh = (coalSavedPerKilnT * coalRsT) / 1e5;
  const paybackYrs = d.retrofit_capex_lakh / Math.max(0.1, annualFuelSavingLakh);
  const pmCutPct = ((d.fcbtk_pm_g_per_1k - d.zigzag_pm_g_per_1k) / d.fcbtk_pm_g_per_1k) * 100;
  const nationalCoalMt = (coalSavedPerKilnT * kilns) / 1e6;
  const nationalCo2Mt = nationalCoalMt * 2.1; // ~2.1 t CO2/t Indian steam coal
  const nationalPmKt = ((d.fcbtk_pm_g_per_1k - d.zigzag_pm_g_per_1k) * bricksPerKilnM * 1000 * kilns) / 1e9;
  return { coalSavedPer1k, coalSavedPerKilnT, annualFuelSavingLakh, paybackYrs, pmCutPct, nationalCoalMt, nationalCo2Mt, nationalPmKt };
}
