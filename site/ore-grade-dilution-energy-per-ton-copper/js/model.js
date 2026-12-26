export function rockTonsPerTonMetal(gradePct, recovery = 0.88) {
  return 1 / ((Math.max(0.01, gradePct) / 100) * Math.max(0.1, recovery));
}
export function totalEnergyGjPerTonCu(gradePct, recovery = 0.88, millGjPerRockT = 0.12, smeltGjPerCuT = 22) {
  return rockTonsPerTonMetal(gradePct, recovery) * millGjPerRockT + smeltGjPerCuT;
}
