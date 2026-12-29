export function compute({ diamUm, viscMpaS, bottleCm }) {
  const d = Math.max(0.1, Number(diamUm)) * 1e-6; // m fat globule diameter
  const eta = Math.max(0.5, Number(viscMpaS)) * 1e-3; // Pa*s serum viscosity
  const H = Math.max(5, Number(bottleCm)) / 100; // m bottle height
  const deltaRho = 115; // kg/m^3 (skim 1035 - milkfat 920)
  const g = 9.81;
  const vMs = (deltaRho * g * d * d) / (18 * eta); // Stokes rise velocity m/s
  const riseMmHr = vMs * 1000 * 3600;
  // Time for typical droplet to rise half the bottle height (H/2)
  const creamHours = (H / 2) / vMs / 3600;
  const creamDays = creamHours / 24;
  const gainVs4Um = Math.pow(4.0 / Math.max(0.1, Number(diamUm)), 2);
  return { riseMmHr, creamHours, creamDays, gainVs4Um };
}
