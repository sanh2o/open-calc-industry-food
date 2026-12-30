export function compute({ timeSec = 20, tHalfSec = 20, avramiN = 3 } = {}) {
  const t = Math.max(0.5, Number(timeSec) || 20);
  const th = Math.max(2, Number(tHalfSec) || 20);
  const n = Math.max(1, Math.min(4, Number(avramiN) || 3));
  // K chosen so X(tHalf) = 0.5 exactly: K = ln(2) / tHalf^n
  const ratio = t / th;
  const xFrac = 1 - Math.exp(-Math.LN2 * Math.pow(ratio, n));
  const ratePctPerS = (Math.LN2 * n * Math.pow(ratio, n - 1) / th) * Math.exp(-Math.LN2 * Math.pow(ratio, n)) * 100;
  return { xPct: xFrac * 100, meltLeftPct: (1 - xFrac) * 100, ratePctPerS, t95Sec: th * Math.pow(Math.log(20) / Math.LN2, 1 / n) };
}
