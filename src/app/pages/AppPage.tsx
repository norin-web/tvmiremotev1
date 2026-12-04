import { useState } from 'react';
import { features, connectScreens, castScreens } from '../content/site';
import { Phone } from '../components/Phone';
import { DownloadSection } from '../components/DownloadSection';
import { img } from '../utils/img';

export function AppPage() {
  const [active, setActive] = useState(0);
  const [step, setStep] = useState(0);
  return <><section className="app-page container"><div className="page-heading"><h1>Find your way<br />around your TV.</h1><p>Choose the controls that suit what you’re doing.</p></div>
    <div className="app-explorer"><div className="mode-tabs" role="tablist" aria-label="Control modes">{features.map((f,i) => <button key={f.id} id={`tab-${f.id}`} role="tab" type="button" aria-selected={active === i} aria-controls="mode-panel" tabIndex={active === i ? 0 : -1} onClick={() => setActive(i)} onKeyDown={e => { if (!['ArrowRight','ArrowLeft','Home','End'].includes(e.key)) return; e.preventDefault(); const next=e.key==='Home'?0:e.key==='End'?features.length-1:(active+(e.key==='ArrowRight'?1:-1)+features.length)%features.length;setActive(next);document.getElementById(`tab-${features[next].id}`)?.focus(); }}>{f.tab}</button>)}</div>
      <div className="mode-panel" id="mode-panel" role="tabpanel" tabIndex={0} aria-labelledby={`tab-${features[active].id}`}><div className="mode-description"><h2>{features[active].title}</h2><p>{features[active].description}</p></div>
      <div className={`app-phone-stage ${features[active].cropped ? 'is-cropped' : ''}`}><Phone index={active} key={active} eager /></div>
    </div></div>
  </section><section className="connection-band"><div className="container"><div className="band-heading"><h2>Start with<br />the same Wi-Fi.</h2><p>Make sure your TV is active and connected to the same network as your iPhone. Then select it on the connection screen.</p></div>
    <div className="screen-row">{connectScreens.map(s => <figure key={s.file}><img src={img(`/images/${s.file}`)} alt={s.alt} width="650" height="1408" loading="lazy" /></figure>)}</div></div></section>
  <section className="cast-band container"><div className="cast-copy"><h2>Cast from<br />Control Center.</h2><p>The Cast tab walks you through screen mirroring to your TV.</p>
    <ol className="cast-steps">{castScreens.map((c,i) => <li key={c.file}><button type="button" aria-pressed={step === i} onClick={() => setStep(i)}><span>Step {i + 1}</span>{c.caption}</button></li>)}</ol></div>
    <div className="cast-stage"><img key={castScreens[step].file} src={img(`/images/${castScreens[step].file}`)} alt={castScreens[step].alt} width="650" height="1408" /></div></section><DownloadSection /></>;
}
