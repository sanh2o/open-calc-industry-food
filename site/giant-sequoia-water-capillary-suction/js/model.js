export function tensionMPa(heightM) {
  return (1000 * 9.80665 * Math.max(0, heightM)) / 1e6;
}
export function tensionAtm(heightM) { return tensionMPa(heightM) / 0.101325; }
