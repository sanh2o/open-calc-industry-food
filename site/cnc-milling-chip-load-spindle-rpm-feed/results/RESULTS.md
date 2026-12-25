# Results — CNC Milling Speeds & Feeds: The Sweet Spot Before Rubbing

Chip load per tooth f_z = Feed / (RPM × Flutes)! Too tiny (<0.015 mm) and the blade rubs & cooks instead of cutting clean chips; too huge and cutting torque snaps the carbide! Optimal RPM = 1,000·V_c / (π·D) matches surface speed to material.

- Study ID: Tier 3 #972 (cnc-milling-chip-load-spindle-rpm-feed)
- Bundled hub: sanh2o/open-calc-industry-food
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Does not model radial chip thinning, spindle HP limits, or tool deflection chatter.
- Real V_c depends strongly on carbide coating and coolant type.
