import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { site, features } from '../content/site';
import { Phone } from '../components/Phone';
import { Faq } from '../components/Faq';
import { DownloadButton } from '../components/DownloadButton';
import { DownloadSection } from '../components/DownloadSection';

function FeatureStory() {
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let observer: IntersectionObserver;
    const callback: IntersectionObserverCallback = entries => {
      const current = entries.filter(e => e.isIntersecting).sort((a,b) => Math.abs(a.boundingClientRect.top) - Math.abs(b.boundingClientRect.top))[0];
      if (current) setActive(Number((current.target as HTMLElement).dataset.index));
    };
    const observe = () => {
      observer?.disconnect();
      observer = new IntersectionObserver(callback, { rootMargin: `-${Math.round(innerHeight * .24)}px 0px -${Math.round(innerHeight * .38)}px 0px`, threshold: 0 });
      root.current?.querySelectorAll('[data-index]').forEach(n => observer.observe(n));
    };
    observe();
    window.addEventListener('resize', observe);
    return () => { observer.disconnect(); window.removeEventListener('resize', observe); };
  }, []);
  return <section className="feature-story" id="features"><div className="container feature-layout" ref={root}>
    <div className="feature-copy">{features.map((f,i) => <article data-index={i} className={active === i ? 'feature-step is-active' : 'feature-step'} key={f.id}>
      <h2 className="feature-heading"><button className="feature-title" onClick={() => setActive(i)} aria-pressed={active === i} aria-controls="feature-screen">{f.title}</button><span className="feature-title-mobile">{f.title}</span></h2><p>{f.description}</p>
      <div className="feature-phone-mobile"><Phone index={i} /></div>
    </article>)}</div>
    <div className="feature-visual" id="feature-screen" aria-live="polite"><div className={`feature-phone-stage ${features[active].cropped ? 'is-cropped' : ''}`}><Phone key={active} index={active} /></div><p>{features[active].tab}</p></div>
  </div></section>;
}

export function Home() {
  return <>
    <section className="hero container"><div className="hero-copy"><h1>{site.heroTitle}</h1><p>{site.heroDescription}</p><DownloadButton /></div>
      <div className="hero-visual" aria-label="TV Mi remote modes"><Phone index={1} className="hero-phone hero-phone-left" eager /><Phone index={2} className="hero-phone hero-phone-right" eager /><Phone index={0} className="hero-phone hero-phone-center" eager /></div>
    </section>
    <FeatureStory />
    <section className="home-faq container"><div className="section-heading"><h2>A little help<br />with your remote.</h2><Link className="text-link" to="/support">Visit Support</Link></div><Faq compact /></section>
    <section className="home-statement container"><p>Buttons when you need them. <br />A touchpad when you prefer it. <br />TV controls, close at hand.</p><Link className="text-link" to="/app">Explore the app</Link></section>
    <DownloadSection />
  </>;
}
