import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Faq } from '../components/Faq';
import { site, notFoundChecks } from '../content/site';
import { img } from '../utils/img';

export function Support() {
  const [group, setGroup] = useState('Connection');
  return <section className="support-page container"><div className="page-heading"><h1>Help with<br />your TV remote.</h1><p>Connection, controls and Cast. Start here.</p></div><div className="support-layout"><nav className="support-topics" aria-label="Help topics">{['Connection','Controls','Cast'].map(t => <button key={t} aria-pressed={group===t} onClick={() => setGroup(t)}>{t}</button>)}</nav><div><h2 className="support-group-heading">{group}</h2><Faq group={group} /></div></div><div className="not-found"><img src={img('/images/flow-noresults.webp')} alt="TV Mi message: Don’t you see your device?" width="650" height="1408" loading="lazy" /><div><h2>Don’t see your TV?</h2><p>If the list stays empty, the app suggests two checks.</p><ol>{notFoundChecks.map(c => <li key={c}>{c}</li>)}</ol><p>Then tap Try again.</p></div></div><div className="support-contact"><h2>Need a hand?</h2>{site.email ? <a className="text-link" href={`mailto:${site.email}`}>{site.email}</a> : <Link className="text-link" to="/app">Explore the controls</Link>}</div></section>;
}
