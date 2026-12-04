import { useState } from 'react';
import { concepts } from '../data/research';
import { Button, Icon } from '../components/UI';

export default function SummaryView({ result, onSave, onRestart, onDownload, saved, error }) {
  const [rating, setRating] = useState(null);
  return <div className="summary-content"><div className="summary-top"><div className="success-icon"><Icon name="check" size={28} /></div><p className="eyebrow">SCENARIO COMPLETE</p><h1>Thank you for taking part.</h1><p>Your choices help us explore a more thoughtful airport experience.</p></div>
    <div className="summary-card"><div className="summary-card-heading"><div><p className="eyebrow">YOUR SESSION</p><h2>Here's how it went</h2></div><span className="status-tag">COMPLETE</span></div><div className="metrics"><div><strong>{result.taps}</strong><span>taps</span></div><div><strong>{result.seconds}</strong><span>seconds</span></div><div><strong>{result.scenario === 'face' ? 'Face' : 'Manual'}</strong><span>boarding</span></div></div><div className="concept-summary"><span>CONCEPTS IN THIS SESSION</span><div>{concepts.map((concept) => <span className={`concept-chip ${result.concepts[concept.key] ? 'on' : ''}`} key={concept.key}>{concept.name}: {result.concepts[concept.key] ? 'On' : 'Off'}</span>)}</div></div></div>
    {result.initialScenario !== result.scenario && <p className="notice">Started with face boarding and switched to a manual check.</p>}
    <div className="rating-card"><h2>How difficult was this?</h2><p>1 means very easy. 5 means very difficult.</p><fieldset disabled={saved}><legend className="sr-only">Difficulty rating</legend><div className="rating-options">{[1, 2, 3, 4, 5].map((number) => <label key={number}><input type="radio" name="difficulty" value={number} checked={rating === number} onChange={() => setRating(number)} /><span>{number}</span></label>)}</div></fieldset><div className="rating-labels"><span>Very easy</span><span>Very difficult</span></div>{!saved ? <Button disabled={!rating} onClick={() => onSave(rating)}>Save rating and result</Button> : <p className="saved-message"><Icon name="check" size={18} /> {error ? 'Result available in this session.' : 'Result saved.'}</p>}{error && <p className="error-message" role="alert">{error}</p>}</div>
    <div className="summary-actions"><Button variant="secondary" icon="download" disabled={!saved} onClick={onDownload}>Download results (CSV)</Button><Button variant="text" icon="arrow" disabled={!saved} onClick={onRestart}>Start another scenario</Button></div>
  </div>;
}
