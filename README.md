# Rubik's Cube solver — two-stage two-phase

Solves each 3x3x3 cube with Kociemba's two-phase algorithm (cubejs 1.3.2, MIT; see NOTICE), in two stages per cube: first a guaranteed solution (≤22 moves), then a 30M-node search for a shorter one. Beats the house two-phase baseline (first solution only) by searching for shorter solutions within a fixed node budget — deterministic, no clock.

Practice set: ~667,000 / 1,000,000 (baseline ~585,000).
