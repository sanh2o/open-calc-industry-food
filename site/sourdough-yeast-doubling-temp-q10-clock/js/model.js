export function doughHours(tempC, tRef = 4.0, tRefC = 24, q10 = 2.2) {
  return tRef * Math.pow(q10, (tRefC - tempC) / 10);
}
