import { Link } from 'react-router-dom';
import { site } from '../content/site';
import { Phone } from '../components/Phone';

export function About() {
  return <section className="about-page container"><div className="about-text"><h1>{site.aboutTitle}</h1><p className="about-lead">A familiar remote.<br />On your iPhone.</p><p>{site.aboutDescription}</p>{site.operator && <p>{site.operator}</p>}<Link className="text-link" to="/app">See the controls</Link></div><div className="about-phone-stage"><Phone index={0} eager /></div></section>;
}
