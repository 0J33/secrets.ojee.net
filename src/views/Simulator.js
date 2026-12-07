import React, { useEffect, useMemo, useRef, useState } from 'react';
import Icon from '../components/Icon';
import Graph from '../components/Graph';
import Timeline from '../components/Timeline';
import SecrecyStrip from '../components/SecrecyStrip';
import ModelEditor from '../components/ModelEditor';
import SecretReadout from '../components/SecretReadout';
import Annunciator from '../components/Annunciator';
import { Tex } from '../components/Math';
import { checkAllAxioms } from '../engine/axioms';
import { checkAllTheorems } from '../engine/theorems';
import { evaluateSecrets } from '../engine/secrets';
import { parseFormula, formatFormula } from '../engine/parser';
import { Env, evalTerm, evalAtAll } from '../engine/evaluator';
import { ensureAssignments } from '../engine/model';
import { SCENARIOS } from '../data/scenarios';

// Each scenario's model name, built once, so the bar can latch the loaded one.
const SCENARIO_NAME = Object.fromEntries(SCENARIOS.map((s) => [s.id, s.build().name]));

export default function Simulator({ model, setModel }) {
  const [history, setHistory] = useState(model.histories[0]?.id || 'h0');
  const [time, setTime] = useState(model.timepoints[0] ?? 0);
  const [focusProp, setFocusProp] = useState(model.propositions[0] || null);

  const [phi, setPhi] = useState(model.propositions[0] || '');
  const [kGroup, setKGroup] = useState(model.groups[0]?.name || '');
  const [nGroup, setNGroup] = useState(model.groups[1]?.name || model.groups[0]?.name || '');

  const [formulaSrc, setFormulaSrc] = useState('B(alice, p) -> R(alice, p)');
  const [formulaResult, setFormulaResult] = useState(null);

  // Re-fill assignment tables whenever something structural changes.
  const safeModel = useMemo(() => {
    const m = JSON.parse(JSON.stringify(model));
    ensureAssignments(m);
    return m;
  }, [model]);

  const axiomReport = useMemo(() => checkAllAxioms(safeModel), [safeModel]);
  const theoremReport = useMemo(() => checkAllTheorems(safeModel), [safeModel]);
  const secretEval = useMemo(() => {
    if (!phi || !kGroup || !nGroup) return null;
    try { return evaluateSecrets(safeModel, phi, kGroup, nGroup, history, time); }
    catch (e) { return { error: e.message }; }
  }, [safeModel, phi, kGroup, nGroup, history, time]);

  const evalFormula = () => {
    try {
      const ast = parseFormula(formulaSrc);
      const env = new Env(safeModel, history, time);
      const v = evalTerm(ast, env);
      const all = evalAtAll(ast, safeModel);
      setFormulaResult({ ast, value: v, pretty: formatFormula(ast), all });
    } catch (e) {
      setFormulaResult({ error: e.message });
    }
  };

  const loadScenario = (id) => {
    const s = SCENARIOS.find((x) => x.id === id);
    if (!s) return;
    const m = s.build();
    setModel(m);
    setHistory(m.histories[0].id);
    setTime(m.timepoints[0]);
    setFocusProp(m.propositions[0] || null);
    setPhi(m.propositions[0] || '');
    setKGroup(m.groups[0]?.name || '');
    setNGroup(m.groups[1]?.name || m.groups[0]?.name || '');
  };

  const addTimepoint = () => {
    const m = JSON.parse(JSON.stringify(safeModel));
    const last = Math.max(...m.timepoints);
    m.timepoints.push(last + 1);
    ensureAssignments(m);
    setModel(m);
  };
  const addHistory = () => {
    const m = JSON.parse(JSON.stringify(safeModel));
    const id = `h${m.histories.length}`;
    const branchTime = time;
    m.histories.push({ id, parent: { historyId: history, branchTime } });
    ensureAssignments(m);
    // pre-branch values copy from parent
    for (const kind of ['B', 'I', 'R']) {
      for (const t of m.timepoints) {
        if (t < branchTime) {
          for (const a of m.agents) for (const p of m.propositions) {
            m.assignments[kind][id][t][a][p] = m.assignments[kind][history][t][a][p];
          }
        }
      }
    }
    for (const t of m.timepoints) {
      if (t < branchTime) {
        for (const p of m.propositions) {
          m.holds[id][t][p] = m.holds[history][t][p];
        }
      }
    }
    setModel(m);
    setHistory(id);
  };

  const toggleK = () => {
    const m = { ...safeModel, enableK: !safeModel.enableK };
    setModel(m);
  };

  // One time axis for the timeline and the plotted lanes, spread across the
  // sheet: col = width per t-step, the gutter leaves 36px for lane labels.
  const centreRef = useRef(null);
  const [centreW, setCentreW] = useState(680);
  useEffect(() => {
    const el = centreRef.current;
    if (!el || !window.ResizeObserver) return undefined;
    const ro = new ResizeObserver(([e]) => setCentreW(e.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const nT = Math.max(1, safeModel.timepoints.length);
  const tlCol = Math.max(56, Math.min(150, Math.floor((centreW - 30 - 52) / nT)));
  const tlGutter = Math.round(tlCol / 2) + 36;

  const axPass = axiomReport.filter((r) => r.result.status === 'pass').length;
  const thPass = theoremReport.filter((r) => r.result.status === 'pass').length;

  return (
    <div className="page">
      <div className="section-bar">
        <span className="sec-num">§ I</span>
        <h1>Workbench</h1>
        <div className="fgroup" role="group" aria-label="Load a scenario">
          <span className="fgroup-legend">Scenario</span>
          {SCENARIOS.map((s) => (
            <button key={s.id} type="button"
                    className={'btn sm ' + (safeModel.name === SCENARIO_NAME[s.id] ? 'active' : '')}
                    onClick={() => loadScenario(s.id)}>
              {s.name}
            </button>
          ))}
        </div>
        <div className="spacer" />
        <a className="btn ghost sm" href="#/guide">
          <Icon name="book" size={14} /> how do I use this?
        </a>
        <label className="toggle">
          <input type="checkbox" checked={safeModel.enableK} onChange={toggleK} />
          K axiom (B1) enabled
        </label>
      </div>

      <div className="workbench">
        {/* INPUT — model editor, with margin notes */}
        <div className="col left-col" style={{ gap: 18 }}>
        <ModelEditor
          model={safeModel}
          setModel={setModel}
          history={history}
          time={time}
          focusProp={focusProp}
          setFocusProp={setFocusProp}
        />
          <aside className="margin-note">
            <p>
              Cells edit the point ⟨h, t⟩ selected on the timeline. A branch shares every value
              before its fork with the parent history; after it, the two can diverge.
            </p>
            <p>
              T2, T4 and T7 fail on every model: keepers believe φ without ever having been told
              it. See <a href="#/guide">§ V</a>, “Reading the reports”.
            </p>
          </aside>
        </div>

        {/* DISPLAY — graph + timeline + formula evaluator */}
        <div className="col centre-col" style={{ gap: 18 }} ref={centreRef}>
          <Graph
            model={safeModel}
            history={history}
            time={time}
            proposition={focusProp}
          />

          <Timeline
            model={safeModel}
            history={history}
            time={time}
            onSelect={(h, t) => { setHistory(h); setTime(t); }}
            onAddHistory={addHistory}
            onAddTimepoint={addTimepoint}
            col={tlCol}
            padL={tlGutter}
          />

          {phi && kGroup && nGroup && (
            <SecrecyStrip
              model={safeModel}
              time={time}
              phi={phi}
              kGroup={kGroup}
              nGroup={nGroup}
              history={history}
              title={`Secrecy over time · ${history}`}
              register={{ col: tlCol, gutter: tlGutter }}
              onSeek={(t) => setTime(t)}
            />
          )}

          <div className="panel">
            <div className="panel-head">
              <span>Formula evaluator</span>
              <span className="hint">enter a Log<sub>A</sub>Sec term</span>
            </div>
            <div className="panel-body col">
              <form className="row" onSubmit={(e) => { e.preventDefault(); evalFormula(); }}>
                <input
                  style={{ flex: 1, minWidth: 200 }}
                  value={formulaSrc}
                  onChange={(e) => setFormulaSrc(e.target.value)}
                  placeholder="e.g. B(alice, p) -> R(alice, p)"
                  aria-label="Formula"
                  spellCheck={false}
                  autoCapitalize="none"
                  autoCorrect="off"
                  enterKeyHint="go"
                />
                <button type="submit" className="btn primary">evaluate</button>
              </form>
              <div className="operators">
                operators: ¬ ~ ! · ∧ /\ &amp; · ∨ \/ | · → -&gt; · ↔ &lt;-&gt; · □ box · ◇ diamond · ⧆ pastbox · ∀ forall x:S. · ∃ exists x:S. · ⊔ ⊓
              </div>
              {formulaResult && formulaResult.error && (
                <div className="formula-box error">
                  parse error: {formulaResult.error}
                </div>
              )}
              {formulaResult && !formulaResult.error && (
                <>
                  <div className="formula-box">
                    <div className="label">parsed</div>
                    <div>{formulaResult.pretty}</div>
                  </div>
                  <div className="formula-box">
                    <div className="label">value @ h={history}, t={time}</div>
                    <div className={'verdict-value ' + (formulaResult.value ? 't' : 'f')}>{formulaResult.value ? '⊤  true' : '⊥  false'}</div>
                  </div>
                  <div className="formula-box">
                    <div className="label">value at every index point</div>
                    <table>
                      <thead>
                        <tr><th>history</th><th>t</th><th>⟦ϕ⟧</th></tr>
                      </thead>
                      <tbody>
                        {formulaResult.all.map((row, i) => (
                          <tr key={i}>
                            <td>{row.h}</td>
                            <td>{row.t}</td>
                            <td>{row.value == null ? '—' : row.value ? '⊤' : '⊥'}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </>
              )}
            </div>
          </div>

          <div className="panel">
            <div className="panel-head">
              <span>Theorem report</span>
              <span className="tag-mono">{thPass}/{theoremReport.length}</span>
            </div>
            <div className="panel-body">
              <table>
                <thead>
                  <tr><th>id</th><th>statement</th><th className="right">status</th></tr>
                </thead>
                <tbody>
                  {theoremReport.map(({ theorem, result }) => (
                    <tr key={theorem.id}>
                      <td className="tag-mono">{theorem.id}</td>
                      <td><Tex src={theorem.latex} /></td>
                      <td className="right">
                        <span className="row" style={{ gap: 4, justifyContent: 'flex-end' }}>
                          {result.status === 'pass' && <span className="pip pass"><Icon name="check" size={12} /> pass</span>}
                          {result.status === 'fail' && <span className="pip fail"><Icon name="cross" size={12} /> fail</span>}
                          {result.proofBroken && <span className="pip warn" title="Proof depends on B1 (K), which is disabled"><Icon name="warn" size={12} /> proof</span>}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* VERDICT — secret inspector + axiom/theorem report */}
        <div className="right-rail col" style={{ gap: 18 }}>
          <div className="panel">
            <div className="panel-head">
              <span>Tally</span>
              <span className="row" style={{ gap: 6 }}>
                <span className="readout"><span className="readout-label">AX</span><span className="readout-value">{axPass}/{axiomReport.length}</span></span>
                <span className="readout"><span className="readout-label">TH</span><span className="readout-value">{thPass}/{theoremReport.length}</span></span>
                {secretEval && !secretEval.error && (
                  <span className="readout"><span className="readout-label">S</span><span className="readout-value">{secretEval.types.filter((x) => x.holds).length}/6</span></span>
                )}
              </span>
            </div>
            <div className="annun-label">Axioms B1–G3</div>
            <Annunciator items={axiomReport.map(({ axiom, result }) => ({ id: axiom.id, name: axiom.name, status: result.status }))} />
            <div className="annun-label">Theorems T1–T7</div>
            <Annunciator items={theoremReport.map(({ theorem, result }) => ({ id: theorem.id, status: result.status }))} />
            {secretEval && !secretEval.error && (
              <>
                <div className="annun-label">Secrecy S₀–S₅ @ {history}, t={time}</div>
                <Annunciator items={secretEval.types.map((x) => ({ id: x.id, name: x.summary, status: x.holds ? 'pass' : 'fail' }))} />
              </>
            )}
            <div style={{ height: 10 }} />
          </div>

          <div className="panel">
            <div className="panel-head">
              <span>Secret inspector</span>
              <span className="tag-mono">
                {secretEval && !secretEval.error ? `${secretEval.types.filter((x) => x.holds).length}/6 hold · ` : ''}§2.2.3
              </span>
            </div>
            <div className="panel-body col">
              <label className="field">
                <span>ϕ secret</span>
                <select value={phi} onChange={(e) => setPhi(e.target.value)}>
                  {safeModel.propositions.map((p) => <option key={p} value={p}>{p}</option>)}
                </select>
              </label>
              <label className="field">
                <span>K keepers</span>
                <select value={kGroup} onChange={(e) => setKGroup(e.target.value)}>
                  {safeModel.groups.map((g) => <option key={g.name} value={g.name}>{g.name}</option>)}
                </select>
              </label>
              <label className="field">
                <span>N nescients</span>
                <select value={nGroup} onChange={(e) => setNGroup(e.target.value)}>
                  {safeModel.groups.map((g) => <option key={g.name} value={g.name}>{g.name}</option>)}
                </select>
              </label>
              {secretEval && !secretEval.error && <SecretReadout types={secretEval.types} clauses />}
              {secretEval && secretEval.error && (
                <div className="formula-box error">{secretEval.error}</div>
              )}
            </div>
          </div>

          <div className="panel">
            <div className="panel-head">
              <span>Axiom report</span>
              <span className="tag-mono">{axPass}/{axiomReport.length} pass</span>
            </div>
            <div className="panel-body">
              <table>
                <thead>
                  <tr><th>id</th><th>schema</th><th className="right">status</th></tr>
                </thead>
                <tbody>
                  {axiomReport.map(({ axiom, result }) => (
                    <tr key={axiom.id}>
                      <td className="tag-mono">{axiom.id}</td>
                      <td><Tex src={axiom.latex} /></td>
                      <td className="right">
                        {result.status === 'pass' && <span className="pip pass"><Icon name="check" size={12} /> pass</span>}
                        {result.status === 'fail' && (
                          <span className="pip fail" title={JSON.stringify(result.counterexamples)}><Icon name="cross" size={12} /> fail ×{result.counterexamples.length}</span>
                        )}
                        {result.status === 'disabled' && <span className="pip disabled">off</span>}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
