export function compute({ tempC = 25, dgKj = 75 } = {}) {
  const T = (Number.isFinite(Number(tempC)) ? Number(tempC) : 25) + 273.15;
  const dG = Math.max(30, Math.min(130, Number.isFinite(Number(dgKj)) ? Number(dgKj) : 75)) * 1000; // J/mol
  const R = 8.314462;
  const pre = 2.08366e10 * T; // (kB / h) * T
  const lnK = Math.log(pre) - dG / (R * T);
  const refLnK = Math.log(2.08366e10 * 298.15) - 75000 / (R * 298.15);
  const relSpeed = Math.exp(Math.min(25, lnK - refLnK));
  const log10Speed = (lnK - refLnK) / Math.LN10;
  return { relSpeed, log10Speed, log10K: lnK / Math.LN10 };
}
