import { Link } from 'react-router-dom';
import type { LegalBlock } from '../content/legal';
export function LegalPage({ title, blocks }: { title: string; blocks: LegalBlock[] }) {
  if (!blocks.length) return <section className="unavailable-page container"><h1>Page unavailable.</h1><Link className="text-link" to="/">Return home</Link></section>;
  return <article className="legal-page container"><h1>{title}</h1><div>{blocks.map((b,i) => b.type==='heading'?<h2 key={i}>{b.text}</h2>:b.type==='list'?<ul key={i}><li>{b.text}</li></ul>:<p key={i}>{b.text}</p>)}</div></article>;
}
