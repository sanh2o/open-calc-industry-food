// For a cube of volume V liters (1 L = 1000 cm^3), side L = (1000*V)^(1/3) cm
export function cubeSurfaceCm2(liters) {
  const side = Math.cbrt(1000 * Math.max(1e-6, liters));
  return 6 * side * side;
}
export function cm2PerLiter(liters) {
  return cubeSurfaceCm2(liters) / Math.max(1e-6, liters);
}
export function penaltyVs1L(liters) {
  return cm2PerLiter(liters) / cm2PerLiter(1.0);
}
