export function compute({ dStartMm, dEndMm, passRedPct, flowMpa }) {
  const d0 = Math.max(0.2, Number(dStartMm));
  const d1 = Math.max(0.05, Math.min(d0 * 0.98, Number(dEndMm)));
  const rPass = Math.max(0.05, Math.min(0.62, Number(passRedPct) / 100));
  const Y = Math.max(50, Number(flowMpa)); // MPa mean flow stress
  const areaRatio = (d0 * d0) / (d1 * d1); // exact length stretch ratio!
  const totalStrain = Math.log(areaRatio);
  const strainPerPass = -Math.log(1 - rPass);
  const passesNeeded = Math.ceil(totalStrain / strainPerPass);
  // Ideal draw stress per pass (with ~1.35 friction+redundant work factor) relative to yield Y
  const stressRatio = 1.35 * strainPerPass;
  const kwhPerTon = (1.35 * Y * totalStrain) / (8.96 * 3.6); // approx for copper density 8.96 g/cm3 (J/cm3 -> kWh/t)
  return { areaRatio, totalStrain, passesNeeded, stressRatio, kwhPerTon };
}
