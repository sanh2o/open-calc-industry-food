export function compute({ pressBar = 80, diamMm = 500, wallMm = 10 } = {}) {
  const P = Math.max(0.5, Number.isFinite(Number(pressBar)) ? Number(pressBar) : 80) * 0.1; // MPa
  const D = Math.max(10, Number.isFinite(Number(diamMm)) ? Number(diamMm) : 500);
  const t = Math.max(0.05, Number.isFinite(Number(wallMm)) ? Number(wallMm) : 10);
  const hoopMpa = (P * D) / (2 * t);
  const axialMpa = hoopMpa / 2;
  const yieldRef = 350; // MPa typical pipeline steel
  return { hoopMpa, axialMpa, ratio: hoopMpa / axialMpa, fosSteel: yieldRef / hoopMpa };
}
