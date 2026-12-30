export function compute({ rakeDeg = 10, fricDeg = 30 } = {}) {
  const a = Math.max(-15, Math.min(35, Number.isFinite(Number(rakeDeg)) ? Number(rakeDeg) : 10));
  const b = Math.max(5, Math.min(45, Number.isFinite(Number(fricDeg)) ? Number(fricDeg) : 30));
  const phiDeg = 45 + (a - b) / 2;
  const aRad = (a * Math.PI) / 180;
  const bRad = (b * Math.PI) / 180;
  const phiRad = (phiDeg * Math.PI) / 180;
  // Exact normalized cutting force factor Fc / (tau_s * A_c) = cos(b - a) / (sin(phi) * cos(phi + b - a))
  const forceFactor = Math.cos(bRad - aRad) / (Math.sin(phiRad) * Math.cos(phiRad + bRad - aRad));
  const chipRatio = Math.sin(phiRad) / Math.cos(phiRad - aRad); // t0 / tc (< 1 means thicker chip!)
  return { phiDeg, forceFactor, chipRatio, mu: Math.tan(bRad) };
}
