export function loafGas(r, { m3PerKgN = 1.28, flourKg = 0.55, gasUsdM3 = 0.45 } = {}) {
  const wheatKg = flourKg / 0.78; // 78% extraction
  const nKg = wheatKg * r.kg_n_per_kg_wheat;
  const gasM3 = nKg * m3PerKgN;
  const gasCostCents = gasM3 * gasUsdM3 * 100;
  const litresGas = gasM3 * 1000;
  return { ...r, wheatKg, nKg, gasM3, litresGas, gasCostCents };
}
