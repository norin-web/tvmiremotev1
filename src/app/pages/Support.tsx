import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Faq } from '../components/Faq';
import { site } from '../content/site';

export function Support() {
  const [group, setGroup] = useState('Connection');
  return <section className="support-page container"><div className="page-heading"><h1>Help with<br />your TV remote.</h1><p>Connection, controls and Cast. Start here.</p></div><div className="support-layout"><nav className="support-topics" aria-label="Help topics">{['Connection','Controls','Cast'].map(t => <button key={t} aria-pressed={group===t} onClick={() => setGroup(t)}>{t}</button>)}</nav><div><h2 className="support-group-heading">{group}</h2><Faq group={group} /></div></div><div className="support-contact"><h2>Need a hand?</h2>{site.email ? <a className="text-link" href={`mailto:${site.email}`}>{site.email}</a> : <Link className="text-link" to="/app">Explore the controls</Link>}</div></section>;
}
