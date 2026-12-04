import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
const titles: Record<string,string> = { '/': 'TV Mi — Remote control for iPhone', '/app': 'App — TV Mi', '/about': 'About — TV Mi', '/support': 'Support — TV Mi', '/contact': 'Contact — TV Mi', '/feedback': 'Contact — TV Mi', '/privacy': 'Privacy Policy — TV Mi', '/terms': 'Terms of Use — TV Mi' };
export function Root() {
  const location = useLocation();
  useEffect(() => { const path=location.pathname.replace(/\/+$/,'') || '/'; document.title=titles[path] || 'TV Mi'; document.getElementById('main')?.focus({preventScroll:true}); window.scrollTo({top:0,behavior:'instant'}); }, [location.pathname]);
  return <div id="top"><Header /><main id="main" tabIndex={-1}><Outlet /></main><Footer /></div>;
}
