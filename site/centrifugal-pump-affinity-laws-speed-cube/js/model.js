export function compute({ ratedKw, flowPct, staticHeadPct }) {
  const P0 = Math.max(1, Number(ratedKw));
  const q = Math.max(0.2, Math.min(1.0, Number(flowPct) / 100));
  const hs = Math.max(0, Math.min(0.7, Number(staticHeadPct) / 100));
  // Pure friction head scales as q^2; total required head = hs + (1-hs)*q^2
  const reqHeadFrac = hs + (1 - hs) * q * q;
  // VFD shaft power proportional to q * reqHeadFrac (with ~3% VFD inverter loss)
  const vfdKw = P0 * q * reqHeadFrac * 1.03;
  // Throttled constant-speed valve still runs near rated head: P_valve ~ P0 * (0.45 + 0.55*q)
  const valveKw = P0 * (0.45 + 0.55 * q);
  const savedKw = Math.max(0, valveKw - vfdKw);
  const savedPct = valveKw > 0 ? savedKw / valveKw : 0;
  return { reqHeadFrac, vfdKw, valveKw, savedKw, savedPct };
}
