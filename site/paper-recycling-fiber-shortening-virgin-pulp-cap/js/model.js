export function compute({ collectPct, retainPct, maxPasses }) {
  const c = Math.max(0, Math.min(0.98, Number(collectPct) / 100));
  const r = Math.max(0.40, Math.min(0.96, Number(retainPct) / 100));
  const K = Math.max(1, Math.round(Number(maxPasses)));
  const p = c * r; // net fiber mass survival per recycling loop
  const totalPaperPerVirgin = p < 1e-9 ? 1.0 : (1 - Math.pow(p, K + 1)) / (1 - p);
  const virginFloor = 1 / totalPaperPerVirgin;
  const recycledShare = 1 - virginFloor;
  const avgLoops = totalPaperPerVirgin - 1;
  return { totalPaperPerVirgin, recycledShare, virginFloor, avgLoops };
}
