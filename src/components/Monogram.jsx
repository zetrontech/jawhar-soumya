import { wedding } from '../data/wedding'

export default function Monogram({ compact, light, className = '' }) {
  const cls = ['monogram', compact && 'monogram-compact', light && 'monogram-light', className]
    .filter(Boolean)
    .join(' ')
  return (
    <span className={cls} aria-label={`${wedding.first.initial} and ${wedding.second.initial}`}>
      <span>{wedding.first.initial}</span>
      <i>×</i>
      <span>{wedding.second.initial}</span>
    </span>
  )
}
