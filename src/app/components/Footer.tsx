import { Link } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import { nav, site } from '../content/site';
import { privacy, terms } from '../content/legal';
import { img } from '../utils/img';

export function Footer() {
  return <footer className="footer container">
    <div className="footer-top"><div><Link to="/" className="brand"><img src={img('/images/app-icon.png')} alt="" width="48" height="48" /><span>{site.brand}</span></Link><p>Remote control for Mi TV.<br />On your iPhone.</p></div>
      <nav aria-label="Footer navigation">{nav.map(n => <Link key={n.to} to={n.to}>{n.label}</Link>)}</nav>
      <div className="footer-help"><span>Help</span><Link to="/support">Connection guide</Link>{site.email && <a href={`mailto:${site.email}`}>{site.email}</a>}{privacy.length > 0 && <Link to="/privacy">Privacy Policy</Link>}{terms.length > 0 && <Link to="/terms">Terms of Use</Link>}</div>
      <button className="back-top" aria-label="Back to top" onClick={() => window.scrollTo({top:0,behavior:'instant'})}><ArrowUp size={25} /></button>
    </div>
    <div className="footer-bottom"><span>{site.operator ? `© ${new Date().getFullYear()} ${site.operator}` : site.brand}</span><span>{site.disclaimer}</span><span>Made for iPhone</span></div>
  </footer>;
}
