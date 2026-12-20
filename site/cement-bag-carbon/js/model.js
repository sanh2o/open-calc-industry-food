export function blendCarbon(blend, { bagKg = 50, co2PerKgClinker = 0.825, bags1bhk = 380, carTCo2Yr = 2.4 } = {}) {
  const co2PerKgCement = blend.clinker_ratio * co2PerKgClinker + (1 - blend.clinker_ratio) * 0.04;
  const co2PerBagKg = co2PerKgCement * bagKg;
  const flatCementT = (co2PerBagKg * bags1bhk) / 1000;
  const carYearsEq = flatCementT / Math.max(0.1, carTCo2Yr);
  return { ...blend, co2PerKgCement, co2PerBagKg, flatCementT, carYearsEq };
}
export function summarizeBlends(blends, opts = {}) {
  return blends.map((b) => blendCarbon(b, opts));
}
