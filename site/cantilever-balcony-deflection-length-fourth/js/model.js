export function cantSagMm(lenM, wKNm = 5, eiKNm2 = 10000) {
  return ((wKNm * Math.pow(lenM, 4)) / (8 * Math.max(100, eiKNm2))) * 1000;
}
export function simpleSagMm(lenM, wKNm = 5, eiKNm2 = 10000) {
  return ((5 * wKNm * Math.pow(lenM, 4)) / (384 * Math.max(100, eiKNm2))) * 1000;
}
