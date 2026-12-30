export function compute({ gramsPerL = 10, molarMass = 58.44, vantHoff = 2 } = {}) {
  const g = Math.max(0, Number.isFinite(Number(gramsPerL)) ? Number(gramsPerL) : 10);
  const mm = Math.max(10, Number.isFinite(Number(molarMass)) ? Number(molarMass) : 58.44);
  const i = Math.max(1, Number.isFinite(Number(vantHoff)) ? Number(vantHoff) : 2);
  const kb = 0.512; // °C*kg/mol for water
  const molality = g / mm;
  const deltaTC = i * kb * molality;
  return { deltaTC, boilC: 100 + deltaTC, molality, gramsFor1C: mm / (i * kb) };
}
