import { Button, Icon } from '../components/UI';

export default function StartView({ onStart }) {
  return <div className="start-content">
    <div className="start-copy"><div className="study-badge"><span /> A RESEARCH PROTOTYPE</div><h1>A better way<br />to <em>board.</em></h1><p>Exploring what choice and consent could look like at the airport.</p><div className="study-note"><Icon name="shield" /><span>Fictional journey. No real face or travel data is collected.</span></div></div>
    <div className="start-card"><p className="eyebrow">LET'S BEGIN</p><h2>Choose a scenario</h2><p>Imagine you're checking in for a flight. How would you like to board?</p>
      <button className="scenario-option" onClick={() => onStart('face')}><span className="scenario-icon"><Icon name="face" size={25} /></span><span><strong>Use face boarding</strong><small>Explore boarding with a face scan</small></span><Icon name="arrow" size={21} /></button>
      <button className="scenario-option" onClick={() => onStart('manual')}><span className="scenario-icon warm"><Icon name="people" size={25} /></span><span><strong>Decline face boarding</strong><small>Explore a manual boarding check</small></span><Icon name="arrow" size={21} /></button>
      <div className="start-card-footer"><Icon name="clock" size={17} /> Takes about 2 minutes <span>·</span> You can use your keyboard</div>
    </div>
    <div className="start-bottom"><span>DESIGNED FOR RESEARCH, NOT TRAVEL</span><span>01 / 03</span></div>
  </div>;
}
