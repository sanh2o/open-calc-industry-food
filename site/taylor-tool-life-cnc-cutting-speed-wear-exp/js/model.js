export function compute({ speedMpm, taylorN, constC }) {
  const V = Math.max(20, Number(speedMpm));
  const n = Math.max(0.08, Math.min(0.6, Number(taylorN)));
  const C = Math.max(50, Number(constC));
  const lifeMin = Math.pow(C / V, 1 / n);
  // Relative material removed per edge = V * lifeMin (normalized to 200*30 = 6000)
  const metersCutPerEdge = V * lifeMin;
  const edgesPer8Hr = 480 / Math.max(0.1, lifeMin);
  return { lifeMin, metersCutPerEdge, edgesPer8Hr };
}
