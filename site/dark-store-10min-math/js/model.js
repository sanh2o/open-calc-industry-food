export function darkStoreEconomics(d, ordersPerDay, { aovRs = null, marginPct = null, riderCost = null } = {}) {
  const aov = aovRs ?? d.aov_rs;
  const gm = marginPct ?? d.gross_margin_pct;
  const deliv = riderCost ?? d.delivery_cost_rs;
  const revMarginPerOrder = aov * gm + d.ad_fee_rs_order;
  const varCostPerOrder = deliv + d.pick_pack_rs + aov * d.shrink_pct;
  const cmPerOrder = revMarginPerOrder - varCostPerOrder;
  const dailyFixed = d.monthly_fixed_rs / 30;
  const breakevenOrdersDay = cmPerOrder > 0 ? dailyFixed / cmPerOrder : Infinity;
  const monthlyProfitLakh = ((cmPerOrder * ordersPerDay - dailyFixed) * 30) / 1e5;
  return { ordersPerDay, ordersPerHr: ordersPerDay / 16, cmPerOrder, dailyFixed, breakevenOrdersDay, monthlyProfitLakh, profitable: monthlyProfitLakh > 0 };
}
export function summarizeTiers(d, opts = {}) {
  return d.orders_tiers.map((n) => darkStoreEconomics(d, n, opts));
}
