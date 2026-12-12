import { useState } from 'react'
import Reveal from './Reveal'
import Monogram from './Monogram'
import Credit from './Credit'
import { CalendarPlus, Share2 } from './Icons'
import { wedding as w, shareTitle } from '../data/wedding'

function icsEvent(uid, summary, start, end, description) {
  return [
    'BEGIN:VEVENT',
    `UID:${uid}-${w.slug}@jawhar-soumya`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').split('.')[0]}Z`,
    `DTSTART:${start}`,
    `DTEND:${end}`,
    `SUMMARY:${summary}`,
    `DESCRIPTION:${description}`,
    `LOCATION:${w.venue.name}\\, ${w.venue.address.replace(/,/g, '\\,')}`,
    'END:VEVENT',
  ].join('\r\n')
}

// One .ics event; works on every phone, unlike Google's render link for signed-out browsers.
function downloadCalendar() {
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    `PRODID:-//Jawhar & Soumya//${w.event.title}//EN`,
    'CALSCALE:GREGORIAN',
    icsEvent(w.slug, `${w.first.name} & ${w.second.name} — ${w.event.title}`, w.event.start, w.event.end, `Join us for the ${w.event.title}.`),
    'END:VCALENDAR',
  ].join('\r\n')
  const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' }))
  const a = document.createElement('a')
  a.href = url
  a.download = `jawhar-soumya-${w.slug}.ics`
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

export default function FinalInvitation() {
  const [status, setStatus] = useState('')

  async function share() {
    const data = {
      title: shareTitle,
      text: `Join us for the ${w.event.title} of ${w.first.name} & ${w.second.name} on ${w.displayDate} at ${w.venue.name}, ${w.venue.city}.`,
      url: window.location.href,
    }
    try {
      if (navigator.share) {
        await navigator.share(data)
        setStatus('Invitation shared')
      } else {
        await navigator.clipboard.writeText(window.location.href)
        setStatus('Invitation link copied')
      }
    } catch (e) {
      if (e?.name !== 'AbortError') setStatus('Share this page from your browser')
    }
    window.setTimeout(() => setStatus(''), 3000)
  }

  return (
    <footer className="final-section" aria-labelledby="final-title">
      <div className="final-photo-bg" aria-hidden="true" />
      <div className="final-inner">
        <header className="final-intro">
          <Reveal as="p" className="final-kicker">WITH JOY IN OUR HEARTS</Reveal>
          <Reveal as="h2" id="final-title" delay="80ms">
            <span className="final-title-lead">Be Our</span>
            <span className="final-title-main">Guest</span>
          </Reveal>
          <span className="final-intro-ornament" aria-hidden="true">
            <i />
            <b>✦</b>
            <i />
          </span>
        </header>
        <p className="sr-only">{w.first.name} and {w.second.name}, illustrated together.</p>
        <Reveal as="p" className="final-copy" delay="140ms">
          Your presence, prayers and blessings will make this beginning all the more meaningful. We look forward to
          sharing the joy of our {w.celebration} with you.
        </Reveal>
        <Reveal className="final-details" delay="160ms">
          <div className="final-names">
            <span>{w.first.name}</span>
            <i>&amp;</i>
            <span>{w.second.name}</span>
          </div>
          <p className="final-families">
            <span><b>{w.first.fullName}</b>{w.first.family}<br />{w.first.lineage}</span>
            <span><b>{w.second.fullName}</b>{w.second.family}<br />{w.second.lineage}</span>
          </p>
          <div className="final-compliments">
            <small>With Best Compliments from</small>
            <p>{w.compliments.join(', ')}</p>
          </div>
          <p className="final-date">{w.dotDate}</p>
          <Monogram className="final-monogram" />
          <div className="final-actions">
            <button className="text-action" type="button" onClick={downloadCalendar}>
              <CalendarPlus size={16} strokeWidth={1.25} aria-hidden="true" /> Add to calendar
            </button>
            <button className="text-action" type="button" onClick={share}>
              <Share2 size={16} strokeWidth={1.25} aria-hidden="true" /> Share invitation
            </button>
          </div>
          <p className="share-status" role="status" aria-live="polite">{status}</p>
        </Reveal>
      </div>
      <div className="footer-line">
        <span>{w.first.initial} × {w.second.initial}</span>
        <span>{w.venue.city} · {w.year}</span>
        <span className="footer-credit">
          <Credit />
        </span>
      </div>
    </footer>
  )
}
