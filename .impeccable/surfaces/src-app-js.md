---
version: 1
slug: "src-app-js"
primary_target: "src/App.js"
related_targets: ["src/views/Simulator.js","src/views/Runs.js","src/views/Guide.js","src/views/Reference.js"]
---

# Surface brief: secrets.ojee.net (whole app shell)

Scope: every route (§ I Workbench, § II Runs = Operate; § III Paper, § IV Reference, § V Guide, § VI Notes = Read).
Audience/job: thesis readers, examiners and logic-curious visitors check how Log_A Sec behaves on a finite model, or watch a recorded LLM run keep or lose a secret.
Constraints: engine + recordings untouched; all copy facts, KaTeX, PDF, favicon, OG/meta preserved; CI build warning-free.
History: 2026-12-07 first pass built the rolled "logic analyzer bench" (seed 2d883733, commits 2ba7980, 56b7b3b). The owner rejected it the same day: "secrets needs to keep academic grid paper design." The world is now user-pinned; a pinned direction beats the roll, so no new seed was dealt. Functional gains of the first pass are kept (status counters, registered grade lanes, transport, keyboard support, folded clauses, legible phone diagrams).

## Direction contract

THESIS: the workbench is a mathematician's working pad. The model is plotted on graph paper: truth values are pencil plots on a ruled grid, verdicts are marked like a graded proof. Better than the old cream page: a real engineering-pad grid (non-repro blue), sheets with weight, margin apparatus. Refuses the instrument panel and the generic dashboard card.
OWN-WORLD: off-white pad paper over a fine/bold blue grid; iron-gall blue-black ink; one rose red-pencil accent (section marks, primary action, playhead, margin labels); EB Garamond display and small caps; Source Serif 4 text; Source Code Pro for formulas and data; hand-ruled (slightly wavering) rules under headings; hanging § numerals and N.B. labels in the margin; pass ticked in green ink, fail hatched in red pencil with a word, never hue alone. Night: blue-black paper, pale grid, light ink.
STORY: load a scenario, flip a cell, watch the tally boxes and plotted S0–S5 lines change; on Runs, scrub the red-pencil playhead across the plot and see the secret fall.
FIRST VIEWPORT: masthead with italic title and index tabs § I–VI; Workbench sheets on the grid: model editor, diagram + timeline + registered plot, verdict sheet opening with tally counters.
FORM: user-pinned "academic grid paper" (overrides seed 2d883733). Signature: the red-pencil playhead gliding over the plotted lanes.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
