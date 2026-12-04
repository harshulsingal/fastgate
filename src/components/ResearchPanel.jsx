import { useState } from 'react';
import { concepts } from '../data/research';
import { Toggle, Button } from './UI';

export default function ResearchPanel({ open, onClose, values, onChange, onPreset, active, onAbandon, count, onDownload }) {
  const [confirmAbandon, setConfirmAbandon] = useState(false);
  if (!open) return null;
  return (
    <aside className="research-panel" aria-label="Researcher panel">
      <div className="panel-heading"><div><p className="eyebrow">STUDY CONTROLS</p><h2>Researcher panel</h2></div><button className="close-button" onClick={() => { setConfirmAbandon(false); onClose(); }} aria-label="Close researcher panel">×</button></div>
      <p className="muted">Turn concepts on to explore a different experience. All off is the current flow.</p>
      <div className="preset-actions" aria-label="Concept presets"><Button variant="secondary" disabled={active} onClick={() => onPreset(false)}>Current flow</Button><Button variant="secondary" disabled={active} onClick={() => onPreset(true)}>All concepts on</Button></div>
      {active && <p className="notice">Concepts are locked during a scenario. Finish it to make changes.</p>}
      <div className="toggle-list">{concepts.map((concept) => <Toggle key={concept.key} label={concept.name} description={concept.description} checked={values[concept.key]} disabled={active} onChange={(value) => onChange(concept.key, value)} />)}</div>
      <div className="panel-footer"><span>{count} {count === 1 ? 'result' : 'results'} available</span><Button variant="secondary" icon="download" onClick={onDownload} disabled={!count}>Download CSV</Button>
        {active && (!confirmAbandon ? <Button variant="text" onClick={() => setConfirmAbandon(true)}>End scenario without saving</Button> : <div className="abandon-confirm"><p>This discards the current unfinished scenario. Saved results are not affected.</p><div className="preset-actions"><Button variant="secondary" onClick={() => setConfirmAbandon(false)}>Keep going</Button><Button onClick={() => { setConfirmAbandon(false); onAbandon(); }}>Discard scenario</Button></div></div>)}
      </div>
    </aside>
  );
}
