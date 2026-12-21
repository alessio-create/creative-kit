import type { CSSProperties } from 'react'
import type { Brand } from './brand'
import { CONCEPTS, fit, type Concept, type Slot } from './concepts'
import { fillType } from './concept-kit'
import { num, OBJECTS, Pic, Stage } from './concepts-best'
import { Tick } from './concepts-more2'
import { initials, lines, text } from './concepts-more'

/** The layouts made for a carousel's slides: a cover, a point (numbered or centred) and a closing slide. Like every
 *  concept they draw on a 1080 wide stage `h` tall, so they fit 4:5, 1:1 and the 9:16 safe zone. A slide can also use
 *  any concept of the library. */
const PAD = 84
const whole: CSSProperties = { position: 'absolute', inset: 0 }
const box: CSSProperties = { ...whole, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', padding: PAD }
const title: CSSProperties = { lineHeight: 1.04, letterSpacing: '-.025em', fontWeight: 700 }
const grow = <div style={{ flex: 1 }} />
/** A picture behind the words, under a veil of the brand's background so the words still read. */
const backdrop = (photo: string | undefined, b: Brand) => photo ? <>
  <img src={photo} alt="" style={{ ...whole, width: '100%', height: '100%', objectFit: 'cover' }} />
  <div style={{ ...whole, background: b.bg, opacity: 0.62 }} />
</> : null
export const foot = (b: Brand, right: string, color = b.muted) => <div style={{ display: 'flex', justifyContent: 'space-between', alignSelf: 'stretch', fontSize: 30, color, marginTop: 48 }}><span>{b.name}</span><span>{right}</span></div>
export const count = (page?: number, pages?: number) => page && pages ? `${page}/${pages}` : ''
const W = 1080
const soft = (b: Brand, pct: number) => `color-mix(in srgb, ${b.ink} ${pct}%, ${b.bg})`
const caps: CSSProperties = { fontSize: 28, fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase' }
const list = (s?: string) => (s ?? '').split(';').map(x => x.trim()).filter(Boolean)
const Arrow = ({ size, color }: { size: number; color: string }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" style={{ flex: 'none' }}><path d="M4 12h15M13 6l6 6-6 6" /></svg>
/** Words between stars get a thick accent bar under them, which shows on a dark or a light background. */
const underline = (t: string, b: Brand) => t.split(/\*(.+?)\*/).map((part, i) => i % 2
  ? <span key={i} style={{ backgroundImage: `linear-gradient(${b.accent}, ${b.accent})`, backgroundRepeat: 'no-repeat', backgroundSize: '100% .13em', backgroundPosition: '0 96%', boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone' }}>{part}</span>
  : <span key={i}>{part}</span>)
/** No screenshot yet: a page in the brand's colours that says what goes there, with a picture and a pointer on its button. */
const Screen = ({ b }: { b: Brand }) => <div style={{ position: 'absolute', inset: 0, color: '#14151a', fontFamily: 'Geist, system-ui, sans-serif', display: 'flex', flexDirection: 'column' }}>
  <div style={{ height: 58, flex: 'none', background: '#eef0f3', display: 'flex', alignItems: 'center', gap: 12, padding: '0 26px' }}>
    {['#ff6159', '#ffbd2e', '#28c941'].map(c => <span key={c} style={{ width: 18, height: 18, borderRadius: '50%', background: c }} />)}
    <span style={{ marginLeft: 18, background: '#fff', borderRadius: 999, padding: '4px 22px', fontSize: 24, color: '#6b7280' }}>your-site.com</span>
  </div>
  <div style={{ flex: 1, minHeight: 0, display: 'flex', gap: 30, padding: '28px 34px' }}>
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 14 }}>
      <span style={{ fontSize: 40, fontWeight: 700, lineHeight: 1.1 }}>Your screenshot goes here</span>
      <span style={{ fontSize: 26, color: '#6b7280', lineHeight: 1.3 }}>Add it to the picture slot. Blur client data.</span>
      <span style={{ position: 'relative', alignSelf: 'flex-start', marginTop: 8, background: b.accent, color: b.onAccent, borderRadius: 14, padding: '14px 30px', fontSize: 28, fontWeight: 700, boxShadow: '0 0 0 3px #14151a' }}>Continue
        <svg width="50" height="50" viewBox="0 0 24 24" style={{ position: 'absolute', right: -26, bottom: -30 }}><path d="M5 3l14 8-6 1.5L10 19z" fill="#14151a" stroke="#fff" strokeWidth="1.4" strokeLinejoin="round" /></svg>
      </span>
    </div>
    <div style={{ width: '44%', flex: 'none', borderRadius: 18, overflow: 'hidden', background: b.bg, padding: 14, boxSizing: 'border-box', display: 'flex' }}><Stage b={b} label="Picture" /></div>
  </div>
</div>
const PHOTO: Slot = { key: 'photo', label: 'Picture behind', max: 0, value: '', image: true }
const POINT_SLOTS: Slot[] = [
  { key: 'title', label: 'Title', max: 60, value: 'You send it without a deadline', required: true },
  { key: 'text', label: 'Text', max: 140, value: 'A quote with no end date stays open forever.' },
  PHOTO,
]

export const COVER = 'CS-001', POINT = 'CS-002', CENTRED = 'CS-003', CLOSING = 'CS-004'
export const SLIDE_LAYOUTS: Concept[] = [
  {
    id: COVER, name: 'Cover', goal: 'Attention',
    slots: [
      { key: 'label', label: 'Label', max: 28, value: 'For freelancers' },
      { key: 'title', label: 'Title', max: 70, value: '3 mistakes that lose you a quote', required: true },
      { key: 'swipe', label: 'Swipe line', max: 16, value: 'Swipe →' },
      PHOTO,
    ],
    render: ({ b, v }) => <div style={whole}>{backdrop(v.photo, b)}<div style={box}>
      {v.label && <span style={{ alignSelf: 'flex-start', background: b.accent, color: b.onAccent, fontSize: 30, fontWeight: 600, letterSpacing: '.07em', textTransform: 'uppercase', padding: '12px 28px', borderRadius: 999 }}>{v.label}</span>}
      {grow}
      <div style={{ ...title, fontSize: fit(v.title, 34, 128) }}>{v.title}</div>
      {foot(b, v.swipe)}
    </div></div>,
  },
  {
    id: POINT, name: 'Numbered point', goal: 'Attention', slots: POINT_SLOTS,
    render: ({ b, v, page, pages, point }) => <div style={whole}>{backdrop(v.photo, b)}<div style={box}>
      <div data-point="" style={{ ...title, fontSize: 250, lineHeight: 0.85, color: b.statInk }}>{String(point ?? 1).padStart(2, '0')}</div>
      {grow}
      <div style={{ ...title, fontSize: fit(v.title, 30, 104) }}>{v.title}</div>
      {v.text && <div style={{ fontSize: 44, lineHeight: 1.3, color: b.muted, marginTop: 28 }}>{v.text}</div>}
      {foot(b, count(page, pages))}
    </div></div>,
  },
  {
    id: CENTRED, name: 'Centred point', goal: 'Attention', slots: POINT_SLOTS,
    render: ({ b, v, page, pages }) => <div style={whole}>{backdrop(v.photo, b)}<div style={{ ...box, alignItems: 'center', textAlign: 'center' }}>
      {grow}
      <div style={{ ...title, fontSize: fit(v.title, 30, 104) }}>{v.title}</div>
      {v.text && <div style={{ fontSize: 44, lineHeight: 1.3, color: b.muted, marginTop: 28 }}>{v.text}</div>}
      {grow}
      {foot(b, count(page, pages))}
    </div></div>,
  },
  {
    id: CLOSING, name: 'Closing', goal: 'Attention',
    slots: [
      { key: 'title', label: 'Title', max: 60, value: 'Want the quote template?', required: true },
      { key: 'button', label: 'Button', max: 40, value: 'Comment QUOTE below' },
      PHOTO,
    ],
    render: ({ b, v, page, pages }) => <div style={whole}>{backdrop(v.photo, b)}<div style={{ ...box, alignItems: 'center', textAlign: 'center' }}>
      {grow}
      <div style={{ ...title, fontSize: fit(v.title, 30, 120) }}>{v.title}</div>
      {v.button && <span style={{ background: b.accent, color: b.onAccent, fontSize: 44, fontWeight: 600, padding: '26px 48px', borderRadius: 24, marginTop: 52 }}>{v.button}</span>}
      {grow}
      {foot(b, count(page, pages))}
    </div></div>,
  },
  {
    id: 'CS-005', name: 'Author cover', goal: 'Attention', note: 'the person and their own photo, with consent; no page count',
    slots: [
      text('title', 'Promise, *marked words*', 70, 'How I write a quote *in 20 minutes*', true),
      text('promise', 'Line under', 60, 'The 5-step routine I use with every client'),
      text('name', 'Author name', 30, 'Alex Morgan', true),
      text('role', 'Author role', 40, 'Freelance designer'),
      { key: 'headshot', label: 'Author photo', max: 0, value: '', image: true },
      text('swipe', 'Swipe line', 16, 'Swipe'),
    ],
    render: ({ b, v, h }) => {
      const tall = h > 1200, small = h < 1000, av = tall ? 120 : 100
      return <div style={{ ...box, paddingTop: tall ? 130 : small ? 70 : 96 }}>
        <span style={{ width: 120, height: 12, borderRadius: 6, background: b.accent, flex: 'none' }} />
        <div style={{ ...title, fontSize: fillType(v.title, 912, h * (tall ? 0.5 : 0.4), 180), lineHeight: 1.08, marginTop: tall ? 56 : 40 }}>{underline(v.title, b)}</div>
        {v.promise && <div style={{ fontSize: small ? 40 : 46, lineHeight: 1.3, color: b.muted, marginTop: 36 }}>{v.promise}</div>}
        {grow}
        <div style={{ display: 'flex', alignItems: 'center', gap: 26, borderTop: `2px solid ${soft(b, 20)}`, paddingTop: tall ? 44 : 32 }}>
          <span style={{ width: av, height: av, flex: 'none', borderRadius: '50%', overflow: 'hidden', background: b.accent, color: b.onAccent, display: 'grid', placeItems: 'center', fontSize: av * 0.38, fontWeight: 700 }}>
            {v.headshot ? <img src={v.headshot} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : initials(v.name)}
          </span>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6, flex: 1, minWidth: 0 }}>
            <span style={{ fontSize: 36, fontWeight: 700 }}>{v.name}</span>
            {v.role && <span style={{ fontSize: 28, color: b.muted }}>{v.role}</span>}
          </div>
          {v.swipe && <span style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: 30, fontWeight: 700, flex: 'none' }}>{v.swipe.replace(/\s*→\s*$/, '')}<span style={{ width: 72, height: 72, borderRadius: '50%', background: b.accent, display: 'grid', placeItems: 'center' }}><Arrow size={40} color={b.onAccent} /></span></span>}
        </div>
      </div>
    },
  },
  {
    id: 'CS-006', name: 'Contents', goal: 'Teach', note: 'the slide numbers match the final order',
    slots: [
      text('label', 'Label', 16, 'Inside'),
      text('title', 'Title', 40, 'What this guide covers', true),
      text('i1', 'Section 1', 40, 'Why quotes stall', true), text('p1', 'Starts on slide', 3, '3'),
      text('i2', 'Section 2', 40, 'The 5-step template', true), text('p2', 'Starts on slide', 3, '4'),
      text('i3', 'Section 3', 40, 'Three rewrites', true), text('p3', 'Starts on slide', 3, '7'),
      text('i4', 'Section 4', 40, 'What to send after', true), text('p4', 'Starts on slide', 3, '9'),
      text('i5', 'Section 5', 40, 'A checklist to save'), text('p5', 'Starts on slide', 3, '11'),
      text('i6', 'Section 6', 40, ''), text('p6', 'Starts on slide', 3, ''),
    ],
    render: ({ b, v, h, page, pages }) => {
      const tall = h > 1200, small = h < 1000
      const rows = [1, 2, 3, 4, 5, 6].map(n => ({ i: v[`i${n}`], p: v[`p${n}`] })).filter(r => r.i?.trim()).slice(0, tall ? 6 : 5)
      return <div style={box}>
        {v.label && <span style={{ ...caps, color: b.statInk }}>{v.label}</span>}
        <div style={{ ...title, fontSize: fit(v.title, 22, tall ? 80 : 68), marginTop: 18 }}>{v.title}</div>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', marginTop: tall ? 40 : 24 }}>
          {rows.map((r, k) => <div key={k} style={{ flex: 1, maxHeight: 190, display: 'flex', alignItems: 'center', gap: 28, borderTop: `2px solid ${soft(b, 14)}` }}>
            <span style={{ fontSize: small ? 44 : 52, fontWeight: 700, color: b.statInk, fontVariantNumeric: 'tabular-nums', width: small ? 70 : 82, flex: 'none' }}>{String(k + 1).padStart(2, '0')}</span>
            <span style={{ fontSize: small ? 40 : 48, fontWeight: 600, lineHeight: 1.15 }}>{r.i}</span>
            <span style={{ flex: 1, minWidth: 40, alignSelf: 'center', marginTop: 20, borderBottom: `5px dotted ${soft(b, 32)}` }} />
            {r.p && <span style={{ fontSize: small ? 40 : 46, fontWeight: 600, color: b.muted, fontVariantNumeric: 'tabular-nums', flex: 'none' }}>{r.p}</span>}
          </div>)}
        </div>
        {foot(b, count(page, pages))}
      </div>
    },
  },
  {
    id: 'CS-007', name: 'Chapter divider', goal: 'Teach', note: 'the only full-accent slide, so it reads as a pause',
    slots: [
      text('part', 'This part’s number', 2, '2', true),
      text('parts', 'Number of parts', 1, '3', true),
      text('label', 'Label', 12, 'Part'),
      text('title', 'Part title', 50, 'Writing the quote', true),
      text('sub', 'Line under', 60, 'Slides 5 to 8'),
    ],
    render: ({ b, v, h, page, pages }) => {
      const tall = h > 1200, small = h < 1000
      const part = Math.max(1, parseInt(v.part) || 1), parts = Math.min(9, Math.max(part, parseInt(v.parts) || part))
      return <div style={{ ...whole, background: b.accent, color: b.onAccent }}><div style={box}>
        {v.label && <span style={{ ...caps, fontSize: 32 }}>{v.label} {part} of {parts}</span>}
        <div style={{ ...title, fontSize: tall ? 480 : small ? 270 : 330, lineHeight: 0.82, letterSpacing: '-.05em', marginTop: tall ? 40 : 20, fontVariantNumeric: 'tabular-nums' }}>{String(part).padStart(2, '0')}</div>
        {grow}
        <div style={{ ...title, fontSize: fit(v.title, 22, tall ? 110 : 92) }}>{v.title}</div>
        {v.sub && <div style={{ fontSize: 38, marginTop: 20, fontWeight: 500 }}>{v.sub}</div>}
        <div style={{ display: 'flex', gap: 12, marginTop: tall ? 64 : 40 }}>
          {Array.from({ length: parts }, (_, i) => <span key={i} style={{ flex: 1, height: 12, borderRadius: 6, background: b.onAccent, opacity: i < part ? 1 : 0.3 }} />)}
        </div>
        {foot(b, count(page, pages), b.onAccent)}
      </div></div>
    },
  },
  {
    id: 'CS-008', name: 'Sound familiar?', goal: 'Attention', note: 'thoughts typical of your audience, not quotes from real clients',
    slots: [
      text('headline', 'Headline', 30, 'Sound familiar?', true),
      text('t1', 'Thought 1', 70, 'I’ll send the quote tonight.', true),
      text('t2', 'Thought 2', 70, 'Why haven’t they replied?', true),
      text('t3', 'Thought 3', 70, 'Maybe the price was too high.'),
      text('turn', 'Turn line', 50, 'Here’s what’s really going on'),
    ],
    render: ({ b, v, h, page, pages }) => {
      const tall = h > 1200, small = h < 1000
      return <div style={box}>
        <div style={{ ...title, fontSize: fit(v.headline, 16, tall ? 110 : 92) }}>{v.headline}</div>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-evenly', gap: small ? 40 : 50, paddingBottom: 20 }}>
          {lines(v, ['t1', 't2', 't3']).map((t, i) => <div key={i} style={{ position: 'relative', alignSelf: i % 2 ? 'flex-end' : 'flex-start', width: small ? 760 : 800, boxSizing: 'border-box', background: b.ink, color: b.bg, borderRadius: 70, padding: tall ? '48px 60px' : small ? '28px 48px' : '34px 54px', fontSize: tall ? 52 : small ? 42 : 46, lineHeight: 1.22, fontWeight: 600, fontStyle: 'italic' }}>
            {t}
            <span style={{ position: 'absolute', bottom: -26, [i % 2 ? 'right' : 'left']: 70, width: 30, height: 30, borderRadius: '50%', background: b.accent }} />
            <span style={{ position: 'absolute', bottom: -50, [i % 2 ? 'right' : 'left']: 46, width: 16, height: 16, borderRadius: '50%', background: b.accent }} />
          </div>)}
        </div>
        {v.turn && <div style={{ display: 'flex', alignItems: 'center', gap: 20, fontSize: small ? 40 : 46, fontWeight: 700, marginTop: 30 }}>{v.turn.replace(/\s*→\s*$/, '')}<Arrow size={52} color={b.statInk} /></div>}
        {foot(b, count(page, pages))}
      </div>
    },
  },
  {
    id: 'CS-009', name: 'Step with a picture', goal: 'Teach', note: 'your own screenshot or photo, client data blurred; the step number is `point`',
    slots: [
      text('kicker', 'Small line', 20, 'Step'),
      text('title', 'Step title', 60, 'Put the price on the first screen', true),
      { key: 'picture', label: 'Screenshot or photo', max: 0, value: '', image: true },
      text('caption', 'Caption', 110, 'Clients look for it first. Don’t make them scroll.'),
    ],
    render: ({ b, v, h, page, pages, point }) => {
      const tall = h > 1200, small = h < 1000, n = point ?? 1
      return <div style={box}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 26 }}>
          <span style={{ width: 96, height: 96, flex: 'none', borderRadius: '50%', background: b.accent, color: b.onAccent, display: 'grid', placeItems: 'center', fontSize: 48, fontWeight: 700 }}>{n}</span>
          {v.kicker && <span style={{ ...caps, color: b.muted }}>{v.kicker} {n}</span>}
        </div>
        <div style={{ ...title, fontSize: fit(v.title, 28, small ? 56 : 64), lineHeight: 1.1, marginTop: tall ? 36 : 22 }}>{v.title}</div>
        <div style={{ flex: 1, minHeight: 0, marginTop: tall ? 40 : 26, borderRadius: 24, border: `2px solid ${soft(b, 25)}`, overflow: 'hidden', background: '#fff', position: 'relative' }}>
          {v.picture ? <img src={v.picture} alt="" style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block' }} /> : <Screen b={b} />}
        </div>
        {v.caption && <div style={{ fontSize: 34, lineHeight: 1.3, color: b.muted, marginTop: tall ? 30 : 20 }}>{v.caption}</div>}
        {foot(b, count(page, pages))}
      </div>
    },
  },
  {
    id: 'CS-010', name: 'Question, answer next', goal: 'Attention', note: 'the next slide really answers it (CS-003 works)',
    slots: [
      text('question', 'Question', 90, 'Why do clients go quiet after the quote?', true),
      text('hint', 'Hint', 60, 'Hint: it’s rarely the price.'),
      text('next', 'Swipe line', 30, 'Answer on the next slide'),
    ],
    render: ({ b, v, h, page, pages }) => {
      const tall = h > 1200, small = h < 1000
      const bar = (w: string, tilt: number) => <span style={{ display: 'block', width: w, height: small ? 48 : 56, borderRadius: '10px 4px 12px 6px', background: b.accent, boxSizing: 'border-box', border: b.statInk === b.accent ? 'none' : `3px solid ${b.ink}`, transform: `rotate(${tilt}deg)`, marginTop: 18 }} />
      return <div style={box}>
        <span style={{ fontSize: tall ? 200 : 150, fontWeight: 700, lineHeight: 0.7, color: b.statInk, height: tall ? 120 : 90 }}>?</span>
        <div style={{ ...title, fontSize: fillType(v.question, 912, h * (tall ? 0.36 : small ? 0.22 : 0.3), 130), marginTop: tall ? 40 : 24 }}>{v.question}</div>
        {grow}
        <span style={{ ...caps, color: b.muted }}>Answer</span>
        {bar('100%', -0.5)}{bar('64%', 0.4)}
        {v.hint && <div style={{ fontSize: 34, color: b.muted, marginTop: tall ? 48 : 30 }}>{v.hint}</div>}
        {v.next && <div style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: 34, fontWeight: 700, color: b.statInk, marginTop: 14 }}>{v.next.replace(/\s*→\s*$/, '')}<Arrow size={40} color={b.statInk} /></div>}
        {foot(b, count(page, pages))}
      </div>
    },
  },
  {
    id: 'CS-011', name: 'Seamless edge', goal: 'Attention',
    note: 'side "auto" pairs by page: odd pages run out, even pages come in (put the pair on pages 1-2, 3-4…); an out on the last page turns in. The band is one shape on a strip two slides wide and the words are centred on the cut, half on each slide',
    slots: [
      text('title', 'Title', 60, 'Most quotes stall at the same place', true),
      text('text', 'Text', 120, 'And it isn’t where you think.'),
      text('side', 'Edge: out, in, through or auto', 7, 'out', true),
      text('bridgeText', 'Words across the cut', 14, 'Keep going'),
    ],
    render: ({ b, v, h, page, pages }) => {
      const tall = h > 1200, small = h < 1000, BH = 140, R = BH / 2
      let side = (v.side ?? '').trim().toLowerCase()
      if (!['out', 'in', 'through'].includes(side)) side = page ? (page % 2 ? 'out' : 'in') : 'out'
      if (side === 'out' && page && pages && page >= pages) side = 'in'
      const y = h - BH - (tall ? 110 : small ? 50 : 70), out = side !== 'in', come = side !== 'out'
      // On a strip 2160 wide the band starts round at x 600 and ends in an arrowhead at 1080 + 480: each slide shows its half.
      const words = (left: number) => <div style={{ position: 'absolute', left, top: y, width: 800, height: BH, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 64, fontWeight: 700, color: b.onAccent, whiteSpace: 'nowrap' }}>{v.bridgeText}</div>
      return <div style={whole}>
        <div style={{ ...box, paddingBottom: h - y + 20 }}>
          <div style={{ maxWidth: 780 }}>
            <div style={{ ...title, fontSize: fillType(v.title, 780, (h - 300) * 0.62, 150) }}>{v.title}</div>
            {v.text && <div style={{ fontSize: small ? 40 : 46, lineHeight: 1.3, color: b.muted, marginTop: 36 }}>{v.text}</div>}
          </div>
          {grow}
          {foot(b, count(page, pages))}
        </div>
        <svg width={W} height={h} style={{ position: 'absolute', inset: 0 }}>
          {out && <path d={`M${600 + R} ${y} H${W} V${y + BH} H${600 + R} A${R} ${R} 0 0 1 ${600 + R} ${y} Z`} fill={b.accent} />}
          {come && <path d={`M0 ${y} H${480 - 70} L480 ${y + R} L${480 - 70} ${y + BH} H0 Z`} fill={b.accent} />}
          {side === 'through' && <rect x="0" y={y} width={W} height={BH} fill={b.accent} />}
        </svg>
        {v.bridgeText && come && words(-400)}
        {v.bridgeText && out && words(W - 400)}
      </div>
    },
  },
  {
    id: 'CS-012', name: 'Photo with caption strip', goal: 'Trust', note: 'your own photos, with rights and consent of anyone shown',
    slots: [
      { key: 'photo', label: 'Photo', max: 0, value: '', image: true },
      text('caption', 'Caption', 80, 'Day 3: the first wall goes up', true),
      text('meta', 'Place or date', 40, 'Workshop, east side · [date]'),
      text('tag', 'Chip', 20, 'Behind the scenes'),
    ],
    render: ({ b, v, h, page, pages }) => {
      const tall = h > 1200, small = h < 1000, strip = tall ? 290 : small ? 250 : 270
      return <div style={whole}>
        <Pic src={v.photo} b={b} label="Your photo" style={{ position: 'absolute', left: 0, top: 0, width: W, height: h - strip, padding: `${tall ? 150 : 120}px 40px 36px` }} />
        {v.tag && <span style={{ position: 'absolute', left: PAD, top: tall ? PAD : 56, background: b.accent, color: b.onAccent, borderRadius: 999, padding: '12px 28px', fontSize: 28, fontWeight: 700, letterSpacing: '.06em', textTransform: 'uppercase' }}>{v.tag}</span>}
        <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: strip, boxSizing: 'border-box', background: b.bg, borderTop: `8px solid ${b.accent}`, padding: `0 ${PAD}px`, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 18 }}>
          <div style={{ ...title, fontSize: fit(v.caption, 34, 50), lineHeight: 1.12 }}>{v.caption}</div>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 30, fontSize: 28, color: b.muted }}><span>{v.meta}</span><span>{count(page, pages)}</span></div>
        </div>
      </div>
    },
  },
  {
    id: 'CS-013', name: 'Step on the map', goal: 'Teach', note: 'the lit step is `now`, else the slide’s `point`',
    slots: [
      text('steps', 'Step names, split by ;', 90, 'Brief;Price;Scope;Deadline;Send', true),
      text('now', 'Current step (else point)', 1, ''),
      text('title', 'Step title', 60, 'Write the price before anything else', true),
      text('text', 'Text', 160, 'It anchors the rest of the page. Everything after it explains the number.'),
      text('tip', 'Tip', 70, 'Tip: one number, not a range.'),
    ],
    render: ({ b, v, h, page, pages, point }) => {
      const tall = h > 1200, small = h < 1000, steps = list(v.steps).slice(0, 6), n = steps.length || 1
      const now = Math.min(n, Math.max(1, parseInt(v.now) || point || 1)), cell = (W - 2 * PAD) / n, DOT = 64
      return <div style={box}>
        <div style={{ position: 'relative', display: 'flex' }}>
          <span style={{ position: 'absolute', left: cell / 2, right: cell / 2, top: DOT / 2 - 2, height: 4, background: soft(b, 22) }} />
          <span style={{ position: 'absolute', left: cell / 2, width: cell * (now - 1), top: DOT / 2 - 2, height: 4, background: b.ink }} />
          {steps.map((s, i) => { const at = i + 1 === now, done = i + 1 < now; return <div key={i} style={{ width: cell, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, position: 'relative' }}>
            <span style={{ height: DOT, display: 'grid', placeItems: 'center' }}>
              <span style={{ width: at ? 52 : 32, height: at ? 52 : 32, borderRadius: '50%', boxSizing: 'border-box', background: at ? b.accent : done ? b.ink : b.bg, border: at ? 'none' : `4px solid ${done ? b.ink : soft(b, 35)}`, boxShadow: at ? `0 0 0 6px ${b.bg}, 0 0 0 10px ${b.statInk}` : 'none' }} />
            </span>
            <span style={{ fontSize: n > 5 ? 26 : 30, fontWeight: at ? 700 : 500, color: at ? b.ink : done ? b.ink : b.muted, textAlign: 'center', lineHeight: 1.2 }}>{s}</span>
          </div> })}
        </div>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <span style={{ ...caps, color: b.statInk }}>Step {now} of {n}</span>
          <div style={{ ...title, fontSize: fillType(v.title, 912, h * 0.24, 120), marginTop: 18 }}>{v.title}</div>
          {v.text && <div style={{ fontSize: small ? 38 : 44, lineHeight: 1.32, color: b.muted, marginTop: 28 }}>{v.text}</div>}
        </div>
        {v.tip && <div style={{ borderLeft: `10px solid ${b.accent}`, background: soft(b, 7), borderRadius: '0 18px 18px 0', padding: small ? '20px 30px' : '30px 38px', fontSize: small ? 32 : 36, fontWeight: 600 }}>{v.tip}</div>}
        {foot(b, count(page, pages))}
      </div>
    },
  },
  {
    id: 'CS-014', name: 'Recap', goal: 'Teach', note: 'the points match the slides before; the ask goes on the closing slide',
    slots: [
      text('label', 'Label', 14, 'In short'),
      text('title', 'Title', 40, 'The quote, in six moves', true),
      text('r1', 'Point 1', 60, 'Price first, then the details', true),
      text('r2', 'Point 2', 60, 'One end date, in bold', true),
      text('r3', 'Point 3', 60, 'Scope as a short list', true),
      text('r4', 'Point 4', 60, 'One question to close'),
      text('r5', 'Point 5', 60, 'Follow up once, on day 3'),
      text('r6', 'Point 6', 60, 'Keep the template for next time'),
    ],
    render: ({ b, v, h, page, pages }) => {
      const tall = h > 1200, small = h < 1000, pts = lines(v, ['r1', 'r2', 'r3', 'r4', 'r5', 'r6'])
      return <div style={box}>
        {v.label && <span style={{ ...caps, color: b.statInk }}>{v.label}</span>}
        <div style={{ ...title, fontSize: fit(v.title, 24, tall ? 76 : 64), marginTop: 18 }}>{v.title}</div>
        <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1fr 1fr', gridAutoRows: '1fr', columnGap: 24, rowGap: small ? 14 : 20, marginTop: tall ? 50 : 30 }}>
          {pts.map((r, i) => <div key={i} style={{ display: 'flex', flexDirection: small || !tall && pts.length > 4 ? 'row' : 'column', gap: small || !tall && pts.length > 4 ? 18 : 14, alignItems: 'flex-start', justifyContent: 'center', background: soft(b, 6), borderRadius: 24, padding: small ? '16px 24px' : '26px 30px' }}>
            <span style={{ fontSize: small ? 52 : 64, fontWeight: 700, lineHeight: 0.9, color: b.statInk, fontVariantNumeric: 'tabular-nums', flex: 'none' }}>{String(i + 1).padStart(2, '0')}</span>
            <span style={{ fontSize: small ? 34 : tall ? 42 : 38, lineHeight: 1.2, fontWeight: 600 }}>{r}</span>
          </div>)}
        </div>
        {foot(b, count(page, pages))}
      </div>
    },
  },
  {
    id: 'CS-015', name: 'Save and send', goal: 'Attention', note: 'a useful ask, never a reward for sharing (engagement bait)',
    slots: [
      text('title', 'Title', 50, 'Found this useful?', true),
      text('save', 'Save line', 50, 'Save it for your next quote'),
      text('send', 'Send line', 50, 'Send it to a friend who freelances'),
      text('follow', 'Follow line', 50, 'Follow for one tip a week'),
    ],
    render: ({ b, v, h, page, pages }) => {
      const tall = h > 1200, small = h < 1000, ic = tall ? 150 : small ? 110 : 128
      const ICON: Record<string, string> = { save: 'M6 3h12v18l-6-4.5L6 21z', send: 'M21 3L10 14 M21 3l-6.5 18-4.5-7-7-4.5z', follow: 'M9.5 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M2.5 21c0-4 3-7 7-7s7 3 7 7 M19 7v6 M16 10h6' }
      const rows = (['save', 'send', 'follow'] as const).filter(k => v[k]?.trim())
      return <div style={box}>
        <div style={{ ...title, fontSize: fit(v.title, 20, tall ? 120 : 100), marginTop: tall ? 40 : 0 }}>{v.title}</div>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-evenly', paddingTop: 20 }}>
          {rows.map((k, i) => <div key={k} style={{ display: 'flex', alignItems: 'center', gap: 36, paddingTop: i ? (tall ? 44 : 26) : 0, borderTop: i ? `2px solid ${soft(b, 14)}` : 'none' }}>
            <span style={{ width: ic, height: ic, flex: 'none', borderRadius: ic * 0.28, background: b.accent, display: 'grid', placeItems: 'center' }}>
              <svg width={ic * 0.5} height={ic * 0.5} viewBox="0 0 24 24" fill="none" stroke={b.onAccent} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d={ICON[k]} /></svg>
            </span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <span style={{ fontSize: tall ? 60 : 52, fontWeight: 700 }}>{k[0].toUpperCase() + k.slice(1)}</span>
              <span style={{ fontSize: tall ? 40 : small ? 34 : 36, color: b.muted, lineHeight: 1.25 }}>{v[k]}</span>
            </div>
          </div>)}
        </div>
        {foot(b, count(page, pages))}
      </div>
    },
  },
  {
    id: 'CS-016', name: 'Quiz question', goal: 'Attention', note: 'one right answer, given on the next slide (CS-017); the number is `point`',
    slots: [
      text('label', 'Label', 16, 'Quiz'),
      text('question', 'Question', 90, 'What should go on the first line of a quote?', true),
      text('a', 'Option A', 40, 'Your logo', true), text('b', 'Option B', 40, 'The price', true),
      text('c', 'Option C', 40, 'A thank-you'), text('d', 'Option D', 40, 'The terms'),
      text('next', 'Swipe line', 30, 'Answer on the next slide'),
    ],
    render: ({ b, v, h, page, pages, point }) => {
      const tall = h > 1200, small = h < 1000, opts = (['a', 'b', 'c', 'd'] as const).filter(k => v[k]?.trim()), tile = small ? 64 : 76
      return <div style={box}>
        <span style={{ ...caps, color: b.statInk }}>{v.label || 'Quiz'} · {point ?? 1}</span>
        <div style={{ ...title, fontSize: fillType(v.question, 912, h * (tall ? 0.24 : small ? 0.18 : 0.2), 104), marginTop: 18 }}>{v.question}</div>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: small ? 12 : 18, marginTop: tall ? 40 : 20 }}>
          {opts.map(k => <div key={k} style={{ display: 'flex', alignItems: 'center', gap: 24, borderRadius: 22, border: `3px solid ${soft(b, 22)}`, padding: small ? '10px 20px' : '14px 22px' }}>
            <span style={{ width: tile, height: tile, flex: 'none', borderRadius: 16, background: b.ink, color: b.bg, display: 'grid', placeItems: 'center', fontSize: tile * 0.5, fontWeight: 800 }}>{k.toUpperCase()}</span>
            <span style={{ fontSize: small ? 36 : 42, fontWeight: 600, lineHeight: 1.15 }}>{v[k]}</span>
          </div>)}
        </div>
        {v.next && <div style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: 34, fontWeight: 700, color: b.statInk, marginTop: tall ? 36 : 22 }}>{v.next.replace(/\s*→\s*$/, '')}<Arrow size={40} color={b.statInk} /></div>}
        {foot(b, count(page, pages))}
      </div>
    },
  },
  {
    id: 'CS-017', name: 'Quiz answer', goal: 'Teach', note: 'same options as the question slide; the reason is true and short',
    slots: [
      text('question', 'Question, repeated small', 90, 'What should go on the first line of a quote?'),
      text('a', 'Option A', 40, 'Your logo', true), text('b', 'Option B', 40, 'The price', true),
      text('c', 'Option C', 40, 'A thank-you'), text('d', 'Option D', 40, 'The terms'),
      text('right', 'Right option (A-D)', 1, 'B', true),
      text('why', 'Why', 140, 'Clients look for the price first. Put it where they look, and the rest reads as the reason for it.', true),
    ],
    render: ({ b, v, h, page, pages }) => {
      const tall = h > 1200, small = h < 1000, opts = (['a', 'b', 'c', 'd'] as const).filter(k => v[k]?.trim()), right = (v.right ?? '').trim().toLowerCase(), tile = small ? 56 : 66
      return <div style={box}>
        <span style={{ ...caps, color: b.statInk }}>Answer</span>
        {v.question && <div style={{ fontSize: small ? 32 : 36, color: b.muted, lineHeight: 1.25, marginTop: 14 }}>{v.question}</div>}
        <div style={{ display: 'flex', flexDirection: 'column', gap: small ? 10 : 14, marginTop: tall ? 40 : 22 }}>
          {opts.map(k => { const on = k === right
            return <div key={k} style={{ display: 'flex', alignItems: 'center', gap: 22, borderRadius: 20, padding: small ? '8px 18px' : '12px 20px', background: on ? b.accent : 'transparent', color: on ? b.onAccent : b.muted, border: on ? 'none' : `2px dashed ${soft(b, 22)}` }}>
              <span style={{ width: tile, height: tile, flex: 'none', borderRadius: 14, display: 'grid', placeItems: 'center', fontSize: tile * 0.5, fontWeight: 800, background: on ? b.onAccent : 'transparent', color: on ? b.accent : b.muted, border: on ? 'none' : `3px solid ${soft(b, 30)}`, boxSizing: 'border-box' }}>{k.toUpperCase()}</span>
              <span style={{ flex: 1, fontSize: on ? (small ? 40 : 46) : (small ? 32 : 36), fontWeight: on ? 800 : 500, textDecoration: on ? 'none' : 'line-through', textDecorationThickness: 2 }}>{v[k]}</span>
              {on && <Tick color={b.onAccent} s={small ? 44 : 54} />}
            </div> })}
        </div>
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', marginTop: tall ? 30 : 18 }}>
          <div style={{ borderLeft: `10px solid ${b.accent}`, paddingLeft: 30, fontSize: fillType(v.why, 860, h * (tall ? 0.24 : 0.2), small ? 42 : 50, 1.3), lineHeight: 1.3, fontWeight: 600 }}>{v.why}</div>
        </div>
        {foot(b, count(page, pages))}
      </div>
    },
  },
  {
    id: 'CS-018', name: 'Product card', goal: 'Product', note: 'one product per slide, same layout on every card; price current',
    slots: [
      { key: 'photo', label: 'Product photo', max: 0, value: '', image: true },
      text('name', 'Product name', 30, 'Desk lamp, small', true),
      text('price', 'Price', 12, '€ [price]', true),
      text('f1', 'Feature 1', 40, 'Dims with one touch', true), text('f2', 'Feature 2', 40, 'Charges your phone'), text('f3', 'Feature 3', 40, 'Fits a 40 cm shelf'),
      text('cta', 'Button', 16, 'Shop'),
    ],
    render: ({ b, v, h, page, pages }) => {
      const tall = h > 1200, small = h < 1000, fs = lines(v, ['f1', 'f2', 'f3']).slice(0, small ? 2 : 3)
      return <div style={box}>
        <div style={{ flex: 1, minHeight: 0, position: 'relative' }}>
          <Pic src={v.photo} b={b} label="Product photo" style={{ position: 'absolute', inset: 0, borderRadius: 30, padding: 24 }} />
          {page && pages ? <span style={{ position: 'absolute', top: 20, right: 20, background: b.ink, color: b.bg, borderRadius: 999, padding: '8px 22px', fontSize: 26, fontWeight: 700 }}>{page} of {pages}</span> : null}
        </div>
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 24, marginTop: tall ? 36 : 22 }}>
          <span style={{ ...title, fontSize: fit(v.name, 16, tall ? 72 : 60) }}>{v.name}</span>
          <span style={{ ...title, fontSize: tall ? 72 : 60, color: b.statInk, whiteSpace: 'nowrap' }}>{v.price}</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 24, marginTop: small ? 12 : 20 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: small ? 6 : 10 }}>
            {fs.map((f, i) => <span key={i} style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: small ? 30 : 34 }}><Tick color={b.statInk} s={32} />{f}</span>)}
          </div>
          {v.cta && <span style={{ background: b.accent, color: b.onAccent, borderRadius: 999, padding: '20px 40px', fontSize: 34, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 12, flex: 'none' }}>{v.cta}<Arrow size={34} color={b.onAccent} /></span>}
        </div>
        {foot(b, '')}
      </div>
    },
  },
  {
    id: 'CS-019', name: 'FAQ slide', goal: 'Trust', note: 'questions clients really ask; `point` lights the question in the row',
    slots: [
      text('total', 'Number of questions', 1, '5', true),
      text('question', 'Question', 90, 'Can I change the scope after I sign?', true),
      text('answer', 'Answer', 220, 'Yes. Small changes are free in the first week. Bigger ones get a new line on the quote, priced before we start, so nothing appears on the invoice you didn’t see.', true),
      text('more', 'Line under', 50, 'Something else? Ask in the comments'),
    ],
    render: ({ b, v, h, page, pages, point }) => {
      const tall = h > 1200, small = h < 1000, n = Math.min(8, Math.max(1, parseInt(v.total) || 5)), now = Math.min(n, point ?? 1)
      return <div style={box}>
        <div style={{ display: 'flex', gap: 10 }}>
          {Array.from({ length: n }, (_, i) => { const at = i + 1 === now, done = i + 1 < now
            return <span key={i} style={{ flex: 1, textAlign: 'center', padding: '10px 0', borderRadius: 14, fontSize: 26, fontWeight: 800, background: at ? b.accent : done ? soft(b, 14) : 'transparent', color: at ? b.onAccent : done ? b.ink : b.muted, border: at || done ? 'none' : `2px solid ${soft(b, 22)}` }}>Q{i + 1}</span> })}
        </div>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: tall ? 40 : small ? 18 : 28 }}>
          <div style={{ display: 'flex', gap: 24, alignItems: 'flex-start' }}>
            <span style={{ ...title, fontSize: small ? 80 : 100, lineHeight: 0.8, color: b.statInk, flex: 'none' }}>Q</span>
            <div style={{ ...title, fontSize: fillType(v.question, 800, h * (tall ? 0.2 : 0.17), 88) }}>{v.question}</div>
          </div>
          <div style={{ display: 'flex', gap: 24, alignItems: 'flex-start' }}>
            <span style={{ ...title, fontSize: small ? 80 : 100, lineHeight: 0.8, color: soft(b, 35), flex: 'none' }}>A</span>
            <div style={{ fontSize: fillType(v.answer, 800, h * (tall ? 0.3 : small ? 0.26 : 0.28), small ? 40 : 46, 1.35), lineHeight: 1.35 }}>{v.answer}</div>
          </div>
        </div>
        {v.more && <div style={{ fontSize: 32, fontWeight: 700, borderTop: `2px solid ${soft(b, 14)}`, paddingTop: 22 }}>{v.more}</div>}
        {foot(b, count(page, pages))}
      </div>
    },
  },
  {
    id: 'CS-020', name: 'Pros and cons', goal: 'Teach', note: 'your own honest test; say if a brand paid or gave you the item',
    slots: [
      text('kicker', 'Small line', 20, 'Tested for a month'),
      text('name', 'What you reviewed', 30, 'Signable quote links', true),
      text('score', 'Score out of 5', 3, '4', true),
      { key: 'photo', label: 'Picture of it', max: 0, value: '', image: true },
      text('pros', 'Pros, split by ;', 120, 'Clients sign from the phone;You see when it’s opened;No printing, no scanning', true),
      text('cons', 'Cons, split by ;', 120, 'Some clients still want a PDF;A monthly cost', true),
      text('verdict', 'Verdict', 70, 'Worth it if you send more than [n] quotes a month.', true),
    ],
    render: ({ b, v, h, page, pages }) => {
      const tall = h > 1200, small = h < 1000, sc = Math.min(5, Math.max(0, num(v.score) || 0)), th = tall ? 190 : small ? 120 : 140
      const col = (head: string, items: string[], good: boolean) => <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: small ? 10 : 16, background: soft(b, 6), borderRadius: 24, padding: small ? '18px 22px' : '24px 28px' }}>
        <span style={{ ...caps, color: good ? b.statInk : b.muted }}>{head}</span>
        {items.slice(0, 4).map((t, i) => <span key={i} style={{ display: 'flex', gap: 12, alignItems: 'flex-start', fontSize: small ? 30 : tall ? 40 : 34, lineHeight: 1.22 }}>
          {good ? <Tick color={b.statInk} s={32} /> : <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke={b.muted} strokeWidth="3" strokeLinecap="round" style={{ flex: 'none' }}><path d="M6 6l12 12M18 6L6 18" /></svg>}{t}</span>)}
      </div>
      return <div style={box}><div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
          <span style={{ width: th, height: th, flex: 'none', borderRadius: 24, overflow: 'hidden', background: soft(b, 8), display: 'grid', placeItems: 'center' }}>
            {v.photo ? <img src={v.photo} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              : <svg viewBox="40 20 220 220" width={th} height={th}><circle cx="150" cy="130" r="92" fill={b.accent} /><g stroke={b.ink} strokeWidth="5" strokeLinejoin="round">{OBJECTS[1](b.bg, b.accent)}</g></svg>}
          </span>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, minWidth: 0 }}>
            {v.kicker && <span style={{ ...caps, color: b.muted }}>{v.kicker}</span>}
            <span style={{ ...title, fontSize: fit(v.name, 16, tall ? 68 : 58) }}>{v.name}</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              {[0, 1, 2, 3, 4].map(i => <span key={i} style={{ width: 30, height: 30, borderRadius: '50%', boxSizing: 'border-box', background: i < sc ? b.accent : 'transparent', border: `3px solid ${i < sc ? b.ink : soft(b, 30)}` }} />)}
              <span style={{ fontSize: 30, fontWeight: 800, marginLeft: 8 }}>{v.score}/5</span>
            </span>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 18, marginTop: tall ? 40 : 24 }}>
          {col('Pros', list(v.pros), true)}{col('Cons', list(v.cons), false)}
        </div>
        <div style={{ marginTop: tall ? 30 : 18, background: b.accent, color: b.onAccent, borderRadius: 22, padding: small ? '18px 26px' : '24px 30px', fontSize: small ? 32 : 36, fontWeight: 700, lineHeight: 1.25 }}>{v.verdict}</div>
        </div>{foot(b, count(page, pages))}
      </div>
    },
  },
]

/** The layout a slide is drawn with: one made for carousels, or any concept of the library. */
export const layoutOf = (id: string): Concept | undefined => SLIDE_LAYOUTS.find(each => each.id === id) ?? CONCEPTS.find(each => each.id === id)
