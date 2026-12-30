export function compute({ tempC = 14, baseDays = 10, q10 = 2.5 } = {}) {
  const T = Number.isFinite(Number(tempC)) ? Number(tempC) : 14;
  const L0 = Math.max(1, Number.isFinite(Number(baseDays)) ? Number(baseDays) : 10);
  const q = Math.max(1.5, Math.min(4.0, Number.isFinite(Number(q10)) ? Number(q10) : 2.5));
  const rateMult = Math.pow(q, (T - 4) / 10);
  const lifeDays = L0 / rateMult;
  return { lifeDays, lifeHours: lifeDays * 24, rateMult };
}
