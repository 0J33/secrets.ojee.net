// A section front: the headline with its § numeral hanging in the margin, an
// optional deck, and the section's own actions set against the right margin.
import React from 'react';

export default function SectionHead({ num, title, deck, actions, children, className = '' }) {
  return (
    <header className={'sec-head ' + className}>
      <div className="sec-head-main">
        <h1 className="sec-title"><span className="sec-mark" aria-hidden="true">§ {num}</span>{title}</h1>
        {deck && <p className="sec-deck">{deck}</p>}
        {children}
      </div>
      {actions && <div className="sec-actions">{actions}</div>}
    </header>
  );
}
