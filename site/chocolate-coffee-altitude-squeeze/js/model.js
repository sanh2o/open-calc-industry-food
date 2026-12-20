export function beltArea(d, deltaC, { taper = d.taper_exp } = {}) {
  const shift = deltaC * d.lapse_m_per_c;
  const lo = d.z_min_m + shift;
  const hi = Math.min(d.peak_m, d.z_max_m + shift);
  const integrate = (a, b) => {
    if (b <= a) return 0;
    const steps = 40, dz = (b - a) / steps;
    let sum = 0;
    for (let i = 0; i < steps; i++) {
      const z = a + (i + 0.5) * dz;
      sum += Math.max(0, d.peak_m - z) ** taper * dz;
    }
    return sum;
  };
  const base = integrate(d.z_min_m, d.z_max_m);
  const cur = integrate(lo, hi);
  const pctRemaining = (cur / base) * 100;
  const pctLost = 100 - pctRemaining;
  return { deltaC, lo, hi, pctRemaining, pctLost };
}
