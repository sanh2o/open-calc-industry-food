export function compute({ tauY = 200, lenCm = 8, diamMm = 6 } = {}) {
  const ty = Math.max(1, Number.isFinite(Number(tauY)) ? Number(tauY) : 200);
  const L = Math.max(0.01, (Number.isFinite(Number(lenCm)) ? Number(lenCm) : 8) / 100);
  const D = Math.max(0.001, (Number.isFinite(Number(diamMm)) ? Number(diamMm) : 6) / 1000);
  // Exact pipe wall shear tau_w = D*dP / (4*L) => P_min = 4*tau_y*L / D
  const pMinPa = (4 * ty * L) / D;
  const pMinKpa = pMinPa / 1000;
  const pMinBar = pMinPa / 1e5;
  return { pMinKpa, pMinBar, aspectLD: L / D, plugStress: ty };
}
