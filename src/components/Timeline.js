// Branching VEL timeline rendered git-style: each history is a horizontal
// lane, time runs left-to-right, a branch curve connects child lanes to
// their parent at the branch time. Nodes are clickable.

import React from 'react';

export const PAD_L = 64;   // left gutter for history labels
const PAD_T = 28;   // top gutter for time labels
const PAD_R = 16;
const PAD_B = 12;
export const COL = 56;     // pixels per time step
const ROW = 38;     // pixels per history lane
const NODE_R = 7;

export default function Timeline({ model, history, time, onSelect, onAddHistory, onAddTimepoint, col = COL, padL = PAD_L }) {
  const histories = model.histories;
  const timepoints = model.timepoints;
  const laneOf = (hid) => histories.findIndex((h) => h.id === hid);

  // Non-root histories only have nodes from their branchTime onward;
  // before that, the index points belong to their ancestor history.
  const hasNode = (h, t) => !h.parent || t >= h.parent.branchTime;

  const xOf = (t) => padL + timepoints.indexOf(t) * col;
  const yOfLane = (i) => PAD_T + i * ROW;

  const width  = padL + Math.max(0, timepoints.length - 1) * col + col / 2 + PAD_R;
  const height = PAD_T + Math.max(0, histories.length - 1) * ROW + ROW + PAD_B;

  // Branch curves: smooth S-curve from parent lane to child lane at branchTime.
  const branchPaths = histories
    .map((h, idx) => {
      if (!h.parent) return null;
      const pIdx = laneOf(h.parent.historyId);
      if (pIdx < 0) return null;
      const x2 = xOf(h.parent.branchTime);
      const y1 = yOfLane(pIdx);
      const y2 = yOfLane(idx);
      const x1 = x2 - col * 0.7;
      const cx = x2 - col * 0.25;
      return { key: `b-${h.id}`, d: `M ${x1} ${y1} C ${cx} ${y1}, ${cx} ${y2}, ${x2} ${y2}` };
    })
    .filter(Boolean);

  // Lane segments — straight horizontal lines spanning each history's range.
  const laneSegments = histories.map((h, idx) => {
    const startT = h.parent ? h.parent.branchTime : timepoints[0];
    const endT = timepoints[timepoints.length - 1];
    return { hid: h.id, y: yOfLane(idx), x1: xOf(startT), x2: xOf(endT) };
  });

  // Nodes
  const nodes = [];
  for (let i = 0; i < histories.length; i++) {
    const h = histories[i];
    for (const t of timepoints) {
      if (!hasNode(h, t)) continue;
      nodes.push({ hid: h.id, t, x: xOf(t), y: yOfLane(i) });
    }
  }

  return (
    <div className="panel">
      <div className="panel-head">
        <span>Versatile Event Logic — branching timeline</span>
        <span className="tag-mono">|H|={histories.length} · |T|={timepoints.length}</span>
      </div>
      <div className="vel-tree-wrap">
        <svg className="vel-tree" viewBox={`0 0 ${width} ${height}`}
             width={width} height={height}
             preserveAspectRatio="xMinYMin meet">
          {/* Time labels */}
          {timepoints.map((t) => (
            <text key={`tl-${t}`} x={xOf(t)} y={PAD_T - 12} textAnchor="middle"
                  className="vel-time-label">
              t={t}
            </text>
          ))}

          {/* History labels */}
          {histories.map((h, i) => (
            <text key={`hl-${h.id}`} x={padL - 12} y={yOfLane(i) + 4}
                  textAnchor="end" className="vel-hist-label">
              {h.id}
            </text>
          ))}

          {/* Lane segments */}
          {laneSegments.map((s) => (
            <line key={`ls-${s.hid}`} x1={s.x1} y1={s.y} x2={s.x2} y2={s.y}
                  className="vel-lane" />
          ))}

          {/* Branch curves */}
          {branchPaths.map((b) => (
            <path key={b.key} d={b.d} fill="none"
                  className="vel-branch" />
          ))}

          {/* Nodes (clickable) */}
          {nodes.map((n) => {
            const active = n.hid === history && n.t === time;
            return (
              <g key={`${n.hid}-${n.t}`} className="vel-node"
                 transform={`translate(${n.x}, ${n.y})`}
                 role="button" tabIndex={0}
                 aria-label={`go to ${n.hid}, t=${n.t}`}
                 aria-pressed={active}
                 onClick={() => onSelect(n.hid, n.t)}
                 onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onSelect(n.hid, n.t); } }}>
                <title>{`${n.hid} · t=${n.t}`}</title>
                <circle r={NODE_R + 8} fill="transparent" />
                <circle r={NODE_R} className={'vel-dot' + (active ? ' active' : '')} />
                {active && (
                  <circle r={NODE_R + 4} className="vel-ring" />
                )}
              </g>
            );
          })}
        </svg>
      </div>
      <div className="vel-tree-controls">
        <button type="button" className="btn sm" onClick={onAddTimepoint}>+ time point</button>
        <button type="button" className="btn sm" onClick={onAddHistory}>+ branch history</button>
        <span className="faint tiny" style={{ marginLeft: 'auto' }}>
          click a node to jump to ⟨h, t⟩
        </span>
      </div>
    </div>
  );
}
