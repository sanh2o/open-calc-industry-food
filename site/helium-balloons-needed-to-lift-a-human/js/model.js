export function netLiftG(volL = 14, shellG = 4.7, rhoGas = 0.179, rhoAir = 1.225) {
  return (rhoAir - rhoGas) * Math.max(0.5, volL) - Math.max(0, shellG);
}
export function balloonsNeeded(payloadKg, volL = 14, shellG = 4.7, rhoGas = 0.179) {
  const l = netLiftG(volL, shellG, rhoGas);
  return l > 0 ? Math.ceil((Math.max(0, payloadKg) * 1000) / l) : 99999999;
}
