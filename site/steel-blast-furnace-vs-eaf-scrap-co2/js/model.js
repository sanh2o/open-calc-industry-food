// gridKgPerKwh = t CO2 / MWh
export function steelCo2Tons(processT, mwhPerTon, gridTPerMwh) {
  return processT + mwhPerTon * gridTPerMwh;
}
export function blendedSteelCo2(scrapShare, gridTPerMwh = 0.40) {
  const bof = steelCo2Tons(2.1, 0.15, gridTPerMwh);
  const eaf = steelCo2Tons(0.08, 0.55, gridTPerMwh);
  return (1 - scrapShare) * bof + scrapShare * eaf;
}
