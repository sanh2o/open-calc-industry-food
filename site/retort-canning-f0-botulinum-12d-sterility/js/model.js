export function compute({ tempC, zValueC, targetF0 }) {
  const T = Number(tempC);
  const z = Math.max(5, Number(zValueC));
  const F0 = Math.max(0.5, Number(targetF0));
  const lethalityPerMin = Math.pow(10, (T - 121.1) / z);
  const reqMin = F0 / lethalityPerMin;
  const reqHr = reqMin / 60;
  return { lethalityPerMin, reqMin, reqHr, logKillsAt10m: (10 * lethalityPerMin) / 0.25 };
}
