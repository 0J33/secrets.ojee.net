// Tally boxes: one box per axiom, theorem or grade, ticked in green when the
// schema holds on every index point, crossed and hatched in red pencil when
// it has a counterexample, ruled when disabled. Boxes reflow in whole cells.

import React from 'react';

export default function Annunciator({ items }) {
  return (
    <div className="annun" role="list">
      {items.map(({ id, name, status }) => (
        <span key={id} role="listitem"
              className={'annun-tile ' + status}
              title={`${id}${name ? ' · ' + name : ''} — ${status === 'pass' ? 'holds' : status === 'fail' ? 'fails' : 'off'}`}>
          <span className="annun-id">{id}</span>
          <span className="sr-only">{status === 'pass' ? ' holds' : status === 'fail' ? ' fails' : ' off'}</span>
        </span>
      ))}
    </div>
  );
}
