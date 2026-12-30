export function compute({ tempC = 66, origGrav = 1.056 } = {}) {
  const T = Math.max(58, Math.min(74, Number(tempC) || 66));
  const og = Math.max(1.03, Math.min(1.12, Number(origGrav) || 1.056));
  // Smooth logistic attenuation curve capturing beta-amylase denaturation above 65 C
  const attenFrac = 0.84 - 0.30 / (1 + Math.exp(-(T - 67.5) / 1.8));
  const ogPts = (og - 1) * 1000;
  const fgPts = ogPts * (1 - attenFrac);
  const fg = 1 + fgPts / 1000;
  const abvPct = (og - fg) * 131.25;
  return { attenPct: attenFrac * 100, fg, abvPct, dextrinPct: (1 - attenFrac) * 100 };
}
