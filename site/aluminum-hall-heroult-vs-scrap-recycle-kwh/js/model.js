export function aluCo2KgPerKg(kwhPerKg, gridGCo2PerKwh, anodeProcKg = 1.6) {
  // Primary smelting also consumes carbon anodes (~1.6 kg CO2/kg Al); scrap skips anodes!
  const proc = kwhPerKg > 5 ? anodeProcKg : 0;
  return (kwhPerKg * gridGCo2PerKwh) / 1000 + proc;
}
export function energySavedPct(scrapShareFrac, primaryKwh = 14.5, scrapKwh = 0.7) {
  const s = Math.min(1, Math.max(0, scrapShareFrac));
  const mix = (1 - s) * primaryKwh + s * scrapKwh;
  return (1 - mix / primaryKwh) * 100;
}
