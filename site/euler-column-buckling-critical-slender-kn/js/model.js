export function compute({ lenM = 3.0, kEnd = 1.0, iCm4 = 100 } = {}) {
  const L = Math.max(0.5, Number.isFinite(Number(lenM)) ? Number(lenM) : 3.0);
  const K = Math.max(0.5, Math.min(2.0, Number.isFinite(Number(kEnd)) ? Number(kEnd) : 1.0));
  const I = Math.max(10, Number.isFinite(Number(iCm4)) ? Number(iCm4) : 100) * 1e-8; // cm^4 -> m^4
  const E = 200e9; // steel Pa
  const pCrN = (Math.PI * Math.PI * E * I) / Math.pow(K * L, 2);
  const pCrKn = pCrN / 1000;
  return { pCrKn, pCrTonnes: pCrKn / 9.80665, effLenM: K * L };
}
