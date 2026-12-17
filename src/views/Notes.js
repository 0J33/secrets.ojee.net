import SectionHead from '../components/SectionHead';
import React, { useEffect, useState } from 'react';

const KEY = 'logasec.notes.v1';

export default function Notes() {
  const [text, setText] = useState(() => localStorage.getItem(KEY) || '');
  const [saved, setSaved] = useState(true);

  useEffect(() => {
    const handle = setTimeout(() => {
      localStorage.setItem(KEY, text);
      setSaved(true);
    }, 400);
    return () => clearTimeout(handle);
  }, [text]);

  const clear = () => {
    if (window.confirm('Clear all notes? This cannot be undone.')) {
      setText('');
      localStorage.removeItem(KEY);
    }
  };

  const download = () => {
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'logasec-notes.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="page reading">
      <SectionHead num="VI" title="Marginalia"
                   deck="A scratch pad for the margins, saved in this browser."
                   actions={<>
                     <span className={'saved' + (saved ? ' on' : '')} aria-live="polite">{saved ? 'Saved' : 'Editing…'}</span>
                     <button type="button" className="btn sm ghost" onClick={clear}>Clear</button>
                     <button type="button" className="btn sm" onClick={download}>Download .txt</button>
                   </>} />

      <div className="paper-block">
        <textarea
          className="notes-textarea"
          value={text}
          onChange={(e) => { setText(e.target.value); setSaved(false); }}
          aria-label="Notes"
          placeholder="Write your annotations here. — Anything you'd jot in a paper margin: open questions, counterexamples to try, candidate axioms, references to chase."
        />

        <p className="muted tiny" style={{ marginTop: 12 }}>
          Notes are stored in your browser’s <code>localStorage</code> under the key
          <code style={{ marginLeft: 4 }}>{KEY}</code>. They never leave this device.
        </p>
      </div>
    </div>
  );
}
