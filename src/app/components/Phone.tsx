import { features } from '../content/site';
import { img } from '../utils/img';
export function Phone({ index, className = '', eager = false }: { index: number; className?: string; eager?: boolean }) {
  const f = features[index];
  return <img className={`phone-image ${f.cropped ? 'phone-cropped' : 'phone-full'} ${className}`} src={img(`/images/${f.image}`)} alt={f.alt} width="375" height={f.cropped ? 628 : 812} loading={eager ? 'eager' : 'lazy'} decoding="async" />;
}
