export function compute({ omegaRate, initRadiusUm, days }) {
  const omega = Math.max(5, Number(omegaRate)); // um^3 / day
  const r0 = Math.max(5, Number(initRadiusUm));
  const t = Math.max(1, Number(days));
  const rFinalUm = Math.cbrt(r0 * r0 * r0 + omega * t);
  const volMult = Math.pow(rFinalUm / r0, 3);
  const daysTo50Um = Math.max(0, (Math.pow(50, 3) - Math.pow(r0, 3)) / omega);
  const gritty = rFinalUm >= 50 ? 1 : 0;
  return { rFinalUm, volMult, daysTo50Um, gritty };
}
