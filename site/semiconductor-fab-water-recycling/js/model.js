export function fabWater(d, recyclePct, { wafersMo = d.wafers_mo } = {}) {
  const netLWafer = d.gross_l_wafer * (1 - recyclePct / 100);
  const netMld = (netLWafer * wafersMo) / 30 / 1e6;
  const grossMld = (d.gross_l_wafer * wafersMo) / 30 / 1e6;
  const peopleEq = (netMld * 1e6) / d.lpcd;
  return { recyclePct, netLWafer, grossMld, netMld, peopleEq };
}
