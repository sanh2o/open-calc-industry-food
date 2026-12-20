export function alangMetrics(ldtMt, { recovery = 0.85, nationalMt = 136.0, co2SavedPerT = 1.4 } = {}) {
  const steelMt = ldtMt * recovery;
  const sharePct = (steelMt / Math.max(1, nationalMt)) * 100;
  const co2SavedMt = steelMt * co2SavedPerT;
  return { steelMt, sharePct, co2SavedMt };
}
export function summarizeYears(years, opts = {}) {
  return years.map((y) => ({ ...y, ...alangMetrics(y.ldt_mt, opts) }));
}
