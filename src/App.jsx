import { useRef, useState } from 'react';
import { Button, Icon } from './components/UI';
import ResearchPanel from './components/ResearchPanel';
import { defaultConcepts } from './data/research';
import { downloadResults, readResults, saveResults } from './utils/results';
import StartView from './views/StartView';
import TravellerView from './views/TravellerView';
import GateView from './views/GateView';
import StaffView from './views/StaffView';
import SummaryView from './views/SummaryView';

const views = [
  { key: 'traveller', label: 'Traveller app' },
  { key: 'gate', label: 'Gate screen' },
  { key: 'staff', label: 'Staff view' },
];

export default function App() {
  const [concepts, setConcepts] = useState(defaultConcepts);
  const [panelOpen, setPanelOpen] = useState(false);
  const [view, setView] = useState('start');
  const [scenario, setScenario] = useState(null);
  const [stage, setStage] = useState('checkin');
  const [manualChosen, setManualChosen] = useState(false);
  const [result, setResult] = useState(null);
  const [saved, setSaved] = useState(false);
  const [runId, setRunId] = useState(0);
  const [initial] = useState(readResults);
  const [results, setResults] = useState(initial.results);
  const [storageError, setStorageError] = useState(initial.error);
  const tracking = useRef(null);

  function start(nextScenario) {
    tracking.current = { startedAt: Date.now(), taps: 1, initialScenario: nextScenario, concepts: { ...concepts } };
    setRunId((id) => id + 1);
    setScenario(nextScenario);
    setStage('checkin');
    setManualChosen(false);
    setResult(null);
    setSaved(false);
    setPanelOpen(false);
    setView('traveller');
  }
  function trackClick(event) {
    if (!tracking.current || event.target.closest('[data-researcher]')) return;
    const control = event.target.closest('button, input[type="checkbox"], select');
    if (control && !control.disabled) tracking.current.taps += 1;
  }
  function manual() {
    setScenario('manual');
    setManualChosen(true);
    setStage('ready');
  }
  function complete() {
    if (!tracking.current) return;
    const { startedAt, taps, initialScenario, concepts: runConcepts } = tracking.current;
    setResult({ completedAt: new Date().toISOString(), initialScenario, scenario, taps, seconds: Math.max(0, Math.round((Date.now() - startedAt) / 1000)), concepts: runConcepts });
    tracking.current = null;
    setView('summary');
  }
  function save(rating) {
    const next = [...results, { ...result, difficulty: rating }];
    setResults(next);
    setStorageError(initial.error || saveResults(next));
    setSaved(true);
  }
  function abandon() {
    tracking.current = null;
    setScenario(null);
    setStage('checkin');
    setManualChosen(false);
    setResult(null);
    setSaved(false);
    setPanelOpen(false);
    setRunId((id) => id + 1);
    setView('start');
  }

  return <div className="app-shell" onClickCapture={trackClick}>
    <header className="topbar"><div className="brand"><div className="brand-mark"><Icon name="plane" size={19} /></div><div><strong>FastGate<span>.</span></strong><small>RESEARCH PROTOTYPE</small></div></div>
      <nav className="view-tabs" aria-label="Prototype views">{!scenario && <button className={view === 'start' ? 'active' : ''} aria-current={view === 'start' ? 'page' : undefined} onClick={() => setView('start')}>Start</button>}{views.map((item) => <button key={item.key} className={view === item.key ? 'active' : ''} aria-current={view === item.key ? 'page' : undefined} onClick={() => setView(item.key)}>{item.label}</button>)}{result && <button className={view === 'summary' ? 'active' : ''} aria-current={view === 'summary' ? 'page' : undefined} onClick={() => setView('summary')}>Summary</button>}</nav>
      <div data-researcher><button className={`research-button ${panelOpen ? 'active' : ''}`} onClick={() => setPanelOpen(!panelOpen)} aria-expanded={panelOpen} aria-controls="researcher-panel"><Icon name="settings" size={19} /><span>Researcher</span></button></div>
    </header>
    <div id="researcher-panel" data-researcher><ResearchPanel open={panelOpen} onClose={() => setPanelOpen(false)} values={concepts} onChange={(key, value) => setConcepts({ ...concepts, [key]: value })} onPreset={(value) => setConcepts(Object.fromEntries(Object.keys(defaultConcepts).map((key) => [key, value])))} active={Boolean(tracking.current)} onAbandon={abandon} count={results.length} onDownload={() => downloadResults(results)} /></div>
    {storageError && view !== 'summary' && <p className="storage-warning" role="alert">{storageError}</p>}
    <main>
      {view === 'start' && <StartView onStart={start} />}
      <div hidden={view !== 'traveller'} className="view-area traveller-area"><div className="view-caption"><span className="caption-dot" /> TRAVELLER EXPERIENCE <span>·</span> MOBILE APP</div><div className="phone-frame"><div className="phone-status"><span>9:41</span><span aria-hidden="true">● ● ●</span></div><div className="phone-top"><div className="mini-brand"><Icon name="plane" size={16} /> FastGate<span>.</span></div><span className="phone-top-label">YOUR JOURNEY</span></div><TravellerView key={runId} scenario={scenario} concepts={concepts} stage={stage} onStage={setStage} onManual={manual} onReady={() => setView('gate')} /></div></div>
      <div hidden={view !== 'gate'} className="view-area gate-area"><div className="view-caption"><span className="caption-dot" /> AIRPORT EXPERIENCE <span>·</span> GATE SCREEN</div><div className="gate-frame"><div className="display-top"><div className="mini-brand"><Icon name="plane" size={16} /> FastGate<span>.</span></div><span>DEPARTURES <span aria-hidden="true">/</span> BOARDING</span></div><GateView key={`${runId}-${scenario}`} scenario={scenario} concepts={concepts} ready={stage === 'ready'} onComplete={complete} /></div></div>
      <div hidden={view !== 'staff'} className="view-area staff-area"><div className="view-caption"><span className="caption-dot" /> AIRPORT EXPERIENCE <span>·</span> STAFF PORTAL</div><div className="staff-frame"><StaffView key={runId} concepts={concepts} manualChosen={manualChosen} /></div></div>
      {result && <div hidden={view !== 'summary'}><SummaryView key={runId} result={result} onSave={save} onRestart={() => { setView('start'); setScenario(null); setResult(null); }} onDownload={() => downloadResults(results)} saved={saved} error={storageError} /></div>}
    </main>
    <footer className="site-footer"><span>FASTGATE <span aria-hidden="true">✦</span> A FICTIONAL EXPERIENCE</span><span>MADE FOR MORE CONSIDERATE TRAVEL</span></footer>
  </div>;
}
