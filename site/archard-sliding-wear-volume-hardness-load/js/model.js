export function compute({ hardnessHv, loadN, slideKm }) {
  const HV = Math.max(50, Number(hardnessHv));
  const H_Pa = HV * 9.80665e6; // Vickers HV -> Pascals
  const W = Math.max(10, Number(loadN)); // Newtons
  const L = Math.max(0.5, Number(slideKm)) * 1000; // meters
  const K = 1e-5; // boundary-lubricated steel-on-steel wear coeff
  const wearM3 = (K * W * L) / H_Pa;
  const wearMm3 = wearM3 * 1e9;
  const wearRateMm3PerKm = wearMm3 / (L / 1000);
  // Hours to reach 20 mm3 wear limit at 1 m/s sliding
  const kmTo20mm3 = 20 / Math.max(1e-9, wearRateMm3PerKm);
  return { wearMm3, wearRateMm3PerKm, kmTo20mm3, hardnessGpa: H_Pa / 1e9 };
}
