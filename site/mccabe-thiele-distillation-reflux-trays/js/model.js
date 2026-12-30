export function compute({ alpha, purityPct }) {
  const a = Math.max(1.02, Number(alpha));
  const x = Math.max(0.8, Math.min(0.9999, Number(purityPct) / 100));
  const nMin = (2 * Math.log(x / (1 - x))) / Math.log(a);
  // Real column @ ~1.3x reflux & 70% tray eff ≈ 1.85 * N_min practical trays
  const pracTrays = Math.ceil((nMin * 1.4) / 0.7);
  const estHeightM = pracTrays * 0.6; // ~0.6 m tray spacing
  return { nMin, pracTrays, estHeightM, sepFactor: Math.pow(x / (1 - x), 2) };
}
