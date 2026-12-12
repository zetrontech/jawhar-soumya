// After `vite build`: write dist/nikah.html (served at /nikah) with the Nikah card's own title + link preview.
import { readFileSync, writeFileSync } from 'node:fs'
const U = 'https://zw-jawhar-soumya.pages.dev'
const D = 'Soumya Sadiq &amp; Mohammed Ali Jawhar — Nikah, Saturday 9 January 2027, Prince Castle Convention, Kanjikode.'
let h = readFileSync('dist/index.html', 'utf8')
const rep = (re, s) => {
  if (!re.test(h)) throw new Error('nikah-page: no match for ' + re)
  h = h.replace(re, s)
}
rep(/(<meta name="description" content=")[^"]*/, `$1${D}`)
rep(/(<meta property="og:description" content=")[^"]*/, `$1${D}`)
rep(/(<meta name="twitter:description" content=")[^"]*/, `$1${D}`)
rep(/(<meta property="og:url" content=")[^"]*/, `$1${U}/nikah`)
rep(/(<meta property="og:site_name" content=")[^"]*/, `$1Soumya &amp; Jawhar`)
rep(/Jawhar &amp; Soumya — Wedding Reception/g, 'Soumya &amp; Jawhar — Nikah Invitation')
rep(/\/og-preview\.jpg/g, '/og-nikah.jpg')
rep(/(<meta property="og:image:alt" content=")[^"]*/, `$1Soumya &amp; Jawhar Nikah invitation`)
writeFileSync('dist/nikah.html', h)
// Fresh share link for WhatsApp (its cache kept /nikah without a preview): new path, new image name, no og:url.
const fresh = h
  .replace(/\s*<meta property="og:url" content="[^"]*" \/>/, '')
  .replace(/\/og-nikah\.jpg/g, '/nikah-invite-preview.jpg')
if (fresh.includes('og:url') || !fresh.includes('nikah-invite-preview.jpg')) throw new Error('nikah-invite: rewrite failed')
writeFileSync('dist/nikah-invite.html', fresh)
console.log('wrote dist/nikah.html + dist/nikah-invite.html')
