export function compute({ alphaPpmK, strengthMpa, modulusGpa, deltaTC }) {
  const alpha = Math.max(0.1, Number(alphaPpmK)) * 1e-6; // K^-1
  const sigF = Math.max(10, Number(strengthMpa)); // MPa tensile strength
  const E = Math.max(20, Number(modulusGpa)) * 1000; // MPa Young's modulus
  const dT = Math.max(1, Number(deltaTC)); // C quench temperature jump
  const nu = 0.22; // typical silicate glass Poisson ratio
  const critDeltaTC = (sigF * (1 - nu)) / (E * alpha); // Hasselman R parameter
  const inducedMpa = (E * alpha * dT) / (1 - nu);
  const safetyFactor = critDeltaTC / dT;
  return { critDeltaTC, inducedMpa, safetyFactor };
}
