export function compute({ wvtr, bagM2, foodG, maxGainPct, rhScale }) {
  const rate = Math.max(0.01, Number(wvtr)) * Math.max(0.1, Number(rhScale));
  const A = Math.max(0.005, Number(bagM2));
  const M = Math.max(5, Number(foodG));
  const maxWaterG = M * (Math.max(0.2, Number(maxGainPct)) / 100);
  const ingressGDay = rate * A;
  const shelfDays = maxWaterG / ingressGDay;
  return { maxWaterG, ingressGDay, shelfDays, shelfMonths: shelfDays / 30.44 };
}
