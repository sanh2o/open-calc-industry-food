# Results — Galvanic Corrosion Area Trap: Why One Steel Bolt in a Copper Plate Dissolves in 90 Days

When dissimilar metals touch in salt water, oxygen reduction across the entire noble cathode concentrates onto the less-noble anode: corrosion rate jumps by (1 + A_c / A_a). At 0.12 mm/yr baseline seawater corrosion, a copper bolt in a steel plate (A_c/A_a = 0.02) corrodes the hull at 0.12 mm/yr (24.5-year life for 3 mm), whereas flipping the metals (A_c/A_a = 100) accelerates steel-bolt loss 101× to 12.1 mm/yr — failing in 90 days!

- Study ID: Tier 3 #1361 (galvanic-corrosion-cathode-anode-area-ratio)
- Bundled hub: sanh2o/open-calc-industry-food
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Assumes high-conductivity electrolyte (seawater) where galvanic throw spans the entire cathode; in low-conductivity fresh water, only a narrow strip near the junction participates.
- Does not model alloy passivation films or galvanic voltage differences smaller than ~100 mV.
