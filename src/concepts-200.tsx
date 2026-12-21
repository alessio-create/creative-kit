import type { CSSProperties, ReactNode } from 'react'
import type { Brand } from './brand'
import { fill, fillType, fit, SYSTEM, tight } from './concept-kit'
import { lines, text } from './concepts-more'
import { OBJECTS, Pic, Stage } from './concepts-best'
import { Arrow, button, caps, chip, col, head, list, pad, size, soft, Tick } from './concepts-more2'
import type { Concept } from './concepts'

// The last twelve single images, from formats the library still missed: an unboxing, a flat lay, a sign, a word behind
// the product, a how-to card (Pinterest), a hiring post, a milestone, an event recap, a gift guide, a day behind the
// scenes, a launch teaser and a quiz invitation. Empty picture slots draw the shared product on its plinth.
const W = 1080
const M = 72
const MARKER = "'Permanent Marker', Kalam, cursive"
const KRAFT = '#d6b585', KRAFT_DARK = '#b58d5a', CARD_INK = '#1d1a16'
const pic = (key: string, label: string) => ({ key, label, max: 0, value: '', image: true })
/** The dashed "a photo goes here" chip, as the shared stage draws it. */
const PhotoChip = ({ b, label, style }: { b: Brand; label: string; style?: CSSProperties }) => <span style={{ display: 'flex', alignItems: 'center', gap: 12, background: b.bg, color: b.ink, border: `2px dashed ${b.muted}`, borderRadius: 999, padding: '8px 22px', fontSize: 24, fontWeight: 600, fontFamily: SYSTEM, whiteSpace: 'nowrap', ...style }}>
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke={b.ink} strokeWidth="2" strokeLinejoin="round"><path d="M3 8h4l2-3h6l2 3h4v12H3z" /><circle cx="12" cy="13.5" r="3.6" /></svg>{label}
</span>

export const LAST_CONCEPTS: Concept[] = [
  {
    id: 'CN-169', name: 'Unboxing', goal: 'Product', note: 'your own box and everything that really ships in it',
    slots: [text('sticker', 'Chip', 20, 'Just arrived'), text('headline', 'Headline', 60, 'It arrived. Here’s what’s inside.', true),
      text('i1', 'In the box 1', 28, 'The bottle, 750 ml', true), text('i2', 'In the box 2', 28, 'A spare leak-proof lid', true), text('i3', 'In the box 3', 28, 'A cleaning brush'), text('i4', 'In the box 4', 28, 'A handwritten thank-you card'),
      text('note', 'Line under', 60, 'Free returns for [n] days'), pic('photo', 'Unboxing photo')],
    render: ({ b, v, h }) => {
      const { tall, small } = size(h), items = lines(v, ['i1', 'i2', 'i3', 'i4']), side = !tall
      const box = v.photo ? <Pic src={v.photo} b={b} label="" style={{ flex: 1, minHeight: 0, minWidth: 0, borderRadius: 28 }} />
        : <div style={{ flex: 1, minHeight: 0, minWidth: 0, position: 'relative', ...col, alignItems: 'center', justifyContent: 'flex-end' }}>
          <svg viewBox="0 0 400 380" style={{ flex: 1, minHeight: 0, width: '100%' }}>
            <g stroke={b.ink} strokeWidth="4" strokeLinejoin="round">
              {[0, 1, 2].map(i => <path key={i} d={`M${200 + (i - 1) * 70} 40 v-22 M${200 + (i - 1) * 90} 64 l${(i - 1) * 16} -16`} stroke={b.statInk} strokeWidth="6" strokeLinecap="round" />)}
              <path d="M80 200 L120 150 H280 L320 200 Z" fill={KRAFT_DARK} />
              <g transform="translate(70 -10) scale(1.1)">{OBJECTS[0](b.bg, b.accent)}</g>
              <path d="M84 200 l30 -26 l26 20 l30 -28 l30 26 l30 -26 l30 28 l24 -20 l22 26 Z" fill={soft(b, 16)} />
              <path d="M80 200 L20 250 L70 262 L120 210 Z" fill={KRAFT} />
              <path d="M320 200 L380 250 L330 262 L280 210 Z" fill={KRAFT} />
              <rect x="80" y="200" width="240" height="160" fill={KRAFT} />
              <rect x="176" y="200" width="48" height="160" fill={b.accent} />
              <path d="M100 330 h44 M100 342 h28" stroke={CARD_INK} strokeWidth="5" strokeLinecap="round" />
            </g>
          </svg>
          <PhotoChip b={b} label="Your unboxing photo" style={{ marginTop: 12 }} />
        </div>
      const inBox = <div style={{ ...col, flex: side ? '0 0 380px' : 'none', justifyContent: 'center', gap: small ? 10 : 16 }}>
        <span style={caps(b)}>In the box</span>
        <div style={{ ...col, display: tall ? 'grid' : 'flex', gridTemplateColumns: '1fr 1fr', columnGap: 30 }}>
          {items.map((t, i) => <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 16, padding: small ? '12px 0' : '16px 0', borderTop: `2px solid ${soft(b, 14)}`, fontSize: small ? 30 : 34, fontWeight: 600, lineHeight: 1.2 }}><Tick color={b.statInk} s={34} />{t}</div>)}
        </div>
      </div>
      return <div style={{ ...fill, padding: pad(h), gap: tall ? 30 : small ? 14 : 20 }}>
        {v.sticker && <span style={{ ...chip(b), transform: 'rotate(-3deg)' }}>{v.sticker}</span>}
        {head(v.headline, b, tall ? 96 : small ? 72 : 84)}
        <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: side ? 'row' : 'column', gap: side ? 40 : 28 }}>{box}{inBox}</div>
        {v.note && <span style={{ fontSize: small ? 28 : 32, color: b.muted }}>{v.note}</span>}
      </div>
    },
  },
  {
    id: 'CN-170', name: 'Flat lay', goal: 'Product', note: 'items you really use or sell; prices current',
    slots: [text('title', 'Title', 50, 'What’s on my desk this month', true),
      text('i1', 'Item 1', 22, 'Dot-grid notebook', true), text('p1', 'Detail 1', 14, '€ [price]'), text('i2', 'Item 2', 22, 'Stoneware mug', true), text('p2', 'Detail 2', 14, '€ [price]'),
      text('i3', 'Item 3', 22, 'Phone stand', true), text('p3', 'Detail 3', 14, '€ [price]'), text('i4', 'Item 4', 22, 'Fineliner pen'), text('p4', 'Detail 4', 14, '€ [price]'),
      text('i5', 'Item 5', 22, 'Desk plant'), text('p5', 'Detail 5', 14, 'free cutting'), pic('photo', 'Flat lay photo, from above')],
    render: ({ b, v, h }) => {
      const { tall, small } = size(h), items = [1, 2, 3, 4, 5].map(n => ({ n: v[`i${n}`], p: v[`p${n}`] })).filter(x => x.n?.trim())
      const rows = Math.ceil(items.length / 2), legendH = rows * (small ? 58 : 66), top = tall ? 210 : small ? 130 : 160
      const pw = W - 2 * M, ph = h - top - legendH - (tall ? 150 : small ? 80 : 110), s = Math.min(ph / 560, 1.25)
      const st = { stroke: b.ink, strokeWidth: 4, strokeLinejoin: 'round' as const }
      const draw: ((k: number) => ReactNode)[] = [
        () => <g {...st}><rect x="-75" y="-95" width="150" height="190" rx="10" fill={b.bg} /><rect x="-75" y="-95" width="26" height="190" fill={b.accent} /><path d="M52 -95 v190" strokeWidth="6" /></g>,
        () => <g {...st}><rect x="40" y="-16" width="40" height="32" rx="14" fill={b.bg} /><circle r="58" fill={b.bg} /><circle r="42" fill={soft(b, 45)} /></g>,
        () => <g {...st}><rect x="-50" y="-98" width="100" height="196" rx="18" fill={b.ink} /><rect x="-40" y="-84" width="80" height="168" rx="10" fill={b.accent} /><circle cy="-74" r="4" fill={b.ink} /></g>,
        () => <g {...st}><rect x="-10" y="-110" width="20" height="220" rx="10" fill={b.bg} /><rect x="-10" y="-110" width="20" height="70" rx="10" fill={b.accent} /><path d="M-10 100 L0 124 L10 100" fill={b.ink} /></g>,
        () => <g {...st}>{[0, 1, 2, 3, 4, 5].map(i => <ellipse key={i} cx="0" cy="-52" rx="22" ry="52" fill={b.accent} transform={`rotate(${i * 60})`} />)}<circle r="34" fill={soft(b, 25)} /></g>,
      ]
      const at = [[0.22, 0.42, -6], [0.56, 0.24, 0], [0.84, 0.56, 10], [0.52, 0.72, -62], [0.1, 0.86, 0]]
      return <div style={{ ...fill, padding: pad(h), gap: tall ? 30 : small ? 14 : 22 }}>
        {head(v.title, b, tall ? 76 : small ? 58 : 64)}
        <div style={{ flex: 1, minHeight: 0, position: 'relative', borderRadius: 30, overflow: 'hidden', background: `repeating-linear-gradient(90deg, ${soft(b, 9)} 0 3px, ${soft(b, 7)} 3px 46px)` }}>
          {v.photo ? <img src={v.photo} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
            : <svg width={pw} height={ph} viewBox={`0 0 ${pw} ${ph}`} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
              {items.map((_, i) => { const [fx, fy, r] = at[i]; return <g key={i} transform={`translate(${fx * pw} ${fy * ph}) rotate(${r}) scale(${s})`}>
                <g transform="translate(6 8)" opacity=".18">{draw[i](i)}</g>{draw[i](i)}</g> })}
              {items.map((_, i) => { const [fx, fy] = at[i]; return <g key={`d${i}`} transform={`translate(${fx * pw + 70 * s} ${fy * ph - 80 * s})`}>
                <circle r="26" fill={b.ink} /><text y="10" textAnchor="middle" fontSize="28" fontWeight="800" fill={b.bg} fontFamily={SYSTEM}>{i + 1}</text></g> })}
            </svg>}
          {!v.photo && <PhotoChip b={b} label="Your flat lay photo" style={{ position: 'absolute', right: 20, bottom: 20 }} />}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', columnGap: 36 }}>
          {items.map((x, i) => <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 14, height: small ? 58 : 66, borderTop: `2px solid ${soft(b, 14)}` }}>
            <span style={{ width: 40, height: 40, flex: 'none', borderRadius: '50%', background: b.ink, color: b.bg, display: 'grid', placeItems: 'center', fontSize: 24, fontWeight: 800 }}>{i + 1}</span>
            <span style={{ flex: 1, fontSize: small ? 28 : 30, fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{x.n}</span>
            {x.p && <span style={{ fontSize: 26, color: b.muted, whiteSpace: 'nowrap' }}>{x.p}</span>}
          </div>)}
        </div>
      </div>
    },
  },
  {
    id: 'CN-171', name: 'Sign on a stick', goal: 'Attention', note: 'one claim you can prove; a photo of a real person holding it beats the drawing',
    slots: [text('sign', 'Sign, *marked words*', 70, 'We reply to every enquiry *within 2 hours*.', true), text('line', 'Line under', 60, 'Even on Fridays. Try us.'), pic('photo', 'Photo behind')],
    render: ({ b, v, h }) => {
      const { tall, small } = size(h), sw = 880, sh = Math.round(h * (tall ? 0.5 : 0.56)), sy = Math.round(h * (tall ? 0.12 : 0.07)), sx = (W - sw) / 2
      const words = v.sign.split(/\*(.+?)\*/).map((p, i) => i % 2 ? <span key={i} style={{ backgroundImage: `linear-gradient(${b.accent}, ${b.accent})`, backgroundRepeat: 'no-repeat', backgroundSize: '100% .42em', backgroundPosition: '0 88%', boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone' }}>{p}</span> : <span key={i}>{p}</span>)
      return <div style={fill}>
        {v.photo ? <><img src={v.photo} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} /><div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,.35)' }} /></>
          : <div style={{ position: 'absolute', left: 0, right: 0, top: small ? -270 : 0, bottom: small ? -670 : 0, background: `radial-gradient(ellipse at 50% 30%, ${soft(b, 12)}, ${b.bg} 70%)` }} />}
        <div style={{ position: 'absolute', left: 640, top: sy + sh - 30, width: 56, bottom: small ? -670 : 0, background: `linear-gradient(90deg, #8a5d33, #b07c48 45%, #8a5d33)`, boxShadow: '0 0 0 4px rgba(0,0,0,.25)' }} />
        <div style={{ position: 'absolute', left: sx, top: sy, width: sw, height: sh, transform: 'rotate(-2.5deg)', background: KRAFT, boxShadow: '0 30px 70px rgba(0,0,0,.35), inset 0 0 0 10px rgba(0,0,0,.04)', clipPath: 'polygon(0 1%, 22% 0, 51% 1.5%, 79% 0, 100% 1%, 99.4% 34%, 100% 71%, 99.2% 100%, 63% 98.8%, 31% 100%, 0 99%, .6% 62%)', display: 'grid', placeItems: 'center', padding: '50px 60px', boxSizing: 'border-box' }}>
          <div style={{ fontFamily: MARKER, color: CARD_INK, fontSize: fillType(v.sign, sw - 120, sh - 100, 124, 1.2), lineHeight: 1.2, textAlign: 'center' }}>{words}</div>
        </div>
        {v.line && <div style={{ position: 'absolute', left: M, width: 520, bottom: tall ? 90 : small ? 40 : 60, fontSize: small ? 36 : 40, fontWeight: 700, lineHeight: 1.2, color: v.photo ? '#fff' : b.ink }}>{v.line}</div>}
      </div>
    },
  },
  {
    id: 'CN-172', name: 'Word behind the product', goal: 'Product', note: 'a cut-out photo of the real product (transparent PNG)',
    slots: [text('word', 'Big word', 10, 'QUIET', true), text('headline', 'Headline', 60, 'The desk fan you forget is on.', true), text('cta', 'Button', 20, 'Shop the fan'), pic('photo', 'Cut-out product photo')],
    render: ({ b, v, h }) => {
      const { tall, small } = size(h), word = v.word.trim(), fs = Math.round(Math.min(h * 0.34, 980 / (Math.max(word.length, 3) * 0.64)))
      const wy = Math.round(h * (tall ? 0.14 : 0.06)), foot = tall ? 230 : small ? 180 : 180, py = wy + fs * 0.42
      return <div style={fill}>
        <div style={{ ...tight, position: 'absolute', left: 0, right: 0, top: wy, textAlign: 'center', fontSize: fs, lineHeight: 0.9, letterSpacing: '-.04em', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>{word}</div>
        <div style={{ position: 'absolute', left: 140, right: 140, top: py, bottom: foot, display: 'flex', justifyContent: 'center' }}>
          {v.photo ? <img src={v.photo} alt="" style={{ width: '100%', height: '100%', objectFit: 'contain', filter: 'drop-shadow(0 30px 40px rgba(0,0,0,.35))' }} /> : <Stage b={b} label="Your cut-out product" place="flex-start" />}
        </div>
        <div style={{ position: 'absolute', left: M, right: M, bottom: tall ? 80 : small ? 40 : 54, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 30 }}>
          <span style={{ ...tight, fontSize: fit(v.headline, 26, tall ? 66 : 54), lineHeight: 1.1 }}>{v.headline}</span>
          {v.cta && <span style={{ ...button(b), alignSelf: 'center', flex: 'none' }}>{v.cta}</span>}
        </div>
      </div>
    },
  },
  {
    id: 'CN-173', name: 'How-to card', goal: 'Teach', note: 'steps you have tested; time and level honest',
    slots: [text('title', 'Title', 60, 'How to write a quote in 20 minutes', true), text('time', 'Time', 12, '20 min'), text('level', 'Level', 12, 'Easy'),
      text('need', 'You need, split by ;', 90, 'Your last quote;Your price list;The client’s brief;A timer'),
      text('s1', 'Step 1', 60, 'Write the price on the first line', true), text('s2', 'Step 2', 60, 'List the scope in five lines or fewer', true), text('s3', 'Step 3', 60, 'Add one end date, in bold', true),
      text('s4', 'Step 4', 60, 'Close with one yes-or-no question'), text('s5', 'Step 5', 60, ''), pic('photo', 'Result photo')],
    render: ({ b, v, h }) => {
      const { tall, small } = size(h), need = list(v.need).slice(0, 5), steps = lines(v, ['s1', 's2', 's3', 's4', 's5']).slice(0, tall ? 5 : 4)
      const ic = (d: string) => <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke={b.ink} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ flex: 'none' }}><path d={d} /></svg>
      const meta = [[v.time, 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2'], [v.level, 'M5 20v-5M12 20V10M19 20V4'], [need.length ? `${need.length} things` : '', 'M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01']].filter(m => m[0])
      return <div style={{ ...fill, padding: pad(h), gap: tall ? 26 : small ? 12 : 18 }}>
        {head(v.title, b, tall ? 74 : small ? 56 : 62)}
        <div style={{ display: 'flex', gap: 14 }}>{meta.map(([t, d], i) => <span key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 22px', borderRadius: 999, border: `2px solid ${soft(b, 25)}`, fontSize: 28, fontWeight: 700 }}>{ic(d)}{t}</span>)}</div>
        {<Pic src={v.photo} b={b} label="Your result photo" style={{ flex: 1, minHeight: 0, borderRadius: 26, padding: 18 }} />}
        <div style={{ display: 'flex', gap: 34, flex: 'none', minHeight: 0 }}>
          {need.length > 0 && <div style={{ ...col, width: 300, flex: 'none', gap: small ? 8 : 10, background: soft(b, 6), borderRadius: 22, padding: small ? '18px 22px' : '22px 26px', boxSizing: 'border-box' }}>
            <span style={{ ...caps(b), fontSize: 26 }}>You need</span>
            {need.map((n, i) => <span key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', fontSize: 28, lineHeight: 1.2 }}><span style={{ width: 12, height: 12, borderRadius: 3, background: b.accent, marginTop: 11, flex: 'none' }} />{n}</span>)}
          </div>}
          <div style={{ ...col, flex: 1, justifyContent: 'space-between', gap: small ? 8 : 12 }}>
            {steps.map((s, i) => <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
              <span style={{ width: 50, height: 50, flex: 'none', borderRadius: '50%', background: b.accent, color: b.onAccent, display: 'grid', placeItems: 'center', fontSize: 28, fontWeight: 800 }}>{i + 1}</span>
              <span style={{ fontSize: small ? 30 : 32, fontWeight: 600, lineHeight: 1.2 }}>{s}</span>
            </div>)}
          </div>
        </div>
      </div>
    },
  },
  {
    id: 'CN-174', name: 'We’re hiring', goal: 'Trust', note: 'a real opening; pay range stated (EU Pay Transparency Directive 2023/970, art. 5)',
    slots: [text('chip', 'Chip', 20, 'We’re hiring'), text('role', 'Role', 40, 'Junior designer', true), text('meta', 'Details, split by ;', 60, 'Remote;Full-time;€ [salary range]', true),
      text('y1', 'You’ll 1', 50, 'Design quotes clients want to sign', true), text('y2', 'You’ll 2', 50, 'Work with a team of [n]'), text('y3', 'You’ll 3', 50, 'Sit in on real client calls'),
      text('seat', 'Tag on the chair', 14, 'Your seat?'), text('apply', 'How to apply', 60, 'Apply by [date] · link in bio', true)],
    render: ({ b, v, h }) => {
      const { tall, small } = size(h), you = lines(v, ['y1', 'y2', 'y3']), cw = tall ? 400 : small ? 250 : 300
      return <div style={{ ...fill, padding: pad(h), gap: tall ? 30 : small ? 12 : 20 }}>
        {v.chip && <span style={chip(b)}>{v.chip}</span>}
        <div style={{ ...tight, fontSize: fillType(v.role, 936, h * (tall ? 0.2 : 0.16), tall ? 150 : 120), lineHeight: 1 }}>{v.role}</div>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>{list(v.meta).map((m, i) => <span key={i} style={{ padding: '10px 24px', borderRadius: 999, background: soft(b, 8), border: `2px solid ${soft(b, 20)}`, fontSize: 28, fontWeight: 700 }}>{m}</span>)}</div>
        <div style={{ flex: 1, minHeight: 0, display: 'flex', alignItems: 'center', gap: 30 }}>
          <div style={{ ...col, flex: 1, gap: small ? 12 : 18 }}>
            <span style={caps(b)}>You’ll</span>
            {you.map((y, i) => <div key={i} style={{ display: 'flex', gap: 16, alignItems: 'flex-start', fontSize: small ? 30 : tall ? 40 : 34, lineHeight: 1.22, fontWeight: 600 }}><Arrow color={b.statInk} s={34} />{y}</div>)}
          </div>
          <div style={{ width: cw, flex: 'none', position: 'relative', ...col, alignItems: 'center' }}>
            {v.seat && <span style={{ position: 'relative', zIndex: 1, marginBottom: -6, background: b.bg, border: `3px solid ${b.ink}`, borderRadius: 12, padding: '8px 20px', fontSize: 28, fontWeight: 800, transform: 'rotate(6deg)', whiteSpace: 'nowrap' }}>{v.seat}</span>}
            <svg viewBox="0 0 200 250" width={cw} height={cw * 1.25}>
              <g stroke={b.ink} strokeWidth="5" strokeLinejoin="round" strokeLinecap="round">
                <path d="M100 4 V22" />
                <rect x="48" y="22" width="104" height="112" rx="30" fill={b.accent} />
                <path d="M30 120 V150 M170 120 V150" />
                <rect x="36" y="140" width="128" height="30" rx="14" fill={b.accent} />
                <rect x="94" y="170" width="12" height="38" fill={b.ink} />
                <path d="M100 208 L40 226 M100 208 L160 226 M100 208 L100 232" />
                {[[40, 230], [160, 230], [100, 238]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="8" fill={b.bg} />)}
              </g>
            </svg>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 20, background: b.accent, color: b.onAccent, borderRadius: 22, padding: small ? '18px 30px' : '24px 34px', fontSize: small ? 32 : 36, fontWeight: 700 }}>
          <span>{v.apply}</span><Arrow color={b.onAccent} s={40} />
        </div>
      </div>
    },
  },
  {
    id: 'CN-175', name: 'Milestone', goal: 'Trust', note: 'the number is real and dated; thank the people, not yourself',
    slots: [text('number', 'Number', 6, '[n]', true), text('unit', 'What it counts', 20, 'years', true), text('since', 'Since', 20, 'Since [year]'),
      text('headline', 'Headline', 60, 'Thank you for every quote you signed with us.', true), text('thanks', 'Thank-you line', 90, 'To [n] clients, and a team of [n] who answer every message.')],
    render: ({ b, v, h }) => {
      const { tall, small } = size(h), n = v.number.trim(), ns = Math.round(Math.min(tall ? 460 : small ? 300 : 360, 900 / (Math.max(n.length, 2) * 0.62)))
      const rnd = (i: number) => { const t = Math.sin(i * 12.9898) * 43758.5453; return t - Math.floor(t) }
      const bits = Array.from({ length: 90 }, (_, i) => ({ x: 30 + rnd(i) * 1020, y: 20 + rnd(i + 99) * (h - 40), r: (i * 47) % 180, w: 14 + (i % 3) * 8, c: i % 3 === 0 ? b.accent : i % 3 === 1 ? soft(b, 45) : b.statInk, round: i % 4 === 0 })).filter(p => p.x < 190 || p.x > 890 || p.y < h * 0.1 || p.y > h * 0.9)
      return <div style={{ ...fill, padding: pad(h), alignItems: 'center', textAlign: 'center', justifyContent: 'center', gap: tall ? 30 : small ? 12 : 20 }}>
        <svg width={W} height={h} style={{ position: 'absolute', inset: 0 }}>
          {bits.map((p, i) => p.round ? <circle key={i} cx={p.x} cy={p.y} r={p.w / 2} fill={p.c} opacity=".8" /> : <rect key={i} x={p.x} y={p.y} width={p.w} height={p.w * 0.45} rx="2" fill={p.c} opacity=".85" transform={`rotate(${p.r} ${p.x} ${p.y})`} />)}
        </svg>
        {v.since && <span style={{ ...caps(b), position: 'relative' }}>{v.since}</span>}
        <div style={{ position: 'relative', ...col, alignItems: 'center' }}>
          <span style={{ ...tight, fontSize: ns, lineHeight: 0.85, letterSpacing: '-.05em', color: b.statInk, background: b.bg, padding: '0 20px' }}>{n}</span>
          <span style={{ position: 'relative', marginTop: small ? -10 : -20, background: b.accent, color: b.onAccent, fontSize: small ? 44 : 56, fontWeight: 800, padding: '10px 70px', clipPath: 'polygon(0 0, 100% 0, 94% 50%, 100% 100%, 0 100%, 6% 50%)', textTransform: 'uppercase', letterSpacing: '.06em' }}>{v.unit}</span>
        </div>
        <div style={{ ...tight, position: 'relative', fontSize: fit(v.headline, 30, tall ? 76 : small ? 56 : 64), lineHeight: 1.1, maxWidth: 900, background: b.bg, padding: '6px 16px' }}>{v.headline}</div>
        {v.thanks && <span style={{ position: 'relative', fontSize: small ? 30 : 34, color: b.muted, lineHeight: 1.3, maxWidth: 820, background: b.bg, padding: '4px 16px' }}>{v.thanks}</span>}
      </div>
    },
  },
  {
    id: 'CN-176', name: 'Event recap', goal: 'Trust', note: 'your own photos, with consent of the people shown; counts from the sign-in list',
    slots: [text('kicker', 'Small line', 30, 'Recap · [event name]'), text('title', 'Title', 60, 'Thank you for coming. Here’s the day in numbers.', true),
      pic('img1', 'Event photo 1'), pic('img2', 'Event photo 2'), pic('img3', 'Event photo 3'),
      text('n1', 'Number 1', 6, '[n]', true), text('l1', 'Label 1', 24, 'people in the room', true), text('n2', 'Number 2', 6, '[n]'), text('l2', 'Label 2', 24, 'talks'),
      text('n3', 'Number 3', 6, '[n]'), text('l3', 'Label 3', 24, 'questions asked'), text('next', 'Next line', 50, 'Next one: [date]. Join the list.')],
    render: ({ b, v, h }) => {
      const { tall, small } = size(h), stats = [1, 2, 3].map(k => ({ n: v[`n${k}`], l: v[`l${k}`] })).filter(x => x.n?.trim())
      return <div style={{ ...fill, padding: pad(h), gap: tall ? 26 : small ? 12 : 18 }}>
        {v.kicker && <span style={caps(b)}>{v.kicker}</span>}
        {head(v.title, b, tall ? 66 : small ? 50 : 56)}
        <div style={{ flex: 1, minHeight: 0, display: 'grid', gridTemplateColumns: '1.4fr 1fr', gridTemplateRows: '1fr 1fr', gap: 14 }}>
          <Pic src={v.img1} b={b} label="Event photo 1" style={{ gridRow: 'span 2', borderRadius: 24, padding: 22 }} />
          <Pic src={v.img2} b={b} label="Photo 2" style={{ borderRadius: 24, padding: 14 }} />
          <Pic src={v.img3} b={b} label="Photo 3" style={{ borderRadius: 24, padding: 14 }} />
        </div>
        <div style={{ display: 'flex', borderTop: `3px solid ${b.ink}`, paddingTop: small ? 10 : 18 }}>
          {stats.map((x, i) => <div key={i} style={{ flex: 1, ...col, gap: 4, paddingLeft: i ? 24 : 0, borderLeft: i ? `2px solid ${soft(b, 16)}` : 'none' }}>
            <span style={{ ...tight, fontSize: small ? 60 : tall ? 88 : 72, color: b.statInk, lineHeight: 1 }}>{x.n}</span>
            <span style={{ fontSize: small ? 26 : 28, color: b.muted, lineHeight: 1.2 }}>{x.l}</span>
          </div>)}
        </div>
        {v.next && <span style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: small ? 30 : 34, fontWeight: 700 }}>{v.next}<Arrow color={b.statInk} s={36} /></span>}
      </div>
    },
  },
  {
    id: 'CN-177', name: 'Gift guide', goal: 'Offer', note: 'real products in stock, prices current, the “under” price true for all',
    slots: [text('title', 'Title', 50, 'Gifts for the one who works from home', true), text('sub', 'Line under', 40, 'All under € [price]'),
      text('g1', 'Gift 1', 24, 'Desk lamp, small', true), text('p1', 'Price 1', 10, '€ [price]', true), pic('img1', 'Gift 1 photo'),
      text('g2', 'Gift 2', 24, 'Stoneware mug', true), text('p2', 'Price 2', 10, '€ [price]', true), pic('img2', 'Gift 2 photo'),
      text('g3', 'Gift 3', 24, 'Linen notebook', true), text('p3', 'Price 3', 10, '€ [price]', true), pic('img3', 'Gift 3 photo'),
      text('g4', 'Gift 4', 24, 'Wool desk mat', true), text('p4', 'Price 4', 10, '€ [price]', true), pic('img4', 'Gift 4 photo')],
    render: ({ b, v, h }) => {
      const { tall, small } = size(h)
      return <div style={{ ...fill, padding: pad(h), gap: tall ? 28 : small ? 12 : 18 }}>
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 24 }}>
          {head(v.title, b, tall ? 72 : small ? 54 : 60, { flex: 1 })}
          <svg width={small ? 80 : 100} height={small ? 80 : 100} viewBox="0 0 200 200" style={{ flex: 'none' }}><g stroke={b.ink} strokeWidth="8" strokeLinejoin="round"><rect x="34" y="92" width="132" height="96" fill={b.bg} /><rect x="22" y="64" width="156" height="32" fill={b.bg} /><rect x="90" y="64" width="20" height="124" fill={b.accent} /><path d="M100 64 C 70 20, 40 40, 66 64 Z M100 64 C 130 20, 160 40, 134 64 Z" fill={b.accent} /></g></svg>
        </div>
        {v.sub && <span style={{ alignSelf: 'flex-start', marginTop: -6, fontSize: small ? 30 : 34, fontWeight: 700, borderBottom: `6px solid ${b.accent}` }}>{v.sub}</span>}
        <div style={{ flex: 1, minHeight: 0, display: 'grid', gridTemplateColumns: '1fr 1fr', gridTemplateRows: '1fr 1fr', gap: 16 }}>
          {[1, 2, 3, 4].map(k => <div key={k} style={{ position: 'relative', ...col, borderRadius: 24, background: soft(b, 5), border: `2px solid ${soft(b, 14)}`, overflow: 'hidden', minHeight: 0 }}>
            <Pic src={v[`img${k}`]} b={b} label={`Gift ${k}`} style={{ flex: 1, minHeight: 0, padding: '16px 16px 8px' }} />
            <span style={{ padding: small ? '8px 20px 12px' : '12px 22px 16px', fontSize: small ? 26 : 30, fontWeight: 700, lineHeight: 1.15, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{v[`g${k}`]}</span>
            {v[`p${k}`] && <span style={{ position: 'absolute', top: 16, left: 16, display: 'flex', alignItems: 'center', gap: 10, background: b.accent, color: b.onAccent, borderRadius: '8px 22px 22px 8px', padding: '6px 18px 6px 12px', fontSize: 26, fontWeight: 800, transform: 'rotate(-4deg)', boxShadow: '0 6px 14px rgba(0,0,0,.2)' }}>
              <span style={{ width: 10, height: 10, borderRadius: '50%', background: b.bg, flex: 'none' }} />{v[`p${k}`]}</span>}
          </div>)}
        </div>
      </div>
    },
  },
  {
    id: 'CN-178', name: 'A day behind the scenes', goal: 'Trust', note: 'a real day, real times; the marked hour is the work clients never see',
    slots: [text('title', 'Title', 50, 'A day at the studio, honestly', true),
      text('t1', 'Time 1', 5, '08:30', true), text('a1', 'What 1', 44, 'Inbox and the first coffee', true), text('t2', 'Time 2', 5, '10:00', true), text('a2', 'What 2', 44, 'Call with a new client', true),
      text('t3', 'Time 3', 5, '12:30', true), text('a3', 'What 3', 44, 'Three sketches. Two go in the bin.', true), text('t4', 'Time 4', 5, '15:00'), text('a4', 'What 4', 44, 'Rewriting the quote, line by line'),
      text('t5', 'Time 5', 5, '17:30'), text('a5', 'What 5', 44, 'Sent. Then the follow-up note.'), text('mark', 'Hour to mark (1 = first)', 1, '4'), text('note', 'Mark label', 30, 'The part nobody sees'), pic('photo', 'Photo from the day')],
    render: ({ b, v, h }) => {
      const { tall, small } = size(h), rows = [1, 2, 3, 4, 5].map(n => ({ t: v[`t${n}`], a: v[`a${n}`] })).filter(r => r.t?.trim() && r.a?.trim()), mk = (parseInt(v.mark) || 0) - 1
      const pw = tall ? 380 : small ? 300 : 330
      return <div style={{ ...fill, padding: pad(h), gap: tall ? 34 : small ? 14 : 22 }}>
        {head(v.title, b, tall ? 74 : small ? 56 : 62)}
        <div style={{ flex: 1, minHeight: 0, display: 'flex', gap: 36 }}>
          <div style={{ flex: 1, minWidth: 0, position: 'relative', ...col, justifyContent: 'space-between' }}>
            <span style={{ position: 'absolute', left: 113, top: 20, bottom: 20, width: 4, background: soft(b, 20) }} />
            {rows.map((r, i) => { const on = i === mk
              return <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 22, position: 'relative' }}>
                <span style={{ width: 92, flex: 'none', fontSize: small ? 28 : 30, fontWeight: 700, fontVariantNumeric: 'tabular-nums', color: on ? b.statInk : b.muted }}>{r.t}</span>
                <span style={{ width: on ? 26 : 18, height: on ? 26 : 18, flex: 'none', marginLeft: on ? -4 : 0, borderRadius: '50%', background: on ? b.accent : b.bg, border: `4px solid ${on ? b.ink : soft(b, 40)}`, boxSizing: 'border-box' }} />
                <div style={{ ...col, gap: 6, flex: 1, minWidth: 0, background: on ? soft(b, 8) : 'transparent', border: on ? `3px solid ${b.statInk}` : 'none', borderRadius: 18, padding: on ? (small ? '10px 18px' : '14px 20px') : '0 0' }}>
                  {on && v.note && <span style={{ ...caps(b), fontSize: 24 }}>{v.note}</span>}
                  <span style={{ fontSize: small ? 30 : 32, fontWeight: on ? 700 : 500, lineHeight: 1.2 }}>{r.a}</span>
                </div>
              </div> })}
          </div>
          <div style={{ width: pw, flex: 'none', background: '#fff', padding: '16px 16px 0', boxSizing: 'border-box', borderRadius: 8, transform: 'rotate(2deg)', boxShadow: '0 24px 60px rgba(0,0,0,.28)', ...col }}>
            <Pic src={v.photo} b={b} label="Your photo" style={{ flex: 1, minHeight: 0, borderRadius: 4, padding: 12 }} />
            <span style={{ fontFamily: "Kalam, 'Segoe Print', cursive", color: CARD_INK, fontSize: 30, textAlign: 'center', padding: '12px 0 16px' }}>{rows[mk]?.t ?? rows[0]?.t}</span>
          </div>
        </div>
      </div>
    },
  },
  {
    id: 'CN-179', name: 'Launch teaser', goal: 'Offer', note: 'a real launch date; the reveal post follows on that date',
    slots: [text('kicker', 'Chip', 20, 'Coming soon'), text('headline', 'Headline', 60, 'Smaller. Quieter. Yours on [date].', true), text('date', 'Date on the tag', 14, '[date]', true),
      text('cta', 'Button', 24, 'Get notified'), text('line', 'Line beside the button', 60, 'Comment NOTIFY and we’ll message you on the day.')],
    render: ({ b, v, h }) => {
      const { tall, small } = size(h), vh = Math.round(h * (tall ? 0.46 : small ? 0.44 : 0.44)), k = vh / 360, vw = Math.round(400 * k)
      return <div style={{ ...fill, padding: pad(h), gap: tall ? 30 : small ? 12 : 18 }}>
        {v.kicker && <span style={chip(b)}>{v.kicker}</span>}
        <div style={{ flex: 1, minHeight: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ position: 'relative', width: vw, height: vh }}>
            <svg width={vw} height={vh} viewBox="0 0 400 360" style={{ position: 'absolute', inset: 0, overflow: 'visible' }}>
              <path d="M170 -40 H230 L350 330 H50 Z" fill={b.accent} opacity=".14" />
              <g stroke={b.ink} strokeWidth="4" strokeLinejoin="round">
                <path d="M100 300 V330 A100 16 0 0 0 300 330 V300 Z" fill={soft(b, 14)} />
                <ellipse cx="200" cy="300" rx="100" ry="16" fill={soft(b, 24)} />
                <path d="M150 300 q10 -8 22 0 z" fill={b.accent} />
                <path d="M118 300 C112 220 140 120 200 104 C260 120 288 220 282 300 Q262 292 246 302 Q226 290 208 303 Q188 292 170 303 Q150 292 136 302 Q126 294 118 300 Z" fill={soft(b, 38)} />
                <path d="M200 112 C186 170 182 240 190 298 M224 120 C236 180 240 240 244 298 M176 128 C160 180 150 240 148 298" fill="none" stroke={soft(b, 70)} strokeWidth="3" />
                <circle cx="200" cy="100" r="10" fill={b.accent} />
                <path d="M206 104 C250 120 290 120 320 104" fill="none" strokeWidth="3" strokeDasharray="2 7" strokeLinecap="round" />
              </g>
            </svg>
            <span style={{ position: 'absolute', left: 300 * k, top: 70 * k, transform: 'rotate(8deg)', background: b.bg, border: `3px solid ${b.ink}`, borderRadius: '10px 26px 26px 10px', padding: small ? '8px 20px 8px 34px' : '12px 26px 12px 40px', fontSize: small ? 30 : 36, fontWeight: 800, whiteSpace: 'nowrap', boxShadow: '0 10px 24px rgba(0,0,0,.2)' }}>
              <span style={{ position: 'absolute', left: 12, top: '50%', width: 12, height: 12, marginTop: -6, borderRadius: '50%', border: `3px solid ${b.ink}` }} />{v.date}</span>
          </div>
        </div>
        <div style={{ ...tight, fontSize: fillType(v.headline, 936, h * (tall ? 0.2 : 0.17), tall ? 104 : 84), lineHeight: 1.04 }}>{v.headline}</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
          {v.cta && <span style={{ ...button(b), display: 'flex', alignItems: 'center', gap: 14, flex: 'none' }}><svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke={b.onAccent} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10 21h4" /></svg>{v.cta}</span>}
          {v.line && <span style={{ fontSize: small ? 26 : 28, color: b.muted, lineHeight: 1.3 }}>{v.line}</span>}
        </div>
      </div>
    },
  },
  {
    id: 'CN-180', name: 'Take the quiz', goal: 'Attention', note: 'the quiz exists and gives each of these results; no health or money diagnosis',
    slots: [text('title', 'Title', 60, 'Which kind of freelancer are you?', true), text('sub', 'Line under', 40, '[n] questions · about a minute'),
      text('r1', 'Result 1', 22, 'The Perfectionist', true), text('d1', 'Detail 1', 40, 'Quotes late, but flawless'), text('r2', 'Result 2', 22, 'The Firefighter', true), text('d2', 'Detail 2', 40, 'Says yes, sorts it out later'),
      text('r3', 'Result 3', 22, 'The Planner', true), text('d3', 'Detail 3', 40, 'Has a template for everything'), text('r4', 'Result 4', 22, 'The Improviser', true), text('d4', 'Detail 4', 40, 'Never the same quote twice'),
      text('cta', 'Button', 24, 'Take the quiz')],
    render: ({ b, v, h }) => {
      const { tall, small } = size(h), ic = small ? 56 : 70
      const shapes = [<circle key="c" cx="12" cy="12" r="9" />, <path key="t" d="M12 3l9.5 17h-19z" />, <rect key="s" x="3.5" y="3.5" width="17" height="17" rx="2" />, <path key="d" d="M12 2l10 10-10 10L2 12z" />]
      return <div style={{ ...fill, padding: pad(h), gap: tall ? 28 : small ? 12 : 18 }}>
        <div style={{ ...tight, fontSize: fillType(v.title, 936, h * (tall ? 0.22 : 0.17), tall ? 110 : 88), lineHeight: 1.04 }}>{v.title}</div>
        {v.sub && <span style={{ fontSize: small ? 28 : 32, color: b.muted, marginTop: -4 }}>{v.sub}</span>}
        <div style={{ flex: 1, minHeight: 0, display: 'grid', gridTemplateColumns: '1fr 1fr', gridTemplateRows: '1fr 1fr', gap: 16 }}>
          {[1, 2, 3, 4].map((n, i) => <div key={n} style={{ position: 'relative', borderRadius: 26, background: i === 0 ? b.accent : soft(b, 7), color: i === 0 ? b.onAccent : b.ink, padding: small ? '20px 24px' : '28px 30px', ...col, justifyContent: 'space-between', gap: 10 }}>
            <svg width={ic} height={ic} viewBox="0 0 24 24" fill={i === 0 ? b.onAccent : b.accent} stroke={i === 0 ? b.onAccent : b.ink} strokeWidth="1.8" strokeLinejoin="round">{shapes[i]}</svg>
            <div style={{ ...col, gap: 6 }}>
              <span style={{ fontSize: fit(v[`r${n}`] ?? '', 14, small ? 34 : 40), fontWeight: 800, lineHeight: 1.1 }}>{v[`r${n}`]}</span>
              {v[`d${n}`] && <span style={{ fontSize: small ? 24 : 28, lineHeight: 1.25, opacity: i === 0 ? 0.85 : 1, color: i === 0 ? b.onAccent : b.muted }}>{v[`d${n}`]}</span>}
            </div>
            {i === 0 && <span style={{ position: 'absolute', top: 18, right: 18, background: b.bg, color: b.ink, borderRadius: 999, padding: '6px 18px', fontSize: 26, fontWeight: 800, transform: 'rotate(6deg)' }}>You?</span>}
          </div>)}
        </div>
        {v.cta && <span style={{ ...button(b), display: 'flex', alignItems: 'center', gap: 14 }}>{v.cta}<Arrow color={b.onAccent} s={38} /></span>}
      </div>
    },
  },
]

