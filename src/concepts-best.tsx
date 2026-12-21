import type { CSSProperties, ReactNode } from 'react'
import type { Brand } from './brand'
import { fill, fit, marked, SYSTEM, tight } from './concept-kit'
import { lines, text } from './concepts-more'
import type { Concept } from './concepts'

// Thirty-two from published best practice (ad-format libraries, benchmark studies): offer banners, product photos with
// callouts, collages, proof shown as data, and interfaces people know (a call, a player, a forecast). Prices, numbers,
// reviews, quotes, awards and dates start as placeholders: only the real ones go there, and each note says so.
// Every layout draws inside the concept box: 1080 wide and h tall (1080, 1350, or 980 in the 9:16 safe band).
const W = 1080
const M = 72
const DARK = '#14151a'
const GREY = '#6b7280'
const HAND = "Kalam, 'Segoe Print', cursive"
const SERIF = 'Lora, Georgia, serif'
const col: CSSProperties = { display: 'flex', flexDirection: 'column' }
const pic = (key: string, label: string) => ({ key, label, max: 0, value: '', image: true })
/** The soft backdrop behind a drawn stand-in: a lighter spot on the brand's own background, never a muddy accent wash. */
const studio = (b: Brand) => `radial-gradient(ellipse at 50% 35%, ${soft(b, 10)}, ${soft(b, 3)} 70%)`
const soft = (b: Brand, pct: number) => `color-mix(in srgb, ${b.ink} ${pct}%, ${b.bg})`
const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n))
/** A plain number, or NaN: "12", "12.5", "€ 12,50". "1,200" and "[price]" are NaN, so nothing is computed from a guess. */
export const num = (s?: string) => { const t = (s ?? '').replace(/[^\d.,]/g, ''); return /^\d+([.,]\d{1,2})?$/.test(t) ? Number(t.replace(',', '.')) : NaN }
/** Price per day, rounded up to the cent: never shown below the true value. */
export const perDay = (price: number, days: number) => (Math.ceil(price / days * 100 - 1e-9) / 100).toFixed(2)

/** Four objects to stand on the plinth, picked from the slot's label so two empty slots side by side differ. */
export const OBJECTS = [
  (f: string, d: string) => <g><rect x="118" y="92" width="64" height="106" rx="20" fill={f} /><rect x="136" y="64" width="28" height="32" fill={f} /><rect x="130" y="48" width="40" height="20" rx="5" fill={d} /><rect x="118" y="128" width="64" height="36" fill={d} /></g>,
  (f: string, d: string) => <g><path d="M92 118 L150 92 L208 118 L150 144 Z" fill={f} /><path d="M92 118 L150 144 L150 198 L92 172 Z" fill={f} /><path d="M150 144 L208 118 L208 172 L150 198 Z" fill={d} /><path d="M121 105 L179 131 L179 185" fill="none" /></g>,
  (f: string, d: string) => <g><path d="M200 120 C236 120 236 176 200 176" fill="none" strokeWidth="12" stroke={d} /><path d="M104 104 V190 A46 10 0 0 0 196 190 V104 Z" fill={f} /><ellipse cx="150" cy="104" rx="46" ry="12" fill={d} /></g>,
  (f: string, d: string) => <g><circle cx="150" cy="144" r="54" fill={f} /><path d="M96 144 A54 20 0 0 0 204 144" fill="none" stroke={d} strokeWidth="10" /></g>,
]
/** What an empty picture slot shows: an object on a plinth in front of an accent disc, drawn in the brand, with a
 *  dashed chip naming the photo that goes there. It reads as a finished graphic and still says "replace me".
 *  `dim` is the muted, tilted version (a "before" picture). */
export const Stage = ({ b, label, dim, place = 'center' }: { b: Brand; label: string; dim?: boolean; place?: CSSProperties['justifyContent'] }) => {
  const draw = OBJECTS[[...label].reduce((a, c) => a + c.charCodeAt(0), 0) % OBJECTS.length]
  const body = dim ? soft(b, 30) : b.bg, detail = dim ? soft(b, 55) : b.accent
  return <div style={{ ...col, width: '100%', height: '100%', alignItems: 'center', justifyContent: place, gap: 16 }}>
    <svg viewBox="0 0 300 262" style={{ flex: '1 1 0', minHeight: 0, width: '100%', maxHeight: 620 }}>
      <circle cx="150" cy="118" r="100" fill={dim ? soft(b, 16) : b.accent} />
      {!dim && <circle cx="150" cy="118" r="116" fill="none" stroke={b.ink} strokeWidth="2.4" strokeDasharray="1 10" strokeLinecap="round" opacity=".6" />}
      <path d="M50 206 V242 A100 16 0 0 0 250 242 V206 Z" fill={soft(b, 14)} stroke={b.ink} strokeWidth="4" strokeLinejoin="round" />
      <ellipse cx="150" cy="206" rx="100" ry="16" fill={soft(b, 24)} stroke={b.ink} strokeWidth="4" />
      <ellipse cx="150" cy="204" rx="62" ry="8" fill={b.ink} opacity=".28" />
      <g stroke={b.ink} strokeWidth="4" strokeLinejoin="round" transform={dim ? 'rotate(-14 150 198)' : undefined}>{draw(body, detail)}</g>
    </svg>
    <span style={{ flex: 'none', display: 'flex', alignItems: 'center', gap: 12, background: b.bg, color: b.ink, border: `2px dashed ${b.muted}`, borderRadius: 999, padding: '8px 22px', fontSize: 24, fontWeight: 600, fontFamily: SYSTEM, whiteSpace: 'nowrap' }}>
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke={b.ink} strokeWidth="2" strokeLinejoin="round"><path d="M3 8h4l2-3h6l2 3h4v12H3z" /><circle cx="12" cy="13.5" r="3.6" /></svg>{label}
    </span>
  </div>
}
/** A picture slot: the photo covering its box, or the drawn stage above on a soft studio backdrop. */
export const Pic = ({ src, b, label, style, contain, place = 'center', dim }: { src?: string; b: Brand; label: string; style?: CSSProperties; contain?: boolean; place?: CSSProperties['justifyContent']; dim?: boolean }) =>
  <div style={{ overflow: 'hidden', background: studio(b), display: 'flex', boxSizing: 'border-box', padding: 32, ...style, ...(src ? { padding: 0, paddingTop: 0, paddingBottom: 0 } : {}) }}>
    {src ? <img src={src} alt="" style={{ width: '100%', height: '100%', objectFit: contain ? 'contain' : 'cover', display: 'block' }} /> : <Stage b={b} label={label} dim={dim} place={place} />}
  </div>

const STAR = 'M12 2.2l2.9 6.5 7.1.7-5.4 4.7 1.6 7-6.2-3.7-6.2 3.7 1.6-7L2 9.4l7.1-.7z'
/** Five stars, `n` of them filled (partly, for 4.6). */
const Stars = ({ n, size, color, gap = 8 }: { n: number; size: number; color: string; gap?: number }) => <div style={{ display: 'flex', gap }}>
  {[0, 1, 2, 3, 4].map(i => <span key={i} style={{ position: 'relative', width: size, height: size, flex: 'none' }}>
    <svg width={size} height={size} viewBox="0 0 24 24" style={{ position: 'absolute', inset: 0 }}><path d={STAR} fill="none" stroke={color} strokeWidth="1.6" strokeLinejoin="round" /></svg>
    <span style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: size * clamp(n - i, 0, 1), overflow: 'hidden' }}><svg width={size} height={size} viewBox="0 0 24 24"><path d={STAR} fill={color} /></svg></span>
  </span>)}
</div>
const Lens = ({ size, color }: { size: number; color: string }) => <svg width={size} height={size} viewBox="0 0 24 24" style={{ flex: 'none' }}><circle cx="10" cy="10" r="6.5" fill="none" stroke={color} strokeWidth="2.4" /><path d="M15 15l6 6" stroke={color} strokeWidth="2.4" strokeLinecap="round" /></svg>
const HANDSET = 'M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z'
/** Words between stars get an accent underline (on a light or dark background alike). */
const underlined = (t: string, b: Brand) => t.split(/\*(.+?)\*/).map((part, i) => i % 2
  ? <span key={i} style={{ textDecoration: 'underline', textDecorationColor: b.statInk, textDecorationThickness: '.14em', textUnderlineOffset: '.14em', textDecorationSkipInk: 'none' }}>{part}</span>
  : <span key={i}>{part}</span>)
/** A closed hand-drawn loop: an ellipse that wobbles and overshoots its start, as a marker would. */
const scribble = (cx: number, cy: number, rx: number, ry: number) => {
  const pts: string[] = []
  for (let t = -0.25; t <= Math.PI * 2 + 0.45; t += 0.09) { const r = 1 + 0.045 * Math.sin(3 * t + 1) + 0.018 * t; pts.push(`${(cx + rx * r * Math.cos(t)).toFixed(1)} ${(cy + ry * r * Math.sin(t)).toFixed(1)}`) }
  return `M${pts.join(' L')}`
}
const button = (b: Brand): CSSProperties => ({ background: b.accent, color: b.onAccent, borderRadius: 999, padding: '24px 46px', fontSize: 40, fontWeight: 700, alignSelf: 'flex-start' })

export const BEST_CONCEPTS: Concept[] = [
  {
    id: 'CN-118', name: 'Offer banner on the product', goal: 'Offer', note: 'real offer, end date and terms',
    slots: [pic('photo', 'Product photo'), text('offer', 'The offer, big', 14, '[X]% off', true), text('qualifier', 'On what', 32, 'your first order', true), text('headline', 'Headline', 40, 'The desk lamp that dims itself'), text('cta', 'Button', 20, 'Shop now'), text('terms', 'Terms', 70, 'Ends [date]. Full terms on our site.', true)],
    render: ({ b, v, h }) => <div style={fill}>
      <Pic src={v.photo} b={b} label="Your product photo" style={{ position: 'absolute', inset: 0, paddingTop: h > 1200 ? 250 : 170, paddingBottom: h > 1200 ? 470 : 400 }} />
      {v.headline && <div style={{ position: 'absolute', left: M, top: h > 1200 ? 72 : 50, maxWidth: 620, background: '#fff', color: DARK, padding: '18px 30px', borderRadius: 18, fontSize: fit(v.headline, 26, 56), fontWeight: 700, lineHeight: 1.12 }}>{v.headline}</div>}
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, ...col }}>
        <div style={{ background: b.accent, color: b.onAccent, padding: `${h > 1200 ? 40 : 30}px ${M}px` }}>
          <div style={{ ...tight, fontSize: fit(v.offer, 8, h > 1000 ? 150 : 130), lineHeight: 0.95 }}>{v.offer}</div>
          <div style={{ fontSize: 40, fontWeight: 600, marginTop: 12 }}>{v.qualifier}</div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 30, padding: `20px ${M}px`, background: 'rgba(20,21,26,.82)', color: '#fff' }}>
          <span style={{ fontSize: 26, lineHeight: 1.3 }}>{v.terms}</span>
          {v.cta && <span style={{ flex: 'none', background: '#fff', color: DARK, borderRadius: 999, padding: '20px 40px', fontSize: 36, fontWeight: 700 }}>{v.cta}</span>}
        </div>
      </div>
    </div>,
  },
  {
    id: 'CN-119', name: 'Product photo + headline', goal: 'Product', note: 'a photo of the real product',
    slots: [pic('photo', 'Product photo'), text('eyebrow', 'Small line on top', 24, 'NEW IN THE KITCHEN'), text('headline', 'Headline, *marked words*', 50, 'Coffee that stays hot *to the last sip*', true), text('sub', 'Line under', 70, 'Double wall, one hand, no spills.')],
    render: ({ b, v, h }) => {
      const side = h > 1000 && h < 1200
      const words = <div style={{ ...col, gap: 18 }}>
        {v.eyebrow && <span style={{ fontSize: 28, fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase', color: b.statInk }}>{v.eyebrow}</span>}
        <div style={{ ...tight, fontSize: side ? fit(v.headline, 24, 72) : fit(v.headline, 30, h > 1200 ? 96 : 84), lineHeight: 1.12 }}>{marked(v.headline, b)}</div>
        {v.sub && <div style={{ fontSize: 36, lineHeight: 1.3, color: b.muted }}>{v.sub}</div>}
      </div>
      const mark = <span style={{ fontSize: 30, fontWeight: 700 }}>{b.name}</span>
      return side
        ? <div style={{ ...fill, flexDirection: 'row' }}>
          <div style={{ ...col, width: 540, boxSizing: 'border-box', padding: `${M}px 36px ${M}px ${M}px`, justifyContent: 'space-between' }}>{mark}{words}<span /></div>
          <Pic src={v.photo} b={b} label="Your product photo" style={{ flex: 1 }} />
        </div>
        : <div style={fill}>
          <div style={{ ...col, padding: `${h > 1200 ? 72 : 44}px ${M}px ${h > 1200 ? 40 : 30}px`, gap: 10 }}>
            <div style={{ alignSelf: 'flex-end' }}>{mark}</div>
            {words}
          </div>
          <Pic src={v.photo} b={b} label="Your product photo" style={{ flex: 1 }} />
        </div>
    },
  },
  {
    id: 'CN-120', name: 'Feature callouts', goal: 'Product', note: 'real features, lines on the right parts',
    slots: [text('headline', 'Headline', 40, 'Built for the daily commute', true), pic('photo', 'Product photo'),
      text('f1', 'Feature 1', 22, 'Laptop sleeve', true), text('d1', 'Detail 1', 34, 'Padded, fits most 16-inch laptops'), text('f2', 'Feature 2', 22, 'Hidden pocket', true), text('d2', 'Detail 2', 34, 'Keys and cards stay out of sight'),
      text('f3', 'Feature 3', 22, 'Water-resistant base'), text('d3', 'Detail 3', 34, 'Set it down on wet ground'), text('f4', 'Feature 4', 22, 'Padded straps'), text('d4', 'Detail 4', 34, 'Spread the weight'),
      text('a1', 'Point 1 (x,y in %)', 7, '30,28'), text('a2', 'Point 2 (x,y in %)', 7, '70,22'), text('a3', 'Point 3 (x,y in %)', 7, '50,90'), text('a4', 'Point 4 (x,y in %)', 7, '76,62'), text('cta', 'Line under', 40, 'See it on our site')],
    render: ({ b, v, h }) => {
      const tall = h > 1200, S = 440, LW = (W - 2 * M - S) / 2 - 14
      const rowTop = tall ? 250 : h > 1000 ? 200 : 170
      const R = h - rowTop - (v.cta ? (tall ? 150 : 100) : 50)
      const imgH = R, imgTop = rowTop + (R - imgH) / 2, imgLeft = (W - S) / 2
      const DEF = [[28, 28], [72, 28], [28, 72], [72, 72]]
      const labels = [1, 2, 3, 4].map((n, i) => {
        const m = /^\s*(\d{1,3})\s*,\s*(\d{1,3})\s*$/.exec(v[`a${n}`] ?? '')
        const [ax, ay] = m ? [clamp(+m[1], 0, 100), clamp(+m[2], 0, 100)] : DEF[i]
        const left = i % 2 === 0, top = i < 2 ? imgTop : imgTop + imgH / 2 + 30
        return { f: v[`f${n}`], d: v[`d${n}`], left, top, x: left ? M + LW : W - M - LW, dot: [imgLeft + ax * S / 100, imgTop + ay * imgH / 100] }
      }).filter(l => l.f?.trim())
      return <div style={fill}>
        <div style={{ ...tight, position: 'absolute', left: M, right: M, top: tall ? 80 : 54, textAlign: 'center', fontSize: fit(v.headline, 24, 64), lineHeight: 1.1 }}>{v.headline}</div>
        <Pic src={v.photo} b={b} label="Your product photo" style={{ position: 'absolute', left: imgLeft, top: imgTop, width: S, height: imgH, borderRadius: 32 }} />
        {labels.map((l, i) => <div key={i} style={{ position: 'absolute', top: l.top, width: LW, [l.left ? 'left' : 'right']: M, textAlign: l.left ? 'right' : 'left' }}>
          <div style={{ fontSize: fit(l.f, 14, 34), fontWeight: 700, lineHeight: 1.15 }}>{l.f}</div>
          {l.d && <div style={{ fontSize: 26, lineHeight: 1.3, color: b.muted, marginTop: 8 }}>{l.d}</div>}
        </div>)}
        <svg width={W} height={h} style={{ position: 'absolute', inset: 0 }}>
          {labels.map((l, i) => <g key={i}>
            <path d={`M${l.x + (l.left ? 8 : -8)} ${l.top + 20} L${l.dot[0]} ${l.dot[1]}`} stroke={b.bg} strokeWidth="8" strokeLinecap="round" />
            <path d={`M${l.x + (l.left ? 8 : -8)} ${l.top + 20} L${l.dot[0]} ${l.dot[1]}`} stroke={b.statInk} strokeWidth="3" />
            <circle cx={l.dot[0]} cy={l.dot[1]} r="10" fill={b.accent} stroke={DARK} strokeWidth="3" />
          </g>)}
        </svg>
        {v.cta && <div style={{ position: 'absolute', left: M, right: M, bottom: tall ? 70 : 40, textAlign: 'center', fontSize: 36, fontWeight: 700 }}>{v.cta}</div>}
      </div>
    },
  },
  {
    id: 'CN-121', name: 'Collage', goal: 'Product', note: 'your own photos, with rights',
    slots: [pic('img1', 'Main picture'), pic('img2', 'Second picture'), pic('img3', 'Third picture'), text('c1', 'Caption 1', 24, 'The new box'), text('c2', 'Caption 2', 24, 'How to use it'), text('c3', 'Caption 3', 24, 'The full colour range'), text('headline', 'Headline', 44, 'Everything that’s new this season', true)],
    render: ({ b, v, h }) => {
      const tall = h > 1200, chipH = tall ? 190 : h > 1000 ? 160 : 140
      const top = tall ? 80 : 54, bottom = h - chipH - (tall ? 90 : 60), Ah = bottom - top, Bh = (Ah - 40) / 2
      const frames = [{ src: v.img1, c: v.c1, x: 60, y: top, w: 600, hh: Ah, r: -2, label: 'Main picture' }, { src: v.img2, c: v.c2, x: 650, y: top - 14, w: 370, hh: Bh, r: 3, label: 'Second picture' }, { src: v.img3, c: v.c3, x: 640, y: top + Bh + 34, w: 370, hh: Bh, r: -3, label: 'Third picture' }]
      const tape = (side: 'left' | 'right'): CSSProperties => ({ position: 'absolute', top: -16, [side]: -34, width: 130, height: 40, background: b.accent, opacity: 0.55, transform: `rotate(${side === 'left' ? -35 : 35}deg)` })
      return <div style={fill}>
        {frames.map((f, i) => <div key={i} style={{ position: 'absolute', left: f.x, top: f.y, width: f.w, height: f.hh, boxSizing: 'border-box', background: '#fff', padding: `16px 16px ${f.c ? 60 : 16}px`, boxShadow: '0 20px 50px rgba(0,0,0,.3)', transform: `rotate(${f.r}deg)`, ...col }}>
          <Pic src={f.src} b={b} label={f.label} style={{ flex: 1 }} />
          {f.c && <div style={{ position: 'absolute', left: 20, right: 20, bottom: 10, fontFamily: HAND, fontSize: 28, color: DARK, whiteSpace: 'nowrap', overflow: 'hidden' }}>{f.c}</div>}
          <span style={tape('left')} /><span style={tape('right')} />
        </div>)}
        <div style={{ position: 'absolute', left: M, right: M, bottom: tall ? 60 : 36, height: chipH, boxSizing: 'border-box', background: '#fff', color: DARK, borderRadius: 22, padding: '0 40px', display: 'flex', alignItems: 'center', boxShadow: '0 20px 50px rgba(0,0,0,.25)' }}>
          <span style={{ ...tight, fontSize: fit(v.headline, 26, tall ? 56 : 48), lineHeight: 1.25, textDecoration: 'underline', textDecorationColor: b.accent, textDecorationThickness: 6, textUnderlineOffset: 10 }}>{v.headline}</span>
        </div>
      </div>
    },
  },
  {
    id: 'CN-122', name: 'Photo before / after', goal: 'Contrast', note: 'same subject, unretouched',
    slots: [pic('before', 'Before photo'), pic('after', 'After photo'), text('beforeLabel', 'Before label', 12, 'Before', true), text('afterLabel', 'After label', 12, 'After', true), text('headline', 'Headline', 60, 'Same garage. One weekend.', true), text('note', 'Small print', 60, 'Unretouched photos from a real project.')],
    render: ({ b, v, h }) => {
      const chip = (on: boolean): CSSProperties => ({ position: 'absolute', top: h > 1200 ? 72 : 44, background: on ? b.accent : DARK, color: on ? b.onAccent : '#fff', borderRadius: 999, padding: '12px 30px', fontSize: 32, fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase' })
      return <div style={fill}>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', gap: 6, background: '#fff' }}>
          <Pic src={v.before} b={b} label="Before photo" dim style={{ flex: 1, padding: '130px 24px 230px' }} />
          <Pic src={v.after} b={b} label="After photo" style={{ flex: 1, padding: '130px 24px 230px' }} />
        </div>
        <span style={{ ...chip(false), left: M }}>{v.beforeLabel}</span>
        <span style={{ ...chip(true), left: 540 + M }}>{v.afterLabel}</span>
        <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, background: `color-mix(in srgb, ${b.bg} 92%, transparent)`, padding: `${h > 1200 ? 50 : 36}px ${M}px`, textAlign: 'center' }}>
          <div style={{ ...tight, fontSize: fit(v.headline, 30, 60), lineHeight: 1.12 }}>{v.headline}</div>
          {v.note && <div style={{ fontSize: 26, color: b.muted, marginTop: 14 }}>{v.note}</div>}
        </div>
      </div>
    },
  },
  {
    id: 'CN-123', name: 'Price per day', goal: 'Offer', note: 'your real price, billed as shown',
    slots: [text('label', 'Label', 30, 'WHAT IT REALLY COSTS'), text('price', 'Full price (number)', 10, '[price]', true), text('currency', 'Currency', 3, '€', true), text('period', 'Billing period (year or month)', 5, 'year', true), text('compare', 'Everyday comparison', 50, 'Less than a coffee on the way to work'), text('included', 'What it includes', 60, 'Every feature, unlimited projects'), text('cta', 'Button', 22, 'Start today')],
    render: ({ b, v, h }) => {
      const tall = h > 1200, days = /^m/i.test(v.period.trim()) ? 30 : 365, unit = days === 30 ? 'month' : 'year'
      const p = num(v.price), day = `${v.currency} ${Number.isFinite(p) ? perDay(p, days) : '[X.XX]'}`
      return <div style={{ ...fill, padding: `${tall ? 100 : 64}px ${M}px`, justifyContent: 'space-between' }}>
        {v.label && <span style={{ fontSize: 28, fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase', color: b.statInk }}>{v.label}</span>}
        <div style={{ ...col, gap: tall ? 26 : 16 }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 18, flexWrap: 'wrap' }}>
            <span style={{ ...tight, fontSize: tall ? 88 : 72 }}>{v.currency} {v.price}</span>
            <span style={{ fontSize: 40, color: b.muted }}>/ {unit}{tall ? '' : ` ÷ ${days}`}</span>
          </div>
          <span style={{ fontSize: 28, color: b.muted, marginTop: -8 }}>billed {unit}ly</span>
          {tall && <span style={{ fontSize: 56, color: b.muted, fontWeight: 600 }}>÷ {days} days</span>}
          <div style={{ height: 4, background: b.ink, opacity: 0.25, margin: '10px 0' }} />
          <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
            <span style={{ fontSize: 80, fontWeight: 700, color: b.muted }}>=</span>
            <span style={{ ...tight, fontSize: fit(day, 6, tall ? 180 : 150), color: b.statInk, whiteSpace: 'nowrap' }}>{day}</span>
          </div>
          <span style={{ fontSize: 48, fontWeight: 700, marginTop: -6 }}>a day</span>
        </div>
        <div style={{ ...col, gap: 14 }}>
          {v.compare && <div style={{ fontSize: 40, lineHeight: 1.25, fontWeight: 600 }}>{v.compare}</div>}
          {v.included && <div style={{ fontSize: 32, lineHeight: 1.3, color: b.muted }}>{v.included}</div>}
        </div>
        {v.cta && <span style={button(b)}>{v.cta}</span>}
      </div>
    },
  },
  {
    id: 'CN-124', name: 'Reasons why, with the product', goal: 'Product', note: 'every reason true and checkable',
    slots: [text('headline', 'Headline', 50, 'Reasons people switch to our planner', true), pic('photo', 'Product photo'), text('r1', 'Reason 1', 36, 'Lies flat on any desk', true), text('r2', 'Reason 2', 36, 'Paper that takes ink', true), text('r3', 'Reason 3', 36, 'Undated, start any week', true), text('r4', 'Reason 4', 36, 'Fits in a laptop bag'), text('r5', 'Reason 5', 36, 'Refills sold separately'), text('cta', 'Button', 22, 'Order yours')],
    render: ({ b, v, h }) => {
      const tall = h > 1200, items = lines(v, ['r1', 'r2', 'r3', 'r4', 'r5']).slice(0, tall ? 5 : h > 1000 ? 4 : 3)
      const head = /^reasons\b/i.test(v.headline) ? `${items.length} ${v.headline[0].toLowerCase()}${v.headline.slice(1)}` : v.headline
      return <div style={{ ...fill, padding: `${tall ? 72 : 50}px ${M}px`, gap: tall ? 40 : 28 }}>
        <div style={{ ...tight, fontSize: fit(head, 30, tall ? 72 : 64), lineHeight: 1.08 }}>{head}</div>
        <div style={{ flex: 1, minHeight: 0, display: 'flex', gap: 40 }}>
          <Pic src={v.photo} b={b} label="Your product photo" style={{ width: tall ? 440 : 400, flex: 'none', borderRadius: 28 }} />
          <div style={{ ...col, flex: 1, justifyContent: 'space-around' }}>
            {items.map((r, i) => <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
              <span style={{ flex: 'none', width: 56, height: 56, borderRadius: '50%', background: b.accent, color: b.onAccent, display: 'grid', placeItems: 'center', fontSize: 30, fontWeight: 700 }}>{i + 1}</span>
              <span style={{ fontSize: fit(r, 22, 34), fontWeight: 700, lineHeight: 1.2 }}>{r}</span>
            </div>)}
          </div>
        </div>
        {v.cta && <div style={{ background: b.ink, color: b.bg, borderRadius: 20, padding: tall ? '30px 0' : '22px 0', textAlign: 'center', fontSize: 40, fontWeight: 700 }}>{v.cta}</div>}
      </div>
    },
  },
  {
    id: 'CN-125', name: 'Checkerboard', goal: 'Product', note: 'real photos, true claims',
    slots: [text('headline', 'Headline', 36, 'A chair that fits small flats'), pic('img1', 'Picture 1'), pic('img2', 'Picture 2'), text('t1', 'Text cell 1', 40, 'Folds flat behind a door', true), text('t2', 'Text cell 2', 40, 'Opens with one hand', true), text('t3', 'Text cell 3 (when there is no picture 2)', 40, 'Holds its shape for years')],
    render: ({ b, v, h }) => {
      const sq = h > 1000 && h < 1200, top = sq || !v.headline ? 0 : h > 1200 ? 270 : 150
      const cell = (words: string, background: string, color: string, extra?: ReactNode) => <div style={{ ...col, background, color, justifyContent: 'center', alignItems: 'center', textAlign: 'center', padding: 56, boxSizing: 'border-box', gap: 18 }}>
        {extra}<span style={{ ...tight, fontSize: fit(words, 18, 52), lineHeight: 1.12 }}>{words}</span>
      </div>
      return <div style={fill}>
        {top > 0 && <div style={{ height: top, flex: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: `0 ${M}px`, textAlign: 'center' }}><span style={{ ...tight, fontSize: fit(v.headline, 24, h > 1200 ? 64 : 52), lineHeight: 1.1 }}>{v.headline}</span></div>}
        <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1fr 1fr', gridTemplateRows: '1fr 1fr' }}>
          <Pic src={v.img1} b={b} label="Picture 1" />
          {cell(v.t1, b.accent, b.onAccent, sq && v.headline ? <span style={{ fontSize: 28, fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase' }}>{v.headline}</span> : null)}
          {cell(v.t2, b.bubble, b.ink)}
          {v.img2 || !v.t3?.trim() ? <Pic src={v.img2} b={b} label="Picture 2" /> : cell(v.t3, b.ink, b.bg)}
        </div>
      </div>
    },
  },
  {
    id: 'CN-126', name: 'Photo with story captions', goal: 'Attention', note: 'your photo; customer words only if real',
    slots: [pic('photo', 'Photo'), text('l1', 'Line 1', 34, 'I stopped carrying three chargers', true), text('l2', 'Line 2', 34, 'this one does all of them'), text('l3', 'Line 3', 34, '(even the laptop)'), text('sticker', 'Sticker', 18, 'real use'), text('handle', 'Handle', 24, '@yourbrand')],
    render: ({ b, v, h }) => <div style={fill}>
      <Pic src={v.photo} b={b} label="Your photo" style={{ position: 'absolute', inset: 0, padding: '60px 60px 110px' }} />
      {v.sticker && <span style={{ position: 'absolute', left: M, top: h > 1200 ? 160 : 120, background: b.accent, color: b.onAccent, padding: '12px 26px', borderRadius: 14, fontSize: 30, fontWeight: 700, transform: 'rotate(-6deg)' }}>{v.sticker}</span>}
      <div style={{ position: 'absolute', left: 60, right: 60, top: Math.round(h * 0.42), ...col, alignItems: 'center', fontFamily: SYSTEM }}>
        {lines(v, ['l1', 'l2', 'l3']).map((l, i) => <span key={i} style={{ background: '#fff', color: '#000', borderRadius: 10, padding: '14px 22px', fontSize: 44, fontWeight: 600, lineHeight: 1.2, textAlign: 'center', marginTop: i ? -4 : 0 }}>{l}</span>)}
      </div>
      {v.handle && <span style={{ position: 'absolute', left: M, bottom: h > 1200 ? 70 : 44, background: 'rgba(0,0,0,.6)', color: '#fff', borderRadius: 999, padding: '8px 20px', fontSize: 26, fontFamily: SYSTEM }}>{v.handle}</span>}
    </div>,
  },
  {
    id: 'CN-127', name: 'Objection comment, answered', goal: 'Trust', note: 'a real comment, quoted exactly',
    slots: [text('commenter', 'Who commented', 24, 'A follower', true), text('comment', 'The comment', 110, 'Looks nice, but will it last more than a season?', true), text('answer', 'Your answer, *marked*', 70, 'Fair question. *Here’s what’s inside the seam.*', true), text('detail', 'More', 140, 'Double stitching and a replaceable zip, shown below.'), pic('proof', 'Proof picture')],
    render: ({ b, v, h }) => {
      const tall = h > 1200, proof = !!v.proof
      return <div style={{ ...fill, padding: `${tall ? 100 : 56}px ${M}px`, gap: tall ? 60 : 44, justifyContent: proof ? 'flex-start' : 'center' }}>
        <div style={{ background: '#fff', color: DARK, borderRadius: 28, padding: '32px 40px', boxShadow: '0 24px 60px rgba(0,0,0,.28)', transform: 'rotate(-1.5deg)', display: 'flex', gap: 24, fontFamily: SYSTEM, margin: '0 18px' }}>
          <span style={{ flex: 'none', width: 64, height: 64, borderRadius: '50%', background: b.accent, color: b.onAccent, display: 'grid', placeItems: 'center', fontSize: 30, fontWeight: 700 }}>{v.commenter.trim()[0]?.toUpperCase()}</span>
          <div style={{ ...col, gap: 8, minWidth: 0 }}>
            <span style={{ fontSize: 28, fontWeight: 700 }}>{v.commenter}</span>
            <span style={{ fontSize: Math.max(30, fit(v.comment, 60, 36)), lineHeight: 1.3 }}>{v.comment}</span>
            <span style={{ fontSize: 24, color: GREY, fontWeight: 600 }}>Reply</span>
          </div>
        </div>
        <div style={{ ...col, gap: 24 }}>
          <div style={{ ...tight, fontSize: fit(v.answer, 34, 72), lineHeight: 1.14 }}>{underlined(v.answer, b)}</div>
          {v.detail && !(proof && !tall) && <div style={{ fontSize: 36, lineHeight: 1.3, color: b.muted }}>{v.detail}</div>}
        </div>
        {proof && <Pic src={v.proof} b={b} label="" style={{ flex: 1, minHeight: 200, borderRadius: 24 }} />}
      </div>
    },
  },
  {
    id: 'CN-128', name: 'Press quote', goal: 'Trust', note: 'real coverage, exact words, logo only with permission',
    slots: [text('outlet', 'Outlet name', 30, 'Name of the outlet', true), text('quote', 'Their exact words', 140, '[The sentence from the article, word for word.]', true), text('article', 'Article title', 70, 'Title of the article', true), text('date', 'Date', 20, '[date]', true), text('link', 'Where to read it', 40, 'Link in our bio'), pic('logo', 'Outlet logo')],
    render: ({ b, v, h }) => {
      const tall = h > 1200
      return <div style={{ ...fill, padding: `${tall ? 110 : 64}px ${M}px`, justifyContent: 'space-between' }}>
        <div style={{ ...col, alignItems: 'center', gap: 18 }}>
          {v.logo ? <img src={v.logo} alt="" style={{ height: 70, maxWidth: 500, objectFit: 'contain' }} /> : <span style={{ fontSize: 36, fontWeight: 700, letterSpacing: '.16em', textTransform: 'uppercase', textAlign: 'center' }}>{v.outlet}</span>}
          <span style={{ width: 160, height: 2, background: b.ink }} />
        </div>
        <div>
          <div style={{ fontFamily: SERIF, fontSize: tall ? 220 : 180, lineHeight: 0.6, height: tall ? 110 : 90, color: b.statInk }}>“</div>
          <div style={{ fontFamily: SERIF, fontSize: fit(v.quote, 70, tall ? 66 : 58), lineHeight: 1.28 }}>{v.quote}</div>
        </div>
        <div style={{ ...col, gap: 10 }}>
          <span style={{ fontSize: 28, fontStyle: 'italic', lineHeight: 1.3 }}>{v.article}</span>
          <span style={{ fontSize: 26, color: b.muted }}>{v.outlet}{v.date ? ` · ${v.date}` : ''}</span>
          {v.link && <span style={{ fontSize: 26, fontWeight: 700, marginTop: 10 }}>{v.link}</span>}
        </div>
      </div>
    },
  },
  {
    id: 'CN-129', name: 'Low-star review, answered', goal: 'Trust', note: 'a real public review, verbatim, and a real change',
    slots: [text('stars', 'Stars given (1-5)', 1, '2', true), text('review', 'The review, verbatim', 150, '[The review, word for word.]', true), text('reviewer', 'Reviewer', 30, 'First name, initial', true), text('where', 'Where it was left', 24, 'Review on our shop', true), text('answer', 'Your answer', 120, 'You were right: the sizing ran small.', true), text('changed', 'What changed', 70, 'We re-cut the pattern and the size guide now says so.')],
    render: ({ b, v, h }) => {
      const tall = h > 1200
      return <div style={{ ...fill, padding: `${tall ? 100 : 50}px ${M}px`, justifyContent: 'center', gap: tall ? 70 : h > 1000 ? 50 : 34 }}>
        <div style={{ background: '#fff', color: DARK, border: `2px solid ${DARK}`, borderRadius: 24, padding: '36px 44px', ...col, gap: 22, fontFamily: SYSTEM }}>
          <Stars n={clamp(parseInt(v.stars) || 0, 0, 5)} size={44} color={DARK} />
          <span style={{ fontSize: Math.max(30, fit(v.review, 70, 42)), lineHeight: 1.3 }}>“{v.review}”</span>
          <span style={{ fontSize: 26, color: GREY }}>{v.reviewer} · {v.where}</span>
        </div>
        <div style={{ ...col, gap: 18 }}>
          <span style={{ fontSize: 28, fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase', color: b.statInk }}>Our answer</span>
          <div style={{ borderLeft: `6px solid ${b.accent}`, paddingLeft: 30, fontSize: fit(v.answer, 40, tall ? 64 : 58), fontWeight: 700, lineHeight: 1.15 }}>{v.answer}</div>
        </div>
        {v.changed && <div style={{ fontSize: 32, lineHeight: 1.3, color: b.muted }}>{v.changed}</div>}
      </div>
    },
  },
  {
    id: 'CN-130', name: 'Order summary', goal: 'Offer', note: 'real prices, sums that add up',
    slots: [text('title', 'Title', 24, 'Your order', true), text('i1', 'Item 1', 30, 'Starter kit', true), text('p1', 'Price 1', 10, '€ [price]', true), text('i2', 'Item 2', 30, 'Refill pack'), text('p2', 'Price 2', 10, '€ [price]'), text('i3', 'Item 3', 30, 'Shipping'), text('p3', 'Price 3', 10, 'Free'),
      text('discount', 'Discount', 24, 'First-order discount'), text('dp', 'Discount amount', 10, '€ [amount]'), text('total', 'Total', 10, '€ [price]', true), text('button', 'Button', 22, 'Complete order', true), text('terms', 'Terms', 70, 'Valid until [date].'), pic('thumb', 'Product picture')],
    render: ({ b, v, h }) => {
      const tall = h > 1200, small = h < 1000
      const items = [1, 2, 3].map(n => [v[`i${n}`], v[`p${n}`]]).filter(([i]) => i?.trim())
      const val = (p: string) => /^\s*free\s*$/i.test(p) ? 0 : num(p)
      const sums = [...items.map(([, p]) => val(p)), num(v.dp), num(v.total)]
      const wrong = v.discount && v.dp ? sums.every(Number.isFinite) && Math.abs(sums.slice(0, -2).reduce((a, x) => a + x, 0) - sums[sums.length - 2] - sums[sums.length - 1]) > 0.005
        : [...sums.slice(0, -2), sums[sums.length - 1]].every(Number.isFinite) && Math.abs(sums.slice(0, -2).reduce((a, x) => a + x, 0) - sums[sums.length - 1]) > 0.005
      const row: CSSProperties = { display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 24, fontSize: 34, fontVariantNumeric: 'tabular-nums' }
      return <div style={{ ...fill, padding: `${tall ? 110 : small ? 30 : 56}px ${M}px` }}>
        <div style={{ flex: 1, background: '#fff', color: DARK, borderRadius: 28, padding: `${small ? 36 : 50}px 50px`, ...col, justifyContent: 'space-between', fontFamily: SYSTEM, boxShadow: '0 30px 80px rgba(0,0,0,.25)' }}>
          <span style={{ fontSize: 40, fontWeight: 700 }}>{v.title}</span>
          <div style={{ ...col, gap: tall ? 34 : small ? 14 : 22 }}>
            {items.map(([i, p], n) => <div key={n} style={row}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 24 }}>{n === 0 && v.thumb && <img src={v.thumb} alt="" style={{ width: small ? 90 : 120, height: small ? 90 : 120, objectFit: 'cover', borderRadius: 16 }} />}{i}</span>
              <span style={{ whiteSpace: 'nowrap' }}>{p}</span>
            </div>)}
            {v.discount && <div style={{ ...row, background: b.accent, color: b.onAccent, borderRadius: 14, padding: '12px 20px', margin: '0 -20px', fontWeight: 600 }}>
              <span>{v.discount}</span><span style={{ whiteSpace: 'nowrap' }}>{/^[−-]/.test(v.dp.trim()) ? v.dp : `− ${v.dp}`}</span>
            </div>}
          </div>
          <div style={{ ...row, borderTop: '3px solid #e4e4e7', paddingTop: small ? 16 : 26 }}>
            <span style={{ fontSize: 40, fontWeight: 700 }}>Total</span><span style={{ fontSize: 64, fontWeight: 800, whiteSpace: 'nowrap' }}>{v.total}</span>
          </div>
          {wrong && <span style={{ fontSize: 26, color: '#c62828', fontWeight: 700 }}>Check the sums: the lines don’t add up to the total.</span>}
          <div style={{ background: b.accent, color: b.onAccent, borderRadius: 18, padding: small ? '22px 0' : '30px 0', textAlign: 'center', fontSize: 36, fontWeight: 700 }}>{v.button}</div>
          {v.terms && <span style={{ fontSize: 24, color: GREY, textAlign: 'center' }}>{v.terms}</span>}
        </div>
      </div>
    },
  },
  {
    id: 'CN-131', name: 'Annotated screenshot', goal: 'Product', note: 'your real screenshot, client data blurred',
    slots: [text('headline', 'Headline', 44, 'The button our clients use most', true), pic('screen', 'Screenshot'), text('note', 'Scribbled note', 40, 'one tap and the invoice is sent', true), text('x', 'Circle position across (0-100)', 3, '72', true), text('y', 'Circle position down (0-100)', 3, '40', true), text('size', 'Circle size S, M or L', 1, 'M')],
    render: ({ b, v, h }) => {
      const tall = h > 1200, top = tall ? 300 : h > 1000 ? 230 : 190, SW = W - 2 * M, SH = h - top - (tall ? 90 : 44)
      const r = { S: 90, L: 200 }[v.size?.trim().toUpperCase() as 'S' | 'L'] ?? 140, rx = r * 1.3, ry = r * 0.72
      const cx = clamp(+v.x || 50, 0, 100) / 100 * SW, cy = clamp(+v.y || 50, 0, 100) / 100 * SH
      const NW = 400, NH = Math.ceil(v.note.length / 16) * 52 + 36, above = cy > SH / 2
      const nx = clamp(cx - NW / 2 + (cx > SW / 2 ? -150 : 150), 16, SW - NW - 16)
      const ny = clamp(above ? cy - ry - 70 - NH : cy + ry + 70, 16, SH - NH - 16)
      const sx = nx + NW / 2, sy = above ? ny + NH : ny
      const dx = sx - cx, dy = sy - cy, k = 1.12 / Math.sqrt((dx / rx) ** 2 + (dy / ry) ** 2 || 1), ex = cx + dx * k, ey = cy + dy * k
      const ang = Math.atan2(ey - sy, ex - sx), head = (a: number) => `M${ex} ${ey} L${ex - 34 * Math.cos(ang + a)} ${ey - 34 * Math.sin(ang + a)}`
      const mx = (sx + ex) / 2 - (ey - sy) * 0.2, my = (sy + ey) / 2 + (ex - sx) * 0.2
      return <div style={fill}>
        <div style={{ ...tight, position: 'absolute', left: M, right: M, top: tall ? 80 : 50, fontSize: fit(v.headline, 24, 64), lineHeight: 1.1 }}>{v.headline}</div>
        <div style={{ position: 'absolute', left: M, top, width: SW, height: SH, borderRadius: 24, border: `2px solid ${b.muted}`, background: '#fff', overflow: 'hidden', boxSizing: 'border-box' }}>
          {v.screen ? <img src={v.screen} alt="" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
            : <div style={{ position: 'absolute', inset: 0, fontFamily: SYSTEM, color: DARK }}>
              {/* No screenshot yet: a plain app window that says what goes there, with a button where the circle points. */}
              <div style={{ height: 64, background: '#eef0f3', display: 'flex', alignItems: 'center', gap: 12, padding: '0 26px' }}>{['#ff6159', '#ffbd2e', '#28c941'].map(c => <span key={c} style={{ width: 18, height: 18, borderRadius: '50%', background: c }} />)}<span style={{ marginLeft: 20, background: '#fff', borderRadius: 999, padding: '4px 22px', fontSize: 24, color: GREY }}>your-app</span></div>
              <div style={{ padding: '40px 44px', ...col, gap: 12 }}><span style={{ fontSize: 44, fontWeight: 700 }}>Your screenshot</span><span style={{ fontSize: 28, color: GREY }}>Add it to the screen slot. Blur client data.</span></div>
              <span style={{ position: 'absolute', left: `${clamp(+v.x || 50, 0, 100)}%`, top: `${clamp(+v.y || 50, 0, 100)}%`, transform: 'translate(-50%,-50%)', background: b.accent, color: b.onAccent, borderRadius: 14, padding: '16px 34px', fontSize: 30, fontWeight: 700, whiteSpace: 'nowrap' }}>Send</span>
            </div>}
          {/* A dark edge under the accent stroke, so the mark reads on a white screenshot as well as a dark one. */}
          <svg width={SW} height={SH} style={{ position: 'absolute', inset: 0, overflow: 'visible' }} fill="none" strokeLinecap="round" strokeLinejoin="round">
            {[[DARK, 14], [b.accent, 8]].map(([stroke, w]) => <g key={stroke} stroke={String(stroke)} strokeWidth={w}>
              <path d={scribble(cx, cy, rx, ry)} /><path d={`M${sx} ${sy} Q${mx} ${my} ${ex} ${ey}`} /><path d={`${head(0.5)} ${head(-0.5)}`} />
            </g>)}
          </svg>
          <div style={{ position: 'absolute', left: nx, top: ny, width: NW, boxSizing: 'border-box', background: '#fffbe8', color: DARK, borderRadius: 10, padding: '14px 24px', fontFamily: HAND, fontSize: 40, lineHeight: 1.25, transform: 'rotate(-3deg)', boxShadow: '0 10px 30px rgba(0,0,0,.22)' }}>{v.note}</div>
        </div>
      </div>
    },
  },
  {
    id: 'CN-132', name: 'Search suggestions', goal: 'Attention', note: 'real searches, or say it is an illustration',
    slots: [text('typed', 'What they type', 30, 'why do my plants keep', true), text('s1', 'Suggestion 1', 40, 'why do my plants keep dying', true), text('s2', 'Suggestion 2', 40, 'why do my plants keep drooping'), text('punch', 'Highlighted suggestion', 40, 'why do my plants keep dying indoors', true), text('headline', 'Headline', 60, 'Usually it’s the light, not you.', true)],
    render: ({ b, v, h }) => {
      const tall = h > 1200, rowH = h < 1000 ? 84 : 96
      const done = (s: string) => s.toLowerCase().startsWith(v.typed.toLowerCase()) ? <>{s.slice(0, v.typed.length)}<b>{s.slice(v.typed.length)}</b></> : s
      return <div style={{ ...fill, padding: `${tall ? 200 : h < 1000 ? 50 : 90}px ${M}px ${tall ? 110 : 60}px`, justifyContent: 'space-between' }}>
        <div style={{ background: '#fff', color: DARK, borderRadius: 40, boxShadow: '0 30px 80px rgba(0,0,0,.28)', fontFamily: SYSTEM, paddingBottom: 14, overflow: 'hidden' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 24, height: 110, padding: '0 40px', borderBottom: '2px solid #ececef', fontSize: 40 }}>
            <Lens size={40} color={GREY} /><span style={{ whiteSpace: 'nowrap', overflow: 'hidden' }}>{v.typed}</span><span style={{ width: 3, height: 48, background: DARK, marginLeft: -16 }} />
          </div>
          {[v.s1, v.s2, v.punch].filter(s => s?.trim()).map((s, i, all) => { const on = i === all.length - 1; return <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 24, height: rowH, padding: '0 26px', margin: '6px 14px 0', borderRadius: 18, fontSize: fit(s, 34, 34), background: on ? b.accent : 'transparent', color: on ? b.onAccent : DARK, fontWeight: 400 }}>
            <Lens size={28} color={on ? b.onAccent : GREY} /><span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{done(s)}</span>
          </div> })}
        </div>
        <div style={{ ...tight, fontSize: fit(v.headline, 30, tall ? 72 : 64), lineHeight: 1.1 }}>{v.headline}</div>
      </div>
    },
  },
  {
    id: 'CN-133', name: 'Incoming call', goal: 'Attention', note: 'the caller is you, neutral design',
    slots: [text('caller', 'Who is calling', 24, 'Your accountant', true), text('status', 'Status line', 30, 'calling about your tax return'), text('headline', 'Headline', 60, 'Better we call now than the tax office later.', true), text('decline', 'Left button', 14, 'Later'), text('accept', 'Right button', 14, 'Answer'), pic('avatar', 'Picture')],
    render: ({ b, v, h }) => {
      const tall = h > 1200, PW = tall ? 600 : 480, PH = tall ? h - 330 : h - 90
      const key = (on: boolean, label: string) => <div style={{ ...col, alignItems: 'center', gap: 16 }}>
        <span style={{ width: 128, height: 128, borderRadius: '50%', background: on ? b.accent : '#4a505e', display: 'grid', placeItems: 'center' }}>
          <svg width="56" height="56" viewBox="0 0 24 24" style={{ transform: on ? 'none' : 'rotate(135deg)' }}><path d={HANDSET} fill={on ? b.onAccent : '#fff'} /></svg>
        </span>
        <span style={{ fontSize: 26 }}>{label}</span>
      </div>
      const phone = <div style={{ width: PW, height: PH, flex: 'none', boxSizing: 'border-box', borderRadius: 64, border: '10px solid #2a2e38', background: 'linear-gradient(180deg,#2b3244,#0d1017)', color: '#fff', fontFamily: SYSTEM, ...col, alignItems: 'center', justifyContent: 'space-between', padding: '64px 36px 50px', textAlign: 'center' }}>
        <div style={{ ...col, gap: 12 }}><span style={{ fontSize: fit(v.caller, 16, 52), fontWeight: 600 }}>{v.caller}</span>{v.status && <span style={{ fontSize: 28, color: '#c9cdd6', lineHeight: 1.25 }}>{v.status}</span>}</div>
        <span style={{ width: 190, height: 190, borderRadius: '50%', overflow: 'hidden', background: b.accent, color: b.onAccent, display: 'grid', placeItems: 'center', fontSize: 90, fontWeight: 700 }}>
          {v.avatar ? <img src={v.avatar} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : v.caller.trim()[0]?.toUpperCase()}
        </span>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignSelf: 'stretch', padding: '0 20px' }}>{key(false, v.decline || 'Decline')}{key(true, v.accept || 'Accept')}</div>
      </div>
      return tall
        ? <div style={{ ...fill, alignItems: 'center', padding: `80px ${M}px 60px`, gap: 50 }}>
          <div style={{ ...tight, fontSize: fit(v.headline, 30, 60), lineHeight: 1.1, textAlign: 'center' }}>{v.headline}</div>{phone}
        </div>
        : <div style={{ ...fill, flexDirection: 'row', alignItems: 'center', padding: `0 ${M}px`, gap: 50 }}>
          <div style={{ ...tight, flex: 1, fontSize: fit(v.headline, 24, 72), lineHeight: 1.1 }}>{v.headline}</div>{phone}
        </div>
    },
  },
  {
    id: 'CN-134', name: 'Bar chart', goal: 'Trust', note: 'real data, named source',
    slots: [text('title', 'Title', 50, 'Average wait for a first reply', true), text('unit', 'Unit', 10, 'hours'), text('l1', 'Label 1', 20, 'Email', true), text('v1', 'Value 1 (number)', 8, '[number]', true), text('l2', 'Label 2', 20, 'Phone', true), text('v2', 'Value 2 (number)', 8, '[number]', true), text('l3', 'Label 3', 20, 'Our live chat'), text('v3', 'Value 3 (number)', 8, '[number]'), text('l4', 'Label 4', 20, ''), text('v4', 'Value 4 (number)', 8, ''), text('highlight', 'Which bar (1-4)', 1, '3', true), text('source', 'Source', 80, 'Source: [who measured it, when]', true)],
    render: ({ b, v, h }) => {
      const tall = h > 1200, barH = tall ? 100 : h > 1000 ? 80 : 66, TRACK = 600
      const val = (s: string) => /^\s*\d+([.,]\d+)?\s*$/.test(s ?? '') ? Number(s.trim().replace(',', '.')) : NaN
      const rows = [1, 2, 3, 4].map(n => ({ n, l: v[`l${n}`], raw: v[`v${n}`] ?? '', x: val(v[`v${n}`]) })).filter(r => r.l?.trim())
      const real = rows.every(r => Number.isFinite(r.x)), top = Math.max(...rows.map(r => r.x), 0) || 1
      const DEMO = [0.85, 0.6, 0.3, 0.45]
      return <div style={{ ...fill, padding: `${tall ? 100 : 60}px ${M}px ${tall ? 80 : 50}px`, justifyContent: 'space-between' }}>
        <div style={{ ...tight, fontSize: fit(v.title, 26, 64), lineHeight: 1.1 }}>{v.title}</div>
        <div style={{ ...col, gap: tall ? 44 : h > 1000 ? 30 : 20 }}>
          {rows.map((r, i) => { const on = +v.highlight === r.n, c = on ? b.statInk : soft(b, 25), len = Math.max(real ? r.x / top : DEMO[i], 0.02) * TRACK; return <div key={r.n}>
            <div style={{ fontSize: 32, fontWeight: on ? 700 : 500, marginBottom: 10 }}>{r.l}</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
              <span style={{ width: len, height: barH, borderRadius: 12, boxSizing: 'border-box', background: real ? c : `color-mix(in srgb, ${c} 45%, transparent)`, border: real ? 'none' : `4px dashed ${c}` }} />
              <span style={{ fontSize: 40, fontWeight: 700, whiteSpace: 'nowrap' }}>{r.raw}{v.unit ? ` ${v.unit}` : ''}</span>
            </div>
          </div> })}
        </div>
        <span style={{ fontSize: 24, color: b.muted }}>{v.source}</span>
      </div>
    },
  },
  {
    id: 'CN-135', name: 'Rating summary', goal: 'Trust', note: 'figures copied from the platform, dated',
    slots: [text('rating', 'Average rating', 3, '—', true), text('count', 'Number of reviews', 8, '[number]', true), text('platform', 'Where', 24, 'our shop page', true), text('n5', '5-star reviews', 7, '—'), text('n4', '4-star reviews', 7, '—'), text('n3', '3-star reviews', 7, '—'), text('n2', '2-star reviews', 7, '—'), text('n1', '1-star reviews', 7, '—'), text('quote', 'One short review', 90, '[A real review, word for word.]'), text('asof', 'As of', 20, 'As of [date]', true)],
    render: ({ b, v, h }) => {
      const tall = h > 1200, rating = num(v.rating), counts = [5, 4, 3, 2, 1].map(s => ({ s, raw: v[`n${s}`] ?? '', x: num((v[`n${s}`] ?? '').replace(/[,.](?=\d{3}\b)/g, '')) }))
      const shown = counts.some(c => c.raw.trim()), real = counts.every(c => Number.isFinite(c.x)), total = counts.reduce((a, c) => a + (c.x || 0), 0) || 1
      const DEMO = [0.8, 0.5, 0.3, 0.2, 0.1]
      return <div style={{ ...fill, padding: `${tall ? 100 : 56}px ${M}px ${tall ? 80 : 44}px`, justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 44 }}>
          <span style={{ ...tight, fontSize: tall ? 200 : 170, lineHeight: 0.9 }}>{v.rating}</span>
          <div style={{ ...col, gap: 16 }}>
            <Stars n={Number.isFinite(rating) ? rating : 0} size={56} color={b.statInk} />
            <span style={{ fontSize: 30, lineHeight: 1.3 }}>from {v.count} reviews on {v.platform}</span>
          </div>
        </div>
        {shown && <div style={{ ...col, gap: tall ? 22 : h > 1000 ? 16 : 10 }}>
          {counts.map((c, i) => { const color = c.s === 5 ? b.statInk : soft(b, 25), w = (real ? c.x / total : DEMO[i]) * 640; return <div key={c.s} style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
            <span style={{ width: 70, fontSize: 28, fontWeight: 600 }}>{c.s} ★</span>
            <span style={{ width: 640, height: tall ? 44 : 36, borderRadius: 10, background: soft(b, 8), position: 'relative' }}>
              <span style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: Math.max(w, 6), borderRadius: 10, boxSizing: 'border-box', background: real ? color : `color-mix(in srgb, ${color} 45%, transparent)`, border: real ? 'none' : `3px dashed ${color}` }} />
            </span>
            <span style={{ fontSize: 28, color: b.muted }}>{real ? `${Math.round(c.x / total * 100)}%` : '[%]'}</span>
          </div> })}
        </div>}
        {tall && v.quote && <div style={{ fontSize: 36, fontStyle: 'italic', lineHeight: 1.3 }}>“{v.quote}”</div>}
        <span style={{ fontSize: 24, color: b.muted }}>{v.asof}</span>
      </div>
    },
  },
  {
    id: 'CN-136', name: 'News lower third', goal: 'Attention', note: 'your own news, no real broadcaster',
    slots: [pic('photo', 'Photo'), text('tag', 'Tag', 12, 'UPDATE', true), text('channel', 'Channel (your brand)', 20, 'Your brand', true), text('headline', 'Headline', 70, 'Our second workshop opens downtown', true), text('ticker', 'Ticker', 80, 'Doors open [date] · Free coffee on day one')],
    render: ({ b, v, h }) => {
      const tall = h > 1200, bottom = tall ? 110 : h > 1000 ? 80 : 40
      return <div style={fill}>
        <Pic src={v.photo} b={b} label="Your photo" style={{ position: 'absolute', inset: 0, paddingTop: tall ? 200 : 130, paddingBottom: tall ? 400 : 300 }} />
        <span style={{ position: 'absolute', left: M, top: tall ? 100 : 50, background: b.accent, color: b.onAccent, padding: '10px 24px', fontSize: 30, fontWeight: 800, letterSpacing: '.08em', textTransform: 'uppercase' }}>{v.tag}</span>
        <span style={{ position: 'absolute', right: M, top: tall ? 100 : 50, background: '#fff', color: DARK, padding: '10px 20px', fontSize: 26, fontWeight: 700 }}>{v.channel}</span>
        <div style={{ position: 'absolute', left: 0, right: 0, bottom, ...col }}>
          <div style={{ background: '#fff', color: DARK, borderLeft: `14px solid ${b.accent}`, margin: `0 ${M - 20}px`, padding: '26px 36px', fontSize: fit(v.headline, 34, 50), fontWeight: 800, lineHeight: 1.12, textTransform: 'uppercase' }}>{v.headline}</div>
          {v.ticker && <div style={{ background: DARK, color: '#fff', margin: `0 ${M - 20}px`, padding: '14px 36px', fontSize: 28, whiteSpace: 'nowrap', overflow: 'hidden' }}>{v.ticker}</div>}
        </div>
      </div>
    },
  },
  {
    id: 'CN-137', name: 'Billboard', goal: 'Attention', note: 'an illustration, not a real campaign',
    slots: [text('headline', 'On the billboard', 60, 'Your website is open on Sundays. Are you?', true), text('brand', 'Brand line', 24, 'yourbrand.com', true), text('caption', 'Line under', 70, 'If we had a billboard, this is what it would say.'), pic('sky', 'Background photo')],
    render: ({ b, v, h }) => {
      const ground = Math.round(h * 0.68), pTop = Math.round(h * 0.12), pH = ground - pTop - Math.round(h * 0.11)
      return <div style={fill}>
        <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: ground, background: 'linear-gradient(180deg,#7fb6e6,#d6ebfa)' }}>
          {v.sky && <img src={v.sky} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />}
        </div>
        {[260, 820].map(x => <span key={x} style={{ position: 'absolute', left: x - 14, top: pTop + pH, width: 28, height: ground - pTop - pH + 50, background: '#3a3f4b' }} />)}
        {[300, 780].map(x => <span key={x} style={{ position: 'absolute', left: x - 30, top: pTop - 34, width: 60, height: 22, borderRadius: '6px 6px 0 0', background: '#3a3f4b' }} />)}
        <div style={{ position: 'absolute', left: 90, top: pTop, width: 900, height: pH, boxSizing: 'border-box', border: '10px solid #3a3f4b', background: b.accent, color: b.onAccent, padding: '30px 50px', ...col, justifyContent: 'center' }}>
          <span style={{ ...tight, fontSize: fit(v.headline, 26, h > 1200 ? 84 : 72), lineHeight: 1.08 }}>{v.headline}</span>
          <span style={{ position: 'absolute', right: 30, bottom: 18, fontSize: 28, fontWeight: 700 }}>{v.brand}</span>
        </div>
        <div style={{ position: 'absolute', left: 0, right: 0, top: ground, bottom: 0, background: b.bg, borderTop: `8px solid ${soft(b, 25)}`, display: 'flex', alignItems: 'center', padding: `0 ${M}px` }}>
          {v.caption && <span style={{ fontSize: fit(v.caption, 50, 40), lineHeight: 1.3, color: b.muted, marginTop: 30 }}>{v.caption}</span>}
        </div>
      </div>
    },
  },
  {
    id: 'CN-138', name: 'Don’t buy this if…', goal: 'Attention', note: 'disqualifiers you really mean',
    slots: [text('headline', 'Headline', 40, 'Don’t hire us if…', true), text('n1', 'Reason 1', 50, 'you want the cheapest quote in town', true), text('n2', 'Reason 2', 50, 'you’d rather not hear what’s wrong with your site'), text('n3', 'Reason 3', 50, 'you need it live by tomorrow'), text('but', 'The turn', 70, 'But if you want a site that brings calls, let’s talk.', true), text('cta', 'Line', 22, 'Book a call')],
    render: ({ b, v, h }) => {
      const tall = h > 1200, m = /^(.*?)(\s+if\b.*)$/i.exec(v.headline)
      return <div style={{ ...fill, padding: `${tall ? 100 : 56}px ${M}px ${tall ? 90 : 50}px`, justifyContent: 'space-between' }}>
        <div style={{ ...tight, fontSize: fit(v.headline, 18, tall ? 96 : 84) }}>{m ? <><span style={{ color: b.statInk }}>{m[1]}</span>{m[2]}</> : v.headline}</div>
        <div style={{ ...col, gap: tall ? 40 : h > 1000 ? 26 : 18 }}>
          {lines(v, ['n1', 'n2', 'n3']).map((n, i) => <div key={i} style={{ display: 'flex', gap: 26, alignItems: 'baseline' }}>
            <span style={{ fontSize: 44, fontWeight: 700, color: b.muted, flex: 'none' }}>✕</span><span style={{ fontSize: 38, lineHeight: 1.25 }}>{n}</span>
          </div>)}
        </div>
        <div style={{ borderTop: `3px solid ${soft(b, 25)}`, paddingTop: tall ? 44 : 28, display: 'flex', gap: 26, alignItems: 'baseline' }}>
          <span style={{ fontSize: 48, fontWeight: 800, color: b.statInk, flex: 'none' }}>✓</span>
          <span style={{ fontSize: fit(v.but, 50, 44), fontWeight: 700, lineHeight: 1.22 }}>{v.but}</span>
        </div>
        {v.cta && <span style={{ fontSize: 30, fontWeight: 700, color: b.muted }}>{v.cta} →</span>}
      </div>
    },
  },
  {
    id: 'CN-139', name: 'Comic strip', goal: 'Attention', note: 'your own pictures, no real people drawn',
    slots: [text('title', 'Title', 30, 'Monday at the studio'), text('c1', 'Caption 1', 24, '9:00'), text('c2', 'Caption 2', 24, '9:05'), text('c3', 'Caption 3', 24, '9:06'), text('b1', 'Bubble 1', 60, 'Where’s the final version of the logo?', true), text('b2', 'Bubble 2', 60, 'Check final_final_v3… or v4?', true), text('b3', 'Bubble 3', 60, 'Or open the project page. It’s the only one there.', true), pic('img1', 'Panel picture 1'), pic('img2', 'Panel picture 2'), pic('img3', 'Panel picture 3')],
    render: ({ b, v, h }) => {
      const stacked = h > 1200, G = 24
      const panel = (i: number, w: number, hh: number) => { const last = i === 3, src = v[`img${i}`], cap = v[`c${i}`]; return <div key={i} style={{ position: 'relative', width: w, height: hh, boxSizing: 'border-box', border: `6px solid ${last ? b.accent : b.ink}`, background: src ? '#000' : b.bubble, overflow: 'hidden' }}>
        {src && <img src={src} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />}
        <span style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(rgba(0,0,0,.15) 22%, transparent 25%)', backgroundSize: '14px 14px' }} />
        {cap && <span style={{ position: 'absolute', left: 0, top: 0, background: last ? b.accent : '#fff3a8', color: last ? b.onAccent : DARK, borderRight: `3px solid ${DARK}`, borderBottom: `3px solid ${DARK}`, padding: '6px 16px', fontSize: 26, fontWeight: 800, textTransform: 'uppercase' }}>{cap}</span>}
        <div style={{ position: 'absolute', ...(stacked ? { right: 36, top: 70, width: Math.min(620, w - 120) } : { left: 22, right: 22, top: 76 }), background: '#fff', color: DARK, border: `4px solid ${DARK}`, borderRadius: 40, padding: '20px 28px', fontSize: fit(v[`b${i}`], 34, stacked ? 36 : 32), lineHeight: 1.22, fontWeight: 600, boxSizing: 'border-box' }}>
          {v[`b${i}`]}
          <svg width="44" height="50" style={{ position: 'absolute', left: 50, top: '100%', marginTop: -4, overflow: 'visible' }}><path d="M0 0 L40 0 L8 46 Z" fill="#fff" /><path d="M0 0 L8 46 L40 0" fill="none" stroke={DARK} strokeWidth="4" strokeLinejoin="round" /></svg>
        </div>
      </div> }
      if (stacked) { const titleH = v.title ? 110 : 0, ph = (h - 80 - titleH - 2 * G) / 3; return <div style={{ ...fill, alignItems: 'center', padding: '40px 0', gap: G }}>
        {v.title && <div style={{ height: titleH - G, display: 'flex', alignItems: 'center', fontSize: 44, fontWeight: 800, letterSpacing: '.06em', textTransform: 'uppercase' }}>{v.title}</div>}
        {[1, 2, 3].map(i => panel(i, W - 2 * M, ph))}
      </div> }
      const cw = (W - 3 * G) / 2, ch = (h - 3 * G) / 2
      return <div style={{ ...fill, display: 'grid', gridTemplateColumns: `${cw}px ${cw}px`, gridTemplateRows: `${ch}px ${ch}px`, gap: G, padding: G }}>
        <div style={{ boxSizing: 'border-box', border: `6px solid ${b.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 36, textAlign: 'center' }}>
          <span style={{ ...tight, fontSize: fit(v.title || b.name, 14, 72), textTransform: 'uppercase', lineHeight: 1.05 }}>{v.title || b.name}</span>
        </div>
        {[1, 2, 3].map(i => panel(i, cw, ch))}
      </div>
    },
  },
  {
    id: 'CN-140', name: 'Article excerpt', goal: 'Teach', note: 'your own published article, exact opening',
    slots: [text('site', 'Site name', 24, 'Your studio journal', true), text('tag', 'Category', 16, 'GUIDE'), text('title', 'Article title', 80, 'How to write a quote a client can sign the same day', true), text('byline', 'Author', 30, 'By Alex Morgan', true), text('date', 'Date', 16, '[date]'), text('lead', 'First lines', 260, 'Most quotes die in the inbox. Not because of the price, but because the client has to print, sign, scan and send them back. Every step is a reason to put it off until tomorrow, and tomorrow the competitor who made it easy has already started the work.', true), pic('hero', 'Article picture'), text('button', 'Button', 26, 'Read the full article')],
    render: ({ b, v, h }) => {
      const tall = h > 1200, small = h < 1000
      return <div style={{ ...fill, padding: small ? '24px 40px' : 40 }}>
        <div style={{ flex: 1, minHeight: 0, background: '#fbfaf6', color: DARK, borderRadius: 24, padding: `${small ? 36 : 52}px 56px`, ...col, gap: small ? 16 : 22, boxShadow: '0 30px 80px rgba(0,0,0,.25)' }}>
          <div style={{ fontSize: 28, fontWeight: 700, paddingBottom: 14, borderBottom: '1px solid #d4d2cc', fontFamily: SYSTEM }}>{v.site}</div>
          {v.tag && <span style={{ alignSelf: 'flex-start', background: b.accent, color: b.onAccent, borderRadius: 8, padding: '6px 16px', fontSize: 24, fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase', fontFamily: SYSTEM }}>{v.tag}</span>}
          <div style={{ fontFamily: SERIF, fontSize: fit(v.title, 50, small ? 54 : 64), fontWeight: 700, lineHeight: 1.12 }}>{v.title}</div>
          <div style={{ fontSize: 26, color: GREY, fontFamily: SYSTEM }}>{v.byline}{v.date ? ` · ${v.date}` : ''}</div>
          {tall && v.hero && <img src={v.hero} alt="" style={{ width: '100%', height: 400, objectFit: 'cover', borderRadius: 14, flex: 'none' }} />}
          {/* The lead's own box: its last two lines fade, however many lines fit. */}
          <div style={{ flex: '0 1 auto', minHeight: 0, overflow: 'hidden', fontFamily: SERIF, fontSize: tall ? 38 : 34, lineHeight: 1.5, WebkitMaskImage: 'linear-gradient(to bottom, #000 calc(100% - 3em), transparent)', maskImage: 'linear-gradient(to bottom, #000 calc(100% - 3em), transparent)' }}>{v.lead}</div>
          <span style={{ flex: 1 }} />
          {v.button && <span style={{ ...button(b), padding: '20px 40px', fontSize: 32, fontFamily: SYSTEM }}>{v.button}</span>}
        </div>
      </div>
    },
  },
  {
    id: 'CN-141', name: 'Laurel award', goal: 'Trust', note: 'a real award; their logo only with permission',
    slots: [text('headline', 'Headline', 40, 'Thank you to everyone who voted'), text('award', 'Award name', 30, 'Best new local business', true), text('year', 'Year', 4, '20XX', true), text('by', 'Given by', 40, 'Name of the awarding body', true), text('line', 'Line', 70, 'We’ll keep earning it.'), pic('logo', 'Awarding body’s logo')],
    render: ({ b, v, h }) => {
      const tall = h > 1200, size = tall ? 760 : h > 1000 ? 680 : 620, R = 250
      // Leaves sit on and outside the stem, so the middle stays clear for the words.
      const leaves = Array.from({ length: 11 }, (_, i) => { const a = (100 + i * 13.5) * Math.PI / 180, out = i % 2 ? 30 : 6; return { x: (R + out) * Math.cos(a), y: (R + out) * Math.sin(a), deg: (a * 180 / Math.PI) + 90 + (i % 2 ? 30 : -30) } })
      const branch = <g>
        <path d={`M${R * Math.cos(1.745)} ${R * Math.sin(1.745)} A${R} ${R} 0 0 1 ${R * Math.cos(4.1)} ${R * Math.sin(4.1)}`} fill="none" stroke={b.ink} strokeWidth="6" />
        {leaves.map((l, i) => <ellipse key={i} cx={l.x} cy={l.y} rx="38" ry="15" transform={`rotate(${l.deg} ${l.x} ${l.y})`} fill={b.ink} />)}
      </g>
      return <div style={{ ...fill, alignItems: 'center', justifyContent: 'space-between', padding: `${tall ? 90 : 40}px ${M}px ${tall ? 90 : 40}px`, textAlign: 'center' }}>
        {v.headline ? <div style={{ ...tight, fontSize: fit(v.headline, 26, 56), lineHeight: 1.1 }}>{v.headline}</div> : <span />}
        <div style={{ position: 'relative', width: size, height: size * 0.9, flex: 'none' }}>
          <svg width={size} height={size * 0.9} viewBox="-320 -300 640 576" style={{ position: 'absolute', inset: 0 }}>{branch}<g transform="scale(-1 1)">{branch}</g></svg>
          <div style={{ position: 'absolute', inset: 0, ...col, alignItems: 'center', justifyContent: 'center', padding: `0 ${size * 0.24}px`, gap: 10 }}>
            {v.logo && <img src={v.logo} alt="" style={{ height: 64, maxWidth: '100%', objectFit: 'contain' }} />}
            <span style={{ fontSize: fit(v.award, 18, 34), fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase', lineHeight: 1.2 }}>{v.award}</span>
            <span style={{ ...tight, fontSize: 96, color: b.statInk }}>{v.year}</span>
            <span style={{ fontSize: 28, color: b.muted, lineHeight: 1.25 }}>{v.by}</span>
          </div>
        </div>
        {v.line ? <div style={{ fontSize: 36, lineHeight: 1.3, fontWeight: 600 }}>{v.line}</div> : <span />}
      </div>
    },
  },
  {
    id: 'CN-142', name: 'Giveaway', goal: 'Offer', note: 'real prize, date and published rules',
    slots: [text('label', 'Label', 14, 'GIVEAWAY', true), text('prize', 'The prize', 50, 'A year of free coffee beans', true), pic('photo', 'Prize picture'), text('s1', 'Step 1', 36, 'Follow us', true), text('s2', 'Step 2', 36, 'Comment with your favourite roast', true), text('s3', 'Step 3', 36, 'Tag a friend', true), text('ends', 'Closing date', 30, 'Closes [date]', true), text('rules', 'Rules line', 90, 'Full rules at [link]. Not sponsored by the platform.', true)],
    render: ({ b, v, h }) => {
      const tall = h > 1200, steps = lines(v, ['s1', 's2', 's3'])
      return <div style={{ ...fill, padding: `${tall ? 80 : 44}px ${M}px ${tall ? 60 : 36}px`, gap: tall ? 30 : 20 }}>
        <span style={{ alignSelf: 'flex-start', background: b.accent, color: b.onAccent, borderRadius: 999, padding: '10px 28px', fontSize: 30, fontWeight: 800, letterSpacing: '.08em', textTransform: 'uppercase' }}>{v.label}</span>
        <div style={{ ...tight, fontSize: fit(v.prize, 26, tall ? 80 : 68), lineHeight: 1.08 }}>{v.prize}</div>
        <div style={{ flex: 1, minHeight: 0, borderRadius: 24, overflow: 'hidden', background: studio(b), display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {v.photo ? <img src={v.photo} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            : <svg viewBox="0 0 200 200" style={{ height: '78%' }}><g stroke={b.ink} strokeWidth="6" strokeLinejoin="round"><rect x="34" y="92" width="132" height="96" fill={b.bg} /><rect x="22" y="64" width="156" height="32" fill={b.bg} /><rect x="90" y="64" width="20" height="124" fill={b.accent} /><path d="M100 64 C 70 20, 40 40, 66 64 Z M100 64 C 130 20, 160 40, 134 64 Z" fill={b.accent} /></g></svg>}
        </div>
        <div style={{ display: 'flex', flexDirection: tall ? 'column' : 'row', gap: tall ? 18 : 26 }}>
          {steps.map((s, i) => <div key={i} style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 18 }}>
            <span style={{ flex: 'none', width: 56, height: 56, borderRadius: '50%', background: b.accent, color: b.onAccent, display: 'grid', placeItems: 'center', fontSize: 30, fontWeight: 800 }}>{i + 1}</span>
            <span style={{ fontSize: tall ? 34 : 28, fontWeight: 600, lineHeight: 1.2 }}>{s}</span>
          </div>)}
        </div>
        <div style={{ ...col, gap: 8 }}>
          <span style={{ fontSize: 30, fontWeight: 800 }}>{v.ends}</span>
          <span style={{ fontSize: 24, color: b.muted, lineHeight: 1.3 }}>{v.rules}</span>
        </div>
      </div>
    },
  },
  {
    id: 'CN-143', name: 'Music player', goal: 'Attention', note: 'no real songs, artists or app design',
    slots: [text('title', 'Track title (headline)', 40, 'Songs to send invoices to', true), text('artist', 'Artist line', 30, 'Your brand', true), pic('art', 'Cover picture'), text('progress', 'Progress (0-100)', 3, '35'), text('tStart', 'Time played', 5, '1:12'), text('tEnd', 'Track length', 5, '3:40')],
    render: ({ b, v, h }) => {
      const tall = h > 1200, cover = tall ? 720 : h > 1000 ? 520 : 480, p = clamp(parseInt(v.progress) || 0, 0, 100)
      const art = <div style={{ width: cover, height: cover, flex: 'none', borderRadius: 28, overflow: 'hidden', background: b.accent, color: b.onAccent, display: 'flex', alignItems: 'flex-end', padding: v.art ? 0 : 50, boxSizing: 'border-box', boxShadow: '0 30px 80px rgba(0,0,0,.3)' }}>
        {v.art ? <img src={v.art} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : <span style={{ ...tight, fontSize: fit(v.title, 14, cover / 6.5), lineHeight: 1.02 }}>{v.title}</span>}
      </div>
      const tri = (flip: boolean) => <svg width="70" height="70" viewBox="0 0 24 24" style={{ transform: flip ? 'scaleX(-1)' : 'none' }}><path d="M5 5v14M19 5L8 12l11 7z" fill={b.ink} stroke={b.ink} strokeWidth="2.4" strokeLinejoin="round" /></svg>
      const info = <div style={{ ...col, gap: 14, flex: 1, minWidth: 0 }}>
        <span style={{ ...tight, fontSize: fit(v.title, 24, 56), lineHeight: 1.1 }}>{v.title}</span>
        <span style={{ fontSize: 32, color: b.muted }}>{v.artist}</span>
        <div style={{ marginTop: tall ? 30 : 36, height: 8, borderRadius: 4, background: soft(b, 20), position: 'relative' }}>
          <span style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: `${p}%`, background: b.accent, borderRadius: 4 }} />
          <span style={{ position: 'absolute', left: `${p}%`, top: -8, width: 24, height: 24, marginLeft: -12, borderRadius: '50%', background: b.accent }} />
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 24, color: b.muted }}><span>{v.tStart}</span><span>{v.tEnd}</span></div>
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 50, marginTop: 10 }}>
          {tri(false)}
          <span style={{ width: 120, height: 120, borderRadius: '50%', background: b.accent, display: 'grid', placeItems: 'center' }}><svg width="54" height="54" viewBox="0 0 24 24"><path d="M7 4l14 8-14 8z" fill={b.onAccent} /></svg></span>
          {tri(true)}
        </div>
      </div>
      return tall
        ? <div style={{ ...fill, alignItems: 'center', padding: `90px ${M}px 60px`, gap: 50 }}>{art}<div style={{ alignSelf: 'stretch', display: 'flex' }}>{info}</div></div>
        : <div style={{ ...fill, flexDirection: 'row', alignItems: 'center', padding: `0 ${M}px`, gap: 56 }}>{art}{info}</div>
    },
  },
  {
    id: 'CN-144', name: 'Weather forecast', goal: 'Attention', note: 'no real weather data or app design',
    slots: [text('place', 'Place line', 24, 'Your inbox, Monday', true), text('condition', 'Condition: sun, cloud, rain or storm', 5, 'storm', true), text('big', 'Big word', 8, 'Stormy', true), text('line', 'Line', 50, 'Chance of unanswered quotes: high', true),
      text('d1', 'Day 1 (today)', 3, 'Mon'), text('w1', 'Day 1 word', 10, 'Stormy'), text('d2', 'Day 2', 3, 'Tue'), text('w2', 'Day 2 word', 10, 'Cloudy'), text('d3', 'Day 3', 3, 'Wed'), text('w3', 'Day 3 word', 10, 'Showers'), text('d4', 'Day 4', 3, 'Thu'), text('w4', 'Day 4 word', 10, 'Sunny'), text('d5', 'Day 5', 3, 'Fri'), text('w5', 'Day 5 word', 10, 'Clear'), text('headline', 'Headline', 60, 'Clear skies start with one reply a day.', true)],
    render: ({ b, v, h }) => {
      const tall = h > 1200, kind = (s: string) => /storm|thunder/i.test(s) ? 'storm' : /rain|shower|drizzle/i.test(s) ? 'rain' : /sun|clear|bright/i.test(s) ? 'sun' : 'cloud'
      const now = kind(v.condition), SKY = { sun: '#2a6db0,#4a8fd4', cloud: '#4d5b6b,#7c8a99', rain: '#364256,#5c6b82', storm: '#1b2030,#3b4560' }[now]
      const icon = (k: string, size: number, accent: boolean) => { const a = accent ? b.accent : '#fff', cloud = <path d="M7 18h10a4 4 0 0 0 .6-8A6 6 0 0 0 6 9.5 4.3 4.3 0 0 0 7 18z" fill={k === 'cloud' ? a : '#fff'} />
        return <svg width={size} height={size} viewBox="0 0 24 24" style={{ flex: 'none' }}>
          {k === 'sun' ? <g fill={a} stroke={a} strokeWidth="1.6" strokeLinecap="round"><circle cx="12" cy="12" r="4.6" />{[0, 45, 90, 135, 180, 225, 270, 315].map(d => <path key={d} d="M12 2.5v2.6" transform={`rotate(${d} 12 12)`} />)}</g>
            : <g transform="translate(0 -2)">{cloud}{k === 'rain' && <path d="M9 19.5l-1 3M13 19.5l-1 3M17 19.5l-1 3" stroke={a} strokeWidth="1.6" strokeLinecap="round" />}{k === 'storm' && <path d="M13 16l-3 4.5h3l-2 4" fill="none" stroke={a} strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" />}</g>}
        </svg> }
      const days = [1, 2, 3, 4, 5].map(n => ({ d: v[`d${n}`], w: v[`w${n}`] })).filter(x => x.d?.trim()).slice(0, tall ? 5 : 4)
      return <div style={{ ...fill, background: `linear-gradient(180deg,${SKY})`, color: '#fff', padding: `${tall ? 80 : 44}px ${M}px ${tall ? 70 : 40}px`, justifyContent: 'space-between', fontFamily: SYSTEM }}>
        <span style={{ fontSize: 32, fontWeight: 600 }}>{v.place}</span>
        <div style={{ display: 'flex', flexDirection: tall ? 'column' : 'row', alignItems: tall ? 'flex-start' : 'center', gap: tall ? 10 : 40 }}>
          {icon(now, tall ? 240 : 200, true)}
          <div style={{ ...col, gap: 8 }}>
            <span style={{ fontSize: fit(v.big, 6, tall ? 160 : 140), fontWeight: 300, lineHeight: 1, letterSpacing: '-.03em' }}>{v.big}</span>
            <span style={{ fontSize: 40, lineHeight: 1.2 }}>{v.line}</span>
          </div>
        </div>
        {days.length > 0 && <div style={{ display: 'flex', gap: 14 }}>
          {days.map((x, i) => <div key={i} style={{ flex: 1, ...col, alignItems: 'center', gap: 6, padding: '16px 0', borderRadius: 20, background: i === 0 ? 'rgba(255,255,255,.18)' : 'transparent', border: i === 0 ? `3px solid ${b.accent}` : '3px solid transparent' }}>
            <span style={{ fontSize: 26, fontWeight: 700 }}>{x.d}</span>{icon(kind(x.w ?? ''), 60, i === 0)}<span style={{ fontSize: 26 }}>{x.w}</span>
          </div>)}
        </div>}
        <div style={{ background: 'rgba(255,255,255,.16)', borderRadius: 24, padding: '26px 34px', fontSize: fit(v.headline, 40, 48), fontWeight: 700, lineHeight: 1.18 }}>{v.headline}</div>
      </div>
    },
  },
  {
    id: 'CN-145', name: 'Tier list', goal: 'Teach', note: 'your own opinion, careful with named rivals',
    slots: [text('title', 'Title', 50, 'Ways to send a quote, ranked', true), text('t1', 'Tier 1 label', 3, 'S'), text('t2', 'Tier 2 label', 3, 'A'), text('t3', 'Tier 3 label', 3, 'B'), text('t4', 'Tier 4 label', 3, 'C'),
      text('r1', 'Tier 1 items, split by ;', 80, 'Signable link; Shared page', true), text('r2', 'Tier 2 items, split by ;', 80, 'PDF by email', true), text('r3', 'Tier 3 items, split by ;', 80, 'Spreadsheet'), text('r4', 'Tier 4 items, split by ;', 80, 'Voice message'), text('cta', 'Line', 40, 'Agree? Tell us in the comments.')],
    render: ({ b, v, h }) => {
      const tall = h > 1200, rows = [1, 2, 3, 4].map(n => ({ t: v[`t${n}`] || 'SABC'[n - 1], items: (v[`r${n}`] ?? '').split(';').map(s => s.trim()).filter(Boolean) }))
      const shade = (i: number) => i === 0 ? b.accent : `color-mix(in srgb, ${b.accent} ${[0, 55, 25, 0][i]}%, ${soft(b, 20)})`
      return <div style={{ ...fill, padding: `${tall ? 80 : 44}px ${M}px ${tall ? 70 : 40}px`, gap: tall ? 26 : 16 }}>
        <div style={{ ...tight, fontSize: fit(v.title, 26, 60), lineHeight: 1.1, marginBottom: 10 }}>{v.title}</div>
        {rows.map((r, i) => <div key={i} style={{ flex: 1, display: 'flex', gap: 16, minHeight: 0 }}>
          <span style={{ width: 140, flex: 'none', borderRadius: 18, background: shade(i), color: i ? b.ink : b.onAccent, display: 'grid', placeItems: 'center', fontSize: 80, fontWeight: 800 }}>{r.t}</span>
          <div style={{ flex: 1, borderRadius: 18, background: soft(b, 6), display: 'flex', flexWrap: 'wrap', alignContent: 'center', gap: 12, padding: '12px 20px' }}>
            {r.items.map((it, k) => <span key={k} style={{ background: b.bubble, borderRadius: 999, padding: '12px 24px', fontSize: 28, fontWeight: 600 }}>{it}</span>)}
          </div>
        </div>)}
        {v.cta && <span style={{ fontSize: 30, fontWeight: 600, color: b.muted, marginTop: 8 }}>{v.cta}</span>}
      </div>
    },
  },
  {
    id: 'CN-146', name: 'Bingo card', goal: 'Attention', note: 'situations, never identifiable clients',
    slots: [text('title', 'Title', 36, 'Freelancer bingo', true), text('c1', 'Square 1', 28, 'The quick call that ran long', true), text('c2', 'Square 2', 28, 'Invoice paid late', true), text('c3', 'Square 3', 28, 'Logo “a bit bigger”', true), text('c4', 'Square 4', 28, 'Scope creep by email', true),
      text('c5', 'Square 5', 28, '“Can you just…”', true), text('c6', 'Square 6', 28, 'Feedback at 11 pm', true), text('c7', 'Square 7', 28, 'Unpaid “test” project', true), text('c8', 'Square 8', 28, 'Asked to work for exposure', true), text('free', 'Centre square', 12, 'FREE'), text('cta', 'Line', 40, 'How many did you get?')],
    render: ({ b, v, h }) => {
      const tall = h > 1200, G = Math.min(W - 2 * M, h - (tall ? 300 : 230)), cells = ['c1', 'c2', 'c3', 'c4', 'free', 'c5', 'c6', 'c7', 'c8']
      return <div style={{ ...fill, alignItems: 'center', justifyContent: 'space-between', padding: `${tall ? 80 : 40}px ${M}px ${tall ? 70 : 36}px` }}>
        <div style={{ ...tight, fontSize: fit(v.title, 20, 64), textAlign: 'center' }}>{v.title}</div>
        <div style={{ width: G, height: G, display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gridTemplateRows: 'repeat(3,1fr)', border: `3px solid ${b.ink}`, boxSizing: 'border-box' }}>
          {cells.map((k, i) => { const mid = i === 4; return <div key={k} style={{ display: 'grid', placeItems: 'center', textAlign: 'center', padding: 16, boxSizing: 'border-box', borderRight: i % 3 < 2 ? `3px solid ${b.ink}` : 'none', borderBottom: i < 6 ? `3px solid ${b.ink}` : 'none', background: mid ? b.accent : 'transparent', color: mid ? b.onAccent : b.ink, fontSize: mid ? 40 : G < 800 ? 26 : 28, fontWeight: mid ? 800 : 600, lineHeight: 1.2 }}>{v[k] || (mid ? 'FREE' : '')}</div> })}
        </div>
        {v.cta ? <span style={{ fontSize: 34, fontWeight: 700 }}>{v.cta}</span> : <span />}
      </div>
    },
  },
  {
    id: 'CN-147', name: 'Alarm screen', goal: 'Attention', note: 'neutral design, no phone-system copy',
    slots: [text('time', 'Time', 5, '06:30', true), text('label', 'Alarm label', 36, 'Send the quote you promised Friday', true), text('a2', 'Second alarm time', 5, '07:00'), text('l2', 'Second alarm label', 30, 'Reply to yesterday’s enquiry'), text('a3', 'Third alarm time', 5, '07:15'), text('l3', 'Third alarm label', 30, 'Chase the unpaid invoice'), text('stop', 'Stop button', 12, 'Done'), text('headline', 'Headline', 60, 'Or let the reminders send themselves.', true)],
    render: ({ b, v, h }) => {
      const tall = h > 1200, small = h < 1000, more = [['a2', 'l2'], ['a3', 'l3']].filter(([a]) => v[a]?.trim()).slice(0, tall ? 2 : 1)
      const toggle = (on: boolean) => <span style={{ flex: 'none', width: 96, height: 54, borderRadius: 27, background: on ? b.accent : '#3a3f4b', position: 'relative' }}><span style={{ position: 'absolute', top: 5, left: on ? 47 : 5, width: 44, height: 44, borderRadius: '50%', background: '#fff' }} /></span>
      return <div style={{ ...fill, padding: `${tall ? 70 : small ? 24 : 44}px ${M}px ${tall ? 70 : small ? 24 : 40}px`, gap: tall ? 44 : 26 }}>
        <div style={{ flex: 1, minHeight: 0, background: '#0d0f14', color: '#fff', borderRadius: 44, fontFamily: SYSTEM, ...col, justifyContent: 'space-between', padding: `${small ? 26 : 40}px 50px`, boxShadow: '0 30px 80px rgba(0,0,0,.3)' }}>
          <div style={{ ...col, alignItems: 'center', textAlign: 'center' }}>
            <span style={{ fontSize: tall ? 220 : small ? 150 : 170, fontWeight: 300, lineHeight: 1, letterSpacing: '-.03em' }}>{v.time}</span>
            <span style={{ fontSize: 36, color: '#c9cdd6', marginTop: 10, lineHeight: 1.25 }}>{v.label}</span>
          </div>
          <div style={{ ...col }}>
            {more.map(([a, l], i) => <div key={a} style={{ display: 'flex', alignItems: 'center', gap: 26, padding: `${small ? 10 : 16}px 0`, borderTop: '2px solid #2a2e38' }}>
              <span style={{ fontSize: 56, fontWeight: 300 }}>{v[a]}</span><span style={{ flex: 1, fontSize: 28, color: '#c9cdd6', lineHeight: 1.2 }}>{v[l]}</span>{toggle(i === 0)}
            </div>)}
          </div>
          <div style={{ display: 'flex', gap: 24 }}>
            <span style={{ flex: 1, height: tall ? 120 : small ? 84 : 100, borderRadius: 60, background: '#2a2e38', display: 'grid', placeItems: 'center', fontSize: 38, fontWeight: 600 }}>Snooze</span>
            <span style={{ flex: 1, height: tall ? 120 : small ? 84 : 100, borderRadius: 60, background: b.accent, color: b.onAccent, display: 'grid', placeItems: 'center', fontSize: 38, fontWeight: 700 }}>{v.stop || 'Stop'}</span>
          </div>
        </div>
        <div style={{ ...tight, fontSize: fit(v.headline, 34, 56), lineHeight: 1.1 }}>{v.headline}</div>
      </div>
    },
  },
  {
    id: 'CN-148', name: 'Advent calendar', goal: 'Offer', note: 'real daily offers, dates and terms',
    slots: [text('title', 'Title', 30, 'Twelve days, twelve gifts', true), text('days', 'Doors (12 or 24)', 2, '12', true), text('open', 'Open door number', 2, '5', true), text('offer', 'Today’s offer', 30, 'Free gift wrap', true), text('terms', 'Terms', 70, 'One offer a day, until [date].', true)],
    render: ({ b, v, h }) => {
      const tall = h > 1200, sq = h > 1000 && h < 1200, n = !sq && +v.days === 24 ? 24 : 12, open = parseInt(v.open)
      const [cols, rows] = tall ? (n === 24 ? [4, 6] : [3, 4]) : (n === 24 ? [6, 4] : [4, 3])
      return <div style={{ ...fill, padding: `${tall ? 80 : 44}px ${M}px ${tall ? 60 : 36}px`, gap: tall ? 34 : 22 }}>
        <div style={{ ...tight, fontSize: fit(v.title, 20, 60), lineHeight: 1.1 }}>{v.title}</div>
        <div style={{ flex: 1, minHeight: 0, display: 'grid', gridTemplateColumns: `repeat(${cols},1fr)`, gridTemplateRows: `repeat(${rows},1fr)`, gap: 12 }}>
          {Array.from({ length: n }, (_, i) => i + 1).map(d => d === open
            ? <div key={d} style={{ position: 'relative', borderRadius: 16, background: b.accent, color: b.onAccent, overflow: 'visible', display: 'flex', alignItems: 'center', padding: '10px 14px 10px 30%', boxSizing: 'border-box', boxShadow: `inset 0 0 0 4px ${b.ink}` }}>
              <span style={{ position: 'absolute', left: -10, top: -8, bottom: -8, width: '27%', background: b.bubble, color: b.ink, clipPath: 'polygon(0 0, 100% 9%, 100% 91%, 0 100%)', display: 'grid', placeItems: 'center', fontSize: 34, fontWeight: 800, boxShadow: '8px 0 20px rgba(0,0,0,.25)' }}>{d}</span>
              <span style={{ fontSize: Math.max(24, fit(v.offer, 14, n === 24 ? 26 : 32)), fontWeight: 800, lineHeight: 1.12 }}>{v.offer}</span>
            </div>
            : <div key={d} style={{ borderRadius: 16, background: b.bubble, display: 'grid', placeItems: 'center', fontSize: 40, fontWeight: 700 }}>{d}</div>)}
        </div>
        <span style={{ fontSize: 24, color: b.muted }}>{v.terms}</span>
      </div>
    },
  },
  {
    id: 'CN-149', name: 'Scratch card', goal: 'Offer', note: 'the same offer for everyone',
    slots: [text('top', 'Top line', 24, 'SCRATCH TO REVEAL', true), text('offer', 'The offer', 16, 'Free delivery', true), text('headline', 'Headline', 60, 'Everyone who orders this week gets it.'), text('terms', 'Terms', 70, 'Until [date], on every order.', true)],
    render: ({ b, v, h }) => {
      const tall = h > 1200, CH = tall ? 560 : h > 1000 ? 520 : 470, PW = 720, PH = CH - 190
      const blob = Array.from({ length: 96 }, (_, i) => { const t = i / 96 * Math.PI * 2, r = 1 + 0.06 * Math.sin(3 * t) + 0.04 * Math.sin(7 * t + 1) + 0.025 * Math.sin(17 * t + 2); return `${(PW / 2 + PW * 0.41 * r * Math.cos(t)).toFixed(1)} ${(PH / 2 + PH * 0.4 * r * Math.sin(t)).toFixed(1)}` })
      return <div style={{ ...fill, alignItems: 'center', justifyContent: 'space-between', padding: `${tall ? 120 : 50}px ${M}px ${tall ? 80 : 40}px` }}>
        <div style={{ width: 900, height: CH, flex: 'none', boxSizing: 'border-box', background: '#fff', color: DARK, border: `8px solid ${b.accent}`, borderRadius: 32, transform: 'rotate(-2deg)', ...col, alignItems: 'center', justifyContent: 'center', gap: 30, boxShadow: '0 30px 80px rgba(0,0,0,.3)', position: 'relative', fontFamily: SYSTEM }}>
          <span style={{ fontSize: 30, fontWeight: 800, letterSpacing: '.12em', textTransform: 'uppercase' }}>{v.top}</span>
          <div style={{ position: 'relative', width: PW, height: PH, borderRadius: 18, overflow: 'hidden', background: DARK, display: 'grid', placeItems: 'center' }}>
            <span style={{ ...tight, fontSize: fit(v.offer, 10, 80), color: b.accent, textAlign: 'center', padding: '0 120px', lineHeight: 1.05 }}>{v.offer}</span>
            <svg width={PW} height={PH} style={{ position: 'absolute', inset: 0 }}>
              <defs><linearGradient id="cn149-silver" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#e6e8ec" /><stop offset=".5" stopColor="#b7bcc5" /><stop offset="1" stopColor="#dfe2e7" /></linearGradient></defs>
              <path d={`M0 0H${PW}V${PH}H0Z M${blob.join(' L')}Z`} fill="url(#cn149-silver)" fillRule="evenodd" />
            </svg>
          </div>
          <span style={{ position: 'absolute', right: -30, bottom: -30, width: 120, height: 120, borderRadius: '50%', background: 'radial-gradient(circle at 35% 35%, #fbe58a, #c9a227)', border: '6px solid #a8861a', boxShadow: '0 10px 24px rgba(0,0,0,.3), inset 0 0 0 10px rgba(255,255,255,.25)', transform: 'rotate(2deg)' }} />
        </div>
        {v.headline ? <div style={{ ...tight, fontSize: fit(v.headline, 34, 56), lineHeight: 1.12, textAlign: 'center', textWrap: 'balance' }}>{v.headline}</div> : <span />}
        <span style={{ fontSize: 24, color: b.muted }}>{v.terms}</span>
      </div>
    },
  },
]
