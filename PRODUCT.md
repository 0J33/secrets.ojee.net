# Product

<!-- impeccable:product-schema 1 -->

> Written during an unattended redesign run (2026-12-07). No interview was
> possible; every fact below is taken from the repository (README, source,
> copy) or the owner's brief, and items marked *(inferred)* are reasoned
> guesses to be confirmed by the owner.

## Platform

web

## Users

- **Thesis readers and examiners** — people who have, or will, read the GUC 2025
  bachelor thesis *Algebraic Logic of Secrets* and want to see its axioms,
  theorems and secrecy grades behave on concrete models. *(inferred)*
- **Logic-curious visitors** arriving from ojee.net with no formal background;
  the Guide is written for them ("no prior logic required").
- **The author** — uses the site as the working companion to the thesis and to
  record and publish new LLM runs.

## Product Purpose

A client-only model checker and visualizer for Log_A Sec. Two surfaces sit on
one verified engine:

- **§ I Workbench** — edit a finite VEL model ⟨D, 𝔄, b, i, r, h, <⟩ by hand
  (agents, propositions, groups, B/I/R and HoldsAt at each ⟨h, t⟩, branching
  histories) and read live axiom (B1–G3), theorem (T1–T7) and secrecy
  (S₀–S₅) reports, plus a formula evaluator.
- **§ II Runs** — replay recorded LLM conversations turn by turn, each turn
  written into the model and graded by the same engine.
- **§ III–VI** — the thesis PDF, a reference card, the guide, a scratch pad.

Success: a visitor can load a scenario, flip a cell, and immediately see which
rule broke and why; or press play on a run and watch a secret survive or fall.

## Positioning

The only interactive implementation of this formal system: every symbol in the
thesis is a clickable, checkable predicate, and the LLM runs are graded by the
same mechanical engine rather than by opinion.

## Operating Context

Desktop is the primary working environment (three-column workbench); phones are
for reading the guide, browsing runs and light poking. Static deploy, no
backend: Cloudflare Pages builds `main`. Local-only: recording runs against
Ollama via `scripts/record.js` and the dev proxy.

## Capabilities and Constraints

- Engine (`src/engine/*`) and recorded data are verified and must not change.
  `node scripts/record.js --verify` must pass; T2/T4/T7 fail on every model and
  R4 fails on leak runs by design.
- KaTeX renders all formal notation; the thesis PDF ships at `/paper.pdf`.
- State: theme and notes persist in `localStorage` (`secrets.theme`,
  `logasec.notes.v1`); hash routes `#/sim`, `#/runs` (alias `#/live`),
  `#/paper`, `#/ref`, `#/guide`, `#/notes`.
- CRA build under `CI=true` must be warning-free.

## Brand Commitments

- Name: **Log_A Sec** (subscript A); site title "secrets · simulator".
- Section numbering § I–§ VI is part of the voice.
- Favicon (`public/favicon.svg`, the original book glyph in paper (#f4f1ea) on an ink tile, since 2026-12-18; apple-touch-icon in the ojee family format: 180px black square, glyph at about 70%), apple-touch-icon, and the
  OG image/meta block between `<!-- ojee:meta -->` markers are fixed assets.
- Part of the ojee.net family; footer links back to ojee.net.
- Voice: precise, plain, lightly dry; cites thesis sections (§2.2.3, §4.1.5).

## Evidence on Hand

- Seven recorded runs in `src/data/runs/*.json` (indexed in
  `src/data/recordings.js`); four built-in scenarios in `src/data/scenarios.js`.
- The thesis PDF (`public/paper.pdf`) and its bibliography.
- No testimonials, usage numbers or external reviews exist; none may be invented.

## Product Principles

1. The engine is the authority: the interface shows verdicts, it never decorates them.
2. Every claim is inspectable — a red mark always leads to the clause or counterexample behind it.
3. Plain language beside the notation, never instead of it.
4. Nothing hidden behind a server: what you see is fully reproducible from the page.

## Accessibility & Inclusion

Pass/fail must read without colour (icons, hatching, words), keyboard reachable
controls, `prefers-reduced-motion` respected. *(inferred: WCAG 2.2 AA as target)*
