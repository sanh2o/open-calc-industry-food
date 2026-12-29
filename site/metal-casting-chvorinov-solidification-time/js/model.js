export function compute({ thickCm, widthCm, moldConst }) {
  const T = Math.max(0.3, Number(thickCm)); // cm casting thickness
  const W = Math.max(2, Number(widthCm)); // cm square casting width & length
  const B = Math.max(0.2, Number(moldConst)); // min/cm^2 Chvorinov mold constant
  const volCm3 = T * W * W;
  const areaCm2 = 2 * W * W + 4 * T * W;
  const modulusCm = volCm3 / areaCm2; // V/A casting modulus cm
  const freezeMin = B * modulusCm * modulusCm;
  // Minimum spherical riser (modulus = D/6) sized at 1.25x casting modulus (56% longer freeze)
  const riserDiamCm = 6 * 1.25 * modulusCm;
  const riserFreezeMin = B * Math.pow(1.25 * modulusCm, 2);
  return { modulusCm, freezeMin, riserDiamCm, riserFreezeMin };
}
