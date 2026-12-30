export function compute({ kd = 1.0, poreVelMd = 0.5, depthM = 10 } = {}) {
  const Kd = Math.max(0, Number(kd) || 0); // L/kg
  const v = Math.max(0.05, Number(poreVelMd) || 0.5); // m/day
  const z = Math.max(1, Number(depthM) || 10);
  const rhoB = 1.4, theta = 0.4; // typical soil bulk density / moisture
  const retard = 1 + (rhoB / theta) * Kd;
  const chemVelMd = v / retard;
  const yearsToWell = z / (chemVelMd * 365.25);
  const waterPctSpeed = (1 / retard) * 100;
  return { retard, chemVelMd, yearsToWell, waterPctSpeed };
}
