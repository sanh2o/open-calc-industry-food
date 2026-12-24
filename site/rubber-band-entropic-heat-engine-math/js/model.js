export function tensionRatio(tempC, refC = 20) {
  return (tempC + 273.15) / (refC + 273.15);
}
export function carnotEff(hotC, coldC = 20) {
  const th = hotC + 273.15, tc = coldC + 273.15;
  return th > tc ? 1 - tc / th : 0;
}
