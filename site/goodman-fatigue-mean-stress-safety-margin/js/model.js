export function compute({ sigAlt = 125, sigMean = 300, se = 250, sut = 600 } = {}) {
  const sa = Math.max(0, Number.isFinite(Number(sigAlt)) ? Number(sigAlt) : 125);
  const sm = Math.max(0, Number.isFinite(Number(sigMean)) ? Number(sigMean) : 300);
  const S_e = Math.max(50, Number.isFinite(Number(se)) ? Number(se) : 250);
  const S_ut = Math.max(S_e + 50, Number.isFinite(Number(sut)) ? Number(sut) : 600);
  const util = sa / S_e + sm / S_ut;
  const fos = util > 0 ? 1 / util : 99;
  const allowAlt = Math.max(0, S_e * (1 - sm / S_ut));
  return { utilPct: util * 100, fos, allowAlt, safe: util <= 1 + 1e-12 ? 1 : 0 };
}
