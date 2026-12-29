export function compute({ diamUm, airTempC }) {
  const dM = Math.max(5, Number(diamUm)) * 1e-6; // meters
  const Tair = Math.max(80, Number(airTempC));
  const Twb = 45; // wet-bulb droplet surface C during constant-rate drying
  const dT = Math.max(10, Tair - Twb);
  // Effective evaporation constant K ~ 8 * k_air * dT / (rho_w * h_fg) (m^2/s)
  // k_air ~ 0.032 W/mK, rho_w=1000, h_fg=2.3e6 => 8*0.032/(2.3e9) = 1.11e-10 * dT
  const kEvap = 1.11e-10 * dT;
  const drySec = (dM * dM) / kEvap;
  const surfAreaPerLiterM2 = 6 / (dM * 1000); // 6*V/d with V = 0.001 m^3
  const dropsPerLiterM = (0.001 / ((Math.PI / 6) * Math.pow(dM, 3))) / 1e6; // millions
  return { drySec, surfAreaPerLiterM2, dropsPerLiterM };
}
