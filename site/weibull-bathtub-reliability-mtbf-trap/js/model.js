export function weibullR(t, eta, beta) {
  return Math.exp(-Math.pow(Math.max(0, t) / Math.max(1e-6, eta), beta));
}
export function weibullHazard(t, eta, beta) {
  const x = Math.max(1e-3, t) / Math.max(1e-6, eta);
  return (beta / eta) * Math.pow(x, beta - 1);
}
export function b10Life(eta, beta) {
  // Time at which 10% have failed (R = 0.90)
  return eta * Math.pow(-Math.log(0.90), 1 / beta);
}
