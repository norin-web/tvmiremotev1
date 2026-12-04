import { useEffect, useRef } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { site, nav } from '../content/site';
import { img } from '../utils/img';
import { DownloadButton } from './DownloadButton';

export function Header() {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const restoreFocus = useRef(true);
  const { pathname } = useLocation();
  const close = (returnFocus = true) => { restoreFocus.current = returnFocus; dialog.current?.close(); document.documentElement.style.overflowY = ''; };
  useEffect(() => { close(false); }, [pathname]);
  useEffect(() => () => { document.documentElement.style.overflowY = ''; }, []);
  return <>
    <a className="skip-link" href="#main" onClick={e => { if (window.__TVMI_PREVIEW) { e.preventDefault(); const main=document.getElementById('main'); main?.focus(); main?.scrollIntoView(); } }}>Skip to content</a>
    <header className="header-wrap"><div className="header">
      <Link to="/" className="brand" aria-label={`${site.brand} home`}><img src={img('/images/app-icon.png')} alt="" width="40" height="40" /><span>{site.brand}</span></Link>
      <nav className="desktop-nav" aria-label="Main navigation">{nav.map(n => <NavLink key={n.to} end to={n.to}>{n.label}</NavLink>)}</nav>
      <div className="header-actions"><DownloadButton /><button ref={trigger} className="menu-toggle" aria-label="Open navigation" onClick={() => { dialog.current?.showModal(); document.documentElement.style.overflowY = 'hidden'; }}><Menu size={24} /></button></div>
    </div></header>
    <dialog className="mobile-menu" ref={dialog} aria-labelledby="mobile-menu-title" onClose={() => { document.documentElement.style.overflowY = ''; if(restoreFocus.current) trigger.current?.focus(); else document.getElementById('main')?.focus({preventScroll:true}); }} onCancel={() => close()}>
      <div className="mobile-menu-heading"><h2 id="mobile-menu-title">Navigation</h2><button aria-label="Close navigation" onClick={() => close()}><X size={25} /></button></div>
      <nav aria-label="Mobile navigation">{nav.map(n => <NavLink key={n.to} to={n.to} end onClick={() => close(false)}>{n.label}</NavLink>)}</nav>
      <DownloadButton />
    </dialog>
  </>;
}
