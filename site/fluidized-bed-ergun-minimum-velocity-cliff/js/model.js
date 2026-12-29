export function compute({ diamMm, rhoP, voidage, tempC }) {
  const dp = Math.max(0.03, Number(diamMm)) * 1e-3; // m particle diameter
  const rp = Math.max(300, Number(rhoP)); // kg/m^3 particle density
  const eps = Math.max(0.32, Math.min(0.60, Number(voidage))); // bed voidage at U_mf
  const Tk = Math.max(250, Number(tempC) + 273.15); // K gas temp
  const g = 9.81;
  const rhoG = 1.204 * (293.15 / Tk); // kg/m^3 air density
  const muG = 1.81e-5 * Math.pow(Tk / 293.15, 0.70); // Pa*s air viscosity
  const ar = (dp * dp * dp * rhoG * Math.max(10, rp - rhoG) * g) / (muG * muG);
  // Exact Ergun quadratic: A*Re^2 + B*Re - Ar = 0
  const eps3 = eps * eps * eps;
  const A = 1.75 / eps3;
  const B = (150 * (1 - eps)) / eps3;
  const reMf = (-B + Math.sqrt(B * B + 4 * A * ar)) / (2 * A);
  const uMfMs = (reMf * muG) / (rhoG * dp);
  // Smooth Stokes-to-Newton terminal elutriation Re_t
  const reT = ar / (18 + 0.575 * Math.sqrt(ar));
  const uTermMs = (reT * muG) / (rhoG * dp);
  const windowRatio = uTermMs / Math.max(1e-9, uMfMs);
  return { uMfMs, uTermMs, windowRatio, ar };
}
