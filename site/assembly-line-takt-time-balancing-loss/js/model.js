export function cycleTime(times) {
  return Math.max(...times);
}
export function lineBalanceEff(times) {
  const sum = times.reduce((a, b) => a + b, 0);
  return sum / (times.length * cycleTime(times));
}
export function balanceLossPct(times) {
  return (1 - lineBalanceEff(times)) * 100;
}
export function unitsPerHour(times) {
  return 3600 / cycleTime(times);
}
