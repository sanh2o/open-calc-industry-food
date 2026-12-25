export function packStats(volMl, tareG) {
  const liquidG = volMl; // water/beverage ≈ 1 g/mL
  const grossG = liquidG + tareG;
  const tareFrac = tareG / grossG;
  const pkgPerLiterG = (tareG / volMl) * 1000;
  return { volMl, tareG, liquidG, grossG, tareFrac, liquidFrac: 1 - tareFrac, pkgPerLiterG };
}
