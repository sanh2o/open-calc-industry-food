export function layerCount(heightMm, layerMm) {
  return Math.ceil(heightMm / Math.max(0.02, layerMm));
}
export function printTimeMin(heightMm, layerMm, secPerLayer = 28) {
  return (layerCount(heightMm, layerMm) * secPerLayer) / 60;
}
export function stairRoughnessUm(layerMm, slopeDeg = 45) {
  // Idealized staircase cusp height orthogonal to surface on slope angle from horizontal
  return layerMm * 1000 * Math.cos((slopeDeg * Math.PI) / 180);
}
