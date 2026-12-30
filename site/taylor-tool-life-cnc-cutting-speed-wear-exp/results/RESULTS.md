# Results — Taylor CNC Tool-Life Law: Why Running a Lathe +25% Faster Kills Carbide Inserts 4× Sooner

Under Taylor's (1907) exact tool-life equation V·T^n = C with carbide (n = 0.25, C = 468), a CNC insert runs for 30.0 min at 200 m/min — speed up just +25% to 250 m/min and insert life collapses by 59% down to 12.3 min! At +50% (300 m/min), life drops 80% to 5.9 minutes!

- Study ID: Tier 3 #1467 (taylor-tool-life-cnc-cutting-speed-wear-exp)
- Bundled hub: sanh2o/open-calc-industry-food
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Extended Taylor models add feed f and depth-of-cut d exponents; coolant/coating changes shift C sharply.
- Ignores catastrophic insert chipping or built-up edge at very low speeds.
