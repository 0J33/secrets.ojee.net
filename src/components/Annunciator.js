// Annunciator matrix: one lamp per axiom or theorem, lit green when the
// schema holds on every index point, red when it has a counterexample,
// hatched when disabled. Tiles reflow in whole cells.

import React from 'react';

export default function Annunciator({ items }) {
  return (
    <div className="annun" role="list">
      {items.map(({ id, name, status }) => (
        <span key={id} role="listitem"
              className={'annun-tile ' + status}
              title={`${id}${name ? ' · ' + name : ''} — ${status === 'pass' ? 'holds' : status === 'fail' ? 'fails' : 'off'}`}>
          {id}
          <span className="sr-only">{status === 'pass' ? ' holds' : status === 'fail' ? ' fails' : ' off'}</span>
        </span>
      ))}
    </div>
  );
}
