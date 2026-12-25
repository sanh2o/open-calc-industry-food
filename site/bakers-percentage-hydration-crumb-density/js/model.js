export function doughFormula(targetWeightG, hydPct, saltPct = 2.0, yeastPct = 0.8) {
  const totalPct = 100 + hydPct + saltPct + yeastPct;
  const flourG = (targetWeightG * 100) / totalPct;
  const waterG = (flourG * hydPct) / 100;
  const saltG = (flourG * saltPct) / 100;
  const yeastG = (flourG * yeastPct) / 100;
  return { totalPct, flourG, waterG, saltG, yeastG, wetShare: waterG / targetWeightG };
}
