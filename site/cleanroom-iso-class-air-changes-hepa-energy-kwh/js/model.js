export function compute({ ach, areaM2, ceilM, pressDropPa }) {
  const N = Math.max(1, Number(ach));
  const A = Math.max(20, Number(areaM2));
  const H = Math.max(2.2, Number(ceilM));
  const dp0 = Math.max(100, Number(pressDropPa)); // Pa nominal HEPA/duct drop
  const volM3 = A * H;
  const flowM3s = (volM3 * N) / 3600;
  // Effective pressure drop grows mildly with higher face velocity
  const dpEff = dp0 * (0.5 + 0.5 * Math.pow(N / 100, 0.6));
  const fanEff = 0.65; // combined fan + motor + VFD efficiency
  const fanKw = (flowM3s * dpEff) / (fanEff * 1000);
  // Chiller COP ~3.5 must remove 100% of fan heat injected into recirculated air
  const totalKw = fanKw * (1 + 1 / 3.5);
  const wattsM2 = (totalKw * 1000) / A;
  const mwhYr = (totalKw * 8760) / 1000;
  return { flowM3s, fanKw, totalKw, wattsM2, mwhYr };
}
