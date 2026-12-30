export function compute({ kic, crackMm, appliedMpa }) {
  const K = Math.max(0.2, Number(kic)); // MPa*sqrt(m)
  const aM = Math.max(0.001, Number(crackMm)) / 1000; // meters
  const sigApp = Math.max(1, Number(appliedMpa));
  const critStressMpa = K / Math.sqrt(Math.PI * aM);
  const stressIntensity = sigApp * Math.sqrt(Math.PI * aM);
  const safetyFactor = critStressMpa / sigApp;
  const fails = sigApp >= critStressMpa ? 1 : 0;
  return { critStressMpa, stressIntensity, safetyFactor, fails };
}
