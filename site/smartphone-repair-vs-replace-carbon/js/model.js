export function annualCo2(d, years, { includeBattery = false } = {}) {
  const extra = includeBattery ? d.battery_kg : 0;
  const totalKg = d.mfg_kg + extra + d.use_kg_yr * years;
  const kgPerYr = totalKg / years;
  const mfgSharePct = ((d.mfg_kg + extra) / totalKg) * 100;
  return { years, totalKg, kgPerYr, mfgSharePct };
}
