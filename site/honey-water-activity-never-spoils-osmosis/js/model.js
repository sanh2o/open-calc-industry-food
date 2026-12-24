export function growthRisks(aw) {
  return {
    osmophiles: aw >= 0.60,
    mold: aw >= 0.70,
    yeast: aw >= 0.85,
    bacteria: aw >= 0.90,
  };
}
export function activeCount(aw) {
  const r = growthRisks(aw);
  return (r.osmophiles ? 1 : 0) + (r.mold ? 1 : 0) + (r.yeast ? 1 : 0) + (r.bacteria ? 1 : 0);
}
