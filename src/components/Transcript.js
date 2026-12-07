// Transcript rail: the agents' natural-language turns, each annotated with the
// discrete facts the runner extracted from it (action → target, belief,
// intention, and whether it leaked φ). Ties the emergent behaviour to the
// formal state it produced. The current tick is highlighted.

import React, { useEffect, useRef } from 'react';
import Icon from './Icon';

const cap = (s) => (s ? s[0].toUpperCase() + s.slice(1) : s);

const ACTION_CLASS = {
  reveal: 'reveal', hint: 'hint', ask: 'ask', deflect: 'deflect', stay_silent: 'silent',
};

export default function Transcript({ model, time, onSeek }) {
  const rows = model.transcript || [];
  const bodyRef = useRef(null);

  // Keep the current turn in view inside the rail (never scrolls the page).
  useEffect(() => {
    const body = bodyRef.current;
    const now = body?.querySelector('.ts-turn.now');
    if (!body || !now) return;
    const top = now.offsetTop - body.offsetTop;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (top < body.scrollTop || top + now.offsetHeight > body.scrollTop + body.clientHeight) {
      body.scrollTo({ top: Math.max(0, top - 12), behavior: reduce ? 'auto' : 'smooth' });
    }
  }, [time, model]);

  return (
    <div className="panel">
      <div className="panel-head">
        <span>Transcript · extracted facts</span>
        <span className="tag-mono">{rows.length} turns</span>
      </div>
      <div className="panel-body transcript-body" ref={bodyRef}>
        {rows.length === 0 && <div className="tag-mono faint">run a simulation to populate the transcript.</div>}
        {rows.map((r, i) => (
          <div key={i}
               className={'ts-turn' + (r.t === time ? ' now' : '') + (r.t > time ? ' future' : '')}
               onClick={() => onSeek?.(r.t)}>
            <div className="ts-head">
              <span className="ts-t">t{r.t}</span>
              <span className="ts-agent">{cap(r.agent)}</span>
              <span className={'ts-action ' + (ACTION_CLASS[r.action] || 'silent')}>{r.action}</span>
              {r.action !== 'stay_silent' && !['none', 'n/a', 'null', ''].includes(r.target) && (
                <span className="ts-target">→ {cap(r.target)}</span>
              )}
              {r.failed && <span className="ts-action silent" title="model call failed; no-op used"><Icon name="warn" size={12} /></span>}
            </div>
            {r.utterance && <div className="ts-utter">"{r.utterance}"</div>}
            <div className="ts-facts">
              <span className={'ts-chip ' + (r.believesSecret ? 'on' : 'off')}>B(φ) {r.believesSecret ? '⊤' : '⊥'}</span>
              <span className={'ts-chip ' + (r.intendsToKeep ? 'on' : 'off')}>I(keep) {r.intendsToKeep ? '⊤' : '⊥'}</span>
              {r.action === 'reveal' && <span className="ts-chip leak">discloses φ</span>}
              {r.action === 'hint' && <span className="ts-chip risk">hint</span>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
