// Cylindrical silo of diameter D, bulk density rho (kg/m3), lateral ratio K, wall friction mu
export function janssenLambdaM(diamM, k = 0.4, mu = 0.45) {
  return diamM / Math.max(0.01, 4 * k * mu);
}
export function janssenPressureKpa(zM, diamM = 6, rho = 800, k = 0.4, mu = 0.45) {
  const lam = janssenLambdaM(diamM, k, mu);
  const pMax = rho * 9.80665 * lam; // Pa
  return (pMax * (1 - Math.exp(-zM / lam))) / 1000;
}
export function hydrostaticKpa(zM, rho = 800) {
  return (rho * 9.80665 * zM) / 1000;
}
