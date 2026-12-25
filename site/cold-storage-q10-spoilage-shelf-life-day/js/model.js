export function shelfLifeDays(lifeRef, tRefC, actualC, q10 = 3.0) {
  return lifeRef * Math.pow(q10, (tRefC - actualC) / 10);
}
export function spoilageRateRatio(tRefC, actualC, q10 = 3.0) {
  return Math.pow(q10, (actualC - tRefC) / 10);
}
