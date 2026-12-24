export function horizTensionKN(wKNm, spanM, sagM) {
  return (wKNm * spanM * spanM) / (8 * Math.max(0.2, sagM));
}
export function maxTensionKN(wKNm, spanM, sagM) {
  const th = horizTensionKN(wKNm, spanM, sagM);
  const tv = 0.5 * wKNm * spanM;
  return Math.hypot(th, tv);
}
