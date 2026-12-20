export function coldEconomics(item, { coolCostDay = 1.40, days = 7 } = {}) {
  const weekCost = coolCostDay * days;
  const pctOfValuePerDay = (coolCostDay / item.value_rs_kg) * 100;
  const pctOfValue7d = (weekCost / item.value_rs_kg) * 100;
  const worthCooling7d = pctOfValue7d < 15.0;
  return { ...item, weekCost, pctOfValuePerDay, pctOfValue7d, worthCooling7d };
}
export function summarizeItems(items, opts = {}) {
  return items.map((x) => coldEconomics(x, opts));
}
