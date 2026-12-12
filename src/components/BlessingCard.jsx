import { wedding as w } from '../data/wedding'

export default function BlessingCard() {
  return (
    <section className="blessing-section" aria-labelledby="blessing-title">
      <h2 id="blessing-title" className="sr-only">A Prayer for Two</h2>
      <picture className="blessing-card-picture">
        <source media="(max-width: 700px)" srcSet={w.blessingImg.mobile} />
        <img
          className="blessing-card-image"
          src={w.blessingImg.desktop}
          alt={`A prayer for ${w.first.name} and ${w.second.name}: ${w.blessing.translation}`}
          loading="lazy"
          decoding="async"
        />
      </picture>
    </section>
  )
}
