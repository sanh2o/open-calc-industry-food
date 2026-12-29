# Results — Jet Turbine Creep Cliff: Why +50 °C Overheat Cuts Superalloy Blade Life by 91%

Under extreme centrifugal stress at red heat, metal atoms slowly crawl past each other (creep) until the blade snaps. By the Larson-Miller law (P = T_K·(20 + log₁₀ t)), a nickel superalloy rated for 85,100 hours (9.7 yr) at 850 °C drops 91% to just 7,368 hours at 900 °C — and collapses to 779 hours (32 days) at 950 °C! Every +15 °C cuts turbine life in half!

- Study ID: Tier 3 #1362 (turbine-blade-larson-miller-creep-life)
- Bundled hub: sanh2o/open-calc-industry-food
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Holds applied stress fixed via P_LM; real turbine cycles combine creep with thermal-mechanical fatigue (TMF) during takeoff/landing transients.
- Very long extrapolations (>100,000 hr) can deviate if precipitates coarsen or oxidation thins the blade wall.
