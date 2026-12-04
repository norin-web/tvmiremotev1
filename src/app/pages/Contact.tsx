import { Link } from 'react-router-dom';
import { Mail } from 'lucide-react';
import { site } from '../content/site';
import { img } from '../utils/img';

export function Contact() {
  return <section className="contact-page container"><div className="contact-copy"><h1>Get in touch.</h1>{site.email ? <><p>Have a question about TV Mi?</p><a className="contact-email" href={`mailto:${site.email}`}><Mail size={24} />{site.email}</a></> : <><p>Find help connecting your TV<br />and using the controls.</p><Link className="text-link" to="/support">Visit Support</Link></>}</div><img className="contact-art" src={img('/images/app-icon.png')} alt="Mi TV remote control" width="1024" height="1024" /></section>;
}
