export function gearOutput(inRpm, inTorqueNm, ratio, stages = 1, effPerStage = 0.95) {
  const totalEff = Math.pow(effPerStage, Math.max(1, stages));
  const outRpm = inRpm / Math.max(0.01, ratio);
  const outTorqueNm = inTorqueNm * ratio * totalEff;
  const inWatts = (inTorqueNm * inRpm * 2 * Math.PI) / 60;
  const outWatts = (outTorqueNm * outRpm * 2 * Math.PI) / 60;
  return { outRpm, outTorqueNm, totalEff, inWatts, outWatts, heatWatts: inWatts - outWatts };
}
