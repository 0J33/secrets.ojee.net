import React, { useEffect, useState } from 'react';
import Icon from './components/Icon';
import Simulator from './views/Simulator';
import Runs from './views/Runs';
import Paper from './views/Paper';
import Reference from './views/Reference';
import Guide from './views/Guide';
import Notes from './views/Notes';
import { SCENARIOS } from './data/scenarios';
import { ensureAssignments } from './engine/model';

const VIEWS = [
  { id: 'sim',   num: 'I',   label: 'Workbench' },
  { id: 'runs',  num: 'II',  label: 'Runs' },
  { id: 'paper', num: 'III', label: 'Paper' },
  { id: 'ref',   num: 'IV',  label: 'Reference' },
  { id: 'guide', num: 'V',   label: 'Guide' },
  { id: 'notes', num: 'VI',  label: 'Notes' },
];

// The old § II hash was #/live — keep it resolving so old links don't 404.
const HASH_ALIASES = { live: 'runs' };

const readHash = () => {
  const raw = window.location.hash.replace(/^#\/?/, '') || 'sim';
  const id = HASH_ALIASES[raw] || raw;
  return VIEWS.some((v) => v.id === id) ? id : 'sim';
};

// The browser chrome takes its colour from the masthead paper, per edition.
const CHROME = { light: '#f4f1ea', dark: '#141310' };

const reducedMotion = () =>
  window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function App() {
  const [view, setView] = useState(readHash);
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('secrets.theme');
    if (saved === 'light' || saved === 'dark') return saved;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });
  const [model, setModel] = useState(() => {
    const m = SCENARIOS[0].build();
    ensureAssignments(m);
    return m;
  });

  useEffect(() => {
    const onHash = () => { setView(readHash()); window.scrollTo({ top: 0 }); };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('secrets.theme', theme);
    document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => meta.setAttribute('content', CHROME[theme]));
  }, [theme]);

  // Keep the latched section key visible when the key row scrolls (phones).
  useEffect(() => {
    const row = document.querySelector('.mast-nav');
    const key = row?.querySelector('[aria-current="page"]');
    if (!row || !key || row.scrollWidth <= row.clientWidth) return;
    const left = key.offsetLeft - row.offsetLeft;
    if (left < row.scrollLeft || left + key.offsetWidth > row.scrollLeft + row.clientWidth) {
      row.scrollTo({ left: Math.max(0, left - 8), behavior: reducedMotion() ? 'auto' : 'smooth' });
    }
  }, [view]);

  const go = (id) => {
    if (id === view) return;
    window.location.hash = '#/' + id;
    setView(id);
    window.scrollTo({ top: 0 });
  };

  // Theme swap cross-fades instead of flashing every surface at once.
  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    if (document.startViewTransition && !reducedMotion()) {
      document.startViewTransition(() => {
        document.documentElement.setAttribute('data-theme', next);
        setTheme(next);
      });
    } else {
      setTheme(next);
    }
  };

  const domain = model.agents.length + model.propositions.length + model.groups.length
    + model.timepoints.length + model.histories.length;

  return (
    <>
      <header className="mast">
        <div className="mast-top">
          <a className="mast-name" href="#/sim" onClick={(e) => { e.preventDefault(); go('sim'); }}>
            Log<sub>A</sub>Sec
          </a>
          <p className="mast-line">A model checker for the Algebraic Logic of&nbsp;Secrets</p>
          <div className="mast-status">
            <span className="mast-fig" title="|D|: agents + propositions + groups + time points + histories">
              <span className="mast-fig-label">|D|</span> {domain}
            </span>
            <span className={'mast-fig k' + (model.enableK ? ' on' : '')} title="The K axiom (B1)">
              <span className="mast-fig-label">K</span> {model.enableK ? 'on' : 'off'}
            </span>
            <button type="button" className="edition" onClick={toggleTheme}
                    aria-label={theme === 'dark' ? 'switch to the day edition' : 'switch to the night edition'}>
              <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={14} />
              <span>{theme === 'dark' ? 'Day' : 'Night'}</span>
            </button>
          </div>
        </div>

        <nav className="mast-nav" aria-label="Sections">
          {VIEWS.map((v) => (
            <a key={v.id} href={'#/' + v.id}
               className="mast-link"
               aria-current={view === v.id ? 'page' : undefined}
               onClick={(e) => { e.preventDefault(); go(v.id); }}>
              <span className="mast-num">{v.num}</span>
              <span className="mast-label">{v.label}</span>
            </a>
          ))}
        </nav>
      </header>

      <main key={view} className="view">
        {view === 'sim'   && <Simulator model={model} setModel={setModel} />}
        {view === 'runs'  && <Runs />}
        {view === 'paper' && <Paper />}
        {view === 'ref'   && <Reference />}
        {view === 'guide' && <Guide />}
        {view === 'notes' && <Notes />}
      </main>

      <footer className="footer">
        <span className="footer-name">Log<sub>A</sub>Sec</span>
        <span>A companion to Omar Gamal Eldin, <em>Algebraic Logic of Secrets</em>, bachelor thesis, German University in Cairo, 2025.</span>
        <a href="https://ojee.net" target="_blank" rel="noreferrer">ojee.net</a>
      </footer>
    </>
  );
}
