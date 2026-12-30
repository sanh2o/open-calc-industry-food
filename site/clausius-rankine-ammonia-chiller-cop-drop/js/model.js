export function compute({ evapC, condC, carnotFrac }) {
  const Te = Number(evapC) + 273.15;
  const Tc = Math.max(Te + 5, Number(condC) + 273.15);
  const eta = Math.max(0.25, Math.min(0.75, Number(carnotFrac)));
  const liftK = Tc - Te;
  const copCarnot = Te / liftK;
  const copReal = copCarnot * eta;
  const kwhPerMwhCool = 1000 / copReal;
  return { liftK, copCarnot, copReal, kwhPerMwhCool };
}
