import { wedding } from '../data/wedding'

export default function Monogram({ compact, light, className = '' }) {
  const cls = ['monogram', compact && 'monogram-compact', light && 'monogram-light', className]
    .filter(Boolean)
    .join(' ')
  return (
    <span className={cls} aria-label={`${wedding.groom.initial} and ${wedding.bride.initial}`}>
      <span>{wedding.groom.initial}</span>
      <i>×</i>
      <span>{wedding.bride.initial}</span>
    </span>
  )
}
