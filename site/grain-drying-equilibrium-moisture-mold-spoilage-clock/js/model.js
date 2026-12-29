export function compute({ moistPct, tempC, targetPct, tonnes }) {
  const m1 = Math.max(9, Math.min(28, Number(moistPct)));
  const T = Math.max(0, Math.min(45, Number(tempC)));
  const m2 = Math.max(9, Math.min(m1, Number(targetPct)));
  const M = Math.max(1, Number(tonnes));
  // ASABE / Saul-Steele safe storage time (days to 0.5% dry-matter mold loss)
  const safeDays = Math.min(2000, 140 * Math.exp(-0.44 * (m1 - 15.5)) * Math.exp(-0.135 * (T - 15)));
  const driedSafeDays = Math.min(2000, 140 * Math.exp(-0.44 * (m2 - 15.5)) * Math.exp(-0.135 * (T - 15)));
  // Exact wet-basis water mass removed: M * (w1 - w2) / (1 - w2)
  const w1 = m1 / 100, w2 = m2 / 100;
  const waterRemovedT = Math.max(0, (M * (w1 - w2)) / (1 - w2));
  // Industrial heated-air grain dryer uses ~4.5 MJ per kg water evaporated (1.25 MWh/t water)
  const dryingMwh = waterRemovedT * 1.25;
  return { safeDays, driedSafeDays, waterRemovedT, dryingMwh };
}
