export function compute({ oilTempC, fryMin, thickMm }) {
  const T = Math.max(120, Math.min(210, Number(oilTempC)));
  const t = Math.max(0.5, Number(fryMin));
  const h = Math.max(1.0, Number(thickMm)); // slice thickness mm
  const superheat = Math.max(10, T - 100);
  // Moisture fraction evaporated from 80% water raw potato
  const evapFrac = Math.min(0.96, 1 - Math.exp((-0.0085 * superheat * t) / Math.sqrt(h / 3.0)));
  // Cooling-phase surface oil retention scales with oil viscosity (~doubling over 40 C drop)
  const viscFactor = Math.exp(0.017 * (180 - T));
  // Surface-to-volume crust fraction scales inversely with thickness^0.45
  const svFactor = Math.pow(6.0 / h, 0.45);
  const oilPct = Math.min(48, 18.5 * viscFactor * svFactor * (0.45 + 0.55 * evapFrac));
  const oilFrac = oilPct / 100;
  // Approximate calorie density kcal per 100 g fried product
  const dryCarbPct = (100 - oilPct) * (0.20 + 0.72 * evapFrac);
  const kcal100g = oilPct * 9 + dryCarbPct * 4;
  return { oilFrac, oilPct, evapFrac, kcal100g };
}
