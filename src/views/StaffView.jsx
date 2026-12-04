import { useState } from 'react';
import { passenger } from '../data/research';
import { Button, Icon } from '../components/UI';

const translations = {
  en: {
    title: 'Help with enrolment', intro: 'A simple guide for a conversation, not a sales pitch.',
    ask: 'Ask', askText: 'Would you like to use face boarding?',
    explain: 'Explain', lines: ['We use your face and boarding pass to check your journey.', 'The departure airport holds this information for up to 24 hours.', 'You can say no and use a manual check instead.'],
    confirm: 'Confirm', confirmText: 'What would the traveller like to do?', yes: 'Yes, use face boarding', no: 'No, use manual check',
    yesResult: 'The traveller said yes. You may continue with enrolment.', noResult: 'The traveller said no. Help them use the manual check.',
    waiting: 'Choose Yes or No before continuing.', reset: 'Start a new conversation',
  },
  hi: {
    title: 'नामांकन में मदद', intro: 'बातचीत के लिए सरल मार्गदर्शन, बिक्री की कोशिश नहीं।',
    ask: 'पूछें', askText: 'क्या आप चेहरे से बोर्डिंग करना चाहेंगे?',
    explain: 'समझाएँ', lines: ['हम आपकी यात्रा जाँचने के लिए चेहरे और बोर्डिंग पास का उपयोग करते हैं।', 'प्रस्थान हवाई अड्डा यह जानकारी अधिकतम 24 घंटे तक रखता है।', 'आप मना करके मैनुअल जाँच करवा सकते हैं।'],
    confirm: 'पुष्टि करें', confirmText: 'यात्री क्या करना चाहेंगे?', yes: 'हाँ, चेहरे से बोर्डिंग', no: 'नहीं, मैनुअल जाँच',
    yesResult: 'यात्री ने हाँ कहा। आप नामांकन आगे बढ़ा सकते हैं।', noResult: 'यात्री ने मना किया। मैनुअल जाँच में उनकी मदद करें।',
    waiting: 'आगे बढ़ने से पहले हाँ या नहीं चुनें।', reset: 'नई बातचीत शुरू करें',
  },
};

export default function StaffView({ concepts, manualChosen }) {
  const [language, setLanguage] = useState('en');
  const [answer, setAnswer] = useState(null);
  const [continued, setContinued] = useState(false);
  const t = translations[language];
  return <div className="staff-content"><div className="staff-heading"><div><p className="eyebrow">FASTGATE · STAFF VIEW</p><h1>Good morning, team</h1><p className="muted">Everything you need for a smoother boarding.</p></div><div className="staff-date">GATE <strong>{passenger.gate}</strong></div></div>
    <div className="staff-grid"><section className="staff-card"><div className="card-title"><div className="icon-tile"><Icon name="people" /></div><div><p className="eyebrow">BOARDING SUPPORT</p><h2>Manual check</h2></div></div>
      {concepts.equalLane ? <><p className="muted">Travellers who chose a manual check at check-in.</p>{manualChosen ? <div className="passenger-row"><div className="avatar">{passenger.initials}</div><div><strong>{passenger.name}</strong><span>{passenger.flight} · Gate {passenger.gate}</span></div><span className="status-tag">EXPECTED</span></div> : <div className="list-empty">No manual checks selected yet.</div>}</> : <p className="muted">Help travellers who ask for a manual boarding pass check.</p>}
    </section>
    {concepts.script ? <section className="staff-card script-card" lang={language}><div className="script-title"><div><p className="eyebrow">CONSENT CONVERSATION</p><h2>{t.title}</h2><p className="muted">{t.intro}</p></div><label className="language-label">Language / भाषा<select value={language} onChange={(e) => setLanguage(e.target.value)}><option value="en">English</option><option value="hi">हिन्दी</option></select></label></div>
      <div className="script-step"><span className="step-number">01</span><div><h3>{t.ask}</h3><p className="script-quote">“{t.askText}”</p></div></div>
      <div className="script-step"><span className="step-number">02</span><div><h3>{t.explain}</h3><ul>{t.lines.map((line) => <li key={line}>{line}</li>)}</ul></div></div>
      <div className="script-step"><span className="step-number">03</span><div><h3>{t.confirm}</h3><p>{t.confirmText}</p><div className="script-actions"><Button variant={answer === 'yes' ? 'primary' : 'secondary'} aria-pressed={answer === 'yes'} onClick={() => { setAnswer('yes'); setContinued(false); }}>{t.yes}</Button><Button variant={answer === 'no' ? 'primary' : 'secondary'} aria-pressed={answer === 'no'} onClick={() => { setAnswer('no'); setContinued(false); }}>{t.no}</Button></div><p className="small-note" role="status">{answer ? (answer === 'yes' ? t.yesResult : t.noResult) : t.waiting}</p>{answer === 'yes' && !continued && <Button onClick={() => setContinued(true)}>{language === 'hi' ? 'नामांकन जारी रखें' : 'Continue enrolment'}</Button>}{continued && <p className="notice">{language === 'hi' ? 'सिम्युलेटेड नामांकन जारी है।' : 'Simulated enrolment can continue.'}</p>}{answer && <button className="inline-link" onClick={() => { setAnswer(null); setContinued(false); }}>{t.reset}</button>}</div></div>
    </section> : <section className="staff-card"><div className="card-title"><div className="icon-tile"><Icon name="info" /></div><div><p className="eyebrow">CURRENT FLOW</p><h2>Enrolment support</h2></div></div><p className="muted">There is no conversation guide in the current flow.</p></section>}
    </div>
  </div>;
}
