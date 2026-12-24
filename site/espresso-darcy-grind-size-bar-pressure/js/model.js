export function shotSeconds(relGrind = 1.0, bar = 9.0) {
  const d = Math.max(0.25, relGrind);
  return 25 * (9 / Math.max(1, bar)) / (d * d);
}
