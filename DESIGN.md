---
name: Log_A Sec simulator
description: A bench logic analyzer for the Algebraic Logic of Secrets; truth is drawn as signal level.
colors:
  fascia: "#d3d7da"
  fascia-2: "#c4c9cd"
  bezel: "#9ea6ac"
  well: "#f8f9f9"
  well-2: "#eef0f1"
  rule: "#d5dadd"
  ink: "#12202c"
  ink-2: "#3a4854"
  ink-3: "#59656f"
  key: "#f2f4f5"
  key-edge: "#8d969d"
  signal: "#c2470e"
  signal-ink: "#ffffff"
  hi: "#1d7446"
  lo: "#b0261e"
  warn: "#9a5c00"
  edge-b: "#2d5bb0"
  edge-i: "#2b7a39"
  edge-r: "#7646ab"
  lamp-off: "#aab1b6"
  ch-0: "#1d1f21"
  ch-1: "#7a4a26"
  ch-2: "#c0302a"
  ch-3: "#e07a1f"
  ch-4: "#e2b70f"
  ch-5: "#2f8f45"
  dark-fascia: "#1b1f22"
  dark-fascia-2: "#252a2e"
  dark-bezel: "#3d454b"
  dark-well: "#101315"
  dark-well-2: "#181c1f"
  dark-rule: "#262c31"
  dark-ink: "#e4e9ed"
  dark-ink-2: "#b4bec6"
  dark-ink-3: "#8e99a2"
  dark-key: "#2b3136"
  dark-key-edge: "#474f56"
  dark-signal: "#f0803f"
  dark-signal-ink: "#1a0c04"
  dark-hi: "#4cc584"
  dark-lo: "#f26a60"
  dark-warn: "#e6a63f"
  dark-edge-b: "#7ca6f2"
  dark-edge-i: "#6fcb7e"
  dark-edge-r: "#b993ea"
  dark-lamp-off: "#3a4248"
typography:
  display:
    fontFamily: "Barlow Condensed, Arial Narrow, Barlow, sans-serif"
    fontSize: "34px"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Barlow Condensed, Arial Narrow, Barlow, sans-serif"
    fontSize: "24px"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.005em"
  title:
    fontFamily: "Barlow, Helvetica Neue, Arial, sans-serif"
    fontSize: "18px"
    fontWeight: 600
    lineHeight: 1.5
  body:
    fontFamily: "Barlow, Helvetica Neue, Arial, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.5
  body-reading:
    fontFamily: "Barlow, Helvetica Neue, Arial, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.62
  label:
    fontFamily: "Barlow Condensed, Arial Narrow, Barlow, sans-serif"
    fontSize: "12.5px"
    fontWeight: 600
    letterSpacing: "0.06em"
  control:
    fontFamily: "Barlow, Helvetica Neue, Arial, sans-serif"
    fontSize: "13.5px"
    fontWeight: 600
    lineHeight: 1.2
  mono:
    fontFamily: "Red Hat Mono, ui-monospace, SF Mono, Menlo, monospace"
    fontSize: "13px"
    fontWeight: 500
    fontFeature: "tnum"
rounded:
  xs: "3px"
  sm: "4px"
  md: "6px"
spacing:
  xs: "6px"
  sm: "8px"
  md: "12px"
  lg: "18px"
  xl: "24px"
components:
  button:
    backgroundColor: "{colors.key}"
    textColor: "{colors.ink}"
    typography: "{typography.control}"
    rounded: "{rounded.sm}"
    padding: "4px 12px"
    height: "32px"
  button-primary:
    backgroundColor: "{colors.signal}"
    textColor: "{colors.signal-ink}"
    typography: "{typography.control}"
    rounded: "{rounded.sm}"
    padding: "4px 12px"
    height: "32px"
  button-active:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.well}"
    rounded: "{rounded.sm}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.sm}"
  button-sm:
    padding: "2px 9px"
    height: "28px"
  section-key:
    backgroundColor: "{colors.key}"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.sm}"
    padding: "6px 12px 7px"
    width: "92px"
  input:
    backgroundColor: "{colors.well}"
    textColor: "{colors.ink}"
    typography: "{typography.mono}"
    rounded: "{rounded.sm}"
    padding: "5px 8px"
    height: "32px"
  panel:
    backgroundColor: "{colors.well}"
    rounded: "{rounded.md}"
  panel-head:
    backgroundColor: "{colors.fascia-2}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    padding: "7px 12px"
  annunciator-tile:
    backgroundColor: "{colors.well-2}"
    textColor: "{colors.ink-3}"
    typography: "{typography.mono}"
    rounded: "{rounded.xs}"
    height: "30px"
  annunciator-tile-fail:
    backgroundColor: "{colors.lo}"
    textColor: "{colors.well}"
  readout-value:
    backgroundColor: "{colors.well}"
    textColor: "{colors.ink}"
    typography: "{typography.mono}"
    padding: "3px 7px"
  note-panel:
    backgroundColor: "{colors.well-2}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "20px 18px 12px"
---

# Design System: Log_A Sec simulator

## Overview

**Creative North Star: "The Bench Logic Analyzer"**

A Log_A Sec model is a bank of boolean channels (B/I/R, HoldsAt, the axioms, the secrecy grades S₀ to S₅) sampled at index points ⟨h, t⟩. The interface is built as the instrument that reads such signals: a cool grey enclosure (fascia), white display wells set into it, condensed silk-screened caps legends, hardware keycaps, annunciator lamps, fixed readout windows, and waveform lanes on one registered time axis. The world comes from the material. It is not decoration. A truth value really is a level on a channel, so drawing it high/solid or low/hatched is the most literal reading there is. The world turns down two defaults: the cream-paper academic journal and the neon-on-black terminal.

The build has two modes. **Operate** (§ I Workbench, § II Runs) is dense, three-column on desktop, and built of modules, keys and lamps. **Read** (§ IV Reference, § V Guide, § VI Notes; `.page.reading`, 960px) is the instrument's operating manual: one well-sized paper block, a larger reading face (17px / 1.62, 70ch measure), numbered steps, plain tables, and NOTE panels like a printed manual. § III Paper is an Operate-style PDF well.

**Key Characteristics:**
- Fascia, wells and ink carry 95% of every screen. Hue is functional: truth (hi/lo/warn), channel identity (B/I/R, S₀–S₅ resistor code), and one orange signal colour.
- Truth is encoded as level + fill + word, and never by hue alone.
- Condensed caps legends label controls, the way silk-screen labels a panel. Mono is only for data, identifiers and formulas.
- Keys depress, latch and light up. State changes are physical (1px travel, an inset shade, a lamp), not decorative.
- Light and dark are both full instruments. Dark is a powered-down enclosure with backlit wells, not an inverted page.

## Colors

The palette is a restrained instrument grey with functional hues. Each light token has a dark twin (prefixed `dark-` above, applied under `[data-theme='dark']` with the same CSS variable names).

| Role | Variable | Light | Dark |
|---|---|---|---|
| Enclosure / page ground | `--fascia` | #d3d7da | #1b1f22 |
| Silk bands, module heads, key well | `--fascia-2` | #c4c9cd | #252a2e |
| Module edges, rules on fascia | `--bezel` | #9ea6ac | #3d454b |
| Display well (module body) | `--well` | #f8f9f9 | #101315 |
| Zebra, code, quiet fills | `--well-2` | #eef0f1 | #181c1f |
| Hairlines inside wells | `--rule` | #d5dadd | #262c31 |
| Ink / secondary / tertiary | `--ink` `--ink-2` `--ink-3` | #12202c #3a4854 #59656f | #e4e9ed #b4bec6 #8e99a2 |
| Keycap / edge / shade | `--key` `--key-edge` `--key-shade` | #f2f4f5 #8d969d #7a838a | #2b3136 #474f56 #0a0c0d |
| Signal (action) / on-signal | `--signal` `--signal-ink` | #c2470e #ffffff | #f0803f #1a0c04 |
| Holds / fails / warn | `--hi` `--lo` `--warn` | #1d7446 #b0261e #9a5c00 | #4cc584 #f26a60 #e6a63f |
| Attitude channels B / I / R | `--edge-B/I/R` | #2d5bb0 #2b7a39 #7646ab | #7ca6f2 #6fcb7e #b993ea |
| Unlit lamp | `--lamp-off` | #aab1b6 | #3a4248 |
| Secrecy leads S₀–S₅ | `--ch-0…5` | #1d1f21 #7a4a26 #c0302a #e07a1f #e2b70f #2f8f45 | #d9dde0 #b07a52 #ef5d55 #f29a45 #f0cd3c #55c06e |

The browser chrome follows the fascia (`theme-color` set at runtime to #d3d7da / #1b1f22).

### Primary
- **Bench Signal Orange** (`--signal`): the instrument's one key colour.

### Secondary
- **Pass Green / Fault Red / Caution Amber** (`--hi`, `--lo`, `--warn`): truth states only. Lit lamps, pass/fail pips, annunciator tiles, waveform levels, leak/hint edges.
- **Channel colours** (`--edge-B/I/R`, `--ch-0…5`): identity, not truth. B/I/R edges and switch-bank cells, plus the resistor-code leads beside the S₀–S₅ lanes.

### Neutral
- **Instrument Grey fascia** and **Blue-black ink** do everything else: grounds, wells, legends, rules, text, the `.btn.active` latched control (ink fill, well text).

### Named Rules
**The Reserved Signal Rule.** Orange appears in only three places: primary actions (evaluate, play, run), the capture cursor, and interaction states (focus ring, caret, selection tint at 28%, input focus glow at 22%, slider/checkbox accent). Use ink or a channel colour for everything else. Two orange keys in one module is a bug.

**The Level-Not-Hue Rule.** Every truth value ships with a non-hue carrier: level (high vs low), fill (solid vs 45° hatch), a word (HOLDS / FAILS, sr-only "holds/fails/off"), or a check/cross glyph. Disabled is a hatch, never just grey.

**The Identity-Is-Not-Truth Rule.** Channel colours never mean pass/fail. The S₂ lead is red because of the resistor code, not because S₂ failed.

## Typography

**Legend Font:** Barlow Condensed 500/600/700 (fallback Arial Narrow)
**UI Font:** Barlow 400/500/600/700, italics 400/500 (fallback Helvetica Neue, Arial)
**Data Font:** Red Hat Mono 400/500/600 (fallback ui-monospace, SF Mono, Menlo)
Formal notation is set by KaTeX (0.16.11 CSS), at 1.04em.

**Character:** Barlow Condensed does the silk-screen: narrow, firm, uppercase and tracked. Barlow is the same family's working voice for sentences and key labels. Red Hat Mono is the instrument's display font for values.

### Hierarchy
- **Display** (Barlow Condensed 700, 34px → 28px ≤640px, 1.05, -0.01em): section titles (h1) beside a `§` number plate. The rack badge uses the same face at 26px / 22px.
- **Headline** (Barlow Condensed 700, 24px → 21px, 1.15): h2, optionally with a small `§` plate. It is 28px in run captions.
- **Title** (Barlow 600, 18px; h4 16px): subsections.
- **Body** (Barlow 400, 16px / 1.5). In Read mode it is 17px / 1.62 at max 70ch, and the lede is 20px (18px on phones) at 62ch.
- **Legend** (Barlow Condensed 600, 11–13px, uppercase, 0.06–0.12em tracking): panel heads (13px / 0.09em), field and toggle labels, table headers (12.5px / 0.08em), group legends (12px / 0.1em), lamps and pips (12.5px / 0.06em), NOTE tab (12px / 0.12em).
- **Control** (Barlow 600, 13.5px; key label 14.5px): button and key faces stay in sentence case and are not set as legends.
- **Data** (Red Hat Mono, 11–14px, tabular figures): readouts, annunciator ids, S-ids, timestamps, chips, inputs, formula wells, proof line numbers and citations, SVG node labels.

### Named Rules
**The Three Voices Rule.** Legend caps name things, UI Barlow says things, and mono measures things. Mono never sets a sentence. Legend caps never set a paragraph or a button label.

**The Fixed Window Rule.** Numbers that change sit in right-aligned, tabular-figure windows with a minimum width (`readout-value` 3ch, `turn-readout` 9ch), so they never reflow as they count.

## Layout

- **Rack header** is sticky. It is a three-column grid: badge left, section-key bank centre, status (|D| readout, K-axiom lamp, theme key) right. The fascia sits at 88% under `blur(14px) saturate(140%)`, solid when `prefers-reduced-transparency`.
- **Pages**: max 1640px (Operate), 960px (Read). Padding is 22/24px, 16/12px on phones, and always `max(…, env(safe-area-inset-*))`.
- **Workbench**: `300px | 1fr | 360px`, gap 18px. At ≤1280px it becomes `280px | 1fr` and the right rail turns into an auto-fit row of 320px modules. At ≤860px it is a single column. Runs' live grid is `1.15fr | 1fr` and collapses at ≤1100px.
- **Rhythm**: 6 / 8 / 12 / 18 / 24px. Module gutters are 18px, panel body padding is 14px (12px on phones), control gaps are 6 to 8px.
- **Breakpoints**: 1280, 1180 (key bank drops to its own scroll-snapped row), 860, 760 (run table becomes labelled entries), 640 (phone), 480 (key bank becomes a 3×2 grid, rack unpins, transport pins at the top).
- **Transport** (play / scrub / turn readout) is sticky beneath the rack, at top 72 / 128 / 108px depending on breakpoint, and at the safe-area top at ≤480px.

### Mobile rules
- `viewport-fit=cover`. Rack, page and footer pad with `env(safe-area-inset-*)`.
- `-webkit-tap-highlight-color: transparent`. `text-size-adjust: 100%`.
- `touch-action: manipulation` on buttons, links, summaries and toggles. Keys and buttons are `user-select: none` with no touch callout.
- Text inputs, textareas and selects are 16px on `(pointer: coarse)`, so iOS never zooms.
- At ≤480px the six section keys form a 3×2 bank and none are cut off. Between 481 and 1180px the bank scroll-snaps and auto-scrolls to keep the latched key visible.
- Phones hide the badge tagline, the |D| readout, the theme-key word and the lane lead swatches. SVG diagram type is lifted (labels 16 to 22px) because the diagrams render at roughly half scale.

## Elevation & Depth

The model is physical, not floating. Wells sit on the fascia with a short contact shadow. Keys stand proud and press in. Wells and slots are recessed with inset shades.

- **Module** (`--shadow` light `0 1px 1px rgba(18,32,44,.10), 0 6px 18px -10px rgba(18,32,44,.35)`, dark `0 1px 1px rgba(0,0,0,.5), 0 8px 22px -12px rgba(0,0,0,.8)`): panels, paper blocks, PDF well, verdict bar.
- **Keycap** (`0 1px 2px rgba(18,32,44,.16), 0 3px 8px -4px rgba(18,32,44,.3)`; buttons `0 1px 2px rgba(18,32,44,.14)`): raised controls.
- **Pressed / latched** (`inset 0 1px 3px rgba(0,0,0,.18)` plus translateY(1px)): latched keys, active buttons (`inset 0 1px 2px rgba(0,0,0,.3)`), and on-state switch cells.
- **Recess** (`inset 0 1px 2px rgba(0,0,0,.14 to .25)`): the key bank well and the fader slot.
- **Lamp glow** (`0 0 6px color-mix(state 60 to 70%)`): lit lamps only. Fail tiles glow `0 0 10px -2px`.

**The Lit-Means-State Rule.** Glow is reserved for a lamp that is on. A surface never glows to look important.

## Shapes

Gently machined corners: 3px for small windows (readouts, pips, annunciator tiles, chips, tags), 4px for keys, buttons, inputs and function-group brackets, 5px for transcript turns and NOTE panels, 6px for modules and the key bank. Circles are used only for lamps and graph nodes. Borders are 1px bezel on fascia and 1px rule inside wells. Dashed strokes mean grouping or provisional state (graph group hulls, nescient agents, proof line separators). The 45° hatch is a functional texture for "fails" and "disabled", never ornament.

## Components

### Section keys (rack)
A bank of hardware keys in a recessed well (`fascia-2`, 5px padding, 6px gap). Each key shows a legend-caps `§` number over a Barlow 600 label, with a 6px lamp at top-right. **Latched** (current route, `aria-current="page"`): pressed in 1px, inset shade, ink text and edge, and a green `--hi` lamp. `:active` is translateY(1px) scale(.98). Hover (fine pointers only) darkens the text to ink.

### Buttons (`.btn`)
These are keycaps: `key` fill, `key-edge` border, 4px corners, 32px tall (28px `.sm`), Barlow 600 13.5px, keycap shadow.
- **Primary**: signal fill, signal-ink text, a border mixed 70% with black, and a soft signal under-glow. It marks the module's one committing action (evaluate, play, run N×T). Hover darkens it to 90%.
- **Active**: ink fill, well text, inset. This is a latched toggle (chapter bar, mode choice).
- **Ghost**: transparent with bezel border and ink-2 text. Used for low-priority keys (theme toggle).
- **x**: a 28px remove key, ink-3, `--lo` on hover.
- All buttons press 1px and scale .98 on `:active`. Disabled is 45% opacity.

### Modules (`.panel`)
A well on the fascia: `well` body, 1px bezel, 6px corners, module shadow. **Panel head** is a legend-caps silk band (`fascia-2`, 13px / 0.09em) with an optional mono tag or mini readout at right. **Panel foot** is a quiet `well-2` strip with a top rule.

### Function-group bracket (`.fgroup`)
A 1px bezel bracket around related keys. Its legend sits on the top edge, knocked out of the fascia (Barlow Condensed 600, 11.5px, 0.1em caps). Inside modules, control groups take the same legend style as a plain line above their controls (`.kicker`, `.annun-label`).

### Annunciator matrix
Whole tiles 30px tall in an auto-fill grid (min 46px, gap 4px), each showing the axiom or theorem id in mono. **Pass**: hi text, hi-mixed border, 12% hi tint. **Fail**: solid `--lo`, well text, glow. **Disabled**: 45° hatch. Tiles reflow as whole cells and carry a title plus sr-only state word. Colour transitions take 200ms.

### Readout windows and lamps
**Readout**: a legend-caps label cell (`fascia-2`) joined to a mono, right-aligned, tabular value cell (`well`) inside one 3px bezel frame. **Lamp**: a 9px dot (unlit `--lamp-off` with an inset shade, lit `--hi` with glow) followed by a legend-caps word that states the condition ("K-axiom on"). **Pip**: a legend-caps word in a currentColor-bordered tag with a 9% tint (pass / fail / warn / disabled).

### Secret readout rows (S₀–S₅)
Grid `12px | 30px | 1fr | auto`: lamp, mono S-id, plain-language summary (ink-2 14.5px), and a HOLDS/FAILS pip. Optional clause lines below are 12px mono, each with a check or cross mark in hi/lo. The rows divide with rules.

### Capture lanes (signature)
S₀–S₅ are drawn as logic-analyzer lanes, 34px tall, on one column grid shared with the `t0…tn` tick heads. Every lane registers to the same time axis.
- **High** (holds): level band from 6px to 6px with a 2px `--hi` top line over a 22% hi tint.
- **Low** (fails): band from 16px to 6px with a 2px `--lo` bottom line over a 45° 30% lo hatch.
- **Edge**: a 2px ink-3 vertical wherever the level changes.
- **Lead**: a 4×18px resistor-code swatch (`--ch-n`) beside each mono label. Hidden on phones.
- **Cursor**: one sample wide with signal-orange side rules, a 9% signal wash and a rotated-square marker on top. It moves by `transform: translateX(idx × 100%)` with `transition: transform 240ms var(--ease-in-out)`. Because it is a transition and not a keyframe animation, a fast scrub retargets mid-glide instead of restarting. Clicking a sample or tick head seeks there. The current tick head goes ink 700.
- **Mini capture** (runs index): 9px cells, solid hi or hatched lo.

### B / I / R switch bank
26px keycap cells in a table. When on, a cell fills with its channel colour (`--edge-B/I/R`) and sits inset. `:active` presses with scale .96. The same three colours stroke the graph's attitude edges.

### Transcript
A scrolling column (max 560px, contained overscroll) of turn cards: 1px rule, 5px corners, well fill. **Now**: ink-2 border, well-2 fill, faint lift. **Future**: 50% opacity. Each head reads mono turn, agent and target, plus a legend-caps action tag (reveal → lo, hint → warn, ask → edge-B). Fact chips below are mono 11.5px. A leak chip is solid lo, a held fact is hi text.

### Inputs
Mono 13px on `well`, 1px bezel, 4px corners, 32px tall. Focus turns the border signal with a 3px signal glow at 22%. Range inputs are faders: a 6px recessed slot and a 14×22px keycap thumb. Checkboxes, radios and ranges take `accent-color: var(--signal)`.

### NOTE panel (Read mode)
A `well-2` box with a 1px bezel and 5px corners, max 76ch. An ink tab reading "NOTE" (well text, legend 700 12px, 0.12em) is notched over its top edge, as in a printed instrument manual. Other Read-mode parts: a ruled two-column table of contents with mono numbers, numbered steps with mono markers, and plain tables with a mono first column.

### Motion grammar
- **Easing**: `--ease-out` cubic-bezier(0.23, 1, 0.32, 1) for presses, arrivals and the route fade. `--ease-in-out` cubic-bezier(0.77, 0, 0.175, 1) for the cursor glide. Colour changes use plain `ease`.
- **Durations**: 120ms for press travel and keycap shadows, 150ms for colour, border and lamp changes, 200ms for annunciator tiles, transcript and stage nodes, 220ms for the route fade and theme crossfade, 240ms for the cursor glide.
- **Route change**: `main` is keyed by view and fades up from `translateY(6px)` over 220ms.
- **Theme swap**: `document.startViewTransition` crossfades the root over 220ms `ease`. Without the API, or under reduced motion, it switches instantly.
- **Leak/hint edges** on the agent stage march their dashes (1s / 1.6s linear) to show flow.
- **Reduced motion**: travel is dropped and state is kept. The route fade becomes opacity only, the cursor jumps, key/button/cell presses lose their transform but keep colour transitions, dash marching stops, and smooth scrolling becomes `auto`.
- **Hover** styles exist only inside `@media (hover: hover) and (pointer: fine)`, so touch never sees a stuck hover.

## Do's and Don'ts

### Do:
- **Do** draw every boolean as level + fill + word: high/solid/HOLDS, low/hatched/FAILS, hatch for disabled. Pass a test with the screen in greyscale.
- **Do** keep `--signal` to primary actions (evaluate, play, run), the capture cursor, and focus/caret/selection/slider accents.
- **Do** label control groups with Barlow Condensed 600 caps (11.5–13px, 0.06–0.12em) and keep sentences in Barlow and values in Red Hat Mono with tabular figures.
- **Do** put changing numbers in fixed right-aligned windows with a min-width so they never reflow.
- **Do** register every lane in a capture to the same column grid and time axis.
- **Do** use `--ease-out` (0.23, 1, 0.32, 1) for presses and arrivals and `--ease-in-out` (0.77, 0, 0.175, 1) for the cursor, keep durations to 120–240ms, and animate the cursor with a transition so scrubs retarget.
- **Do** gate every hover rule behind `(hover: hover) and (pointer: fine)`, and keep a reduced-motion path that drops travel but keeps state.
- **Do** pad edge chrome with `env(safe-area-inset-*)`, keep coarse-pointer inputs at 16px, and keep `touch-action: manipulation` on controls.
- **Do** give every token a dark twin, and test both themes.

### Don't:
- **Don't** add a second orange element to a module, or use `--signal` for headings, links, badges, decoration or status.
- **Don't** let a channel colour (B/I/R, S₀–S₅ leads) stand for pass or fail.
- **Don't** show truth by hue alone: no green/red text without a level, hatch, glyph or word.
- **Don't** set sentences or button labels in legend caps, or prose in mono.
- **Don't** fall back to the cream-paper journal or the neon-on-black terminal.
- **Don't** make a surface glow unless it is a lit lamp or a failing annunciator.
- **Don't** use keyframe animation for anything a user can retarget mid-flight (cursor, scrub, toggles).
- **Don't** put a legend-caps line above a headline as an eyebrow. Legends label controls and modules, not titles.
