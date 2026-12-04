import { useState } from 'react';
import { passenger } from '../data/research';
import { Button, Icon, StepHeader, Toggle } from '../components/UI';

function FlightCard() {
  return <div className="flight-card">
    <div className="flight-card-top"><span><Icon name="plane" size={17} /> UPCOMING FLIGHT</span><span className="flight-tag">ON TIME</span></div>
    <div className="route"><div><strong>DEL</strong><span>New Delhi</span></div><div className="route-line"><span /><Icon name="plane" size={18} /><span /></div><div className="route-end"><strong>BOM</strong><span>Mumbai</span></div></div>
    <div className="flight-meta"><div><span>DATE</span><strong>{passenger.date}</strong></div><div><span>FLIGHT</span><strong>{passenger.flight}</strong></div><div><span>GATE</span><strong>{passenger.gate}</strong></div></div>
  </div>;
}

export default function TravellerView({ scenario, concepts, stage, onStage, onManual, onReady }) {
  const [choices, setChoices] = useState({ face: false, airport: false, history: false });
  if (!scenario) return <div className="empty-state"><Icon name="plane" size={30} /><h1>Ready when you are</h1><p>Choose a scenario on the start screen to begin your journey.</p></div>;
  if (stage === 'ready') return <div className="screen-content"><div className="success-icon"><Icon name="check" size={28} /></div><StepHeader eyebrow="CHECK-IN COMPLETE" title="You're ready for the gate" description={scenario === 'manual' ? 'Your manual check is ready. A staff member will check your boarding pass.' : 'Your boarding pass is ready. Follow the signs to your gate.'} /><FlightCard /><div className="info-box"><Icon name="info" /><p>Next, open the <strong>Gate screen</strong> using the view switcher above.</p></div><Button icon="arrow" onClick={() => onReady()}>Go to gate screen</Button>{concepts.unbundled && scenario === 'face' && <Button variant="text" onClick={() => onStage('consent')}>Review data settings</Button>}</div>;
  if (stage === 'consent') return <div className="screen-content"><button className="text-back" onClick={() => onStage('checkin')}><Icon name="back" size={18} /> Back to check-in</button><StepHeader eyebrow="YOUR DATA, YOUR CHOICE" title={concepts.unbundled ? 'Your data settings' : 'Use face boarding'} description={concepts.unbundled ? 'Each choice is separate and starts off. You can decide what works for you.' : 'To use face boarding, agree to use your face, share your ID with the airport, and keep your travel history.'} />
    {concepts.unbundled ? <><div className="consent-list">
      <Toggle label="Use my face to open gates" description="Use a face scan to help open the boarding gate." checked={choices.face} onChange={(v) => setChoices({ ...choices, face: v })} />
      <Toggle label="Share my ID with the departure airport" description="Let the airport check your ID for this journey." checked={choices.airport} onChange={(v) => setChoices({ ...choices, airport: v })} />
      <Toggle label="Keep my travel history" description="Save a record of your journeys for later." checked={choices.history} onChange={(v) => setChoices({ ...choices, history: v })} />
    </div><p className="small-note">For this simulated face boarding, the first two choices need to be on. Travel history is optional.</p><Button icon="arrow" disabled={!choices.face || !choices.airport} onClick={() => onStage('ready')}>Save choices and continue</Button></> :
      <div className="consent-box"><Icon name="shield" /><div><strong>One agreement for all uses</strong><p>These uses are combined in the current flow.</p></div></div>}
    {!concepts.unbundled && <Button icon="arrow" onClick={() => onStage('ready')}>I agree</Button>}
    <Button variant="text" onClick={onManual}>Use a manual check instead</Button>
  </div>;
  return <div className="screen-content"><div className="app-greeting"><div><p className="eyebrow">YOUR TRAVEL COMPANION</p><h1>Hello, Aarav <span aria-hidden="true">✦</span></h1><p className="muted">Your next journey is coming up.</p></div><div className="avatar" aria-label="Traveller initials AM">{passenger.initials}</div></div>
    <FlightCard />
    <div className="section-title"><div><p className="eyebrow">BEFORE YOU FLY</p><h2>Get ready to board</h2></div><span className="step-pill">1 OF 2</span></div>
    <div className="action-card"><div className="icon-tile"><Icon name="document" /></div><div><h3>Complete check-in</h3><p>Choose how you would like to board your flight.</p></div></div>
    <Button icon="arrow" onClick={() => scenario === 'face' ? onStage('consent') : onManual()}>{scenario === 'face' ? 'Continue check-in' : concepts.equalLane ? 'I prefer a manual check' : 'Continue with manual check'}</Button>
    <div className="reassurance"><Icon name="shield" size={19} /><span>This is a fictional research prototype.</span></div>
  </div>;
}
