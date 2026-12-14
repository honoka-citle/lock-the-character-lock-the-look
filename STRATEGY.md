# Strategy — Lock the Character, Lock the Look

The formula is ordered the way a production actually runs: character sheet
first, because every later step references it; then a shot template that
forces the anchor block into every prompt verbatim; then continuity mechanics
(seed, reference crop, LoRA weight, wardrobe checklist, frame chaining);
then voice, which is where most short AI animation quietly falls apart; then
QC with concrete numbers (2x upscale, 24fps, -14 LUFS) instead of vague
"polish" advice.

The closing TROUBLE line maps the three most common failures to their fixes,
so the formula is usable by another creator end to end. Density is the point:
979 of 1000 characters, numbered steps, defaults and checkable rules
throughout. The program holds the lines as data and writes them
deterministically to `entry.txt` under `MAKEFUN_OUTPUT_DIR`, defaulting to
`/output`. Against vaguer formulas it should win on reusability: every step
names a default another creator can copy without guessing.
