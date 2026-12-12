// All invitation copy lives here. One site, two cards:
//   /        Wedding Reception, from the groom's family (groom first)
//   /nikah   Nikah, from the bride's family (bride first)
const groom = {
  name: 'Jawhar',
  fullName: 'Mohammed Ali Jawhar',
  family: 'S/o Habeeb Koya Thangal & Nisha Muhammad',
  lineage:
    'Grandson of (Late) Janab Koya Thangal & (Late) Biyyumma, and (Late) Janab Muhammad & Pathukunji',
  label: 'JAWHAR',
  initial: 'J',
  role: 'THE GROOM',
}
const bride = {
  name: 'Soumya',
  fullName: 'Soumya Sadiq',
  family: 'D/o Sahabudeen I.M & Mrs. Rafijan S',
  lineage:
    'Granddaughter of (Late) Mohammed Ibrahim (FJB) & (Late) Hayarul Nisa, and (Late) Sulaiman Rawther & Rukiya Beevi',
  label: 'SOUMYA',
  initial: 'S',
  role: 'THE BRIDE',
}
const blessing = {
  arabic: 'بارك الله لكما وبارك عليكما وجمع بينكما في خير',
  translation: 'May Allah bless you both, shower His blessings upon you, and unite you in goodness.',
}

const reception = {
  slug: 'reception',
  groom,
  bride,
  first: groom,
  second: bride,
  hosts: 'Habeeb Koya Thangal & Nisha Muhammad',
  inviteLine1: 'Invite you to the Wedding Reception',
  inviteLine2: 'of their beloved son',
  ghost: 'WALIMA',
  kind: 'Wedding', // envelope: THE WEDDING OF
  celebration: 'wedding', // "our wedding celebration"
  heading: ['Wedding', 'Reception'],
  headingSub: 'A joyful gathering over lunch.',
  compliments: ['Mohammed Qais', 'Mohammed Waleed', 'Nyha Fathima', 'Namitha Waleed'],
  countdownTo: '2027-01-11T11:00:00+05:30',
  displayDate: '11 January 2027',
  numericDate: '11 · 01 · 2027',
  dotDate: '11.01.2027',
  dayNumber: '11',
  month: 'January',
  year: '2027',
  day: 'Monday',
  time: '11:00 AM',
  event: {
    title: 'Wedding Reception',
    time: '11:00 AM',
    timeSub: 'to 3:00 PM',
    start: '20270111T053000Z',
    end: '20270111T093000Z',
  },
  venue: {
    name: 'Ababeel Palace Auditorium',
    city: 'Thalikulam',
    address: 'E Tippusulthan Rd, Thalikulam, Kerala 680569',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=Ababeel+Palace+Auditorium+Thalikulam+Kerala+680569',
  },
  blessing,
  blessingImg: { mobile: '/invite.webp?v=js', desktop: '/invite-desktop.webp?v=js' },
  shareTitle: 'Jawhar & Soumya — Wedding Reception',
}

const nikah = {
  ...reception,
  slug: 'nikah',
  first: bride,
  second: groom,
  hosts: 'Sahabudeen I.M & Rafijan S',
  inviteLine1: 'Invite you to the Nikah',
  inviteLine2: 'of their beloved daughter',
  ghost: 'NIKAH',
  kind: 'Nikah',
  celebration: 'Nikah',
  heading: ['The', 'Nikah'],
  headingSub: 'A sacred promise, in the grace of Allah.',
  compliments: ['Mohammed Sadiq & Abdul Salim and Family'],
  countdownTo: '2027-01-09T11:00:00+05:30',
  displayDate: '9 January 2027',
  numericDate: '09 · 01 · 2027',
  dotDate: '09.01.2027',
  dayNumber: '09',
  day: 'Saturday',
  event: {
    title: 'Nikah',
    time: '11:00 AM',
    timeSub: 'to 12:00 PM',
    start: '20270109T053000Z',
    end: '20270109T063000Z',
  },
  venue: {
    name: 'Prince Castle Convention',
    city: 'Kanjikode',
    address: 'Chullimada, Attapalam, Kanjikode, Kerala 678621',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=Prince+Castle+Convention+Kanjikode+Kerala+678621',
  },
  blessingImg: { mobile: '/invite-nikah.webp?v=sj', desktop: '/invite-nikah-desktop.webp?v=sj' },
  shareTitle: 'Soumya & Jawhar — Nikah Invitation',
}

const isNikah = typeof location !== 'undefined' && /^\/nikah(\/|$)/.test(location.pathname)
export const wedding = isNikah ? nikah : reception
export const shareTitle = wedding.shareTitle
