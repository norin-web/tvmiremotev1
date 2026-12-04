import { Link } from 'react-router-dom';
import { Mail } from 'lucide-react';
import { site } from '../content/site';
import { Phone } from '../components/Phone';

export function Contact() {
  return <section className="contact-page container"><div className="contact-copy"><h1>Get in touch.</h1>{site.email ? <><p>Have a question about TV Mi?</p><a className="contact-email" href={`mailto:${site.email}`}><Mail size={24} />{site.email}</a></> : <><p>Find help connecting your TV<br />and using the controls.</p><Link className="text-link" to="/support">Visit Support</Link></>}</div><div className="contact-art"><Phone index={0} eager /></div></section>;
}
