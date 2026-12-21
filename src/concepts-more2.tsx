import type { CSSProperties, ReactNode } from 'react'
import type { Brand } from './brand'
import { fill, fillType, fit, SYSTEM, tight } from './concept-kit'
import { initials, lines, text } from './concepts-more'
import { num } from './concepts-best'
import type { Concept } from './concepts'

// Nineteen more from published practice: teaching shapes (a funnel, a loop, a trend, a share of a whole, a tree, a hub,
// marked-up copy, an acronym, a list of lessons, a self-check, a comparison table) and B2B offers (three plans, a case
// result, an ROI result, a webinar, a report, an audit, a booking grid, a partnership). Every chart is drawn from its
// slots; with placeholder numbers it draws a sample shape and keeps the placeholders in the labels. Numbers, prices,
// dates, clients and partners start as placeholders: only the real ones go there, and each note says so.
const W = 1080
const M = 72
const DARK = '#14151a'
const GREY = '#6b7280'
const col: CSSProperties = { display: 'flex', flexDirection: 'column' }
const soft = (b: Brand, pct: number) => `color-mix(in srgb, ${b.ink} ${pct}%, ${b.bg})`
const list = (s?: string) => (s ?? '').split(';').map(x => x.trim()).filter(Boolean)
const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n))
const caps = (b: Brand): CSSProperties => ({ fontSize: 28, fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase', color: b.statInk })
const chip = (b: Brand): CSSProperties => ({ alignSelf: 'flex-start', background: b.accent, color: b.onAccent, borderRadius: 999, padding: '12px 30px', fontSize: 28, fontWeight: 700, letterSpacing: '.07em', textTransform: 'uppercase' })
const button = (b: Brand): CSSProperties => ({ alignSelf: 'flex-start', background: b.accent, color: b.onAccent, borderRadius: 18, padding: '24px 46px', fontSize: 36, fontWeight: 700 })
const size = (h: number) => ({ tall: h > 1200, small: h < 1000 })
const pad = (h: number) => h > 1200 ? `76px ${M}px 70px` : h < 1000 ? `40px ${M}px 36px` : `56px ${M}px 50px`
const Tick = ({ color, s = 30 }: { color: string; s?: number }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ flex: 'none' }}><path d="M4 12.5l5 5L20 6.5" /></svg>
const Arrow = ({ color, s = 36 }: { color: string; s?: number }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" style={{ flex: 'none' }}><path d="M4 12h15M13 6l6 6-6 6" /></svg>
/** Numbers from a slot list, or a sample shape of the same length when any is a placeholder. `sample` says which. */
const series = (raw: string[], shape: number[]) => {
  const vals = raw.map(num), sample = !vals.length || vals.some(x => !Number.isFinite(x))
  return { sample, vals: sample ? raw.map((_, i) => shape[Math.round(i * (shape.length - 1) / Math.max(raw.length - 1, 1))]) : vals }
}
const head = (t: string, b: Brand, max: number, style?: CSSProperties) => <div style={{ ...tight, fontSize: fit(t, 26, max), lineHeight: 1.08, ...style }}>{t}</div>
const pct = (s: string) => /%$/.test(s.trim()) ? s.trim() : `${s.trim()}%`

export const MORE2_CONCEPTS: Concept[] = [
  {
    id: 'CN-150', name: 'Funnel', goal: 'Teach', note: 'values from your own data, period stated; no values, no numbers',
    slots: [text('title', 'Title', 50, 'Where enquiries get lost', true),
      text('s1', 'Stage 1', 20, 'Visits', true), text('v1', 'Value 1', 8, '[number]'), text('s2', 'Stage 2', 20, 'Enquiries', true), text('v2', 'Value 2', 8, '[number]'),
      text('s3', 'Stage 3', 20, 'Calls', true), text('v3', 'Value 3', 8, '[number]'), text('s4', 'Stage 4', 20, 'Quotes'), text('v4', 'Value 4', 8, '[number]'),
      text('s5', 'Stage 5', 20, 'Signed'), text('v5', 'Value 5', 8, '[number]'), text('highlight', 'Band to mark', 1, '3'),
      text('line', 'Line under', 70, 'Most are lost between the call and the quote.'), text('source', 'Source', 60, 'Source: your CRM, [month, year]')],
    render: ({ b, v, h }) => {
      const { tall, small } = size(h), st = [1, 2, 3, 4, 5].map(n => ({ s: v[`s${n}`], v: v[`v${n}`] ?? '' })).filter(x => x.s?.trim()), n = st.length
      const hi = clamp(parseInt(v.highlight) || 0, 0, n), top = tall ? 250 : small ? 150 : 190
      const foot = (v.line ? (tall ? 100 : 76) : 0) + (v.source ? 46 : 0) + (tall ? 70 : 40)
      const gap = 12, bh = (h - top - foot - gap * (n - 1)) / n, cx = 450, wide = 760, narrow = 300
      const wAt = (i: number) => wide - (wide - narrow) * i / n
      const fills = [34, 27, 21, 16, 12]
      return <div style={fill}>
        {head(v.title, b, tall ? 72 : 62, { position: 'absolute', left: M, right: M, top: tall ? 76 : small ? 40 : 56 })}
        <svg width={W} height={h} style={{ position: 'absolute', inset: 0 }}>
          {st.map((_, i) => { const y = top + i * (bh + gap), a = wAt(i) / 2, c = wAt(i + 1) / 2
            return <path key={i} d={`M${cx - a} ${y} H${cx + a} L${cx + c} ${y + bh} H${cx - c} Z`} fill={i + 1 === hi ? b.accent : soft(b, fills[i])} /> })}
        </svg>
        {st.map((x, i) => { const y = top + i * (bh + gap), w = wAt(i + 1), on = i + 1 === hi, stack = w < 470
          return <div key={i} style={{ position: 'absolute', left: cx - w / 2 + 24, width: w - 48, top: y, height: bh, display: 'flex', flexDirection: stack ? 'column' : 'row', alignItems: 'center', justifyContent: stack ? 'center' : 'space-between', gap: stack ? 2 : 20, color: on ? b.onAccent : b.ink }}>
            <span style={{ fontSize: stack ? 30 : 36, fontWeight: 700 }}>{x.s}</span>
            {x.v && <span style={{ fontSize: stack ? 34 : 44, fontWeight: 700, fontVariantNumeric: 'tabular-nums' }}>{x.v}</span>}
          </div> })}
        {st.slice(1).map((x, i) => { const a = num(st[i].v), c = num(x.v), drop = Number.isFinite(a) && Number.isFinite(c) && a > 0 ? `−${Math.round((1 - c / a) * 100)}%` : 'XX%'
          return <div key={i} style={{ position: 'absolute', left: 870, right: M, top: top + (i + 1) * (bh + gap) - gap / 2 - 22, display: 'flex', alignItems: 'center', gap: 8, fontSize: 28, fontWeight: 600, color: b.muted }}>
            <svg width="22" height="22" viewBox="0 0 24 24"><path d="M12 4v15M6 13l6 6 6-6" fill="none" stroke={b.muted} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>{drop}
          </div> })}
        <div style={{ position: 'absolute', left: M, right: M, bottom: tall ? 70 : 40, ...col, gap: 14 }}>
          {v.line && <span style={{ fontSize: tall ? 38 : 34, fontWeight: 700, lineHeight: 1.25 }}>{v.line}</span>}
          {v.source && <span style={{ fontSize: 24, color: b.muted }}>{v.source}</span>}
        </div>
      </div>
    },
  },
  {
    id: 'CN-151', name: 'Cycle', goal: 'Teach', note: 'the last step really feeds the first',
    slots: [text('title', 'Title', 50, 'Why good clients bring more', true), text('core', 'Centre', 24, 'Happy clients'),
      text('n1', 'Stage 1', 18, 'Great work', true), text('d1', 'Detail 1', 30, 'Delivered as agreed'), text('n2', 'Stage 2', 18, 'Reviews', true), text('d2', 'Detail 2', 30, 'They tell two friends'),
      text('n3', 'Stage 3', 18, 'New enquiries', true), text('d3', 'Detail 3', 30, 'Warmer, from referrals'), text('n4', 'Stage 4', 18, 'Better fit'), text('d4', 'Detail 4', 30, 'Clients who value the work'),
      text('n5', 'Stage 5', 18, ''), text('d5', 'Detail 5', 30, ''), text('line', 'Line under', 70, 'Every turn gets easier.')],
    render: ({ b, v, h }) => {
      const { tall, small } = size(h), nodes = [1, 2, 3, 4, 5].map(n => ({ n: v[`n${n}`], d: v[`d${n}`] })).filter(x => x.n?.trim()), k = nodes.length
      const top = tall ? 220 : small ? 120 : 160, bottom = v.line && tall ? 150 : 30, cy = top + (h - top - bottom) / 2
      const R = Math.min(tall ? 340 : 300, (h - top - bottom) / 2 - (small ? 60 : 80)), CW = small ? 240 : 270, core = small ? 92 : 116
      const ang = (i: number) => -Math.PI / 2 + i * 2 * Math.PI / k, gapA = (CW / 2 + 26) / R
      const pt = (a: number, r = R) => [540 + r * Math.cos(a), cy + r * Math.sin(a)]
      const line = b.statInk
      return <div style={fill}>
        {head(v.title, b, tall ? 72 : 60, { position: 'absolute', left: M, right: M, top: tall ? 76 : small ? 36 : 52 })}
        <svg width={W} height={h} style={{ position: 'absolute', inset: 0 }}>
          <defs><marker id="cyc" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L10 5L0 10z" fill={line} /></marker></defs>
          <circle cx="540" cy={cy} r={R} fill="none" stroke={soft(b, 12)} strokeWidth="2" strokeDasharray="2 12" />
          {nodes.map((_, i) => { const a0 = ang(i) + gapA, a1 = ang(i + 1) - gapA, [x0, y0] = pt(a0), [x1, y1] = pt(a1)
            return <path key={i} d={`M${x0} ${y0} A${R} ${R} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${x1} ${y1}`} fill="none" stroke={line} strokeWidth="7" strokeLinecap="round" markerEnd="url(#cyc)" /> })}
          <circle cx="540" cy={cy} r={core + 22} fill="none" stroke={b.accent} strokeWidth="2" opacity=".5" />
          <circle cx="540" cy={cy} r={core} fill={b.accent} />
        </svg>
        {v.core && <div style={{ position: 'absolute', left: 540 - core, top: cy - core, width: core * 2, height: core * 2, display: 'grid', placeItems: 'center', textAlign: 'center', padding: 24, boxSizing: 'border-box', color: b.onAccent, fontSize: fit(v.core, 10, small ? 34 : 40), fontWeight: 700, lineHeight: 1.1 }}>{v.core}</div>}
        {nodes.map((x, i) => { const [px, py] = pt(ang(i))
          return <div key={i} style={{ position: 'absolute', left: px - CW / 2, top: py, width: CW, transform: 'translateY(-50%)', boxSizing: 'border-box', background: b.bg, border: `3px solid ${soft(b, 30)}`, borderRadius: 26, padding: small ? '14px 18px' : '20px 22px', textAlign: 'center', ...col, gap: 6 }}>
            <span style={{ fontSize: fit(x.n, 11, small ? 30 : 36), fontWeight: 700, lineHeight: 1.1 }}>{x.n}</span>
            {x.d && <span style={{ fontSize: small ? 24 : 26, color: b.muted, lineHeight: 1.2 }}>{x.d}</span>}
          </div> })}
        {v.line && tall && <div style={{ position: 'absolute', left: M, right: M, bottom: 70, textAlign: 'center', fontSize: 38, fontWeight: 700 }}>{v.line}</div>}
      </div>
    },
  },
  {
    id: 'CN-152', name: 'Line chart', goal: 'Teach', note: 'real data, unit, period and source; with placeholders it draws a sample shape',
    slots: [text('title', 'Title', 60, 'Average reply time to new enquiries', true), text('unit', 'Unit', 20, 'hours'),
      text('labels', 'X labels, split by ;', 80, 'Jan;Feb;Mar;Apr;May;Jun', true), text('values', 'Values, split by ;', 80, '[number];[number];[number];[number];[number];[number]', true),
      text('mark', 'Point to annotate (1 = first)', 2, '4'), text('note', 'Note on that point', 50, 'We added the reply template here'), text('source', 'Source', 80, 'Source: [who measured it, when]', true)],
    render: ({ b, v, h }) => {
      const { tall, small } = size(h), labels = list(v.labels), n = Math.max(labels.length, 2)
      const { sample, vals } = series(list(v.values).slice(0, n).concat(Array(Math.max(0, n - list(v.values).length)).fill('x')), [62, 58, 55, 30, 24, 20])
      const top = tall ? 330 : small ? 210 : 260, bottom = h - (tall ? 160 : small ? 110 : 130), L = 150, Rt = W - M
      const max = Math.max(...vals) * 1.15 || 1, step = max / 3
      const X = (i: number) => L + (Rt - L) * i / (n - 1), Y = (val: number) => bottom - (bottom - top) * val / max
      const pts = vals.map((val, i) => [X(i), Y(val)]), d = `M${pts.map(p => p.join(' ')).join(' L')}`
      const mk = clamp(parseInt(v.mark) || 0, 0, n) - 1, line = b.statInk
      const showX = (i: number) => n <= 6 || i === 0 || i === n - 1 || i === Math.floor((n - 1) / 2)
      const NW = 380, [mx, my] = mk >= 0 ? pts[mk] : [0, 0], nx = clamp(mx - NW / 2, L, Rt - NW), ny = Math.max(top - 40, my - (small ? 190 : 230))
      return <div style={fill}>
        <div style={{ position: 'absolute', left: M, right: M, top: tall ? 76 : small ? 36 : 52, ...col, gap: 12 }}>
          {head(v.title, b, tall ? 64 : 56)}
          {v.unit && <span style={{ fontSize: 26, color: b.muted }}>in {v.unit}{sample ? ' · sample shape until you add your numbers' : ''}</span>}
        </div>
        <svg width={W} height={h} style={{ position: 'absolute', inset: 0 }}>
          <defs><linearGradient id="area" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={b.accent} stopOpacity=".38" /><stop offset="1" stopColor={b.accent} stopOpacity="0" /></linearGradient></defs>
          {[0, 1, 2, 3].map(g => <g key={g}><line x1={L} x2={Rt} y1={Y(g * step)} y2={Y(g * step)} stroke={soft(b, g ? 14 : 40)} strokeWidth={g ? 2 : 3} /><text x={L - 18} y={Y(g * step) + 9} textAnchor="end" fontSize="24" fill={b.muted}>{sample ? (g ? `[n]` : '0') : Math.round(g * step)}</text></g>)}
          <path d={`${d} L${X(n - 1)} ${bottom} L${L} ${bottom} Z`} fill="url(#area)" />
          <path d={d} fill="none" stroke={line} strokeWidth="7" strokeLinejoin="round" strokeLinecap="round" />
          {n <= 12 && pts.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={i === mk ? 16 : 9} fill={i === mk ? b.accent : b.bg} stroke={line} strokeWidth="5" />)}
          {labels.map((l, i) => showX(i) && <text key={i} x={X(i)} y={bottom + 44} textAnchor="middle" fontSize="26" fill={b.muted}>{l}</text>)}
          {mk >= 0 && v.note && <line x1={mx} y1={my - 18} x2={mx} y2={ny + 60} stroke={b.ink} strokeWidth="2" strokeDasharray="4 6" />}
        </svg>
        {mk >= 0 && v.note && <div style={{ position: 'absolute', left: nx, top: ny, width: NW, boxSizing: 'border-box', background: b.ink, color: b.bg, borderRadius: 18, padding: '18px 24px', fontSize: 30, fontWeight: 600, lineHeight: 1.22 }}>{v.note}</div>}
        <span style={{ position: 'absolute', left: M, right: M, bottom: tall ? 66 : 32, fontSize: 24, color: b.muted }}>{v.source}</span>
      </div>
    },
  },
  {
    id: 'CN-153', name: 'Part of the whole', goal: 'Teach', note: 'shares from real data that add up to 100, and the source; up to 4 parts',
    slots: [text('title', 'Title', 60, 'Where a project’s hours go', true),
      text('l1', 'Label 1', 24, 'Revisions', true), text('p1', 'Share 1 in %', 3, 'XX', true), text('l2', 'Label 2', 24, 'Design', true), text('p2', 'Share 2 in %', 3, 'XX', true),
      text('l3', 'Label 3', 24, 'Build'), text('p3', 'Share 3 in %', 3, 'XX'), text('l4', 'Label 4', 24, 'Calls'), text('p4', 'Share 4 in %', 3, 'XX'),
      text('big', 'Centre figure', 6, 'XX%'), text('bigLabel', 'Centre label', 24, 'on revisions'), text('source', 'Source', 80, 'Source: [your time tracking, period]', true)],
    render: ({ b, v, h }) => {
      const { tall, small } = size(h), parts = [1, 2, 3, 4].map(n => ({ l: v[`l${n}`], p: v[`p${n}`] ?? '' })).filter(x => x.l?.trim())
      const { sample, vals } = series(parts.map(x => x.p), [45, 25, 20, 10]), total = vals.reduce((a, c) => a + c, 0) || 1
      const colors = [b.accent, soft(b, 60), soft(b, 35), soft(b, 16)]
      const Ro = tall ? 300 : small ? 200 : 240, Ri = Ro * 0.63, r = (Ro + Ri) / 2, C = 2 * Math.PI * r, side = !tall
      let at = 0
      const donut = <div style={{ position: 'relative', width: Ro * 2, height: Ro * 2, flex: 'none' }}>
        <svg width={Ro * 2} height={Ro * 2} style={{ transform: 'rotate(-90deg)' }}>
          {vals.map((val, i) => { const len = val / total * C, el = <circle key={i} cx={Ro} cy={Ro} r={r} fill="none" stroke={colors[i]} strokeWidth={Ro - Ri} strokeDasharray={`${Math.max(len - 6, 1)} ${C}`} strokeDashoffset={-at} />; at += len; return el })}
        </svg>
        <div style={{ position: 'absolute', inset: 0, ...col, alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: Ro - Ri + 10 }}>
          {v.big && <span style={{ ...tight, fontSize: small ? 72 : 96, color: b.statInk }}>{v.big}</span>}
          {v.bigLabel && <span style={{ fontSize: 28, color: b.muted, marginTop: 6 }}>{v.bigLabel}</span>}
        </div>
      </div>
      const off = !sample && Math.round(total) !== 100
      const legend = <div style={{ ...col, flex: 1, gap: small ? 18 : 26, justifyContent: 'center' }}>
        {parts.map((x, i) => <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 20, paddingBottom: small ? 14 : 20, borderBottom: `2px solid ${soft(b, 12)}` }}>
          <span style={{ width: 30, height: 30, borderRadius: 8, background: colors[i], flex: 'none' }} />
          <span style={{ fontSize: 34, flex: 1 }}>{x.l}</span>
          <span style={{ fontSize: 34, fontWeight: 700, fontVariantNumeric: 'tabular-nums' }}>{pct(x.p)}</span>
        </div>)}
        {off && <span style={{ fontSize: 26, fontWeight: 700, color: b.statInk }}>Check: the shares add up to {Math.round(total)}%, not 100%</span>}
      </div>
      return <div style={{ ...fill, padding: pad(h), gap: tall ? 50 : small ? 20 : 36 }}>
        {head(v.title, b, tall ? 68 : 58)}
        <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: side ? 'row' : 'column', alignItems: side ? 'center' : 'stretch', gap: side ? 56 : 50 }}>
          <div style={{ alignSelf: 'center' }}>{donut}</div>{legend}
        </div>
        <span style={{ fontSize: 24, color: b.muted }}>{v.source}{sample ? ' · sample shares until you add yours' : ''}</span>
      </div>
    },
  },
  {
    id: 'CN-154', name: 'Decision tree', goal: 'Teach', note: 'two levels; an empty follow-up question sends its branch straight to one outcome',
    slots: [text('title', 'Title', 40, 'Should you lower the price?'), text('q', 'First question', 60, 'Did they ask for a lower price?', true),
      text('qy', 'If yes, ask', 50, 'Is their budget fixed?'), text('qn', 'If no, ask', 50, 'Have they gone quiet?'),
      text('yy', 'Yes, then yes', 40, 'Cut scope, not price', true), text('yn', 'Yes, then no', 40, 'Hold the price'), text('ny', 'No, then yes', 40, 'Follow up once'), text('nn', 'No, then no', 40, 'Wait for their reply', true)],
    render: ({ b, v, h }) => {
      const { tall, small } = size(h), top = v.title ? (tall ? 230 : small ? 130 : 170) : 60, bottom = tall ? 70 : 40
      const rootH = tall ? 160 : 120, midH = tall ? 180 : 130, leafH = tall ? 260 : small ? 170 : 210
      const g = (h - top - bottom - rootH - midH - leafH) / 2, midY = top + rootH + g, leafY = midY + midH + g
      const LW = (W - 2 * M - 3 * 16) / 4, leafX = (i: number) => M + i * (LW + 16), stroke = soft(b, 40)
      const card = (x: number, y: number, w: number, hh: number, words: string, fs: number, leaf = false): ReactNode => <div style={{ position: 'absolute', left: x, top: y, width: w, height: hh, boxSizing: 'border-box', borderRadius: 24, background: leaf ? b.accent : b.bg, color: leaf ? b.onAccent : b.ink, border: leaf ? 'none' : `3px solid ${b.ink}`, display: 'grid', placeItems: 'center', textAlign: 'center', padding: '10px 22px', fontSize: fs, fontWeight: 700, lineHeight: 1.18 }}>{words}</div>
      const sides = [{ q: v.qy, a: v.yy, b2: v.yn, cx: M + LW + 8, yes: true }, { q: v.qn, a: v.ny, b2: v.nn, cx: W - M - LW - 8, yes: false }]
      const tag = (x: number, y: number, yes: boolean) => <span style={{ position: 'absolute', left: x, top: y, transform: 'translate(-50%,-50%)', background: yes ? b.accent : b.ink, color: yes ? b.onAccent : b.bg, borderRadius: 999, padding: '6px 20px', fontSize: 26, fontWeight: 700 }}>{yes ? 'Yes' : 'No'}</span>
      const paths: string[] = [], tags: ReactNode[] = []
      sides.forEach((s, k) => {
        const join = midY - g / 2
        paths.push(`M540 ${top + rootH} V${join} H${s.cx} V${midY}`)
        tags.push(<span key={`t${k}`}>{tag(s.cx, join + g / 4, s.yes)}</span>)
        const ends = s.q ? [[leafX(k * 2) + LW / 2, true], [leafX(k * 2 + 1) + LW / 2, false]] as const : [[s.cx, true]] as const
        ends.forEach(([x, yes], j) => { const j2 = leafY - g / 2; paths.push(`M${s.cx} ${midY + midH} V${j2} H${x} V${leafY}`); if (s.q) tags.push(<span key={`l${k}${j}`}>{tag(x, j2 + g / 4, yes)}</span>) })
      })
      return <div style={fill}>
        {v.title && head(v.title, b, tall ? 68 : 58, { position: 'absolute', left: M, right: M, top: tall ? 76 : small ? 36 : 52 })}
        <svg width={W} height={h} style={{ position: 'absolute', inset: 0 }}>{paths.map((d, i) => <path key={i} d={d} fill="none" stroke={stroke} strokeWidth="4" strokeLinejoin="round" />)}</svg>
        {card(540 - 330, top, 660, rootH, v.q, tall ? 40 : 34)}
        {sides.map((s, k) => s.q
          ? <span key={k}>{card(k ? W / 2 + 12 : M, midY, W / 2 - M - 12, midH, s.q, tall ? 34 : 30)}{card(leafX(k * 2), leafY, LW, leafH, s.a, small ? 26 : 30, true)}{card(leafX(k * 2 + 1), leafY, LW, leafH, s.b2, small ? 26 : 30, true)}</span>
          : <span key={k}>{card(leafX(k * 2), midY, LW * 2 + 16, midH + g + leafH, s.yes ? s.a : s.b2, tall ? 36 : 32, true)}</span>)}
        {tags}
      </div>
    },
  },
  {
    id: 'CN-155', name: 'Hub and spokes', goal: 'Teach', note: 'everything that touches one idea; 4 to 8 spokes',
    slots: [text('title', 'Title', 50, 'Everything your price touches', true), text('hub', 'Centre', 20, 'Your price', true),
      text('s1', 'Spoke 1', 18, 'Who enquires', true), text('s2', 'Spoke 2', 18, 'Your margin', true), text('s3', 'Spoke 3', 18, 'Scope', true), text('s4', 'Spoke 4', 18, 'Speed', true),
      text('s5', 'Spoke 5', 18, 'Reviews'), text('s6', 'Spoke 6', 18, 'Your hours'), text('s7', 'Spoke 7', 18, ''), text('s8', 'Spoke 8', 18, ''),
      text('line', 'Line under', 70, 'Change one, and the others move.')],
    render: ({ b, v, h }) => {
      const { tall, small } = size(h), sp = lines(v, ['s1', 's2', 's3', 's4', 's5', 's6', 's7', 's8']), k = sp.length
      const top = tall ? 230 : small ? 120 : 170, bottom = v.line ? (tall ? 150 : small ? 90 : 110) : 40, cy = top + (h - top - bottom) / 2
      const ry = (h - top - bottom) / 2 - 46, rx = 330, R = tall ? 150 : small ? 100 : 120
      const at = (i: number) => { const a = -Math.PI / 2 + i * 2 * Math.PI / k; return [540 + rx * Math.cos(a), cy + ry * Math.sin(a)] }
      return <div style={fill}>
        {head(v.title, b, tall ? 68 : 58, { position: 'absolute', left: M, right: M, top: tall ? 76 : small ? 36 : 52 })}
        <svg width={W} height={h} style={{ position: 'absolute', inset: 0 }}>
          {sp.map((_, i) => { const [x, y] = at(i); return <line key={i} x1="540" y1={cy} x2={x} y2={y} stroke={soft(b, 32)} strokeWidth="4" /> })}
          <circle cx="540" cy={cy} r={R + 26} fill={b.bg} stroke={b.accent} strokeWidth="3" strokeDasharray="3 10" strokeLinecap="round" />
          <circle cx="540" cy={cy} r={R} fill={b.accent} />
        </svg>
        <div style={{ position: 'absolute', left: 540 - R, top: cy - R, width: 2 * R, height: 2 * R, display: 'grid', placeItems: 'center', textAlign: 'center', padding: 20, boxSizing: 'border-box', color: b.onAccent, fontSize: fit(v.hub, 10, small ? 34 : 42), fontWeight: 700, lineHeight: 1.1 }}>{v.hub}</div>
        {sp.map((s, i) => { const [x, y] = at(i)
          return <span key={i} style={{ position: 'absolute', left: x, top: y, transform: 'translate(-50%,-50%)', maxWidth: 300, background: b.bg, border: `3px solid ${b.ink}`, borderRadius: 999, padding: small ? '12px 26px' : '16px 30px', fontSize: fit(s, 12, small ? 30 : 34), fontWeight: 700, whiteSpace: 'nowrap' }}>{s}</span> })}
        {v.line && <div style={{ position: 'absolute', left: M, right: M, bottom: tall ? 70 : 40, textAlign: 'center', fontSize: tall ? 38 : 34, fontWeight: 700 }}>{v.line}</div>}
      </div>
    },
  },
  {
    id: 'CN-156', name: 'Anatomy of an example', goal: 'Teach', note: 'your own text; someone else’s needs permission and credit, never a real company’s ad',
    slots: [text('title', 'Title', 50, 'Anatomy of a follow-up that gets a reply', true),
      text('example', 'Example, with [[n:marked parts]]', 240, 'Hi Sam, [[1:the quote holds until Friday]]. [[2:Shall I keep the June slot for you?]] [[3:A yes or no is fine.]]', true),
      text('n1', 'Note 1', 70, 'A real deadline, not pressure', true), text('n2', 'Note 2', 70, 'One easy question to answer', true), text('n3', 'Note 3', 70, 'Permission to say no'), text('n4', 'Note 4', 70, '')],
    render: ({ b, v, h }) => {
      const { tall, small } = size(h), notes = lines(v, ['n1', 'n2', 'n3', 'n4']).slice(0, tall ? 4 : 3)
      const fs = tall ? 54 : small ? 40 : 48
      const dot = (n: string, s: number, inText = false): ReactNode => <span style={{ display: 'inline-grid', placeItems: 'center', width: s, height: s, borderRadius: '50%', background: b.accent, color: b.onAccent, border: inText ? `2px solid ${DARK}` : 'none', fontSize: s * 0.55, fontWeight: 800, verticalAlign: inText ? 'super' : 'middle', lineHeight: 1, fontFamily: SYSTEM, flex: 'none', boxSizing: 'border-box' }}>{n}</span>
      const parts = v.example.split(/\[\[(\d):(.+?)\]\]/)
      const body: ReactNode[] = []
      for (let i = 0; i < parts.length; i += 3) {
        if (parts[i]) body.push(<span key={i}>{parts[i]}</span>)
        if (parts[i + 2]) { const [first, ...rest] = parts[i + 2].split(' '), mark: CSSProperties = { backgroundImage: `linear-gradient(transparent 55%, color-mix(in srgb, ${b.accent} 75%, transparent) 55%)`, boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone' }
          body.push(<span key={`m${i}`}><span style={{ whiteSpace: 'nowrap' }}>{dot(parts[i + 1], 34, true)} <span style={mark}>{first}</span></span>{rest.length ? <span style={mark}> {rest.join(' ')}</span> : null}</span>) }
      }
      return <div style={{ ...fill, padding: pad(h), gap: tall ? 44 : small ? 20 : 30 }}>
        {head(v.title, b, tall ? 64 : 54)}
        <div style={{ flex: 'none', boxSizing: 'border-box', background: '#fff', color: DARK, borderRadius: 26, padding: small ? '28px 40px' : '36px 46px', boxShadow: '0 24px 70px rgba(0,0,0,.25)', ...col, gap: 16, fontFamily: SYSTEM }}>
          <span style={{ fontSize: 24, fontWeight: 700, letterSpacing: '.1em', color: GREY, textTransform: 'uppercase' }}>The example</span>
          <div style={{ fontSize: fs, lineHeight: 1.5 }}>{body}</div>
        </div>
        <div style={{ flex: 1, ...col, justifyContent: 'space-evenly' }}>
          {notes.map((n, i) => <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 24 }}>{dot(String(i + 1), small ? 48 : 60)}<span style={{ fontSize: small ? 34 : tall ? 42 : 38, fontWeight: 600, lineHeight: 1.25 }}>{n}</span></div>)}
        </div>
      </div>
    },
  },
  {
    id: 'CN-157', name: 'Acronym', goal: 'Teach', note: 'the first letters spell the word',
    slots: [text('title', 'Title', 40, 'A quote that gets signed is CLEAR'),
      text('l1', 'Letter 1', 1, 'C', true), text('w1', 'Word 1', 18, 'Concise', true), text('d1', 'Detail 1', 50, 'One page, no jargon'),
      text('l2', 'Letter 2', 1, 'L', true), text('w2', 'Word 2', 18, 'Line items', true), text('d2', 'Detail 2', 50, 'Every price on its own line'),
      text('l3', 'Letter 3', 1, 'E', true), text('w3', 'Word 3', 18, 'End date', true), text('d3', 'Detail 3', 50, 'The offer holds until a set day'),
      text('l4', 'Letter 4', 1, 'A'), text('w4', 'Word 4', 18, 'Ask'), text('d4', 'Detail 4', 50, 'One clear next step'),
      text('l5', 'Letter 5', 1, 'R'), text('w5', 'Word 5', 18, 'Reply fast'), text('d5', 'Detail 5', 50, 'Answer questions the same day')],
    render: ({ b, v, h }) => {
      const { tall, small } = size(h), rows = [1, 2, 3, 4, 5].map(n => ({ l: v[`l${n}`], w: v[`w${n}`], d: v[`d${n}`] })).filter(r => r.l?.trim() && r.w?.trim())
      const word = rows.map(r => r.l.toUpperCase()).join(''), top = v.title ? (tall ? 190 : small ? 110 : 150) : 60
      const rowH = (h - top - (tall ? 70 : 40)) / rows.length, tile = Math.min(tall ? 190 : 170, rowH - (small ? 14 : 20))
      const t = v.title ?? '', at = word.length > 1 ? t.indexOf(word) : -1
      return <div style={fill}>
        {t && <div style={{ ...tight, position: 'absolute', left: M, right: M, top: tall ? 70 : small ? 34 : 50, fontSize: fit(t, 30, tall ? 56 : 48), lineHeight: 1.1 }}>{at >= 0 ? <>{t.slice(0, at)}<span style={{ color: b.statInk }}>{word}</span>{t.slice(at + word.length)}</> : t}</div>}
        {rows.map((r, i) => <div key={i} style={{ position: 'absolute', left: M, right: M, top: top + i * rowH, height: rowH, display: 'flex', alignItems: 'center', gap: small ? 32 : 44 }}>
          <span style={{ width: tile, height: tile, flex: 'none', borderRadius: tile * 0.18, background: i % 2 ? soft(b, 10) : b.accent, color: i % 2 ? b.ink : b.onAccent, display: 'grid', placeItems: 'center', fontSize: tile * 0.78, fontWeight: 800, lineHeight: 1 }}>{r.l.toUpperCase()}</span>
          <div style={{ ...col, gap: 8, minWidth: 0 }}>
            <span style={{ fontSize: small ? 44 : 54, fontWeight: 700, lineHeight: 1.05 }}>{r.w}</span>
            {r.d && <span style={{ fontSize: small ? 28 : 32, color: b.muted, lineHeight: 1.25 }}>{r.d}</span>}
          </div>
        </div>)}
      </div>
    },
  },
  {
    id: 'CN-158', name: 'Lessons list', goal: 'Teach', note: 'the years and counts in the kicker are real',
    slots: [text('kicker', 'Experience line', 32, '[n] years, [n] clients'), text('title', 'Title', 40, 'Seven things I’d tell my first-year self', true),
      text('l1', 'Lesson 1', 70, 'Put the price in writing, always.', true), text('l2', 'Lesson 2', 70, 'Send the quote the same day you talk.', true),
      text('l3', 'Lesson 3', 70, 'One clear deadline beats three soft ones.', true), text('l4', 'Lesson 4', 70, 'Say no to work you can’t do well.', true),
      text('l5', 'Lesson 5', 70, 'Raise prices for new clients first.', true), text('l6', 'Lesson 6', 70, 'Follow up once. Then let it go.'),
      text('l7', 'Lesson 7', 70, 'Write down what every job taught you.'), text('byline', 'Name', 30, 'Alex Morgan')],
    render: ({ b, v, h }) => {
      const { tall, small } = size(h), ls = lines(v, ['l1', 'l2', 'l3', 'l4', 'l5', 'l6', 'l7']).slice(0, tall ? 7 : 5)
      return <div style={{ ...fill, padding: pad(h) }}>
        {v.kicker && <span style={caps(b)}>{v.kicker}</span>}
        {head(v.title, b, tall ? 68 : 56, { marginTop: 14 })}
        <div style={{ flex: 1, ...col, marginTop: tall ? 36 : 22 }}>
          {ls.map((l, i) => <div key={i} style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 24, borderTop: `2px solid ${soft(b, 14)}` }}>
            <span style={{ width: 76, flex: 'none', fontSize: small ? 40 : 46, fontWeight: 800, color: b.statInk, fontVariantNumeric: 'tabular-nums' }}>{String(i + 1).padStart(2, '0')}</span>
            <span style={{ fontSize: small ? 34 : 38, fontWeight: 600, lineHeight: 1.22 }}>{l}</span>
          </div>)}
        </div>
        {v.byline && <div style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: 28, fontWeight: 600, paddingTop: 18, borderTop: `2px solid ${soft(b, 14)}` }}><span style={{ width: 40, height: 6, borderRadius: 3, background: b.accent }} />{v.byline}</div>}
      </div>
    },
  },
  {
    id: 'CN-159', name: 'Score yourself', goal: 'Teach', note: 'no medical, legal or financial diagnosis',
    slots: [text('title', 'Title', 50, 'Is your quote process costing you clients?', true), text('instruction', 'Instruction', 50, 'Tick each one that’s true. Count them.'),
      text('q1', 'Statement 1', 60, 'I reply to enquiries the next day or later.', true), text('q2', 'Statement 2', 60, 'My quotes have no end date.', true),
      text('q3', 'Statement 3', 60, 'The price is on the last page.', true), text('q4', 'Statement 4', 60, 'Clients must print, sign and scan it.', true),
      text('q5', 'Statement 5', 60, 'I don’t follow up after sending.', true), text('q6', 'Statement 6', 60, 'I write every quote from scratch.'), text('q7', 'Statement 7', 60, 'I can’t say how many quotes I win.'),
      text('r1', 'Range 1', 5, '0-2', true), text('k1', 'Verdict 1', 40, 'You’re fine', true), text('r2', 'Range 2', 5, '3-4', true), text('k2', 'Verdict 2', 40, 'Fix one thing', true),
      text('r3', 'Range 3', 5, '5-7', true), text('k3', 'Verdict 3', 40, 'Time for a new routine', true)],
    render: ({ b, v, h }) => {
      const { tall, small } = size(h), qs = lines(v, ['q1', 'q2', 'q3', 'q4', 'q5', 'q6', 'q7']).slice(0, tall ? 7 : 5)
      return <div style={{ ...fill, padding: pad(h), gap: small ? 12 : 18 }}>
        {head(v.title, b, tall ? 68 : 56)}
        {v.instruction && <span style={{ fontSize: 28, color: b.muted }}>{v.instruction}</span>}
        <div style={{ flex: 1, ...col, justifyContent: 'space-evenly', margin: `${small ? 4 : 14}px 0` }}>
          {qs.map((q, i) => <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 26 }}>
            <span style={{ width: small ? 44 : 50, height: small ? 44 : 50, flex: 'none', boxSizing: 'border-box', border: `4px solid ${b.ink}`, borderRadius: 10 }} />
            <span style={{ fontSize: small ? 32 : 36, lineHeight: 1.22 }}>{q}</span>
          </div>)}
        </div>
        <div style={{ display: 'flex', gap: 16 }}>
          {[1, 2, 3].map(n => <div key={n} style={{ flex: 1, borderRadius: 22, background: n === 3 ? b.accent : soft(b, 8), color: n === 3 ? b.onAccent : b.ink, padding: small ? '16px 22px' : '24px 26px', ...col, gap: 8 }}>
            <span style={{ fontSize: small ? 34 : 40, fontWeight: 800, fontVariantNumeric: 'tabular-nums' }}>{v[`r${n}`]}</span>
            <span style={{ fontSize: small ? 26 : 28, fontWeight: 600, lineHeight: 1.2 }}>{v[`k${n}`]}</span>
          </div>)}
        </div>
      </div>
    },
  },
  {
    id: 'CN-160', name: 'Options compared', goal: 'Teach', note: 'generic options; claims about named products must be verifiable',
    slots: [text('title', 'Title', 50, 'Three ways to send a quote', true),
      text('o1', 'Option 1', 14, 'PDF', true), text('o2', 'Option 2', 14, 'Shared page', true), text('o3', 'Option 3', 14, 'Signable link', true),
      text('a1', 'Attribute 1', 18, 'Speed to sign', true), text('c1', 'Cells 1, split by ;', 45, 'Slow;Fast;Fastest', true),
      text('a2', 'Attribute 2', 18, 'Tracks opens', true), text('c2', 'Cells 2, split by ;', 45, '–;✓;✓', true),
      text('a3', 'Attribute 3', 18, 'Edit after sending', true), text('c3', 'Cells 3, split by ;', 45, '–;✓;–', true),
      text('a4', 'Attribute 4', 18, 'Signed in one step'), text('c4', 'Cells 4, split by ;', 45, '–;–;✓'), text('a5', 'Attribute 5', 18, ''), text('c5', 'Cells 5, split by ;', 45, ''),
      text('best', 'Best for, split by ;', 60, 'Formal tenders;Small jobs;Repeat clients'), text('pick', 'Column to highlight', 1, '3'), text('line', 'Line under', 60, 'Pick by client, not by habit.')],
    render: ({ b, v, h }) => {
      const { tall, small } = size(h), opts = [v.o1, v.o2, v.o3], pick = clamp(parseInt(v.pick) || 0, 0, 3)
      const rows = [1, 2, 3, 4, 5].map(n => ({ a: v[`a${n}`], c: list(v[`c${n}`]) })).filter(r => r.a?.trim()).slice(0, tall ? 5 : 4), best = list(v.best)
      const LC = 290, CW = (W - 2 * M - LC) / 3, line = b.statInk
      const cell = (c: string | undefined, i: number): ReactNode => c === '✓' ? <Tick color={i + 1 === pick ? line : b.ink} s={44} /> : c === '–' || c === '-' || !c ? <span style={{ fontSize: 34, color: b.muted }}>–</span> : <span style={{ fontSize: fit(c, 9, 30), fontWeight: 600 }}>{c}</span>
      return <div style={{ ...fill, padding: pad(h), gap: tall ? 40 : 24 }}>
        {head(v.title, b, tall ? 68 : 56)}
        <div style={{ flex: 1, minHeight: 0, position: 'relative', display: 'grid', gridTemplateColumns: `${LC}px repeat(3, 1fr)`, gridTemplateRows: `${small ? 76 : 90}px repeat(${rows.length}, 1fr)${best.length ? ' auto' : ''}` }}>
          {pick > 0 && <span style={{ position: 'absolute', left: LC + (pick - 1) * CW, width: CW, top: 0, bottom: 0, boxSizing: 'border-box', border: `4px solid ${line}`, borderRadius: 22, pointerEvents: 'none' }} />}
          <span />
          {opts.map((o, i) => <div key={i} style={{ display: 'grid', placeItems: 'center', textAlign: 'center', margin: i + 1 === pick ? 4 : 0, borderRadius: '18px 18px 0 0', background: i + 1 === pick ? b.accent : 'transparent', color: i + 1 === pick ? b.onAccent : b.ink, fontSize: fit(o, 10, 32), fontWeight: 800, padding: '0 10px' }}>{o}</div>)}
          {rows.map((r, k) => [<div key={`a${k}`} style={{ display: 'flex', alignItems: 'center', borderTop: `2px solid ${soft(b, 14)}`, fontSize: 30, fontWeight: 600, paddingRight: 16 }}>{r.a}</div>,
            ...[0, 1, 2].map(i => <div key={`c${k}${i}`} style={{ display: 'grid', placeItems: 'center', textAlign: 'center', borderTop: `2px solid ${soft(b, 14)}`, padding: '0 10px' }}>{cell(r.c[i], i)}</div>)])}
          {best.length > 0 && [<div key="bl" style={{ display: 'flex', alignItems: 'center', borderTop: `2px solid ${soft(b, 30)}`, fontSize: 28, fontWeight: 700, color: b.statInk, textTransform: 'uppercase', letterSpacing: '.06em', padding: '20px 0' }}>Best for</div>,
            ...[0, 1, 2].map(i => <div key={`b${i}`} style={{ display: 'grid', placeItems: 'center', textAlign: 'center', borderTop: `2px solid ${soft(b, 30)}`, fontSize: 28, fontWeight: 600, lineHeight: 1.2, padding: '20px 12px' }}>{best[i]}</div>)]}
        </div>
        {v.line && <span style={{ fontSize: 30, fontWeight: 700 }}>{v.line}</span>}
      </div>
    },
  },
  {
    id: 'CN-161', name: 'Three plans', goal: 'Offer', note: 'real prices; "most chosen" only if your sales data shows it',
    slots: [text('title', 'Title', 40, 'Pick the plan that fits', true),
      text('n1', 'Plan 1', 14, 'Solo', true), text('p1', 'Price 1', 9, '€ [price]', true), text('f1', 'Features 1, split by ;', 80, '1 user;Unlimited quotes;Email support'),
      text('n2', 'Plan 2', 14, 'Studio', true), text('p2', 'Price 2', 9, '€ [price]', true), text('f2', 'Features 2, split by ;', 80, '3 users;Shared templates;Priority support'),
      text('n3', 'Plan 3', 14, 'Team', true), text('p3', 'Price 3', 9, '€ [price]', true), text('f3', 'Features 3, split by ;', 80, '10 users;Approval flow;Onboarding call'),
      text('per', 'Period', 12, '/month'), text('badge', 'Middle badge', 16, 'Most chosen'), text('note', 'Small print', 70, 'Prices excl. VAT. Cancel any month.')],
    render: ({ b, v, h }) => {
      const { tall, small } = size(h), MID = 324, SIDE = (W - 2 * M - MID - 36) / 2, nf = tall ? 3 : 2
      const card = (i: number) => { const mid = i === 2, w = mid ? MID : SIDE, p = v[`p${i}`] ?? '', ps = Math.min(tall ? 76 : 64, Math.round((w - 52) / (Math.max(p.length, 3) * 0.58)))
        return <div key={i} style={{ width: w, flex: 'none', alignSelf: mid ? 'stretch' : 'center', height: mid ? 'auto' : '90%', boxSizing: 'border-box', position: 'relative', borderRadius: 28, background: mid ? soft(b, 9) : soft(b, 5), border: mid ? `4px solid ${b.statInk === b.accent ? b.accent : b.ink}` : `2px solid ${soft(b, 18)}`, padding: `${mid ? (small ? 50 : 64) : small ? 26 : 36}px 26px ${small ? 22 : 30}px`, ...col, gap: small ? 8 : 12 }}>
          {mid && v.badge && <span style={{ position: 'absolute', top: -26, left: '50%', transform: 'translateX(-50%)', whiteSpace: 'nowrap', background: b.accent, color: b.onAccent, borderRadius: 999, padding: '10px 26px', fontSize: 26, fontWeight: 800 }}>{v.badge}</span>}
          <span style={{ fontSize: small ? 30 : 36, fontWeight: 700 }}>{v[`n${i}`]}</span>
          <span style={{ ...tight, fontSize: ps, whiteSpace: 'nowrap', color: mid ? b.statInk : b.ink }}>{p}</span>
          {v.per && <span style={{ fontSize: 26, color: b.muted, marginTop: -4 }}>{v.per}</span>}
          <span style={{ height: 2, background: soft(b, 18), margin: `${small ? 6 : 12}px 0` }} />
          <div style={{ ...col, gap: small ? 12 : 20, flex: 1 }}>
            {list(v[`f${i}`]).slice(0, nf).map((f, k) => <div key={k} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', fontSize: small ? 26 : 30, lineHeight: 1.22 }}><Tick color={b.statInk} s={30} />{f}</div>)}
          </div>
          <span style={{ textAlign: 'center', borderRadius: 14, padding: small ? '12px 0' : '18px 0', fontSize: 28, fontWeight: 700, background: mid ? b.accent : 'transparent', color: mid ? b.onAccent : b.ink, border: mid ? 'none' : `2px solid ${soft(b, 30)}` }}>Choose {v[`n${i}`]}</span>
        </div> }
      return <div style={{ ...fill, padding: pad(h), gap: tall ? 70 : small ? 36 : 54 }}>
        {head(v.title, b, tall ? 76 : 64, { textAlign: 'center' })}
        <div style={{ flex: 1, minHeight: 0, display: 'flex', gap: 18, alignItems: 'stretch' }}>{[1, 2, 3].map(card)}</div>
        {v.note && <span style={{ fontSize: 24, color: b.muted, textAlign: 'center' }}>{v.note}</span>}
      </div>
    },
  },
  {
    id: 'CN-162', name: 'Case study result', goal: 'Offer', note: 'a real client who agreed, before and after measured the same way, quote verbatim; logo only with permission',
    slots: [text('client', 'Client name', 30, 'Client name', true), { key: 'logo', label: 'Client logo', max: 0, value: '', image: true }, text('kind', 'Chip', 14, 'Case study'),
      text('metric', 'What was measured', 40, 'Days from enquiry to signed quote', true), text('before', 'Before', 8, '[number]', true), text('after', 'After', 8, '[number]', true),
      text('period', 'Period', 40, 'over [n] months, [year]'), text('quote', 'Client’s words', 140, '[The client’s words, exactly as they said them.]'),
      text('name', 'Name, role', 40, 'Name, role, company'), text('cta', 'Link line', 30, 'Read the full case')],
    render: ({ b, v, h }) => {
      const { tall, small } = size(h), lb = Math.max(v.before.length, 2), la = Math.max(v.after.length, 2)
      const sa = Math.min(tall ? 230 : small ? 150 : 190, Math.round(900 / (0.6 * la))), sb = Math.min(small ? 64 : 80, Math.round(700 / (0.6 * lb)))
      const nb = num(v.before), na = num(v.after), real = Number.isFinite(nb) && Number.isFinite(na) && Math.max(nb, na) > 0
      const [wb, wa] = real ? [nb / Math.max(nb, na), na / Math.max(nb, na)] : [1, 0.42]
      const bar = (label: string, w: number, on: boolean) => <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
        <span style={{ width: 110, fontSize: 24, fontWeight: 700, color: b.muted, textTransform: 'uppercase', letterSpacing: '.06em' }}>{label}</span>
        <span style={{ flex: 1, height: small ? 16 : 22, borderRadius: 11, background: soft(b, 8) }}><span style={{ display: 'block', width: `${Math.max(w, 0.04) * 100}%`, height: '100%', borderRadius: 11, background: on ? b.accent : soft(b, 40) }} /></span>
      </div>
      return <div style={{ ...fill, padding: pad(h), gap: tall ? 34 : small ? 14 : 22 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          {v.logo ? <img src={v.logo} alt="" style={{ height: 64, maxWidth: 420, objectFit: 'contain' }} /> : <span style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: 32, fontWeight: 700 }}><span style={{ width: 56, height: 56, borderRadius: 14, background: b.ink, color: b.bg, display: 'grid', placeItems: 'center', fontSize: 24 }}>{initials(v.client)}</span>{v.client}</span>}
          {v.kind && <span style={{ ...chip(b), alignSelf: 'center' }}>{v.kind}</span>}
        </div>
        <div style={{ ...col, gap: small ? 8 : 14, flex: 1, justifyContent: 'center' }}>
          <span style={{ fontSize: small ? 28 : 32, fontWeight: 700, letterSpacing: '.06em', textTransform: 'uppercase', color: b.muted }}>{v.metric}</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 20, whiteSpace: 'nowrap' }}>
            <span style={{ ...tight, fontSize: sb, color: b.muted }}>{v.before}</span>
            <Arrow color={b.statInk} s={Math.round(sb * 0.9)} />
          </div>
          <span style={{ ...tight, fontSize: sa, lineHeight: 0.95, color: b.statInk, whiteSpace: 'nowrap' }}>{v.after}</span>
          <div style={{ ...col, gap: 10, maxWidth: 760, marginTop: 16 }}>{bar('Before', wb, false)}{bar('After', wa, true)}</div>
          {v.period && <span style={{ fontSize: 28, color: b.muted }}>{v.period}</span>}
        </div>
        {v.quote && <div style={{ borderLeft: `8px solid ${b.accent}`, paddingLeft: 30, ...col, gap: 12 }}>
          <span style={{ fontSize: fit(v.quote, 70, small ? 34 : 40), lineHeight: 1.3, fontWeight: 500 }}>{v.quote}</span>
          {v.name && <span style={{ fontSize: 28, color: b.muted }}>{v.name}</span>}
        </div>}
        {v.cta && <span style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 32, fontWeight: 700 }}>{v.cta.replace(/\s*→\s*$/, '')}<Arrow color={b.statInk} s={36} /></span>}
      </div>
    },
  },
  {
    id: 'CN-163', name: 'ROI result', goal: 'Offer', note: 'inputs labelled as an example, the result follows from them, the saving backed by evidence',
    slots: [text('title', 'Title', 50, 'What slow quotes cost a 5-person studio', true),
      text('i1', 'Input 1', 30, 'Quotes a month', true), text('v1', 'Value 1', 12, '[number]', true), text('i2', 'Input 2', 30, 'Hours per quote', true), text('v2', 'Value 2', 12, '[number]', true),
      text('i3', 'Input 3', 30, 'Hourly cost'), text('v3', 'Value 3', 12, '€ [number]'), text('resultLabel', 'Result label', 30, 'Hours back each year', true), text('result', 'Result', 10, '[number]', true),
      text('assumptions', 'Assumptions', 120, 'Example inputs. Assumes [your assumption]. Your numbers will differ.', true), text('cta', 'Button', 24, 'Run your numbers')],
    render: ({ b, v, h }) => {
      const { tall, small } = size(h), ins = [1, 2, 3].map(n => ({ i: v[`i${n}`], v: v[`v${n}`] })).filter(x => x.i?.trim()).slice(0, tall ? 3 : 2)
      return <div style={{ ...fill, padding: pad(h), gap: tall ? 34 : small ? 14 : 22 }}>
        {head(v.title, b, tall ? 64 : 54)}
        <div style={{ flex: 1, minHeight: 0, borderRadius: 30, background: soft(b, 6), border: `2px solid ${soft(b, 16)}`, padding: small ? '22px 32px' : '34px 40px', ...col, gap: small ? 12 : 18 }}>
          <span style={{ fontSize: 24, fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase', color: b.muted }}>Example inputs</span>
          {ins.map((x, k) => <div key={k} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 24 }}>
            <span style={{ fontSize: 30 }}>{x.i}</span>
            <span style={{ width: 300, height: small ? 70 : 84, flex: 'none', boxSizing: 'border-box', borderRadius: 16, background: b.bg, border: `2px solid ${soft(b, 28)}`, display: 'flex', alignItems: 'center', justifyContent: 'flex-end', padding: '0 24px', fontSize: 36, fontWeight: 700, fontVariantNumeric: 'tabular-nums' }}>{x.v}</span>
          </div>)}
          <span style={{ height: 3, background: soft(b, 22), margin: `${small ? 4 : 10}px 0` }} />
          <div style={{ flex: 1, ...col, justifyContent: 'center', gap: 4 }}>
            <span style={{ fontSize: 30, fontWeight: 600 }}>{v.resultLabel}</span>
            <span style={{ ...tight, fontSize: Math.min(tall ? 140 : small ? 96 : 120, Math.round(820 / (Math.max(v.result.length, 3) * 0.6))), color: b.statInk, whiteSpace: 'nowrap' }}>{v.result}</span>
          </div>
        </div>
        <span style={{ fontSize: 24, color: b.muted, lineHeight: 1.35 }}>{v.assumptions}</span>
        {v.cta && <span style={button(b)}>{v.cta}</span>}
      </div>
    },
  },
  {
    id: 'CN-164', name: 'Webinar with speakers', goal: 'Offer', note: 'real date and time zone, speakers who agreed, free or paid stated',
    slots: [text('kind', 'Chip', 20, 'Live webinar'), text('title', 'Title', 70, 'Quotes that get signed: a live teardown', true),
      text('when', 'Date and time', 40, '[date] · [time] [time zone]', true), text('where', 'Where and price', 30, 'Online · Free'),
      text('a1', 'Agenda 1', 50, 'Three real quotes, rewritten live'), text('a2', 'Agenda 2', 50, 'The one-page template, step by step'), text('a3', 'Agenda 3', 50, 'Your questions, answered'),
      text('s1', 'Speaker 1', 30, 'Alex Morgan', true), text('r1', 'Role 1', 40, 'Founder, Your Studio'), { key: 'h1', label: 'Speaker 1 photo', max: 0, value: '', image: true },
      text('s2', 'Speaker 2', 30, 'Jordan Lee'), text('r2', 'Role 2', 40, 'Sales lead, Your Studio'), { key: 'h2', label: 'Speaker 2 photo', max: 0, value: '', image: true },
      text('s3', 'Speaker 3', 30, ''), text('r3', 'Role 3', 40, ''), { key: 'h3', label: 'Speaker 3 photo', max: 0, value: '', image: true }, text('cta', 'Button', 24, 'Save your seat')],
    render: ({ b, v, h }) => {
      const { tall, small } = size(h), agenda = lines(v, ['a1', 'a2', 'a3']).slice(0, tall ? 3 : 2)
      const sp = [1, 2, 3].map(n => ({ s: v[`s${n}`], r: v[`r${n}`], img: v[`h${n}`] })).filter(x => x.s?.trim()), av = tall ? 190 : small ? 112 : 136
      return <div style={{ ...fill, padding: pad(h), gap: tall ? 30 : small ? 12 : 18 }}>
        {v.kind && <span style={chip(b)}>{v.kind}</span>}
        <div style={{ ...tight, fontSize: fillType(v.title, 936, h * (tall ? 0.2 : 0.15), tall ? 104 : 80), lineHeight: 1.06 }}>{v.title}</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 18, fontSize: small ? 30 : 34, fontWeight: 700, flexWrap: 'wrap' }}>
          <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke={b.statInk} strokeWidth="2" strokeLinejoin="round" style={{ flex: 'none' }}><rect x="3" y="5" width="18" height="16" rx="3" /><path d="M3 10h18M8 3v4M16 3v4" strokeLinecap="round" /></svg>
          <span>{v.when}</span>{v.where && <span style={{ color: b.muted, fontWeight: 600 }}>· {v.where}</span>}
        </div>
        <div style={{ ...col, gap: small ? 8 : 14, borderTop: `2px solid ${soft(b, 14)}`, paddingTop: small ? 12 : 20 }}>
          {agenda.map((a, i) => <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 18, fontSize: small ? 28 : tall ? 36 : 32 }}><span style={{ width: 14, height: 14, borderRadius: 4, background: b.accent, flex: 'none' }} />{a}</div>)}
        </div>
        <div style={{ flex: 1, minHeight: 0, display: 'flex', alignItems: 'center', gap: 40 }}>
          {sp.map((x, i) => <div key={i} style={{ display: 'flex', flexDirection: tall ? 'column' : 'row', alignItems: tall ? 'flex-start' : 'center', gap: tall ? 16 : 20, flex: 1, minWidth: 0 }}>
            <span style={{ width: av, height: av, flex: 'none', borderRadius: '50%', overflow: 'hidden', background: i ? soft(b, 14) : b.accent, color: i ? b.ink : b.onAccent, boxShadow: `0 0 0 6px ${b.bg}, 0 0 0 9px ${i ? soft(b, 30) : b.accent}`, display: 'grid', placeItems: 'center', fontSize: av * 0.36, fontWeight: 800 }}>
              {x.img ? <img src={x.img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : initials(x.s)}
            </span>
            <div style={{ ...col, gap: 4, minWidth: 0 }}><span style={{ fontSize: 30, fontWeight: 700 }}>{x.s}</span>{x.r && <span style={{ fontSize: 26, color: b.muted, lineHeight: 1.2 }}>{x.r}</span>}</div>
          </div>)}
        </div>
        {v.cta && <span style={button(b)}>{v.cta}</span>}
      </div>
    },
  },
  {
    id: 'CN-165', name: 'Report preview', goal: 'Offer', note: 'the report exists, page count right, findings sourced, the inside page is real content',
    slots: [text('title', 'Title', 50, 'New: the [year] report on quoting'), text('reportTitle', 'Report title', 50, 'How small studios price their work', true),
      text('insideHeading', 'Inside page heading', 40, 'Chapter 2: what clients compare'), text('pages', 'Pages and format', 16, '[n] pages · PDF'),
      { key: 'cover', label: 'Cover image', max: 0, value: '', image: true }, text('cta', 'Button', 24, 'Get the full report')],
    render: ({ b, v, h }) => {
      const { tall, small } = size(h), top = v.title ? (tall ? 210 : small ? 120 : 160) : 60, fanH = h - top - (tall ? 260 : small ? 150 : 200)
      const s = Math.min(fanH / 640, 0.9), pw = Math.round(400 * s), ph = Math.round(560 * s), fy = top + (fanH - ph) / 2
      const page = (x: number, deg: number, z: number, body: ReactNode, extra?: CSSProperties) => <div style={{ position: 'absolute', left: x, top: fy, width: pw, height: ph, zIndex: z, transform: `rotate(${deg}deg)`, borderRadius: 14, overflow: 'hidden', boxShadow: '0 26px 60px rgba(0,0,0,.35)', background: '#fff', color: DARK, fontFamily: SYSTEM, boxSizing: 'border-box', ...extra }}>{body}</div>
      const inside = (blur: boolean) => <div style={{ padding: 34 * s, ...col, gap: 18 * s, height: '100%', boxSizing: 'border-box', filter: blur ? 'blur(6px)' : 'none' }}>
        <span style={{ fontSize: Math.max(24, 30 * s), fontWeight: 700, lineHeight: 1.15 }}>{blur ? 'Chapter 3: what they pay' : v.insideHeading}</span>
        <span style={{ fontSize: Math.max(48, 76 * s), fontWeight: 800, lineHeight: 1, letterSpacing: '-.03em' }}>XX%</span>
        <span style={{ fontSize: 24, color: GREY, lineHeight: 1.25 }}>of [who] compare [what] first</span>
        <svg viewBox="0 0 200 110" style={{ marginTop: 'auto', width: '100%' }}>{[70, 46, 92, 30].map((bh, i) => <rect key={i} x={10 + i * 48} y={100 - bh} width="34" height={bh} rx="4" fill={i === 2 ? b.accent : '#d9dbe0'} stroke={DARK} strokeWidth="2" />)}<line x1="0" x2="200" y1="100" y2="100" stroke={DARK} strokeWidth="2" /></svg>
        <span style={{ fontSize: 24, color: GREY, alignSelf: 'flex-end' }}>{blur ? 19 : 12}</span>
      </div>
      const cx = 540, x1 = cx - pw - 40 * s, x2 = cx - 60 * s, x3 = cx + 160 * s
      return <div style={fill}>
        {v.title && head(v.title, b, tall ? 64 : 54, { position: 'absolute', left: M, right: M, top: tall ? 76 : small ? 36 : 52 })}
        {page(x3, 7, 1, inside(true))}
        {page(x2, 0, 2, inside(false))}
        {page(x1, -6, 3, v.cover ? <img src={v.cover} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          : <div style={{ height: '100%', boxSizing: 'border-box', background: b.accent, color: b.onAccent, padding: 36 * s, ...col, justifyContent: 'space-between', position: 'relative', overflow: 'hidden' }}>
            <svg width={pw} height={pw} style={{ position: 'absolute', right: -pw * 0.35, top: -pw * 0.2, opacity: 0.18 }}>{[0.2, 0.32, 0.44].map(r => <circle key={r} cx={pw / 2} cy={pw / 2} r={pw * r} fill="none" stroke={b.onAccent} strokeWidth="10" />)}</svg>
            <span style={{ fontSize: 24, fontWeight: 800, letterSpacing: '.12em', textTransform: 'uppercase' }}>Report</span>
            <span style={{ ...tight, fontSize: Math.max(30, fit(v.reportTitle, 24, 46 * s / 0.85)), lineHeight: 1.08 }}>{v.reportTitle}</span>
            <span style={{ fontSize: 24, fontWeight: 700 }}>{b.name}</span>
          </div>)}
        <span style={{ position: 'absolute', zIndex: 4, left: (x2 + x3) / 2 + pw - 56, top: fy + ph / 2 - 56, width: 112, height: 112, borderRadius: '50%', background: b.ink, display: 'grid', placeItems: 'center', boxShadow: `0 0 0 8px ${b.bg}` }}>
          <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke={b.bg} strokeWidth="2.4" strokeLinejoin="round"><rect x="5" y="10.5" width="14" height="10" rx="2" /><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" strokeLinecap="round" /></svg>
        </span>
        <div style={{ position: 'absolute', left: M, right: M, bottom: tall ? 70 : small ? 34 : 48, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 30 }}>
          {v.pages && <span style={{ fontSize: 30, fontWeight: 600, color: b.muted }}>{v.pages}</span>}
          {v.cta && <span style={{ ...button(b), alignSelf: 'center' }}>{v.cta}</span>}
        </div>
      </div>
    },
  },
  {
    id: 'CN-166', name: 'Audit score', goal: 'Offer', note: 'the score labelled as a sample; the audit really is free and checks what is listed',
    slots: [text('label', 'Chip', 16, 'Free audit'), text('title', 'Title', 60, 'How does your site score on speed, clarity and trust?', true),
      text('score', 'Sample score (0-100)', 3, '[n]', true), text('sample', 'Sample label', 24, 'Sample result', true),
      text('c1', 'Check 1', 40, 'Loads in under [n] s', true), text('st1', 'Status 1: good, ok or bad', 4, 'good'),
      text('c2', 'Check 2', 40, 'Price visible'), text('st2', 'Status 2', 4, 'ok'), text('c3', 'Check 3', 40, 'Reviews shown'), text('st3', 'Status 3', 4, 'bad'), text('cta', 'Button', 24, 'Get your free audit')],
    render: ({ b, v, h }) => {
      const { tall, small } = size(h), sc = num(v.score), f = Number.isFinite(sc) ? clamp(sc, 0, 100) / 100 : 0.68
      const R = tall ? 300 : small ? 190 : 230, SW = tall ? 44 : 36, gw = 2 * R + SW, gh = R + SW / 2
      const arc = (t: number) => { const a = Math.PI * (1 - t); return `${R + SW / 2 + R * Math.cos(a)} ${R + SW / 2 - R * Math.sin(a)}` }
      const checks = [1, 2, 3].map(n => ({ c: v[`c${n}`], st: (v[`st${n}`] || 'ok').trim().toLowerCase() })).filter(x => x.c?.trim())
      const status = (st: string) => { const good = st === 'good', bad = st === 'bad'
        return <span style={{ display: 'flex', alignItems: 'center', gap: 10, width: 150, flex: 'none' }}>
          <svg width="32" height="32" viewBox="0 0 32 32"><circle cx="16" cy="16" r="13" fill={good ? b.accent : 'none'} stroke={b.ink} strokeWidth="3" />{st === 'ok' && <path d="M16 3a13 13 0 0 1 0 26z" fill={b.ink} />}</svg>
          <span style={{ fontSize: 26, fontWeight: 800, letterSpacing: '.04em' }}>{good ? 'Good' : bad ? 'Fix' : 'OK'}</span>
        </span> }
      return <div style={{ ...fill, padding: pad(h), gap: tall ? 28 : small ? 10 : 16 }}>
        {v.label && <span style={chip(b)}>{v.label}</span>}
        {head(v.title, b, tall ? 66 : small ? 50 : 56)}
        <div style={{ flex: 1, minHeight: 0, ...col, alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ position: 'relative', width: gw, height: gh }}>
            <svg width={gw} height={gh} style={{ position: 'absolute', inset: 0, overflow: 'visible' }}>
              <path d={`M${arc(0)} A${R} ${R} 0 0 1 ${arc(1)}`} fill="none" stroke={soft(b, 14)} strokeWidth={SW} strokeLinecap="round" />
              <path d={`M${arc(0)} A${R} ${R} 0 0 1 ${arc(f)}`} fill="none" stroke={b.accent} strokeWidth={SW} strokeLinecap="round" />
            </svg>
            <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, ...col, alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}><span style={{ ...tight, fontSize: Math.min(tall ? 150 : 110, Math.round(R * 1.3 / (Math.max(v.score.length, 2) * 0.6))), lineHeight: 0.9 }}>{v.score}</span><span style={{ fontSize: 36, color: b.muted, fontWeight: 600 }}>/100</span></div>
              </div>
          </div>
          <span style={{ fontSize: 24, fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase', color: b.muted, marginTop: 18 }}>{v.sample}</span>
        </div>
        <div style={{ ...col, gap: small ? 8 : 14 }}>
          {checks.map((x, i) => <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 18, paddingTop: small ? 8 : 12, borderTop: `2px solid ${soft(b, 12)}` }}>{status(x.st)}<span style={{ fontSize: small ? 30 : 34 }}>{x.c}</span></div>)}
        </div>
        {v.cta && <span style={{ ...button(b), marginTop: small ? 4 : 10 }}>{v.cta}</span>}
      </div>
    },
  },
  {
    id: 'CN-167', name: 'Pick a time', goal: 'Offer', note: 'slots from your real availability; never invent taken slots',
    slots: [text('title', 'Title', 50, 'See it on your own quotes', true), text('sub', 'Line under', 60, 'A [n]-minute demo with a person, not a deck'),
      text('days', 'Days, split by ;', 40, 'Mon;Tue;Wed;Thu;Fri', true), text('day', 'Active day (1 = first)', 1, '2'),
      text('slots', 'Times, split by ;', 80, '09:30;10:00;11:30;14:00;15:30;16:00;17:00;17:30', true), text('selected', 'Selected time', 5, '11:30'),
      text('taken', 'Taken times, split by ;', 40, '10:00;15:30'), text('duration', 'Detail line', 50, '[n] min · video call · no slides'), text('cta', 'Button', 24, 'Book this slot')],
    render: ({ b, v, h }) => {
      const { tall, small } = size(h), days = list(v.days).slice(0, 7), on = clamp(parseInt(v.day) || 1, 1, days.length) - 1
      const taken = new Set(list(v.taken)), slots = list(v.slots).slice(0, tall ? 8 : 6)
      return <div style={{ ...fill, padding: pad(h), gap: tall ? 30 : small ? 12 : 18 }}>
        {head(v.title, b, tall ? 72 : 60)}
        {v.sub && <span style={{ fontSize: small ? 28 : 32, color: b.muted, marginTop: -4 }}>{v.sub}</span>}
        <div style={{ flex: 1, minHeight: 0, borderRadius: 30, background: soft(b, 6), border: `2px solid ${soft(b, 14)}`, padding: small ? 20 : 28, ...col, gap: small ? 14 : 22 }}>
          <div style={{ display: 'flex', gap: 12 }}>
            {days.map((d, i) => <span key={i} style={{ flex: 1, textAlign: 'center', padding: small ? '14px 0' : '22px 0', borderRadius: 18, fontSize: 30, fontWeight: 700, background: i === on ? b.accent : b.bg, color: i === on ? b.onAccent : b.ink, border: i === on ? 'none' : `2px solid ${soft(b, 18)}` }}>{d}</span>)}
          </div>
          <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1fr 1fr', gridAutoRows: '1fr', gap: small ? 10 : 14 }}>
            {slots.map((t, i) => { const sel = t === v.selected, off = taken.has(t)
              return <span key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, borderRadius: 16, fontSize: 32, fontWeight: 700, fontVariantNumeric: 'tabular-nums', background: sel ? b.accent : off ? 'transparent' : b.bg, color: sel ? b.onAccent : off ? b.muted : b.ink, border: sel ? 'none' : off ? `2px dashed ${soft(b, 22)}` : `2px solid ${soft(b, 22)}`, textDecoration: off ? 'line-through' : 'none' }}>{sel && <Tick color={b.onAccent} s={30} />}{t}</span> })}
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 24 }}>
          {v.duration && <span style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 28, color: b.muted }}><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke={b.muted} strokeWidth="2.2" strokeLinecap="round"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>{v.duration}</span>}
          {v.cta && <span style={{ ...button(b), alignSelf: 'center', flex: 'none' }}>{v.cta}</span>}
        </div>
      </div>
    },
  },
  {
    id: 'CN-168', name: 'Partnership announcement', goal: 'Offer', note: 'a signed partnership, both logos with permission, wording both sides approved',
    slots: [text('kicker', 'Chip', 20, 'New partnership'), { key: 'logoA', label: 'Your logo', max: 0, value: '', image: true }, text('nameA', 'Your name', 24, 'Your brand', true),
      { key: 'logoB', label: 'Partner logo', max: 0, value: '', image: true }, text('nameB', 'Partner name', 24, 'Partner name', true),
      text('headline', 'Headline', 60, 'Your quotes now sync with your accounting', true),
      text('b1', 'Point 1', 60, 'Signed quotes become invoices by themselves', true), text('b2', 'Point 2', 60, 'One client list in both tools'), text('b3', 'Point 3', 60, 'Set up in a few minutes'), text('cta', 'Link line', 30, 'How to connect them')],
    render: ({ b, v, h }) => {
      const { tall, small } = size(h), pts = lines(v, ['b1', 'b2', 'b3']).slice(0, tall ? 3 : 2), BW = small ? 330 : 380, BH = tall ? 300 : small ? 170 : 220
      const logo = (src: string | undefined, name: string, mine: boolean) => <div style={{ width: BW, height: BH, flex: 'none', boxSizing: 'border-box', borderRadius: 28, background: mine ? b.bg : soft(b, 6), border: `3px solid ${mine ? b.ink : soft(b, 22)}`, ...col, alignItems: 'center', justifyContent: 'center', gap: small ? 8 : 14, padding: 20 }}>
        {src ? <img src={src} alt="" style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} /> : <>
          <span style={{ width: tall ? 120 : small ? 64 : 88, height: tall ? 120 : small ? 64 : 88, borderRadius: mine ? '50%' : 22, background: mine ? b.accent : b.ink, color: mine ? b.onAccent : b.bg, display: 'grid', placeItems: 'center', fontSize: tall ? 48 : small ? 28 : 36, fontWeight: 800 }}>{initials(name)}</span>
          <span style={{ fontSize: fit(name, 12, tall ? 46 : small ? 32 : 40), fontWeight: 800, textAlign: 'center', lineHeight: 1.1 }}>{name}</span>
        </>}
      </div>
      return <div style={{ ...fill, padding: pad(h), gap: tall ? 34 : small ? 14 : 22 }}>
        {v.kicker && <span style={chip(b)}>{v.kicker}</span>}
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: small ? 26 : 40 }}>
          {logo(v.logoA, v.nameA, true)}<span style={{ fontSize: tall ? 120 : 96, fontWeight: 300, color: b.statInk, lineHeight: 1 }}>×</span>{logo(v.logoB, v.nameB, false)}
        </div>
        <div style={{ ...tight, fontSize: fillType(v.headline, 936, h * (tall ? 0.2 : 0.15), tall ? 96 : 76), lineHeight: 1.06 }}>{v.headline}</div>
        <div style={{ ...col, gap: small ? 8 : 14 }}>{pts.map((p, i) => <div key={i} style={{ display: 'flex', gap: 16, alignItems: 'center', fontSize: small ? 30 : tall ? 36 : 32 }}><Tick color={b.statInk} s={36} />{p}</div>)}</div>
        {v.cta && <span style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 32, fontWeight: 700, marginTop: 6 }}>{v.cta.replace(/\s*→\s*$/, '')}<Arrow color={b.statInk} s={36} /></span>}
      </div>
    },
  },
]

// Shared with concepts-200.tsx.
export { soft, col, list, clamp, caps, chip, button, size, pad, Tick, Arrow, head }
