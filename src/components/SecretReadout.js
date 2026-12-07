// S₀–S₅ readout: one row per secrecy grade with a lamp, its id, the plain
// summary and a HOLDS / FAILS word, so state never depends on hue alone.
// With `clauses`, each grade lists the clause instances behind its verdict.

import React from 'react';
import Icon from './Icon';

function Clause({ ok, children }) {
  return (
    <div className="clause">
      <span className={'mark ' + (ok ? 'ok' : 'no')}><Icon name={ok ? 'check' : 'cross'} size={12} /></span>
      <span>{children}</span>
    </div>
  );
}

export default function SecretReadout({ types, clauses = false }) {
  return (
    <div className="secret-readout">
      {types.map((t) => (
        <div key={t.id} className={'secret-card ' + (t.holds ? 'holds' : 'fails')}>
          <span className="lamp-dot" aria-hidden="true" />
          <span className="secret-card-id">{t.id}</span>
          <span className="secret-card-summary">{t.summary}</span>
          <span className={'pip ' + (t.holds ? 'pass' : 'fail')}>{t.holds ? 'holds' : 'fails'}</span>
          {clauses && t.clauses && t.clauses.length > 0 && (
            <div className="secret-clauses">
              {t.clauses.map((c, i) => (
                c.parts
                  ? c.parts.map((p, j) => <Clause key={`${i}-${j}`} ok={p.value}>{p.label} (k={c.keeper})</Clause>)
                  : <Clause key={i} ok={c.value}>{c.label}</Clause>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
