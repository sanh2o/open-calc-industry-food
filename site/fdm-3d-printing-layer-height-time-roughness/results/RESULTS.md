# Results — 3D Printing Layer Height: Why Fine Prints Take 4× Longer

Printing a 100 mm tall vase at 0.28 mm takes 357 layers; switching to 0.08 mm explodes to 1,250 layers (3.5× longer!) — yet cuts theoretical peak-to-valley stair-step roughness on a 45° slope from 99 µm down to 28 µm!

- Study ID: Tier 3 #872 (fdm-3d-printing-layer-height-time-roughness)
- Bundled hub: sanh2o/open-calc-industry-food
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Assumes fixed 28 s/layer; real print time depends on infill %, volumetric flow cap (mm³/s), and travel retractions.
- Small parts limited by minimum layer-cooling time won't speed up at thicker layers.
