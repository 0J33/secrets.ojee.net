---
name: Log_A Sec · secrets · simulator
description: A mathematician's working pad for checking the Algebraic Logic of Secrets on finite models.
colors:
  desk: "#f1f0ea"
  paper: "#fcfbf7"
  paper-2: "#f5f3ec"
  tint: "#efece2"
  rule: "#e2ded2"
  rule-2: "#c9c4b4"
  rule-ink: "#8f8a7c"
  grid-fine: "rgba(64, 128, 191, 0.10)"
  grid-bold: "rgba(64, 128, 191, 0.22)"
  ink: "#1b2230"
  ink-2: "#444c5c"
  ink-3: "#646b78"
  accent: "#b0334c"
  accent-ink: "#ffffff"
  hi: "#23663f"
  lo: "#b02a20"
  warn: "#94600a"
  edge-b: "#2f5aa8"
  edge-i: "#2f7a3d"
  edge-r: "#7a45a8"
  mark-off: "#c4bfb0"
  night-desk: "#0d121c"
  night-paper: "#121a28"
  night-paper-2: "#182132"
  night-tint: "#1a2436"
  night-rule: "#24304a"
  night-rule-2: "#33415e"
  night-rule-ink: "#6c7a96"
  night-grid-fine: "rgba(150, 180, 225, 0.07)"
  night-grid-bold: "rgba(150, 180, 225, 0.15)"
  night-ink: "#e3e8f0"
  night-ink-2: "#b5bfcf"
  night-ink-3: "#8e99ab"
  night-accent: "#ec8ea0"
  night-accent-ink: "#1a0b10"
  night-hi: "#6fcf93"
  night-lo: "#f2786c"
  night-warn: "#e6b04f"
  night-edge-b: "#86aef2"
  night-edge-i: "#7fcf8c"
  night-edge-r: "#c09cf0"
  night-mark-off: "#3a4762"
typography:
  display:
    fontFamily: "'EB Garamond', Garamond, Georgia, serif"
    fontSize: "40px"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "'EB Garamond', Garamond, Georgia, serif"
    fontSize: "27px"
    fontWeight: 600
    lineHeight: 1.15
  title:
    fontFamily: "'EB Garamond', Garamond, Georgia, serif"
    fontSize: "21px"
    fontWeight: 600
  body:
    fontFamily: "'Source Serif 4', 'Source Serif Pro', Georgia, serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.55
    fontFeature: "'kern', 'liga', 'onum'"
  body-reading:
    fontFamily: "'Source Serif 4', 'Source Serif Pro', Georgia, serif"
    fontSize: "17.5px"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "'EB Garamond', Garamond, Georgia, serif"
    fontSize: "15px"
    fontWeight: 500
    letterSpacing: "0.04em"
    fontFeature: "'smcp', 'c2sc'"
  mono:
    fontFamily: "'Source Code Pro', ui-monospace, 'SF Mono', Menlo, monospace"
    fontSize: "13px"
    fontWeight: 500
    fontFeature: "'kern', 'tnum', 'lnum'"
rounded:
  mark: "1px"
  sheet: "2px"
  tab: "6px 6px 0 0"
spacing:
  grid-fine: "8px"
  grid-bold: "40px"
  gutter: "18px"
  page-x: "24px"
  page-x-phone: "12px"
components:
  button:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sheet}"
    padding: "4px 12px"
    height: "32px"
  button-hover:
    backgroundColor: "{colors.paper-2}"
  button-active:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.accent-ink}"
    rounded: "{rounded.sheet}"
    padding: "4px 12px"
    height: "32px"
  input:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.mono}"
    rounded: "{rounded.sheet}"
    padding: "5px 8px"
    height: "32px"
  index-tab:
    backgroundColor: "transparent"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.tab}"
    padding: "8px 14px 9px"
  index-tab-current:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
  sheet:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sheet}"
  tally-box:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink-3}"
    typography: "{typography.mono}"
    rounded: "{rounded.mark}"
    height: "30px"
  tally-box-pass:
    textColor: "{colors.hi}"
  tally-box-fail:
    textColor: "{colors.lo}"
  switch-cell:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.sheet}"
    size: "26px"
---

# Design System: Log_A Sec

## Overview

**Creative North Star: "The Working Pad"**

The simulator is a mathematician's engineering pad. Off-white sheets lie on a desk printed with a non-repro blue grid (fine every 8px, bold every 40px); iron-gall blue-black ink does the writing; one rose red pencil marks what the eye must find. Truth values are plotted on that grid as pencil traces, and verdicts are marked like a graded proof: a holding schema is ruled off in green ink, a failing one is crossed and hatched in red pencil, and the word always sits beside the mark. The owner pinned this "academic grid paper" world after rejecting an instrument-panel ("logic analyzer") pass, so the pad is the identity, not a theme.

The pad has two registers. **Operate** (§ I Workbench, § II Runs) is dense: three columns of sheets, small-caps labels, monospace data, plots registered to the timeline. **Read** (§ III Paper to § VI Notes) is a single bound page with a scholarly measure, § numerals and N.B. labels hanging in the left margin. Night is the same pad on blue-black paper with a pale grid and light ink, not a separate design.

The interface shows the engine's verdicts and never decorates them. It refuses the instrument panel (lamps, glows, hardware keys) and the generic dashboard card.

**Key Characteristics:**
- Graph-paper ground: blue grid fixed to the desk, sheets of paper on top, grid repeated inside diagrams, the timeline and plots.
- Ink, not paint: blue-black text ramp, hairline rules, near-square corners (1–2px).
- One red pencil (rose) for section marks, the primary action, the playhead, margin labels and focus.
- Garamond for the voice, Source Serif for prose, Source Code Pro strictly for formal and data text.
- Hand-ruled, faintly wavering lines under headings and sheet heads.
- Every verdict is a shape plus a word; hue confirms, never carries.

## Colors

A cool-paper neutral scale in blue-black ink, a non-repro blue grid, one rose accent, and three semantic inks (green pass, red-pencil fail, amber caution) plus three channel inks for the B / I / R attitudes. Light tokens are unprefixed; night values carry `night-` and swap in under `[data-theme='dark']`. The browser chrome follows the sheet: theme-color is `{colors.paper}` in light and `{colors.night-paper}` in night, set at runtime.

### Primary
- **Rose Red Pencil** (`accent`; night `night-accent`): § marks in tabs and headings, the primary button, the playhead and current time head, the current timeline dot and branch, the current transcript turn's border, N.B. and proof citations in the margin, list markers in the Guide, text caret, selection tint (28% mix) and every focus outline. Text on it uses `accent-ink`.

### Secondary (semantic inks)
- **Green Ink** (`hi`): holds / pass. Tally box underscore, plotted high trace, secret readout dot, the K-axiom box, ✓ clause marks.
- **Red Pencil** (`lo`): fails / fail. Crossed tally boxes, low hatched traces, hatched fail pips, the leak edge on the agent stage, × clause marks, disclose chips. Kept distinct from the rose accent (warmer, browner).
- **Amber** (`warn`): caution only, the "hint" action and its edge.

### Tertiary (channel inks)
- **Belief Blue** (`edge-b`), **Intention Green** (`edge-i`), **Revelation Violet** (`edge-r`): attitude edges and edge labels in diagrams, and the filled state of B / I / R switch cells. Never used for verdicts.

### Neutral
- **Desk** (`desk`): page ground beneath the grid; masthead and footer are paper at 88–92% over it.
- **Sheet** (`paper`): every sheet, input, button, tab-current and tally box.
- **Quiet Sheet** (`paper-2`): sheet feet, legends, readout labels, code, formula wells, N.B. panels, zebra/selected rows.
- **Tint** (`tint`): residual ground tone from the shared skeleton; the shipped pad draws sheet heads transparent, so do not spread it to new surfaces.
- **Hairline** (`rule`): rules inside a sheet. **Sheet Edge** (`rule-2`): sheet borders, chips, fieldsets. **Control Outline** (`rule-ink`): buttons, inputs, switch cells, readouts.
- **Grid Fine / Grid Bold** (`grid-fine`, `grid-bold`): the non-repro blue grid at 8px and 40px.
- **Iron-gall Ink** (`ink`, `ink-2`, `ink-3`): text, secondary text and labels, faint data and placeholders. `ink` also rules the masthead (2px), table header underlines and the footer top rule.
- **Off Mark** (`mark-off`): unset marks.

### Named Rules
**The Red Pencil Rule.** Rose appears only on section marks, the one primary action per sheet, the playhead / current point, margin labels and focus. If it marks anything else, it stops meaning "look here".

**The Mark Before Hue Rule.** Pass and fail must differ in shape (rule-off vs hatching with a bold outline, ✓ vs × icon) and carry the word (holds / fails, pass / fail) visibly or as `sr-only` text. Colour alone never distinguishes a verdict.

**The Non-Repro Blue Rule.** The grid is a faint blue (10% / 22%, night 7% / 15%) and never competes with ink. It sits under content; it never becomes a border or a fill.

## Typography

**Display Font:** EB Garamond (Garamond, Georgia)
**Body Font:** Source Serif 4 (Source Serif Pro, Georgia)
**Label/Mono Font:** Source Code Pro (ui-monospace, SF Mono, Menlo)

**Character:** Garamond is the author's hand on the page (titles, italic captions, small caps labels); Source Serif carries the prose with old-style figures; Source Code Pro is the typewriter for formulas, ids and data.

### Hierarchy
- **Display** (600, 40px, 1.05; 32px ≤640px): section titles (h1), the masthead name in italic 600 at 30px (25px phone).
- **Headline** (600, 27px; 24px ≤640px): h2, ruled by hand beneath. Run captions are italic 32px with no rule.
- **Title** (600 italic, 21px): h3. h4 is upright 600, 18px. Section subtitles and hints are Garamond italic 18px / 15px in `ink-2`.
- **Body** (400, 16px, 1.55, onum): Operate prose. **Reading body** (17.5px, 1.65, max 66ch) on Read pages; Guide lede is Garamond 23px.
- **Label** (Garamond 500, 14–15.5px, small caps, 0.04–0.06em): sheet heads, table headers, legends, toggles, tally-group labels, control-group labels, transcript actions.
- **Mono** (500, 11.5–13px, tabular lining figures): formulas, ids (B1, S₀, t0), readouts, inputs and selects, plot heads, table id columns.
- **Index tab** : § numeral Garamond 500 14px in rose, label Garamond italic 500 18px; the current tab goes upright 600.

### Named Rules
**The Typewriter Rule.** Source Code Pro is only for formal notation, identifiers, data and form inputs. Prose, labels and buttons never go monospace.

**The Small Caps Rule.** Labels are Garamond small caps, never uppercase-tracked sans. Mono data inside a sheet head stays plain (no small caps, no tracking).

## Layout

The page sits on the fixed desk grid (`background-attachment: fixed`, offset −1px so lines land on pixel edges). Operate pages run to 1640px wide with 24px side padding (12px ≤640px); Read pages narrow to 960px. The Workbench is three columns (300px / fluid / 360px, 18px gaps), collapsing to 280px + fluid with the right rail flowing under at ≤1280px, and to one column at ≤860px. Runs pairs plot and transcript (1.15fr / 1fr) down to 1100px.

The masthead is sticky: italic name and tagline left, index tabs centred and hanging onto a 2px ink rule, status (|D| readout, K-axiom box, theme toggle) right. At ≤1180px tabs drop to their own scrolling row; at ≤640px the tagline, readout and toggle label hide; at ≤480px the six tabs become a 3 × 2 grid of boxed tabs (current tab underlined in rose), the masthead stops sticking and the Runs transport pins instead.

**Read mode margins.** From 1100px the paper block pads 96px left / 56px right; h2 § numerals hang right-aligned 18px into the left margin and N.B. labels hang 14px left of their note. Below 1100px both fold back inside the block (N.B. sits above the note text).

**Mobile.** All edges respect `env(safe-area-inset-*)` (viewport-fit=cover); inputs, textareas and selects are 16px on coarse pointers so iOS does not zoom; diagrams on ≤640px fit a tighter viewBox (minimum width 360 / 340 instead of 520 / 480) and lift their SVG type (edge labels 16px, group labels 22px); the Runs index becomes a list with small-caps data labels at ≤760px.

## Elevation & Depth

Depth is paper on a desk: sheets carry one soft, low shadow and a 1px edge; everything inside a sheet is flat and separated by hairlines. Nothing glows.

### Shadow Vocabulary
- **Sheet** (`0 1px 1px rgba(27,34,48,0.06), 0 10px 24px -18px rgba(27,34,48,0.45)`; night `0 1px 1px rgba(0,0,0,0.5), 0 12px 26px -16px rgba(0,0,0,0.85)`): sheets, paper blocks, the PDF well, run verdicts.
- **Masthead edge** (`0 1px 0 paper, 0 3px 0 -1px rule-2`): a double rule under the 2px ink line, like a pad's bound top.
- **Focus halo** (`0 0 0 3px` accent at 18%): inputs on focus, with the border turning rose.

### Named Rules
**The Flat Inside Rule.** Only sheets lift. Buttons, tabs, tally boxes and switch cells have no drop shadow; state shows by ink, fill and rule weight.

## Shapes

Near-square paper corners: 2px on sheets, buttons, inputs, chips and switch cells, 1px on tally boxes and marks, 6px top corners only on index tabs. Borders are 1px hairlines; 1.5–2px strokes are reserved for meaning (fail box border, plotted traces, the masthead rule). Hatching (135°, 2px ink / 3px gap) is the shared texture for "fails" and ruled vertical lines for "disabled". The **hand rule** is a 240×4 SVG with a faint wave (ink at 55% / night 50%, 1.1px) stretched under h2, the section bar and each sheet head.

## Components

### Buttons
- **Shape:** ruled box, 2px corners, 32px tall (28px `sm`), Source Serif 500 14px.
- **Default:** paper fill, `rule-ink` outline, ink text. **Ghost:** `rule-2` outline, transparent.
- **Primary:** rose red pencil fill and border, `accent-ink` text, 600. One per sheet (evaluate, play).
- **Active / toggled:** ink fill, paper text (selected scenario, chosen member).
- **Hover (fine pointers only):** `paper-2` fill and `ink-2` outline; primary darkens 12% toward black. **Press:** scale 0.97. Disabled: 45% opacity.

### Index tabs (navigation)
Six tabs, § I–§ VI, hang from the masthead's ink rule. Resting tabs are borderless ink-2 italics; hover gives a faint paper fill and edge; the current tab is a paper tab with an ink outline that joins the sheet below (`aria-current="page"`). Phone: 3 × 2 boxed grid.

### Sheets (cards / containers)
Paper, 1px `rule-2` edge, 2px corners, Sheet shadow. The head is a small-caps label on transparent paper with a hand rule inset 10px beneath, data (mono, plain) right-aligned. Feet and legends use `paper-2` over a hairline.

### Inputs / Fields
Paper, `rule-ink` outline, 2px corners, Source Code Pro 13px (16px on coarse pointers), rose caret. Focus: rose border plus 3px rose halo. Range sliders are a 2px ink line with a 12×20 paper thumb outlined in rose.

### Tally boxes (axioms B1–G3, theorems T1–T7, grades S₀–S₅)
A reflowing grid of 30px mono boxes, one per schema, each with `title` and `sr-only` word. **Pass:** green ink id with a green underscore rule. **Fail:** bold red-pencil id on a paper knockout over a hatched fill, 1.5px red border. **Off:** ruled vertical lines. Group labels in small caps; head counters (e.g. 22/22) give the totals.

### Readouts and verdict pips
Readout: a ruled mono pair, `paper-2` label cell + paper value cell, tabular figures. Pip: small-caps word with a ✓ / × icon; pass is plain green ink, fail is red pencil on hatching.

### Secret readout rows (S₀–S₅)
Rows of mark · mono id · italic Garamond summary · pip, divided by hairlines; the mark is a green-filled dot (holds) or a red-hatched dot (fails); clauses below in mono with ✓ / × icons; long lists fold behind a ghost "show" button.

### Plotted lanes (signature)
S₀–S₅ plotted on an 8px fine grid, one 34px lane per grade on a time axis registered to the timeline's t-steps. **Holds:** a high green trace with a 9% wash. **Fails:** a low red-pencil trace over 135° hatching. Level changes draw a 1.5px ink edge. The **red-pencil playhead** is a 1.5px rose line with a 7% rose wash and a rose diamond cap; the current time head turns rose. It glides between samples with a 240ms `ease-in-out` transform transition, so a fast scrub retargets instead of restarting.

### Timeline (branching histories)
Grid-paper ground; histories as `rule-2` lanes, branches and the current dot / ring in rose; mono t and h labels; nodes keyboard-focusable with a 3px rose stroke on focus.

### Switch bank (B / I / R)
26px ruled cells per agent × attitude; on fills with the channel ink and an inner 2px paper ring; mono agent names.

### Transcript
Stacked turn slips (paper, 2px, hairline): mono head (t, agent, small-caps action box), italic Garamond utterance, mono fact chips. Current turn: rose border on a 5% rose wash; future turns at 50% opacity; "reveal" actions in red pencil, "hint" in amber.

### Read-mode apparatus
N.B. notes are `paper-2` bands between two `rule-2` rules with an italic rose "N.B." in the margin; proofs are a left hairline with rose citations; the Notes pad is ruled at 28px.

### Motion
Ease tokens `ease-out` (0.23, 1, 0.32, 1) and `ease-in-out` (0.77, 0, 0.175, 1); durations 120ms (press), 150–200ms (colour, border), 220ms (route), 240ms (playhead). Route change fades the view up 6px over 220ms; theme toggle cross-fades via View Transitions (220ms) when available. Under `prefers-reduced-motion` the route becomes a plain fade, the playhead jumps, press transforms and the marching leak/hint dashes stop, and colour changes that carry state stay.

## Do's and Don'ts

### Do:
- **Do** put new surfaces on sheets over the desk grid, with a hand-ruled small-caps head.
- **Do** draw any truth-over-time or diagram on the 8px fine grid inside the sheet.
- **Do** pair every verdict with a mark and a word: rule-off for pass, hatching plus a bold outline for fail, ✓ / × icons in pips and clauses.
- **Do** keep rose to the Red Pencil Rule's list: § marks, one primary action, playhead / current point, margin labels, focus.
- **Do** set formulas, ids, data and inputs in Source Code Pro with tabular lining figures, and everything else in the two serifs.
- **Do** hang § numerals and N.B. in the margin on Read pages at ≥1100px and keep the measure at 66ch.
- **Do** give coarse-pointer inputs 16px type and honour safe-area insets on every edge.

### Don't:
- **Don't** bring back instrument-panel devices: glowing lamps, hardware keys with lit dots, coloured glows on fail.
- **Don't** use hue alone (a green box vs a red box) to show pass / fail.
- **Don't** use the channel inks (B blue, I green, R violet) for verdicts, or `hi` / `lo` for attitudes.
- **Don't** round corners beyond 2px on sheets and controls, or add drop shadows to anything inside a sheet.
- **Don't** set prose, labels or buttons in monospace, or labels in uppercase-tracked sans.
- **Don't** let the grid read as a pattern: no grid lines darker than `grid-bold`, no grid used as a border.

## Workbench layout notes

- The timeline and the plotted S₀–S₅ lanes share one computed step: `col = clamp((centre width − 82) / |T|, 56, 150)` px with a `col/2 + 36` px gutter, so t₀…tₙ sit in the same columns (ResizeObserver keeps it in step).
- From 861px the left column (model editor + an italic N.B. margin note ruled in red pencil, 1px) is sticky under the masthead; below 861px the order is editor → tally/inspector/axioms → diagram, timeline, plot, evaluator, theorems, so a flipped cell and its verdict share a screen.
- Agent-stage arrows that arrive from below stop short of the role label under the node.
