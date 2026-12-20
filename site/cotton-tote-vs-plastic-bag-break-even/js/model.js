export function bagBreakeven(b, { hdpeCo2 = 16, tripsPerWk = 2 } = {}) {
  const co2Uses = b.co2_g / hdpeCo2;
  const yrsClimate = co2Uses / (tripsPerWk * 52);
  const yrsAllLca = b.uses_all_lca / (tripsPerWk * 52);
  return { ...b, co2Uses, yrsClimate, yrsAllLca };
}
