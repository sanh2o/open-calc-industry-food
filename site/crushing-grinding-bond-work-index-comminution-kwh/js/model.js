export function compute({ workIndex, feedUm, prodUm, oreGradePct }) {
  const wi = Math.max(5, Number(workIndex)); // kWh/t Bond Work Index
  const f80 = Math.max(200, Number(feedUm)); // um feed 80% passing
  const p80 = Math.max(10, Math.min(f80 * 0.9, Number(prodUm))); // um product 80% passing
  const grade = Math.max(0.00005, Math.min(100, Number(oreGradePct))) / 100;
  const kwhPerTonOre = 10 * wi * (1 / Math.sqrt(p80) - 1 / Math.sqrt(f80));
  const mwhPerTonMetal = (kwhPerTonOre / grade) / 1000;
  const rockPerTonMetal = 1 / grade;
  const costUsdTonOre = kwhPerTonOre * 0.08; // $0.08/kWh industrial mine tariff
  return { kwhPerTonOre, mwhPerTonMetal, rockPerTonMetal, costUsdTonOre };
}
