export function boilTempC(gaugePsi = 15, baseAtm = 1.0) {
  const P = Math.max(0.3, baseAtm + gaugePsi / 14.696);
  const invT = (1 / 373.15) - (8.31446 / 40660) * Math.log(P);
  return 1 / invT - 273.15;
}
export function cookSpeedup(tempC) {
  return Math.pow(2, (tempC - 100) / 10);
}
