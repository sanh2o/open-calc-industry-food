export function compute({ thickCm, diffE10, targetFrac }) {
  const L = Math.max(0.4, Number(thickCm)) / 100; // m full slab thickness (brined both sides)
  const D = Math.max(0.5, Number(diffE10)) * 1e-10; // m^2/s effective NaCl diffusivity
  const f = Math.max(0.40, Math.min(0.98, Number(targetFrac))); // center equilibration fraction
  // First-term 1D slab Fourier diffusion: 1 - f = (4/pi) * exp(-pi^2 * D * t / L^2)
  const tSec = ((L * L) / (Math.PI * Math.PI * D)) * Math.log(4 / (Math.PI * (1 - f)));
  const cureHours = tSec / 3600;
  const cureDays = cureHours / 24;
  const pen24hCm = 2 * Math.sqrt(D * 86400) * 100; // 2*sqrt(Dt) single-face 24h penetration cm
  return { cureHours, cureDays, pen24hCm };
}
