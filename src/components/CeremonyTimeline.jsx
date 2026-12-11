import { useEffect, useState } from 'react'
import Reveal from './Reveal'
import SectionLabel from './SectionLabel'
import { MapPin } from './Icons'
import { wedding as w } from '../data/wedding'

const TARGET = new Date(w.countdownTo).getTime()

function remaining() {
  const ms = Math.max(0, TARGET - Date.now())
  return {
    Days: Math.floor(ms / 864e5),
    Hours: Math.floor(ms / 36e5) % 24,
    Mins: Math.floor(ms / 6e4) % 60,
    Secs: Math.floor(ms / 1e3) % 60,
    done: ms === 0,
  }
}

function Countdown() {
  const [t, setT] = useState(remaining)
  useEffect(() => {
    const id = setInterval(() => setT(remaining()), 1000)
    return () => clearInterval(id)
  }, [])
  if (t.done) return <p className="rx-countdown-done">Alhamdulillah, the day is here.</p>
  const units = ['Days', 'Hours', 'Mins', 'Secs']
  return (
    <div className="rx-countdown" role="timer" aria-label="Countdown to the wedding reception">
      {units.map((u, i) => (
        <div className="rx-cd-group" key={u}>
          {i > 0 && <span className="rx-cd-sep" aria-hidden="true">:</span>}
          <div className="rx-cd-unit">
            <strong>{String(t[u]).padStart(2, '0')}</strong>
            <small>{u}</small>
          </div>
        </div>
      ))}
    </div>
  )
}

const gold = { stroke: '#C9A24B', strokeWidth: 1.3, fill: 'none' }

const boxes = [
  {
    label: 'Date',
    main: w.day,
    sub: w.displayDate,
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="5" width="18" height="16" rx="2" {...gold} />
        <path d="M3 10H21" {...gold} />
        <path d="M8 3V7M16 3V7" {...gold} strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: 'Time',
    main: w.reception.time,
    sub: w.reception.timeSub,
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="9" {...gold} />
        <path d="M12 7V12L15.5 14" {...gold} strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: 'Venue',
    main: w.venue.name,
    sub: w.venue.address,
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 22C12 22 19 14.6 19 9.5C19 5.36 15.64 2 12 2C8.36 2 5 5.36 5 9.5C5 14.6 12 22 12 22Z" {...gold} />
        <circle cx="12" cy="9.5" r="2.5" {...gold} />
      </svg>
    ),
  },
]

export default function CeremonyTimeline() {
  return (
    <section className="day-section ceremony-details section-pad" aria-labelledby="day-title">
      <div className="section-inner ceremony-inner">
        <SectionLabel text="WEDDING DETAILS" light />
        <Reveal as="header" className="ceremony-heading">
          <div>
            <p>THE DAY</p>
            <span>A joyful gathering over lunch.</span>
          </div>
          <h2 id="day-title">
            <span>Wedding</span>
            <em>Reception</em>
          </h2>
        </Reveal>
        <Reveal as="figure" className="ceremony-photo" delay="80ms">
          <img src="/images/nikkah-ceremony-hands.webp" alt="A bride and groom holding hands" />
          <figcaption>{w.numericDate}</figcaption>
        </Reveal>
        <div className="rx-boxes" aria-label="Wedding reception details">
          {boxes.map((b, i) => (
            <Reveal as="article" key={b.label} className="rx-box" delay={`${100 + i * 90}ms`}>
              <div className="rx-icon">{b.icon}</div>
              <p className="rx-label">{b.label}</p>
              <h3 className="rx-main">{b.main}</h3>
              <p className="rx-sub">{b.sub}</p>
            </Reveal>
          ))}
        </div>
        <Reveal className="rx-map" delay="120ms">
          <a className="ceremony-map-link rx-map-link" href={w.venue.mapUrl} target="_blank" rel="noopener">
            <MapPin size={17} strokeWidth={1.25} aria-hidden="true" /> View in Map <span aria-hidden="true">↗</span>
          </a>
        </Reveal>
        <Reveal className="rx-countdown-wrap" delay="140ms">
          <p className="rx-countdown-kicker">COUNTING DOWN TO THE DAY</p>
          <Countdown />
        </Reveal>
      </div>
    </section>
  )
}
