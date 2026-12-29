export function compute({ feedPct, recPct, cuPrice, smeltFee }) {
  const f = Math.max(0.1, Number(feedPct)) / 100;
  const R = Math.max(0.40, Math.min(0.99, Number(recPct) / 100));
  const P = Math.max(2000, Number(cuPrice)); // $/t Cu
  const tc = Math.max(40, Number(smeltFee)); // $/t concentrate freight + TC
  // Typical porphyry liberation grade-recovery curve: grade drops sharply as R -> 1
  const concGrade = Math.max(f, 0.34 * Math.pow((1 - R) / 0.12, 0.38));
  const clampedGrade = Math.min(0.34, concGrade);
  const cuRecoveredTon = f * R; // tons Cu per ton ore
  const concMassPull = cuRecoveredTon / clampedGrade; // tons conc per ton ore
  const grossVal = cuRecoveredTon * P * 0.96; // 96% smelter payable
  const smeltCost = concMassPull * tc;
  const nsrPerTonOre = grossVal - smeltCost;
  return { concGrade: clampedGrade, concMassPull, smeltCost, nsrPerTonOre };
}
