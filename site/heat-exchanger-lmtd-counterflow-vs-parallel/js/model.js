function lmtd(d1, d2) {
  if (d1 <= 0 || d2 <= 0) return 0;
  if (Math.abs(d1 - d2) < 1e-6) return d1;
  return (d1 - d2) / Math.log(d1 / d2);
}
export function compute({ thIn, thOut, tcIn, tcOut }) {
  const hi = Number(thIn), ho = Number(thOut), ci = Number(tcIn), co = Number(tcOut);
  const counterLmtd = lmtd(hi - co, ho - ci);
  const parallelLmtd = lmtd(hi - ci, ho - co);
  const parallelPossible = (ho > co && hi > ci) ? 1 : 0;
  const areaSavedPct = parallelPossible && counterLmtd > 0 ? 1 - (parallelLmtd / counterLmtd) : 1.0;
  return { counterLmtd, parallelLmtd, parallelPossible, areaSavedPct };
}
