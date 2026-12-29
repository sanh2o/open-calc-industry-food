export function compute({ fatPct, caseinPct, moistPct }) {
  const F = Math.max(0.2, Number(fatPct));
  const C = Math.max(1.0, Number(caseinPct));
  const W = Math.max(0.20, Math.min(0.75, Number(moistPct) / 100));
  // Van Slyke & Price (1949): Y = ((0.93*F + C - 0.1) * 1.09) / (1 - W) kg per 100 kg milk
  const solidsCaptured = Math.max(0.5, 0.93 * F + C - 0.1);
  const yieldKgPer100 = (solidsCaptured * 1.09) / (1 - W);
  const milkPerKgCheese = 100 / yieldKgPer100;
  const wheyPerKgCheese = Math.max(0, milkPerKgCheese - 1);
  const fatInDryMatter = (0.93 * F) / (solidsCaptured * 1.09);
  return { yieldKgPer100, milkPerKgCheese, wheyPerKgCheese, fatInDryMatter };
}
