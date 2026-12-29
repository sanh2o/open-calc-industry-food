export function compute({ transpLKg, soilLossMult, vaporRecovPct, elecKwhKg }) {
  const Tr = Math.max(5, Number(transpLKg));
  const loss = Math.max(0, Number(soilLossMult));
  const rec = Math.max(0, Math.min(0.95, Number(vaporRecovPct) / 100));
  const kwh = Math.max(0, Number(elecKwhKg));
  // Net water needed = crop tissue (~0.95 L/kg) + unrecovered transpiration + soil/drainage loss
  const netWaterLKg = 0.95 + Tr * (1 - rec) + Tr * loss;
  const savedVsFloodPct = 1 - netWaterLKg / 252.95;
  const litersSavedPerKwh = kwh > 0 ? Math.max(0, 252.95 - netWaterLKg) / kwh : 0;
  return { netWaterLKg, savedVsFloodPct, litersSavedPerKwh, elecKwhKg: kwh };
}
