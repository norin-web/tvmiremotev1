import { ChevronDown } from 'lucide-react';
import { faq } from '../content/site';

export function Faq({ group, compact = false }: { group?: string; compact?: boolean }) {
  const items = (group ? faq.filter(q => q.group === group) : faq).slice(0, compact ? 3 : undefined);
  return <div className="faq-list">{items.map(q => <details className="faq-item" key={q.question}><summary><span>{q.question}</span><ChevronDown size={25} aria-hidden="true" /></summary><p>{q.answer}</p></details>)}</div>;
}
