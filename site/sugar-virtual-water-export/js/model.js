export function virtualWater(exportMt, { litresPerKg = 2000, blueShare = 0.60, lpcd = 135 } = {}) {
  const totalBcm = (exportMt * 1e9 * litresPerKg) / 1e12; // 1 bcm = 1e12 L
  const blueBcm = totalBcm * blueShare;
  const peopleYrM = (blueBcm * 1e12) / (lpcd * 365 * 1e6);
  return { totalBcm, blueBcm, peopleYrM };
}
export function summarizeSeasons(years, opts = {}) {
  return years.map((y) => ({ ...y, ...virtualWater(y.export_mt, opts) }));
}
