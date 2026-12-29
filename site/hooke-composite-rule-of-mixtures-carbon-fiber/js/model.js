export function compute({ vfPct, efGpa, emGpa, rhoF, rhoM }) {
  const vf = Math.max(0, Math.min(0.85, Number(vfPct) / 100));
  const vm = 1 - vf;
  const Ef = Math.max(5, Number(efGpa));
  const Em = Math.max(0.5, Number(emGpa));
  const eLongGpa = vf * Ef + vm * Em;
  const eTransGpa = 1 / (vf / Ef + vm / Em);
  const anisoRatio = eLongGpa / eTransGpa;
  const density = vf * Number(rhoF) + vm * Number(rhoM); // g/cm3
  // Specific stiffness E/rho relative to structural steel (~200 / 7.85 = 25.48)
  const specStiffVsSteel = (eLongGpa / density) / (200 / 7.85);
  return { eLongGpa, eTransGpa, anisoRatio, density, specStiffVsSteel };
}
