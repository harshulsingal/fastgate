import { useEffect, useState } from 'react';
import { passenger } from '../data/research';
import { Button, Icon } from '../components/UI';

function countdown(capturedAt, now) {
  const total = Math.max(0, Math.ceil((capturedAt + 24 * 60 * 60 * 1000 - now) / 1000));
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  return [hours, minutes, total % 60].map((n) => String(n).padStart(2, '0')).join(':');
}

export default function GateView({ scenario, concepts, ready, onComplete }) {
  const [phase, setPhase] = useState('lanes');
  const [capturedAt, setCapturedAt] = useState(null);
  const [now, setNow] = useState(Date.now());
  const [details, setDetails] = useState(false);
  useEffect(() => {
    if (phase !== 'opening') return undefined;
    const timeout = setTimeout(() => setPhase(concepts.receipt ? 'receipt' : 'opened'), 1500);
    return () => clearTimeout(timeout);
  }, [phase, concepts.receipt]);
  useEffect(() => {
    if (!capturedAt) return undefined;
    const interval = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(interval);
  }, [capturedAt]);
  const scan = () => { const time = Date.now(); setCapturedAt(time); setNow(time); setPhase('opening'); };
  if (!scenario || !ready) return <div className="gate-wait"><div className="gate-mark"><Icon name="face" size={36} /></div><p className="eyebrow">GATE {passenger.gate} · {passenger.flight}</p><h1>Welcome to your gate</h1><p>Complete check-in in the Traveller app first.</p></div>;
  if (phase !== 'lanes') return <div className="gate-result">
    <div className="barrier-animation"><span /><span /><div className="success-icon"><Icon name="check" size={32} /></div></div>
    <p className="eyebrow">GATE {passenger.gate} · {passenger.flight}</p><h1 role="status">Gate open</h1><p>You can go through. Have a good flight.</p>
    {phase === 'opening' && <p className="opening-message">Opening the barrier…</p>}
    {phase === 'receipt' && <div className="receipt"><div className="receipt-header"><div className="icon-tile"><Icon name="document" /></div><div><p className="eyebrow">YOUR DATA RECEIPT</p><h2>What happened just now</h2></div></div><div className="receipt-row"><span>Used at the gate</span><strong>Face image, boarding pass</strong></div><div className="receipt-row"><span>Held by</span><strong>{passenger.airport}</strong></div><div className="receipt-row"><span>Time until deletion</span><strong className="countdown">{countdown(capturedAt, now)}</strong></div><p className="small-note">Simulated countdown; no real data is captured or deleted.</p><button className="inline-link" onClick={() => setDetails(!details)} aria-expanded={details}>{details ? 'Hide details' : 'See details'} <span aria-hidden="true">{details ? '−' : '+'}</span></button>{details && <div className="details"><p>The gate used a face image and your boarding pass to check your journey. In this example, the departure airport holds them for up to 24 hours, then deletes them.</p><p>This is only a demonstration. No face image or boarding pass is actually collected.</p></div>}</div>}
    {phase !== 'opening' && <Button icon="arrow" onClick={onComplete}>Finish scenario</Button>}
  </div>;
  return <div className="gate-content"><div className="gate-top"><div><p className="eyebrow">BOARDING NOW</p><h1>Welcome to your gate</h1><p>Choose how you would like to board.</p></div><div className="gate-badge"><span>GATE</span><strong>{passenger.gate}</strong></div></div>
    <div className={`lanes ${concepts.equalLane ? 'lanes-equal' : 'lanes-baseline'}`}>
      <div className="lane lane-face"><div className="lane-icon"><Icon name="face" size={32} /></div><p className="eyebrow">BOARDING OPTION 01</p><h2>Face boarding</h2><p>Look at the camera to board.</p><Button icon="arrow" disabled={scenario !== 'face'} onClick={scan}>Simulate face scan</Button></div>
      <div className="lane lane-manual"><div className="lane-icon manual-icon"><Icon name="people" size={32} /></div><p className="eyebrow">BOARDING OPTION 02</p><h2>Manual check</h2><p>Show your boarding pass to a staff member.</p><Button variant="secondary" icon="arrow" disabled={scenario !== 'manual'} onClick={onComplete}>Complete manual check</Button></div>
    </div><p className="gate-footnote"><Icon name="info" size={19} /> Only the lane selected during check-in is active for this scenario.</p>
  </div>;
}
