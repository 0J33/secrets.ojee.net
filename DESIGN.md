---
name: Log_A Sec
description: A model checker for the Algebraic Logic of Secrets, set like a serious paper.
colors:
  paper: "#f4f1ea"
  paper-2: "#ebe7dc"
  raised: "#fbf9f4"
  rule: "#dcd6c8"
  rule-2: "#c3bcab"
  rule-ink: "#8f8878"
  ink: "#17150f"
  ink-2: "#4b473e"
  ink-3: "#6f695b"
  accent: "#2b3f9f"
  accent-ink: "#ffffff"
  hi: "#2c6a3c"
  lo: "#a5302a"
  warn: "#8a5e0c"
  edge-b: "#22708a"
  edge-i: "#557a24"
  edge-r: "#7a4597"
  mark-off: "#c9c2b1"
  night-paper: "#141310"
  night-paper-2: "#1f1d18"
  night-raised: "#1a1814"
  night-rule: "#2e2b24"
  night-rule-2: "#46423a"
  night-ink: "#ede8dc"
  night-ink-2: "#bcb5a5"
  night-ink-3: "#8f8879"
  night-accent: "#a3b2ff"
  night-hi: "#84c796"
  night-lo: "#f08b7b"
  night-warn: "#e1b65f"
typography:
  display:
    fontFamily: "Newsreader, 'Iowan Old Style', 'Palatino Linotype', Georgia, serif"
    fontSize: "clamp(36px, 4.4vw, 64px)"
    fontWeight: 500
    lineHeight: 1.02
    letterSpacing: "-0.025em"
    fontVariation: "opsz auto"
  figure:
    fontFamily: "Newsreader, Georgia, serif"
    fontSize: "clamp(46px, 5vw, 72px)"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "-0.03em"
    fontFeature: "'lnum', 'tnum'"
  headline:
    fontFamily: "Newsreader, Georgia, serif"
    fontSize: "clamp(26px, 2.6vw, 34px)"
    fontWeight: 500
    lineHeight: 1.12
    letterSpacing: "-0.015em"
  title:
    fontFamily: "Newsreader, Georgia, serif"
    fontSize: "21px"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  deck:
    fontFamily: "Newsreader, Georgia, serif"
    fontSize: "19px"
    fontWeight: 400
    lineHeight: 1.5
  body-serif:
    fontFamily: "Newsreader, Georgia, serif"
    fontSize: "18.5px"
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "'Schibsted Grotesk', ui-sans-serif, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.5
  section-label:
    fontFamily: "'Schibsted Grotesk', ui-sans-serif, system-ui, sans-serif"
    fontSize: "14.5px"
    fontWeight: 600
    lineHeight: 1.5
  label:
    fontFamily: "'Schibsted Grotesk', ui-sans-serif, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 500
    lineHeight: 1.4
  notation:
    fontFamily: "'Source Code Pro', ui-monospace, 'SF Mono', Menlo, monospace"
    fontSize: "13.5px"
    fontWeight: 400
    lineHeight: 1.3
rounded:
  pill: "999px"
  field: "8px"
  row: "10px"
  well: "12px"
  aside: "14px"
spacing:
  gutter: "clamp(16px, 3.4vw, 52px)"
  column-gap: "32px"
  section-gap: "30px"
  head-rhythm: "26px"
  block-gap: "56px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    padding: "0 16px"
    height: "36px"
  button-default:
    backgroundColor: "{colors.paper-2}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0 16px"
    height: "36px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0 16px"
    height: "36px"
  button-small:
    rounded: "{rounded.pill}"
    padding: "0 12px"
    height: "30px"
  input:
    backgroundColor: "{colors.raised}"
    textColor: "{colors.ink}"
    typography: "{typography.notation}"
    rounded: "{rounded.field}"
    padding: "6px 10px"
    height: "36px"
  chip:
    backgroundColor: "{colors.paper-2}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0 4px 0 12px"
    height: "30px"
  section-index-link:
    textColor: "{colors.ink-2}"
    typography: "{typography.body}"
    height: "46px"
  section-index-link-current:
    textColor: "{colors.ink}"
  selected-row:
    backgroundColor: "{colors.paper-2}"
    rounded: "{rounded.row}"
  note:
    backgroundColor: "{colors.paper-2}"
    rounded: "{rounded.aside}"
    padding: "18px 22px 16px"
---

# Design System: Log_A Sec

## Overview

**Creative North Star: "The Proceedings"**

The site is set like a serious paper: warm newsprint and black ink, a nameplate over a double rule, sections opened as broadsheet fronts with a § numeral, a computed headline and a one-line deck. The engine's verdict is the front page. On the Workbench the headline is literally the model checker's result ("The secret holds at all six grades."), followed by three large serif figures (axioms, theorems, secrecy) each underscored by a proportion rule. Everything below is ruled columns of type, never boxed cards.

Density is that of a working journal: a three-column workbench on desktop, full schema tables beneath it, small sans labels and tabular figures everywhere a number appears. The type does the work that chrome usually does: section tabs, scenario tabs and chapter tabs are words with an ink underline, not buttons in a bar. Colour is held back to ink plus one ultramarine; verdict green and red only ever ride alongside a shape and a word.

The night edition is the same paper printed on warm black (`night-paper`), not a separate theme: the same rules, the same hierarchy, lifted ink values. This world replaces the earlier grid-paper working pad, which was rejected in both modes.

**Key Characteristics:**
- Warm newsprint page, ink text, one ultramarine accent.
- Newsreader (optical sizes) for headlines, figures, decks and prose; Schibsted Grotesk for labels and controls; Source Code Pro only for notation and data entry.
- Sections divided by rules (ink top rule, hairline interior rules, double rule at nameplate and footer), never boxed.
- Ink pills for actions; typographic underline tabs for navigation and choice.
- Verdicts always carry an icon or texture and a word, never hue alone.
- § numeral hangs in the left page margin at wide widths and leads the headline inline below that.

## Colors

A two-ink newsprint palette with a single cool accent and a muted verdict pair; tonal steps of the paper, not tints of colour, carry every selected or recessed state.

### Primary
- **Ink** (`ink`): the primary action colour as well as body text. Primary and active buttons are ink pills with paper text; the current tab underline, the HoldsAt true pill, selected group members, the K-switch track when on, range thumbs and graph node strokes are all ink.
- **Proceedings Ultramarine** (`accent`; night `night-accent`): the one accent. Reserved for focus rings, the input caret and focus halo, links in reading pages, the § section mark, the current section's index numeral, the timeline's current point, the capture cursor, and proof-line citations. Nothing decorative is blue.

### Secondary
- **Holds Green** (`hi`; night `night-hi`): a grade, clause, axiom or theorem that holds. Solid lamp dots, the raised solid lane in the secrecy capture, pass words with a check icon.
- **Fails Red** (`lo`; night `night-lo`): failure and leaks. Always paired with a cross icon, a struck-through id plus the word "fail", a hollow lamp ring, or diagonal hatching.
- **Hint Ochre** (`warn`; night `night-warn`): risk and hint actions in transcripts and on the stage; outlined, never filled.

### Tertiary
- **Belief Teal / Intention Olive / Revelation Violet** (`edge-b`, `edge-i`, `edge-r`): the B/I/R attitude edges in the graph, their legend swatches, and the filled cells of the B/I/R switch bank. Intention olive also outlines the keeper hull. These three are data colours and appear only where an attitude is drawn.

### Neutral
- **Newsprint** (`paper`; night `night-paper`): the page, the masthead, and the browser theme-color per scheme.
- **Paper Tone** (`paper-2`; night `night-paper-2`): one step darker. Default buttons, chips, formula boxes, code, the selected run row, the current transcript turn, notes, the PDF well.
- **Raised Sheet** (`raised`; night `night-raised`): inputs, selects, textareas only.
- **Hairline** (`rule`; night `night-rule`): interior rules: table rows, column dividers, figure dividers, panel feet.
- **Control Rule** (`rule-2`; night `night-rule-2`): control outlines, the switch track off, range tracks, scrollbar thumbs.
- **Rule Ink** (`rule-ink`): hover outlines, dashed group hulls, B/I/R cell borders.
- **Ink 2 / Ink 3** (`ink-2`, `ink-3`): secondary prose and decks; labels, units, metadata and inactive numerals.
- **Mark Off** (`mark-off`): an unlit lamp or an empty run-strip cell.

### Named Rules
**The One Ultramarine Rule.** The accent marks focus, links, the playhead and the current point. It never fills a button, a panel or a heading. If something blue is not one of those four jobs, it is wrong.

**The Shape-And-Word Rule.** Green and red never carry a verdict alone: holds is a solid dot or raised solid lane plus "holds"/"pass" with a check; fails is a hollow ring, a strike, hatching, or a cross plus "fail". Remove the colour and the verdict must still read.

**The Tone-Not-Tint Rule.** Selection, recess and emphasis come from the paper's own tone step (`paper-2`) or from ink inversion, not from tinted accent backgrounds.

## Typography

**Display Font:** Newsreader, optical-size axis on (with Iowan Old Style, Palatino Linotype, Georgia)
**Body Font:** Schibsted Grotesk (with system-ui)
**Label/Mono Font:** Source Code Pro, for notation and data entry only

**Character:** A text-cut newspaper serif that sharpens at display sizes against a compact, slightly condensed grotesk; the serif speaks (headlines, figures, decks, verdict prose, agent utterances), the sans operates (labels, tabs, buttons, table heads).

### Hierarchy
- **Display** (500, clamp 36–64px, 1.02, -0.025em, balanced, max 22–24ch): one section-front headline per view. On the Workbench it is the computed verdict and re-sets with a short blur-in when the model changes.
- **Figure** (400, clamp 46–72px, 1, lining tabular numerals): the three front-page counts, each with a small sans "of N" and a 2px proportion rule.
- **Headline** (500, clamp 26–34px, 1.12): h2 in reading pages and run captions (run captions up to 44px), always sitting on an ink top rule with 56px above. Reading-page section numbers hang in the margin at ≥1240px.
- **Title** (500, 21px, 1.2): run titles in the run index; secret ids (600, 17px) and h3 (600, 22px) sit at this level.
- **Deck** (400, 19px, 1.5, ink-2, max 68ch): the one-line standfirst under a section headline.
- **Body serif** (400, 18.5px, 1.6, max 68ch): guide and reference prose; margin notes and summaries at 15.5px; transcript utterances at 17px.
- **Body** (sans 400, 14–15px): controls, tables, tab labels (500, 15px).
- **Section label** (sans 600, 14.5px): the head line of each ruled section ("Model editor", "Tally"), with its readouts set right in 13.5px tabular.
- **Label** (sans 500, 12.5–13px, ink-3, sentence case): table heads, field-group labels, legend text. Never uppercase, never tracked.
- **Notation** (Source Code Pro 400, 12.5–14.5px): inputs, formula boxes, clauses, proof line numbers, run-table ids. KaTeX renders formal notation in tables.

### Named Rules
**The Serif Speaks, Sans Operates Rule.** If it is something to read (a verdict, a deck, a figure, prose, an agent's words), it is Newsreader. If it is something to press or a label for something else, it is Schibsted Grotesk.

**The Mono Is Notation Rule.** Source Code Pro appears only where the reader types or reads formal syntax. It is never a stylistic label face.

**The Tabular Figures Rule.** Every count, time, index and readout uses tabular lining numerals.

## Layout

A single page frame (max 1600px, reading pages 1080px) with a fluid gutter (clamp 16–52px, 18px on phones) and safe-area insets. The masthead is sticky with a negative top: the nameplate row scrolls away and the section index (46px) stays pinned. On Runs, the transport bar pins directly under the index.

Each view opens with a section front: headline block left, the section's own actions bottom-right, 26px padding and margin around an ink bottom rule. The Workbench front adds the three-figure row (max 900px, hairline dividers between figures) and the scenario tabs and K switch beneath.

The Workbench is three newspaper columns (300px / fluid / 380px, 32px gaps) with hairline column rules centred in the gaps at ≥1281px; at ≤1280px the right rail drops below as an auto-fit grid; at ≤860px it is one column. Reports follow in two ruled columns (1fr / 1.25fr, 56px above), stacking at ≤1100px. Runs uses a 1.15fr / 1fr live grid, stacking at ≤1100px.

Vertical rhythm: 30px between sections inside a column, 26px under section heads, 56px before a major block or reading-page h2. Phones (≤640px) tighten padding, keep the three figures side by side at 40px, mask-fade the scrolling section index at its edges, and turn the run table into stacked labelled rows (≤760px).

## Elevation & Depth

The system is flat. Depth is printed: rules and paper tone, not shadow. A section is an ink top rule; a subdivision is a hairline; a selected thing takes the `paper-2` tone; a current thing takes ink. The only translucency is the sticky Runs transport (94% paper with a 10px backdrop blur) so content can pass under it legibly.

### Shadow Vocabulary
- **Switch knob** (`box-shadow: 0 1px 2px rgba(0,0,0,0.25)`): the single physical affordance, on the K-switch thumb.
- **Inset outline** (`box-shadow: inset 0 0 0 1px <colour>`): used as a hairline stroke on transcript chips and action tags so they do not shift layout. This is a stroke, not elevation.

### Named Rules
**The Ruled, Never Boxed Rule.** Sections are separated by rules and whitespace. No card borders, no drop-shadowed panels, no background slabs around a section. The only enclosed shapes are controls, chips, notes, formula boxes and the PDF well.

## Shapes

Two shape families. Actions and tags are full pills (999px): buttons, the edition toggle, chips, transcript action tags, switches. Containers that hold text or data take soft rectangular corners scaled to their size: fields 8px, selected run rows and formula boxes 10px, transcript turns and code wells 12px, notes and the notes textarea 14px, the PDF well 16px. Section structure itself has no corners at all because it has no boxes. Lines carry meaning: double 4px rule = masthead and footer, 1px ink = a section, 1px hairline = inside a section, dotted = between proof lines, dashed = group hulls in diagrams.

## Components

### Buttons
Quiet ink-on-paper pills, tactile but never loud.
- **Shape:** full pill (999px), 36px tall (30px small), 0 16px padding, Schibsted 500 14px.
- **Primary / Active:** ink fill, paper text. Used for the main action of a section ("evaluate", "add" when committing) and for selected toggles such as group members and the HoldsAt value.
- **Default:** paper-tone fill, ink text.
- **Ghost:** transparent with a control-rule outline (the "How to use this" and "Night" edition toggle).
- **Hover / Active:** default darkens 9% toward ink; ghost gains paper tone and rule-ink outline; primary lightens to 86% ink. Press scales to 0.97 over 140ms on the ease-out curve. Hover styles only on fine pointers.
- **Remove (x):** a 26px round transparent button in ink-3 that gains paper tone on hover.

### Typographic tabs
The signature navigation pattern, used three times (section index, scenarios, Paper chapters).
- **Style:** plain words in Schibsted 500 15px, ink-2; the section index prefixes each with a small serif roman numeral in ink-3.
- **Current:** ink text and a 2px ink underline that draws in from the left (260ms ease-out); in the section index the current numeral turns ultramarine.
- **Never** a filled segmented control or button bar.

### Chips
- **Style:** paper-tone pill, 30px, sans 500 14px, with a trailing remove button. Transcript fact chips are 11.5px mono with an inset hairline, turning hi or warn outlines, and a solid red fill only for an actual leak.

### Inputs / Fields
- **Style:** raised sheet, 1px control-rule stroke, 8px corners, 36px tall, Source Code Pro 14.5px (16px on touch). Selects use the sans and a drawn chevron.
- **Focus:** ultramarine border plus a 3px 20% ultramarine halo; caret ultramarine.
- **Range:** 2px rule track, 16px ink thumb ringed in paper.
- **Switch:** 34×20 pill track, control rule when off, ink when on.

### Ruled sections
- **Structure:** a 1px ink top rule; a head line with the section label (sans 600) left and tabular readouts right; body; optional foot behind a hairline.
- **Background:** none. Internal padding is vertical only.
- **Field-group labels** inside a section are 13px sans 500 ink-3, sentence case.

### Section front (signature)
§ numeral (serif 15px, ultramarine) hung 12px into the left margin at ≥1100px and inline before the headline below that; display headline; deck; actions right; ink rule beneath. The Workbench variant swaps the deck for the engine's sentence and adds the figures row.

### Front-page figures (signature)
A three-column definition list: sans 500 label with a right-aligned ink-3 range ("B1–G3"), a large serif count, a small "of N", and a 2px hairline track whose ink fill scales to the proportion (420ms ease-out). Hairline dividers between figures.

### Tally line (signature)
Every schema id set as one typeset index line. A failure is red, struck through and followed by the word "fail"; a disabled id is ink-3 followed by "off".

### Secrecy readout and capture
Rows of lamp, serif grade id, serif summary and verdict word, divided by hairlines. The capture timeline registers S₀–S₅ lanes on one time axis: holds is a raised solid lane with a hi top rule; fails is a low hatched lane with a lo bottom rule; the ultramarine cursor glides between samples on the in-out curve.

### Tables
Full-width, tabular numerals, hairline row rules, an ink rule under the 12.5px ink-3 head, no outer padding on first and last cells. The run index selects a row with the paper tone and 10px end-rounding; on phones it becomes stacked rows with per-cell labels.

### Notes and asides
Margin notes are serif 15.5px behind a hairline, labelled "N.B." in sans 600. Guide notes are paper-tone blocks (14px corners) labelled "Note". Code wells are paper tone, 12px corners, mono 13.5px.

### Masthead and footer
Masthead: serif 600 32px nameplate "Log_A Sec" with a subscript A, a one-line descriptor in ink-2 (hidden ≤900px), status figures and the Night/Day edition pill right, a 4px double ink rule below. Footer mirrors it: 4px double ink rule above, serif nameplate, credit line with the thesis title in serif italic, ojee.net link right.

### Motion
Ease-out (`cubic-bezier(0.23, 1, 0.32, 1)`) for everything that settles; in-out (`cubic-bezier(0.77, 0, 0.175, 1)`) only for the capture cursor. Views settle in 260ms from 4px; the verdict headline blurs in over 380ms. Reduced motion collapses all of this to 200ms fades and removes press scaling and the animated leak dash.

## Do's and Don'ts

### Do:
- **Do** open every view with a section front: § numeral, a true headline, a deck, an ink rule.
- **Do** separate sections with a 1px ink top rule and subdivide with `rule` hairlines.
- **Do** use ink pills for actions and underline tabs for choosing among peers.
- **Do** keep the ultramarine to focus, links, the playhead/current point and the § mark.
- **Do** pair every verdict colour with an icon, hatching, a strike or a word.
- **Do** set numbers in tabular lining figures and big counts in Newsreader.
- **Do** carry both editions from the same tokens: warm newsprint `#f4f1ea` by day, warm black `#141310` by night, with theme-color following.

### Don't:
- **Don't** wrap sections in bordered or shadowed cards.
- **Don't** fill a button, heading or background with the ultramarine.
- **Don't** use Source Code Pro for labels, headings or decoration.
- **Don't** set labels in uppercase with letter-spacing, or add eyebrow text above headlines.
- **Don't** let green or red be the only signal for pass and fail.
- **Don't** bring back the grid-paper pad: no graph-paper backgrounds, no pad chrome.
- **Don't** use dingbat or font-glyph icons; icons are inline Material Symbols paths.
