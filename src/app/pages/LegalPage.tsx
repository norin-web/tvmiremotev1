import { Link } from 'react-router-dom';
import type { LegalBlock } from '../content/legal';

type Group = { type: 'heading' | 'paragraph'; text: string } | { type: 'list'; items: string[] };

function group(blocks: LegalBlock[]) {
  const out: Group[] = [];
  for (const b of blocks) {
    const last = out[out.length - 1];
    if (b.type === 'list') last && last.type === 'list' ? last.items.push(b.text) : out.push({ type: 'list', items: [b.text] });
    else out.push({ type: b.type, text: b.text });
  }
  return out;
}

export function LegalPage({ title, blocks }: { title: string; blocks: LegalBlock[] }) {
  if (!blocks.length) return <section className="unavailable-page container"><h1>Page unavailable.</h1><Link className="text-link" to="/">Return home</Link></section>;
  return <article className="legal-page container"><h1>{title}</h1><div>{group(blocks).map((b, i) => b.type === 'heading' ? <h2 key={i}>{b.text}</h2> : b.type === 'list' ? <ul key={i}>{b.items.map((t, j) => <li key={j}>{t}</li>)}</ul> : <p key={i}>{b.text}</p>)}</div></article>;
}
