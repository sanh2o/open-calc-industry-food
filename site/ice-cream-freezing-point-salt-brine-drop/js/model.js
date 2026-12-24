export function freezeTempC(saltGPerKg, i = 2, eutectic = -21.1) {
  const m = Math.max(0, saltGPerKg) / 58.44;
  const v = Math.max(eutectic, -(i * 1.86 * m));
  return Math.abs(v) < 1e-12 ? 0 : v;
}
