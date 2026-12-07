// Six-lane secrecy capture: rows S₀–S₅, columns = ticks, drawn like a logic
// analyzer. Each sample is graded by the real engine (evaluateSecrets) at
// ⟨h0, t⟩ — a high, solid level holds; a low, hatched level fails. The S₁
// collapse at a leak shows as a falling edge; the one-tick belief lag shows
// as a stagger between the S₁ and S₃ lanes. The cursor marks the playhead and
// glides between samples; click any sample or tick label to move it there.

import React, { useMemo } from 'react';
import { evaluateSecrets } from '../engine/secrets';

const IDS = ['S₀', 'S₁', 'S₂', 'S₃', 'S₄', 'S₅'];

export default function SecrecyStrip({ model, time, onSeek, phi: phiProp, kGroup = 'K', nGroup = 'N', history = 'h0', title = 'Secrecy over time', register = null }) {
  const grid = useMemo(() => {
    const phi = phiProp || model.propositions[0];
    return model.timepoints.map((t) => {
      try {
        const r = evaluateSecrets(model, phi, kGroup, nGroup, history, t);
        return { t, types: r.types.map((x) => ({ id: x.id, holds: x.holds })) };
      } catch {
        return { t, types: [] };
      }
    });
  }, [model, phiProp, kGroup, nGroup, history]);

  const n = Math.max(grid.length, 1);
  // `register` pins each sample to a fixed column centred on the matching
  // node of a fixed-step timeline drawn above it (one shared time axis).
  const cols = register
    ? { gridTemplateColumns: `repeat(${n}, ${register.col}px)` }
    : { gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` };
  const captureStyle = register
    ? { gridTemplateColumns: `${register.gutter - register.col / 2}px ${n * register.col}px`, gap: 0 }
    : undefined;
  const lanesStyle = register ? { width: n * register.col } : undefined;
  const idx = Math.max(0, grid.findIndex((c) => c.t === time));

  return (
    <div className="panel">
      <div className="panel-head">
        <span>{title}</span>
        <span className="tag-mono">S₀–S₅ · §2.2.3</span>
      </div>
      <div className="panel-body">
        <div className={'capture' + (register ? ' registered' : '')} style={captureStyle}>
          <div />
          <div className="cap-heads" style={cols}>
            {grid.map((c) => (
              <button key={`h${c.t}`} type="button"
                      className={'cap-head' + (c.t === time ? ' now' : '')}
                      aria-label={`go to turn ${c.t}`}
                      aria-pressed={c.t === time}
                      onClick={() => onSeek?.(c.t)}>t{c.t}</button>
            ))}
          </div>

          <div>
            {IDS.map((id, ri) => (
              <div key={id} className="cap-label">
                <span className="lead" style={{ '--lead': `var(--ch-${ri})` }} aria-hidden="true" />
                {id}
              </div>
            ))}
          </div>

          <div className="cap-lanes" style={lanesStyle}>
            {IDS.map((id, ri) => (
              <div key={id} className="cap-lane" style={cols}>
                {grid.map((c, ci) => {
                  const holds = !!c.types[ri]?.holds;
                  const prev = ci > 0 ? !!grid[ci - 1].types[ri]?.holds : holds;
                  return (
                    <div key={`${id}-${c.t}`}
                         className={'cap-cell ' + (holds ? 'hi' : 'lo') + (prev !== holds ? ' edge' : '')}
                         title={`${id} @ t${c.t}: ${holds ? 'holds' : 'fails'}`}
                         onClick={() => onSeek?.(c.t)} />
                  );
                })}
              </div>
            ))}
            <div className="cap-cursor" aria-hidden="true"
                 style={{ width: `${100 / n}%`, transform: `translateX(${idx * 100}%)` }} />
          </div>
        </div>
        <div className="cap-legend">
          <span><span className="mc y" />high: the grade holds</span>
          <span><span className="mc n" />low, hatched: it has fallen</span>
        </div>
      </div>
    </div>
  );
}
