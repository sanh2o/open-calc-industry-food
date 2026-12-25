# Results — Assembly-Line Balancing: How One Slow Station Taxes Everyone

Line speed locks straight to the slowest station (cycle C = max tᵢ)! Efficiency η = Σtᵢ / (N·C): with [28, 25, 42, 30, 25] s (sum = 150 s), the 42 s bottleneck stretches total paid time to 210 s — wasting 60 s (28.6% idle loss) every single product!

- Study ID: Tier 3 #980 (assembly-line-takt-time-balancing-loss)
- Bundled hub: sanh2o/open-calc-industry-food
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Assumes deterministic task times; random variability creates extra blocking/starving losses between stations.
- Precedence constraints may prevent moving tasks freely.
