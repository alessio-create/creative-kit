import type { CSSProperties } from 'react'
import type { Brand } from './brand'
import { fill, fit, PAD, tight } from './concept-kit'
import { center, initials, kicker, lines, PAPER, spread, text } from './concepts-more'
import type { Concept } from './concepts'

// Forty more, and two goals of their own: Offer (a price, a date, a place left: what makes someone act now) and Teach
// (a tip, a model to copy, a page of a guide: what makes someone save the post). A price, a date, a number of places,
// a name or a newspaper starts as a placeholder: only the real one goes there, and the note on the concept says so.
const MONO = 'ui-monospace, Consolas, monospace'
const chip = (b: Brand): CSSProperties => ({ alignSelf: 'flex-start', background: b.accent, color: b.onAccent, borderRadius: 999, padding: '14px 34px', fontSize: 34, fontWeight: 700, letterSpacing: '.06em', textTransform: 'uppercase' })
const button = (b: Brand): CSSProperties => ({ display: 'inline-block', background: b.accent, color: b.onAccent, borderRadius: 22, padding: '28px 48px', fontSize: 44, fontWeight: 700 })
const box = (b: Brand, on = false): CSSProperties => ({ background: on ? b.accent : b.bubble, color: on ? b.onAccent : b.ink, borderRadius: 26, boxSizing: 'border-box' })
const column: CSSProperties = { display: 'flex', flexDirection: 'column' }
const WAVE = [30, 60, 90, 50, 110, 70, 40, 95, 120, 60, 35, 80, 100, 55, 30, 70, 90, 45, 65, 30]

export const EXTRA_CONCEPTS: Concept[] = [
  // Offer
  {
    id: 'CN-078', name: 'Countdown', goal: 'Offer', note: 'only with a real closing date',
    slots: [text('label', 'Label', 30, 'Sign-ups close in', true), text('d', 'Days', 3, '—', true), text('h', 'Hours', 3, '—', true), text('m', 'Minutes', 3, '—', true), text('line', 'Line', 70, 'Then we start again with the next group.')],
    render: ({ b, v }) => <div style={spread}>
      <span style={kicker(b)}>{v.label}</span>
      <div style={{ display: 'flex', gap: 28 }}>
        {[{ n: v.d, unit: 'days' }, { n: v.h, unit: 'hours' }, { n: v.m, unit: 'minutes' }].map(each => <div key={each.unit} style={{ ...box(b), flex: 1, padding: '50px 0 40px', textAlign: 'center' }}>
          <div style={{ ...tight, fontSize: 190, fontFamily: MONO, color: b.statInk }}>{each.n}</div>
          <div style={{ fontSize: 36, color: b.muted, marginTop: 10 }}>{each.unit}</div>
        </div>)}
      </div>
      <div style={{ fontSize: fit(v.line, 40, 56), lineHeight: 1.25, fontWeight: 700 }}>{v.line}</div>
    </div>,
  },
  {
    id: 'CN-079', name: 'Bundle', goal: 'Offer', note: 'your real price',
    slots: [text('title', 'Title', 24, 'All in one', true), text('i1', 'Item 1', 26, 'The website', true), text('i2', 'Item 2', 26, 'The copy', true), text('i3', 'Item 3', 26, 'The photos'), text('price', 'Price', 10, '€ —', true), text('line', 'Line', 60, 'One quote, one delivery.')],
    render: ({ b, v }) => <div style={spread}>
      <span style={kicker(b)}>{v.title}</span>
      <div style={{ ...column, gap: 18 }}>
        {lines(v, ['i1', 'i2', 'i3']).map((item, i) => <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
          <span style={{ width: 70, fontSize: 70, fontWeight: 700, color: b.statInk, textAlign: 'center' }}>{i ? '+' : ''}</span>
          <span style={{ ...box(b), flex: 1, padding: '34px 40px', fontSize: fit(item, 22, 62), fontWeight: 700 }}>{item}</span>
        </div>)}
      </div>
      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 30, borderTop: `6px solid ${b.ink}`, paddingTop: 34 }}>
        <span style={{ fontSize: fit(v.line, 30, 44), lineHeight: 1.25, color: b.muted }}>{v.line}</span>
        <span style={{ ...tight, fontSize: 120, color: b.statInk, whiteSpace: 'nowrap' }}>{v.price}</span>
      </div>
    </div>,
  },
  {
    id: 'CN-080', name: 'Early price', goal: 'Offer', note: 'real prices and a real date',
    slots: [text('label', 'Label', 26, 'Launch price', true), text('until', 'Until', 22, 'Until [date]', true), text('early', 'Early price', 10, '€ —', true), text('after', 'After', 14, 'After', true), text('full', 'Full price', 10, '€ —', true), text('line', 'Line', 60, 'Same programme, same support.')],
    render: ({ b, v }) => <div style={spread}>
      <span style={kicker(b)}>{v.label}</span>
      <div style={{ ...column, gap: 24 }}>
        <div style={{ ...box(b, true), borderRadius: 32, padding: '48px 50px', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 24 }}>
          <span style={{ fontSize: fit(v.until, 16, 54), fontWeight: 700 }}>{v.until}</span><span style={{ ...tight, fontSize: 150, whiteSpace: 'nowrap' }}>{v.early}</span>
        </div>
        <div style={{ border: `5px solid ${b.bubble}`, borderRadius: 32, padding: '40px 50px', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 24, color: b.muted }}>
          <span style={{ fontSize: 50, fontWeight: 600 }}>{v.after}</span><span style={{ ...tight, fontSize: 100, whiteSpace: 'nowrap' }}>{v.full}</span>
        </div>
      </div>
      <div style={{ fontSize: fit(v.line, 40, 52), lineHeight: 1.25, fontWeight: 700 }}>{v.line}</div>
    </div>,
  },
  {
    id: 'CN-081', name: 'Places left', goal: 'Offer', note: 'only the real number',
    slots: [text('label', 'Label', 24, 'Places left', true), text('number', 'Number', 3, '—', true), text('line', 'Line', 80, 'We work with every client in person, so places are few.'), text('cta', 'Button', 22, 'Book yours')],
    render: ({ b, v }) => <div style={{ ...spread, alignItems: 'center', textAlign: 'center' }}>
      <span style={kicker(b)}>{v.label}</span>
      <span style={{ ...tight, width: 500, height: 500, boxSizing: 'border-box', borderRadius: '50%', border: `26px solid ${b.accent}`, display: 'grid', placeItems: 'center', fontSize: fit(v.number, 2, 290) }}>{v.number}</span>
      <div>
        <div style={{ fontSize: fit(v.line, 44, 50), lineHeight: 1.25 }}>{v.line}</div>
        {v.cta && <div style={{ ...button(b), marginTop: 34 }}>{v.cta}</div>}
      </div>
    </div>,
  },
  {
    id: 'CN-082', name: 'Free trial', goal: 'Offer', note: 'say only what your trial really includes',
    slots: [text('label', 'Label', 24, 'Free trial', true), text('title', 'Title', 60, 'Try it with your real clients.', true), text('l1', 'Line 1', 34, 'No card required'), text('l2', 'Line 2', 34, 'Cancel anytime'), text('l3', 'Line 3', 34, 'Your data stays yours'), text('cta', 'Button', 22, 'Start your trial', true)],
    render: ({ b, v }) => <div style={spread}>
      <span style={chip(b)}>{v.label}</span>
      <div style={{ ...tight, fontSize: fit(v.title, 30, 124), lineHeight: 1.06 }}>{v.title}</div>
      <div style={{ ...column, gap: 20 }}>
        {lines(v, ['l1', 'l2', 'l3']).map((line, i) => <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 24, fontSize: 46 }}><span style={{ color: b.statInk, fontWeight: 800 }}>✓</span>{line}</div>)}
      </div>
      <div><span style={button(b)}>{v.cta}</span></div>
    </div>,
  },
  {
    id: 'CN-083', name: 'What is inside', goal: 'Offer', note: 'only what is really included',
    slots: [text('title', 'Title', 28, 'What’s inside', true), text('i1', 'Item 1', 40, 'Recorded lessons', true), text('i2', 'Item 2', 40, 'Templates to copy', true), text('i3', 'Item 3', 40, 'One group call a month'), text('i4', 'Item 4', 40, 'Answers to your questions'), text('foot', 'Last line', 50, 'All included in the price.')],
    render: ({ b, v }) => <div style={spread}>
      <div style={{ ...tight, fontSize: fit(v.title, 18, 110) }}>{v.title}</div>
      <div style={{ ...column, gap: 16 }}>
        {lines(v, ['i1', 'i2', 'i3', 'i4']).map((item, i) => <div key={i} style={{ ...box(b), display: 'flex', alignItems: 'center', gap: 28, padding: '28px 34px' }}>
          <span style={{ width: 70, height: 70, flex: 'none', borderRadius: '50%', background: b.accent, color: b.onAccent, display: 'grid', placeItems: 'center', fontSize: 50, fontWeight: 800 }}>+</span>
          <span style={{ fontSize: fit(item, 26, 48), fontWeight: 600, lineHeight: 1.15 }}>{item}</span>
        </div>)}
      </div>
      <div style={{ fontSize: 46, fontWeight: 700, color: b.statInk }}>{v.foot}</div>
    </div>,
  },
  {
    id: 'CN-084', name: 'Waiting list', goal: 'Offer',
    slots: [text('label', 'Label', 24, 'Waiting list', true), text('title', 'Title', 80, 'We open to a few at a time. Want to be first in line?', true), text('field', 'In the field', 28, 'you@email.com', true), text('button', 'Button', 16, 'Notify me', true)],
    render: ({ b, v }) => <div style={spread}>
      <span style={kicker(b)}>{v.label}</span>
      <div style={{ ...tight, fontSize: fit(v.title, 40, 118), lineHeight: 1.08 }}>{v.title}</div>
      <div style={{ display: 'flex', background: '#fff', borderRadius: 26, padding: 14, gap: 14, boxShadow: '0 20px 60px rgba(0,0,0,.2)' }}>
        <span style={{ flex: 1, minWidth: 0, padding: '26px 26px', fontSize: 42, color: '#9aa0aa', overflow: 'hidden', whiteSpace: 'nowrap' }}>{v.field}</span>
        <span style={{ background: b.accent, color: b.onAccent, borderRadius: 18, padding: '26px 40px', fontSize: 42, fontWeight: 700, whiteSpace: 'nowrap' }}>{v.button}</span>
      </div>
    </div>,
  },
  {
    id: 'CN-085', name: 'Free guide', goal: 'Offer',
    slots: [text('tag', 'Tag', 14, 'Free', true), text('kind', 'On the cover', 22, 'Guide', true), text('title', 'Title of the guide', 60, 'The quote clients sign from their phone', true), text('line', 'Line', 50, 'A coffee-break read.'), text('cta', 'Call to action', 30, 'Get it from the link')],
    render: ({ b, v }) => <div style={{ ...spread, alignItems: 'center' }}>
      <span style={{ ...chip(b), alignSelf: 'flex-end' }}>{v.tag}</span>
      <div style={{ ...column, width: 500, minHeight: 540, background: b.ink, color: b.bg, borderRadius: '10px 26px 26px 10px', borderLeft: `34px solid ${b.accent}`, padding: '54px 46px', boxSizing: 'border-box', transform: 'rotate(-4deg)', boxShadow: '0 40px 90px rgba(0,0,0,.35)', justifyContent: 'space-between' }}>
        <span style={{ fontSize: 32, letterSpacing: '.12em', textTransform: 'uppercase', fontWeight: 700 }}>{v.kind}</span>
        <span style={{ ...tight, fontSize: fit(v.title, 30, 80), lineHeight: 1.08 }}>{v.title}</span>
        <span style={{ fontSize: 32 }}>{b.name}</span>
      </div>
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: fit(v.line, 36, 44), color: b.muted }}>{v.line}</div>
        <div style={{ fontSize: 50, fontWeight: 700, marginTop: 14 }}>{v.cta}</div>
      </div>
    </div>,
  },
  {
    id: 'CN-086', name: 'Ticket', goal: 'Offer', note: 'the real date and time',
    slots: [text('kind', 'Kind of event', 26, 'Online workshop', true), text('title', 'Title', 50, 'Quotes that get signed', true), text('date', 'Date', 12, '[date]', true), text('time', 'Time', 10, '[time]'), text('cta', 'Call to action', 34, 'Sign up via the link')],
    render: ({ b, v }) => <div style={center}>
      <div style={{ display: 'flex', background: b.accent, color: b.onAccent, borderRadius: 36, position: 'relative', minHeight: 460 }}>
        <div style={{ ...column, flex: 1, minWidth: 0, padding: '56px 50px', justifyContent: 'space-between', gap: 30 }}>
          <span style={{ fontSize: 34, fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase' }}>{v.kind}</span>
          <span style={{ ...tight, fontSize: fit(v.title, 22, 96), lineHeight: 1.06 }}>{v.title}</span>
        </div>
        <div style={{ ...column, width: 290, flex: 'none', boxSizing: 'border-box', borderLeft: `6px dashed ${b.onAccent}`, padding: '56px 30px', justifyContent: 'center', gap: 18, textAlign: 'center' }}>
          <span style={{ fontSize: fit(v.date, 7, 62), fontWeight: 800 }}>{v.date}</span>
          <span style={{ fontSize: 44 }}>{v.time}</span>
        </div>
        {(['top', 'bottom'] as const).map(side => <span key={side} style={{ position: 'absolute', right: 259, [side]: -34, width: 68, height: 68, borderRadius: '50%', background: b.bg }} />)}
      </div>
      <div style={{ fontSize: 50, fontWeight: 700, marginTop: 60 }}>{v.cta}</div>
    </div>,
  },
  {
    id: 'CN-087', name: 'Bring a colleague', goal: 'Offer', note: 'what each one really gets',
    slots: [text('title', 'Title', 30, 'Refer a colleague', true), text('you', 'For you', 44, 'You get: [your reward]', true), text('them', 'For them', 44, 'They get: [their reward]', true), text('line', 'Line', 50, 'All it takes is your personal link.')],
    render: ({ b, v }) => <div style={spread}>
      <div style={{ ...tight, fontSize: fit(v.title, 18, 120) }}>{v.title}</div>
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <span style={{ width: 190, height: 190, flex: 'none', borderRadius: '50%', background: b.accent, color: b.onAccent, display: 'grid', placeItems: 'center', fontSize: 64, fontWeight: 800 }}>You</span>
        <span style={{ flex: 1, borderTop: `8px dashed ${b.muted}`, margin: '0 24px' }} />
        <span style={{ width: 190, height: 190, flex: 'none', boxSizing: 'border-box', borderRadius: '50%', border: `8px solid ${b.accent}`, display: 'grid', placeItems: 'center', fontSize: 64, fontWeight: 800 }}>+1</span>
      </div>
      <div style={{ ...column, gap: 18 }}>
        {lines(v, ['you', 'them']).map((line, i) => <div key={i} style={{ ...box(b), padding: '30px 36px', fontSize: fit(line, 28, 46), fontWeight: 600 }}>{line}</div>)}
        <div style={{ fontSize: 40, color: b.muted, marginTop: 8 }}>{v.line}</div>
      </div>
    </div>,
  },

  // Teach
  {
    id: 'CN-088', name: 'Tip', goal: 'Teach',
    slots: [text('label', 'Label', 20, 'Tip', true), text('tip', 'The tip', 70, 'Put the price on the first screen.', true), text('why', 'Why', 90, 'If they can’t find it, they don’t ask. They leave.')],
    render: ({ b, v }) => <div style={spread}>
      <span style={chip(b)}>{v.label}</span>
      <div style={{ ...tight, fontSize: fit(v.tip, 34, 124), lineHeight: 1.08 }}>{v.tip}</div>
      <div style={{ borderLeft: `12px solid ${b.accent}`, paddingLeft: 34, fontSize: fit(v.why, 44, 54), lineHeight: 1.3, color: b.muted }}>{v.why}</div>
    </div>,
  },
  {
    id: 'CN-089', name: 'Cheat sheet', goal: 'Teach',
    slots: [text('title', 'Title', 40, 'Quote words, explained', true), text('t1', 'Word 1', 16, 'Deposit', true), text('d1', 'Meaning 1', 44, 'What you pay to get started', true), text('t2', 'Word 2', 16, 'Balance', true), text('d2', 'Meaning 2', 44, 'What you pay on delivery', true), text('t3', 'Word 3', 16, 'Validity'), text('d3', 'Meaning 3', 44, 'How long the price holds'), text('t4', 'Word 4', 16, 'Revisions'), text('d4', 'Meaning 4', 44, 'How many changes are included')],
    render: ({ b, v }) => <div style={{ ...center, gap: 44 }}>
      <div style={{ ...tight, fontSize: fit(v.title, 24, 92) }}>{v.title}</div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 22 }}>
        {[1, 2, 3, 4].filter(n => v[`t${n}`]?.trim()).map(n => <div key={n} style={{ ...box(b), padding: '36px 34px', minHeight: 230 }}>
          <div style={{ fontSize: fit(v[`t${n}`], 10, 56), fontWeight: 800, color: b.statInk }}>{v[`t${n}`]}</div>
          <div style={{ fontSize: 38, lineHeight: 1.25, marginTop: 14 }}>{v[`d${n}`]}</div>
        </div>)}
      </div>
    </div>,
  },
  {
    id: 'CN-090', name: 'Formula', goal: 'Teach',
    slots: [text('one', 'First', 26, 'Fast reply', true), text('two', 'Second', 26, 'Clear price', true), text('sum', 'Result', 26, 'Signed client', true), text('line', 'Line', 50, 'Everything else is extra.')],
    render: ({ b, v }) => <div style={center}>
      {[{ sign: '', label: v.one, on: false }, { sign: '+', label: v.two, on: false }, { sign: '=', label: v.sum, on: true }].map((each, i) => <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 28, marginTop: i ? 20 : 0 }}>
        <span style={{ width: 80, flex: 'none', fontSize: 96, fontWeight: 700, color: b.statInk, textAlign: 'center', lineHeight: 1 }}>{each.sign}</span>
        <span style={{ ...box(b, each.on), flex: 1, padding: '44px 44px', fontSize: fit(each.label, 16, 70), fontWeight: 700 }}>{each.label}</span>
      </div>)}
      {v.line && <div style={{ fontSize: 46, color: b.muted, marginTop: 56, paddingLeft: 108 }}>{v.line}</div>}
    </div>,
  },
  {
    id: 'CN-091', name: 'Pyramid', goal: 'Teach', note: 'the base comes first',
    slots: [text('title', 'Title', 28, 'Basics first', true), text('top', 'Top', 18, 'Selling', true), text('mid', 'Middle', 24, 'Being found', true), text('base', 'Base', 30, 'Knowing who you serve', true)],
    render: ({ b, v }) => <div style={spread}>
      <span style={kicker(b)}>{v.title}</span>
      <div style={{ ...column, alignItems: 'center', gap: 16 }}>
        {[{ label: v.top, width: '46%', on: true }, { label: v.mid, width: '72%', on: false }, { label: v.base, width: '100%', on: false }].map((each, i) => <div key={i} style={{ ...box(b, each.on), width: each.width, borderRadius: 22, padding: '54px 24px', textAlign: 'center', fontSize: fit(each.label, 12, 58), fontWeight: 700 }}>{each.label}</div>)}
      </div>
      <span style={{ fontSize: 38, fontWeight: 700 }}>{b.name}</span>
    </div>,
  },
  {
    id: 'CN-092', name: 'Yes or no', goal: 'Teach',
    slots: [text('q', 'Question', 60, 'Did the client reply within two days?', true), text('yes', 'If yes', 40, 'Send the contract.', true), text('no', 'If no', 40, 'Call them yourself, today.', true)],
    render: ({ b, v }) => <div style={center}>
      <div style={{ ...box(b, true), ...tight, borderRadius: 30, padding: '50px 46px', textAlign: 'center', fontSize: fit(v.q, 28, 84), lineHeight: 1.12 }}>{v.q}</div>
      <div style={{ display: 'flex', justifyContent: 'space-around', height: 90 }}>{[0, 1].map(i => <span key={i} style={{ width: 8, background: b.muted }} />)}</div>
      <div style={{ display: 'flex', gap: 24 }}>
        {[{ tag: 'Yes', say: v.yes }, { tag: 'No', say: v.no }].map(each => <div key={each.tag} style={{ ...box(b), flex: 1, padding: '36px 34px' }}>
          <div style={{ fontSize: 40, fontWeight: 800, color: b.statInk }}>{each.tag}</div>
          <div style={{ fontSize: fit(each.say, 22, 52), lineHeight: 1.2, fontWeight: 600, marginTop: 12 }}>{each.say}</div>
        </div>)}
      </div>
    </div>,
  },
  {
    id: 'CN-093', name: 'Two by two', goal: 'Teach',
    slots: [text('title', 'Title', 34, 'Where to spend your time', true), text('y', 'Up', 16, 'Impact', true), text('x', 'Across', 16, 'Effort', true), text('a', 'High, low', 20, 'Do it now', true), text('b2', 'High, high', 20, 'Plan it', true), text('c', 'Low, low', 20, 'Delegate', true), text('d', 'Low, high', 20, 'Drop it', true)],
    render: ({ b, v }) => <div style={{ ...center, gap: 36 }}>
      <div style={{ ...tight, fontSize: fit(v.title, 22, 92) }}>{v.title}</div>
      <div style={{ display: 'flex', gap: 20 }}>
        <span style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)', textAlign: 'center', fontSize: 34, color: b.muted, fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase' }}>{v.y} →</span>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            {[v.a, v.b2, v.c, v.d].map((cell, i) => <div key={i} style={{ ...box(b, i === 0), minHeight: 240, padding: 30, display: 'grid', placeItems: 'center', textAlign: 'center', fontSize: fit(cell, 10, 54), fontWeight: 700 }}>{cell}</div>)}
          </div>
          <div style={{ textAlign: 'center', marginTop: 20, fontSize: 34, color: b.muted, fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase' }}>{v.x} →</div>
        </div>
      </div>
    </div>,
  },
  {
    id: 'CN-094', name: 'Message to copy', goal: 'Teach',
    slots: [text('title', 'Title', 30, 'Copy this message', true), text('body', 'The message', 170, 'Hi [name], here’s the quote. It’s valid until [date]. Any doubts? Reply here and I’ll call you.', true), text('cta', 'Call to action', 40, 'Save this post for later')],
    render: ({ b, v }) => <div style={spread}>
      <div style={{ ...tight, fontSize: fit(v.title, 20, 96) }}>{v.title}</div>
      <div style={{ border: `6px dashed ${b.muted}`, borderRadius: 30, padding: '50px 46px', fontFamily: MONO, fontSize: fit(v.body, 100, 46), lineHeight: 1.45 }}>{v.body}</div>
      <div style={{ fontSize: 42, fontWeight: 700, color: b.statInk }}>{v.cta}</div>
    </div>,
  },
  {
    id: 'CN-095', name: 'Cover of a guide', goal: 'Teach', note: 'the first page of a carousel',
    slots: [text('label', 'Label', 18, 'Guide', true), text('title', 'Title', 70, 'How to write a quote that gets signed', true), text('sub', 'Under the title', 60, 'Step by step, with examples.'), text('swipe', 'Swipe', 12, 'Swipe')],
    render: ({ b, v }) => <div style={spread}>
      <span style={chip(b)}>{v.label}</span>
      <div>
        <div style={{ ...tight, fontSize: fit(v.title, 28, 136), lineHeight: 1.04 }}>{v.title}</div>
        <div style={{ fontSize: 48, color: b.muted, marginTop: 30, lineHeight: 1.25 }}>{v.sub}</div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: 38, fontWeight: 700 }}>{b.name}</span>
        <span style={{ display: 'flex', alignItems: 'center', gap: 22, fontSize: 42, fontWeight: 700 }}>{v.swipe}<span style={{ width: 96, height: 96, borderRadius: '50%', background: b.accent, color: b.onAccent, display: 'grid', placeItems: 'center', fontSize: 56 }}>→</span></span>
      </div>
    </div>,
  },
  {
    id: 'CN-096', name: 'One step', goal: 'Teach', note: 'a page inside a guide',
    slots: [text('n', 'Number', 2, '1', true), text('title', 'Title', 40, 'Put the price at the top', true), text('body', 'Text', 120, 'It’s the first thing people look for. If it’s missing, they assume the worst.', true), text('next', 'What comes next', 34, 'Next: the deadline')],
    render: ({ b, v }) => <div style={spread}>
      <div style={{ ...tight, fontSize: 420, lineHeight: 0.8, color: 'transparent', WebkitTextStroke: `10px ${b.statInk}` }}>{v.n}</div>
      <div>
        <div style={{ ...tight, fontSize: fit(v.title, 20, 104) }}>{v.title}</div>
        <div style={{ fontSize: fit(v.body, 70, 50), lineHeight: 1.3, marginTop: 28, color: b.muted }}>{v.body}</div>
      </div>
      <div style={{ fontSize: 40, fontWeight: 700, textAlign: 'right' }}>{v.next}{v.next && ' →'}</div>
    </div>,
  },
  {
    id: 'CN-097', name: 'Save this post', goal: 'Teach',
    slots: [text('title', 'Title', 24, 'Remember this', true), text('p1', 'Point 1', 44, 'Reply within a day.', true), text('p2', 'Point 2', 44, 'Write down the price and the deadline.', true), text('p3', 'Point 3', 44, 'Follow up. Don’t wait.'), text('cta', 'Call to action', 24, 'Save this post')],
    render: ({ b, v }) => <div style={spread}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div style={{ ...tight, fontSize: fit(v.title, 14, 120) }}>{v.title}</div>
        <span style={{ width: 110, height: 150, flex: 'none', marginTop: -PAD, background: b.accent, clipPath: 'polygon(0 0,100% 0,100% 100%,50% 76%,0 100%)' }} />
      </div>
      <div style={{ ...column, gap: 30 }}>
        {lines(v, ['p1', 'p2', 'p3']).map((point, i) => <div key={i} style={{ display: 'flex', gap: 30, alignItems: 'baseline' }}>
          <span style={{ ...tight, fontSize: 80, color: b.statInk, width: 60, flex: 'none' }}>{i + 1}</span>
          <span style={{ fontSize: fit(point, 28, 56), lineHeight: 1.2, fontWeight: 600 }}>{point}</span>
        </div>)}
      </div>
      <div style={{ fontSize: 42, fontWeight: 700 }}>{v.cta}</div>
    </div>,
  },

  // Trust
  {
    id: 'CN-098', name: 'The team', goal: 'Trust', note: 'real names and roles',
    slots: [text('title', 'Title', 36, 'Who works on your project', true), text('n1', 'Name 1', 26, 'Alex Morgan', true), text('r1', 'Role 1', 24, 'Strategy', true), text('n2', 'Name 2', 26, 'Sam Lee'), text('r2', 'Role 2', 24, 'Design'), text('n3', 'Name 3', 26, 'Jordan Reed'), text('r3', 'Role 3', 24, 'Development')],
    render: ({ b, v }) => <div style={{ ...center, gap: 50 }}>
      <div style={{ ...tight, fontSize: fit(v.title, 22, 96) }}>{v.title}</div>
      <div style={{ ...column, gap: 26 }}>
        {[1, 2, 3].filter(n => v[`n${n}`]?.trim()).map(n => <div key={n} style={{ ...box(b), display: 'flex', alignItems: 'center', gap: 34, padding: '30px 36px' }}>
          <span style={{ width: 130, height: 130, flex: 'none', borderRadius: '50%', background: b.accent, color: b.onAccent, display: 'grid', placeItems: 'center', fontSize: 50, fontWeight: 700 }}>{initials(v[`n${n}`])}</span>
          <span><div style={{ fontSize: 52, fontWeight: 700 }}>{v[`n${n}`]}</div><div style={{ fontSize: 40, color: b.muted, marginTop: 4 }}>{v[`r${n}`]}</div></span>
        </div>)}
      </div>
    </div>,
  },
  {
    id: 'CN-099', name: 'In the press', goal: 'Trust', note: 'only real mentions, with the link',
    slots: [text('label', 'Label', 26, 'As featured in', true), text('o1', 'Outlet 1', 24, 'Publication name', true), text('o2', 'Outlet 2', 24, 'Publication name'), text('o3', 'Outlet 3', 24, 'Publication name'), text('line', 'Line', 60, 'Read the articles on our website.')],
    render: ({ b, v }) => <div style={spread}>
      <span style={kicker(b)}>{v.label}</span>
      <div style={column}>
        {lines(v, ['o1', 'o2', 'o3']).map((outlet, i) => <div key={i} style={{ borderTop: i ? `4px solid ${b.bubble}` : 'none', padding: '44px 0', fontFamily: 'Georgia, "Times New Roman", serif', fontStyle: 'italic', fontSize: fit(outlet, 14, 104), fontWeight: 700, textAlign: 'center' }}>{outlet}</div>)}
      </div>
      <div style={{ fontSize: 42, color: b.muted, textAlign: 'center' }}>{v.line}</div>
    </div>,
  },
  {
    id: 'CN-100', name: 'Three answers', goal: 'Trust', note: 'the questions clients really ask',
    slots: [text('title', 'Title', 30, 'Before you ask', true), text('q1', 'Question 1', 30, 'How long does it take?', true), text('a1', 'Answer 1', 60, 'It’s in the quote, with the date.', true), text('q2', 'Question 2', 30, 'What if I change my mind?'), text('a2', 'Answer 2', 60, 'Included changes are agreed in writing before we start.'), text('q3', 'Question 3', 30, 'Who looks after me?'), text('a3', 'Answer 3', 60, 'One person, from start to finish.')],
    render: ({ b, v }) => <div style={{ ...center, gap: 46 }}>
      <span style={kicker(b)}>{v.title}</span>
      {[1, 2, 3].filter(n => v[`q${n}`]?.trim()).map(n => <div key={n}>
        <div style={{ ...tight, fontSize: fit(v[`q${n}`], 18, 78) }}>{v[`q${n}`]}</div>
        <div style={{ fontSize: fit(v[`a${n}`], 40, 46), lineHeight: 1.25, color: b.muted, marginTop: 12 }}>{v[`a${n}`]}</div>
      </div>)}
    </div>,
  },
  {
    id: 'CN-101', name: 'Where the price goes', goal: 'Trust', note: 'the real items of your quote',
    slots: [text('title', 'Title', 28, 'Where your money goes', true), text('i1', 'Item 1', 34, 'Research and strategy', true), text('i2', 'Item 2', 34, 'Design and copy', true), text('i3', 'Item 3', 34, 'Build and launch'), text('i4', 'Item 4', 34, 'Support after delivery'), text('line', 'Line', 50, 'Every item is listed in the quote.')],
    render: ({ b, v }) => <div style={spread}>
      <div style={{ ...tight, fontSize: fit(v.title, 16, 116) }}>{v.title}</div>
      <div style={column}>
        {lines(v, ['i1', 'i2', 'i3', 'i4']).map((item, i) => <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 30, padding: '30px 0', borderBottom: `4px solid ${b.bubble}` }}>
          <span style={{ width: 44, height: 44, flex: 'none', borderRadius: 10, background: b.accent, opacity: 1 - i * 0.2 }} />
          <span style={{ fontSize: fit(item, 24, 52), fontWeight: 600 }}>{item}</span>
        </div>)}
      </div>
      <div style={{ fontSize: 42, color: b.muted }}>{v.line}</div>
    </div>,
  },
  {
    id: 'CN-102', name: 'Reply time', goal: 'Trust', note: 'only the time you really keep',
    slots: [text('label', 'Label', 24, 'We reply within', true), text('time', 'Time', 12, '[time]', true), text('line', 'Line', 60, 'On working days, from a real person.')],
    render: ({ b, v }) => <div style={spread}>
      <span style={{ position: 'relative', width: 240, height: 240, boxSizing: 'border-box', borderRadius: '50%', border: `16px solid ${b.ink}` }}>
        <span style={{ position: 'absolute', left: '50%', bottom: '50%', width: 12, height: 82, marginLeft: -6, background: b.ink, borderRadius: 6 }} />
        <span style={{ position: 'absolute', left: '50%', bottom: '50%', width: 12, height: 60, marginLeft: -6, background: b.statInk, borderRadius: 6, transformOrigin: '50% 100%', transform: 'rotate(110deg)' }} />
      </span>
      <div>
        <div style={kicker(b)}>{v.label}</div>
        <div style={{ ...tight, fontSize: fit(v.time, 6, 200), marginTop: 10 }}>{v.time}</div>
      </div>
      <div style={{ fontSize: fit(v.line, 40, 50), lineHeight: 1.25, color: b.muted }}>{v.line}</div>
    </div>,
  },

  // Attention
  {
    id: 'CN-103', name: 'Command line', goal: 'Attention', note: 'looks like a terminal',
    slots: [text('cmd', 'Command', 44, 'open quote_v7_FINAL.pdf', true), text('o1', 'Answer 1', 44, 'Error: six other versions exist.', true), text('o2', 'Answer 2', 44, 'Which one did the client sign?'), text('punch', 'Line under', 60, 'One version, always online.', true)],
    render: ({ b, v }) => <div style={center}>
      <div style={{ background: '#101319', color: '#e6e9ef', borderRadius: 30, overflow: 'hidden', fontFamily: MONO, boxShadow: '0 30px 90px rgba(0,0,0,.35)' }}>
        <div style={{ display: 'flex', gap: 16, padding: '26px 30px', background: '#1b202a' }}>{['#ff5f57', '#febc2e', '#28c840'].map(color => <span key={color} style={{ width: 28, height: 28, borderRadius: '50%', background: color }} />)}</div>
        <div style={{ padding: '44px 40px 54px', fontSize: fit(v.cmd, 30, 40), lineHeight: 1.6 }}>
          <div><span style={{ color: '#28c840' }}>$ </span>{v.cmd}</div>
          {lines(v, ['o1', 'o2']).map((line, i) => <div key={i} style={{ color: i ? '#e6e9ef' : '#ff8a80' }}>{line}</div>)}
          <div><span style={{ color: '#28c840' }}>$ </span><span style={{ background: '#e6e9ef', color: '#101319' }}>&nbsp;</span></div>
        </div>
      </div>
      <div style={{ ...tight, fontSize: fit(v.punch, 28, 96), lineHeight: 1.1, marginTop: 70, color: b.ink }}>{v.punch}</div>
    </div>,
  },
  {
    id: 'CN-104', name: 'Voice message', goal: 'Attention',
    slots: [text('length', 'Length', 6, '3:42', true), text('line', 'Line', 80, 'A three-minute voice note to ask how much it costs.', true), text('punch', 'Line under', 60, 'Put it on the first screen.')],
    render: ({ b, v }) => <div style={center}>
      <div style={{ ...PAPER, alignSelf: 'flex-start', display: 'flex', alignItems: 'center', gap: 30, padding: '40px 46px', borderRadius: '36px 36px 36px 8px', maxWidth: '100%', boxSizing: 'border-box' }}>
        <span style={{ width: 0, height: 0, flex: 'none', borderTop: '38px solid transparent', borderBottom: '38px solid transparent', borderLeft: '60px solid #14151a' }} />
        <span style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0, overflow: 'hidden' }}>{WAVE.map((height, i) => <span key={i} style={{ width: 12, height, flex: 'none', borderRadius: 6, background: i < 6 ? b.accent : '#c9ccd3' }} />)}</span>
        <span style={{ fontSize: 38, color: '#6b7280', fontFamily: MONO }}>{v.length}</span>
      </div>
      <div style={{ ...tight, fontSize: fit(v.line, 40, 110), lineHeight: 1.1, marginTop: 80 }}>{v.line}</div>
      <div style={{ fontSize: 50, fontWeight: 700, color: b.statInk, marginTop: 34 }}>{v.punch}</div>
    </div>,
  },
  {
    id: 'CN-105', name: 'Front page', goal: 'Attention', note: 'your headline, not a real newspaper',
    slots: [text('masthead', 'Masthead', 28, 'Special edition', true), text('headline', 'Headline', 90, 'Freelancer replies to client in ten minutes. Client signs.', true), text('sub', 'Under the headline', 70, 'The news that shouldn’t be news.')],
    render: ({ v }) => <div style={center}>
      <div style={{ ...PAPER, borderRadius: 6, background: '#f6f1e6', padding: '50px 56px 56px', fontFamily: 'Georgia, "Times New Roman", serif' }}>
        <div style={{ textAlign: 'center', fontSize: fit(v.masthead, 18, 52), fontWeight: 700, letterSpacing: '.06em', textTransform: 'uppercase', borderTop: '10px solid #14151a', borderBottom: '4px double #14151a', padding: '22px 0' }}>{v.masthead}</div>
        <div style={{ fontSize: fit(v.headline, 50, 88), lineHeight: 1.06, fontWeight: 700, marginTop: 44 }}>{v.headline}</div>
        <div style={{ fontSize: 44, lineHeight: 1.3, fontStyle: 'italic', marginTop: 34, color: '#4b5563' }}>{v.sub}</div>
        <div style={{ display: 'flex', gap: 30, marginTop: 44 }}>{[0, 1, 2].map(i => <span key={i} style={{ ...column, flex: 1, gap: 14 }}>{[100, 92, 96, 70].map((width, at) => <span key={at} style={{ width: `${width}%`, height: 10, background: '#cfc8b8' }} />)}</span>)}</div>
      </div>
    </div>,
  },
  {
    id: 'CN-106', name: 'Spreadsheet', goal: 'Attention',
    slots: [text('cell', 'Formula', 50, '=IF(replies_fast, "signs", "vanishes")', true), text('result', 'In the cell', 12, 'signs', true), text('line', 'Line under', 60, 'You already know the formula.', true)],
    render: ({ b, v }) => <div style={center}>
      <div style={{ ...PAPER, borderRadius: 22, overflow: 'hidden', fontFamily: MONO }}>
        <div style={{ display: 'flex', gap: 24, alignItems: 'center', padding: '28px 34px', borderBottom: '3px solid #d1d5db', fontSize: fit(v.cell, 30, 40) }}><span style={{ color: '#6b7280', fontStyle: 'italic', fontWeight: 700 }}>fx</span><span>{v.cell}</span></div>
        <div style={{ display: 'grid', gridTemplateColumns: '90px repeat(3, 1fr)' }}>
          {['', 'A', 'B', 'C'].map(head => <span key={head} style={{ height: 70, display: 'grid', placeItems: 'center', background: '#f1f3f5', borderRight: '2px solid #e5e7eb', borderBottom: '2px solid #e5e7eb', fontSize: 30, color: '#6b7280' }}>{head}</span>)}
          {[1, 2, 3, 4].flatMap(row => [
            <span key={`r${row}`} style={{ height: 96, display: 'grid', placeItems: 'center', background: '#f1f3f5', borderRight: '2px solid #e5e7eb', borderBottom: '2px solid #e5e7eb', fontSize: 30, color: '#6b7280' }}>{row}</span>,
            ...[0, 1, 2].map(col => <span key={`${row}-${col}`} style={{ height: 96, display: 'grid', placeItems: 'center', borderRight: '2px solid #e5e7eb', borderBottom: '2px solid #e5e7eb', fontSize: 38, fontWeight: 700, ...(row === 2 && col === 1 ? { outline: '6px solid #1a73e8', outlineOffset: -6 } : {}) }}>{row === 2 && col === 1 ? v.result : ''}</span>),
          ])}
        </div>
      </div>
      <div style={{ ...tight, fontSize: fit(v.line, 26, 100), marginTop: 70, color: b.ink }}>{v.line}</div>
    </div>,
  },
  {
    id: 'CN-107', name: 'Out of office', goal: 'Attention', note: 'looks like an automatic reply',
    slots: [text('subject', 'Subject', 34, 'Automatic reply', true), text('body', 'Message', 120, 'I’m out of office. Like every time a new client writes to me.', true), text('punch', 'Line under', 60, 'Let your website answer for you.', true)],
    render: ({ b, v }) => <div style={center}>
      <div style={{ ...PAPER, padding: '50px 54px 60px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 24, paddingBottom: 30, borderBottom: '3px solid #e5e7eb' }}>
          <span style={{ width: 90, height: 90, flex: 'none', borderRadius: '50%', background: '#e5e7eb', display: 'grid', placeItems: 'center', fontSize: 44 }}>✉</span>
          <span><div style={{ fontSize: 32, color: '#6b7280' }}>Subject</div><div style={{ fontSize: fit(v.subject, 22, 50), fontWeight: 700 }}>{v.subject}</div></span>
        </div>
        <div style={{ fontSize: fit(v.body, 70, 54), lineHeight: 1.35, marginTop: 36 }}>{v.body}</div>
      </div>
      <div style={{ ...tight, fontSize: fit(v.punch, 30, 96), lineHeight: 1.1, marginTop: 70, color: b.ink }}>{v.punch}</div>
    </div>,
  },

  // Product
  {
    id: 'CN-108', name: 'Dashboard', goal: 'Product', note: 'the screen, without figures',
    slots: [text('title', 'Title', 40, 'Everything on one screen', true), text('m1', 'Tile 1', 22, 'Open quotes', true), text('m2', 'Tile 2', 22, 'To be paid', true), text('m3', 'Tile 3', 22, 'Active clients'), text('line', 'Line', 60, 'Your numbers, updated by themselves.')],
    render: ({ b, v }) => <div style={spread}>
      <div style={{ ...tight, fontSize: fit(v.title, 22, 110) }}>{v.title}</div>
      <div style={{ ...PAPER, padding: 34 }}>
        <div style={{ display: 'flex', gap: 22 }}>
          {lines(v, ['m1', 'm2', 'm3']).map((tile, i) => <div key={i} style={{ flex: 1, minWidth: 0, border: '3px solid #e5e7eb', borderRadius: 22, padding: '26px 24px' }}>
            <div style={{ fontSize: 28, color: '#6b7280', lineHeight: 1.2, minHeight: 68 }}>{tile}</div>
            <div style={{ width: '62%', height: 54, borderRadius: 12, background: '#e5e7eb', marginTop: 14 }} />
          </div>)}
        </div>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 16, height: 220, marginTop: 30, padding: '0 6px' }}>{[40, 55, 48, 70, 62, 85, 78, 100].map((height, i) => <span key={i} style={{ flex: 1, height: `${height}%`, borderRadius: '10px 10px 0 0', background: i === 7 ? b.accent : '#e5e7eb' }} />)}</div>
      </div>
      <div style={{ fontSize: fit(v.line, 36, 50), fontWeight: 700 }}>{v.line}</div>
    </div>,
  },
  {
    id: 'CN-109', name: 'Command bar', goal: 'Product',
    slots: [text('query', 'In the bar', 30, 'What do you want to do?', true), text('a1', 'Action 1', 30, 'New quote', true), text('a2', 'Action 2', 30, 'Chase a payment', true), text('a3', 'Action 3', 30, 'Open a client record'), text('line', 'Line under', 60, 'Everything two keystrokes away.', true)],
    render: ({ b, v }) => <div style={center}>
      <div style={{ ...PAPER, overflow: 'hidden' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 24, padding: '40px 44px', borderBottom: '3px solid #e5e7eb', fontSize: 46, color: '#9aa0aa' }}><span style={{ fontSize: 54 }}>⌕</span>{v.query}</div>
        <div style={{ padding: 20 }}>
          {lines(v, ['a1', 'a2', 'a3']).map((action, i) => <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderRadius: 18, padding: '30px 30px', fontSize: 46, fontWeight: 600, ...(i ? {} : { background: b.accent, color: b.onAccent }) }}><span>{action}</span>{!i && <span style={{ fontSize: 40 }}>↵</span>}</div>)}
        </div>
      </div>
      <div style={{ ...tight, fontSize: fit(v.line, 28, 96), marginTop: 70, color: b.ink }}>{v.line}</div>
    </div>,
  },
  {
    id: 'CN-110', name: 'Switches', goal: 'Product',
    slots: [text('title', 'Title', 40, 'Switch on what you need', true), text('s1', 'Switch 1', 30, 'Client reminders', true), text('s2', 'Switch 2', 30, 'Invoice on signature', true), text('s3', 'Switch 3', 30, 'Monday report'), text('line', 'Line', 50, 'Everything else stays off.')],
    render: ({ b, v }) => <div style={spread}>
      <div style={{ ...tight, fontSize: fit(v.title, 22, 104) }}>{v.title}</div>
      <div style={{ ...column, gap: 20 }}>
        {lines(v, ['s1', 's2', 's3']).map((label, i, all) => { const on = i < all.length - 1 || all.length === 1; return <div key={i} style={{ ...box(b), display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 30, padding: '34px 40px' }}>
          <span style={{ fontSize: fit(label, 22, 52), fontWeight: 600 }}>{label}</span>
          <span style={{ width: 150, height: 84, flex: 'none', borderRadius: 42, background: on ? b.accent : b.muted, position: 'relative' }}><span style={{ position: 'absolute', top: 10, [on ? 'right' : 'left']: 10, width: 64, height: 64, borderRadius: '50%', background: '#fff' }} /></span>
        </div> })}
      </div>
      <div style={{ fontSize: 44, color: b.muted }}>{v.line}</div>
    </div>,
  },
  {
    id: 'CN-111', name: 'Board', goal: 'Product',
    slots: [text('c1', 'Column 1', 14, 'To do', true), text('c2', 'Column 2', 14, 'Doing', true), text('c3', 'Column 3', 14, 'Done', true), text('k1', 'Card 1', 28, 'New website quote', true), text('k2', 'Card 2', 28, 'Homepage copy', true), text('k3', 'Card 3', 28, 'Logo approved', true), text('line', 'Line under', 60, 'Every job has a place. And it shows.', true)],
    render: ({ b, v }) => <div style={center}>
      <div style={{ display: 'flex', gap: 18 }}>
        {[{ head: v.c1, card: v.k1, more: 2 }, { head: v.c2, card: v.k2, more: 1 }, { head: v.c3, card: v.k3, more: 0 }].map((each, i) => <div key={i} style={{ ...box(b), flex: 1, minWidth: 0, padding: 20, minHeight: 520 }}>
          <div style={{ fontSize: 32, fontWeight: 700, letterSpacing: '.04em', textTransform: 'uppercase', color: b.muted, padding: '6px 8px 18px' }}>{each.head}</div>
          <div style={{ background: '#fff', color: '#14151a', borderRadius: 16, padding: '24px 22px', fontSize: 34, fontWeight: 600, lineHeight: 1.2, borderLeft: `10px solid ${b.accent}` }}>{each.card}</div>
          {Array.from({ length: each.more }, (_, at) => <div key={at} style={{ background: '#fff', opacity: 0.55, borderRadius: 16, padding: '24px 22px', marginTop: 14 }}><div style={{ width: '80%', height: 18, borderRadius: 9, background: '#d1d5db' }} /><div style={{ width: '50%', height: 18, borderRadius: 9, background: '#d1d5db', marginTop: 14 }} /></div>)}
        </div>)}
      </div>
      <div style={{ ...tight, fontSize: fit(v.line, 30, 92), lineHeight: 1.1, marginTop: 64 }}>{v.line}</div>
    </div>,
  },
  {
    id: 'CN-112', name: 'Video frame', goal: 'Product', note: 'the real length of the video',
    slots: [text('title', 'Title', 34, 'See how it works', true), text('length', 'Length', 10, '[length]'), text('line', 'Line', 60, 'From first login to first quote.')],
    render: ({ b, v }) => <div style={spread}>
      <div style={{ ...tight, fontSize: fit(v.title, 20, 96) }}>{v.title}</div>
      <div style={{ position: 'relative', aspectRatio: '16 / 9', background: '#101319', borderRadius: 30, overflow: 'hidden', boxShadow: '0 30px 90px rgba(0,0,0,.35)' }}>
        <span style={{ position: 'absolute', left: '50%', top: '46%', width: 190, height: 190, margin: '-95px 0 0 -95px', borderRadius: '50%', background: b.accent, display: 'grid', placeItems: 'center' }}>
          <span style={{ width: 0, height: 0, marginLeft: 16, borderTop: '42px solid transparent', borderBottom: '42px solid transparent', borderLeft: `68px solid ${b.onAccent}` }} />
        </span>
        <div style={{ position: 'absolute', left: 34, right: 34, bottom: 30, display: 'flex', alignItems: 'center', gap: 22 }}>
          <span style={{ flex: 1, height: 12, borderRadius: 6, background: '#3a404c' }}><span style={{ display: 'block', width: '18%', height: '100%', borderRadius: 6, background: b.accent }} /></span>
          <span style={{ fontSize: 32, color: '#e6e9ef', fontFamily: MONO }}>{v.length}</span>
        </div>
      </div>
      <div style={{ fontSize: fit(v.line, 38, 50), lineHeight: 1.25, fontWeight: 700 }}>{v.line}</div>
    </div>,
  },

  // Contrast
  {
    id: 'CN-113', name: 'Scale', goal: 'Contrast', note: 'the right side weighs more',
    slots: [text('left', 'Light side', 30, 'Looking busy', true), text('right', 'Heavy side', 30, 'Getting results', true), text('line', 'Line under', 40, 'They don’t weigh the same.', true)],
    render: ({ b, v }) => <div style={spread}>
      <span style={kicker(b)}>{b.name}</span>
      <div style={{ position: 'relative', height: 560 }}>
        <div style={{ position: 'absolute', left: 0, right: 0, top: 250, height: 16, background: b.ink, borderRadius: 8, transform: 'rotate(7deg)' }} />
        <div style={{ position: 'absolute', left: '50%', top: 262, marginLeft: -70, width: 0, height: 0, borderLeft: '70px solid transparent', borderRight: '70px solid transparent', borderBottom: `240px solid ${b.muted}` }} />
        <div style={{ ...box(b), position: 'absolute', left: 0, bottom: 362, width: 400, padding: '34px 30px', textAlign: 'center', fontSize: fit(v.left, 14, 50), fontWeight: 700 }}>{v.left}</div>
        <div style={{ ...box(b, true), position: 'absolute', right: 0, bottom: 252, width: 400, padding: '34px 30px', textAlign: 'center', fontSize: fit(v.right, 14, 50), fontWeight: 700 }}>{v.right}</div>
      </div>
      <div style={{ ...tight, fontSize: fit(v.line, 16, 116) }}>{v.line}</div>
    </div>,
  },
  {
    id: 'CN-114', name: 'Iceberg', goal: 'Contrast',
    slots: [text('top', 'Above the water', 34, 'What the client sees', true), text('tip', 'The tip', 18, 'The site', true), text('u1', 'Under 1', 30, 'The strategy', true), text('u2', 'Under 2', 30, 'Rewritten copy'), text('u3', 'Under 3', 30, 'Testing on phones'), text('line', 'Line under', 40, 'The work is underneath.', true)],
    render: ({ b, v }) => <div style={fill}>
      <div style={{ ...column, flex: '0 0 30%', boxSizing: 'border-box', padding: `${PAD}px ${PAD}px 0`, justifyContent: 'space-between' }}>
        <span style={kicker(b)}>{v.top}</span>
        <div style={{ position: 'relative', alignSelf: 'center', width: 0, height: 0, borderLeft: '180px solid transparent', borderRight: '180px solid transparent', borderBottom: `170px solid ${b.ink}` }}>
          <span style={{ position: 'absolute', left: 170, top: 60, fontSize: 48, fontWeight: 700, whiteSpace: 'nowrap' }}>{v.tip}</span>
        </div>
      </div>
      <div style={{ ...column, flex: 1, minHeight: 0, background: b.bubble, borderTop: `10px solid ${b.accent}`, padding: `0 ${PAD}px ${PAD}px`, alignItems: 'center' }}>
        <div style={{ ...column, width: 620, flex: 1, minHeight: 300, boxSizing: 'border-box', background: b.ink, color: b.bg, clipPath: 'polygon(21% 0, 79% 0, 100% 55%, 62% 100%, 30% 100%, 0 50%)', justifyContent: 'center', alignItems: 'center', gap: 22, padding: '40px 100px', textAlign: 'center' }}>
          {lines(v, ['u1', 'u2', 'u3']).map((line, i) => <span key={i} style={{ fontSize: fit(line, 16, 46), fontWeight: 700, lineHeight: 1.15 }}>{line}</span>)}
        </div>
        <div style={{ ...tight, fontSize: fit(v.line, 20, 84), marginTop: 36 }}>{v.line}</div>
      </div>
    </div>,
  },
  {
    id: 'CN-115', name: 'Says, means', goal: 'Contrast', note: 'what clients tend to say, not a quote of one',
    slots: [text('l', 'Left column', 12, 'They say', true), text('r', 'Right column', 14, 'They mean', true), text('s1', 'Says 1', 28, '“I’ll think about it”', true), text('m1', 'Means 1', 34, 'I didn’t get the price', true), text('s2', 'Says 2', 28, '“Let’s talk later on”'), text('m2', 'Means 2', 34, 'It wasn’t the right time'), text('s3', 'Says 3', 28, '“Send me an email”'), text('m3', 'Means 3', 34, 'You didn’t convince me')],
    render: ({ b, v }) => <div style={center}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', columnGap: 34 }}>
        <span style={{ ...kicker(b), color: b.muted, paddingBottom: 24 }}>{v.l}</span><span style={{ ...kicker(b), paddingBottom: 24 }}>{v.r}</span>
        {[1, 2, 3].filter(n => v[`s${n}`]?.trim()).flatMap(n => [
          <span key={`s${n}`} style={{ borderTop: `4px solid ${b.bubble}`, padding: '44px 0', fontSize: fit(v[`s${n}`], 16, 54), fontStyle: 'italic', lineHeight: 1.2, color: b.muted }}>{v[`s${n}`]}</span>,
          <span key={`m${n}`} style={{ borderTop: `4px solid ${b.bubble}`, padding: '44px 0', fontSize: fit(v[`m${n}`], 16, 56), fontWeight: 700, lineHeight: 1.2 }}>{v[`m${n}`]}</span>,
        ])}
      </div>
    </div>,
  },
  {
    id: 'CN-116', name: 'Three levels', goal: 'Contrast',
    slots: [text('title', 'Title', 60, 'Three ways to answer “it’s too expensive”', true), text('l1', 'Level 1', 40, 'Lower the price', true), text('l2', 'Level 2', 40, 'Explain the price', true), text('l3', 'Level 3', 40, 'Offer a choice of two options', true)],
    render: ({ b, v }) => <div style={spread}>
      <div style={{ ...tight, fontSize: fit(v.title, 30, 96), lineHeight: 1.08 }}>{v.title}</div>
      <div style={{ ...column, gap: 20 }}>
        {[v.l1, v.l2, v.l3].map((level, i) => <div key={i} style={{ ...box(b, i === 2), marginLeft: i * 70, display: 'flex', alignItems: 'center', gap: 30, padding: '36px 36px' }}>
          <span style={{ ...tight, fontSize: 84, opacity: i === 2 ? 1 : 0.5 }}>{i + 1}</span>
          <span style={{ fontSize: fit(level, 20, 50), fontWeight: 700, lineHeight: 1.15 }}>{level}</span>
        </div>)}
      </div>
      <span style={{ fontSize: 38, fontWeight: 700 }}>{b.name}</span>
    </div>,
  },
  {
    id: 'CN-117', name: 'More, less', goal: 'Contrast',
    slots: [text('title', 'Title', 30, 'Starting this year', true), text('more', 'More', 10, 'More', true), text('m1', 'More 1', 26, 'Same-day replies', true), text('m2', 'More 2', 26, 'Written prices'), text('m3', 'More 3', 26, 'Returning clients'), text('less', 'Less', 10, 'Less', true), text('l1', 'Less 1', 26, 'Verbal quotes', true), text('l2', 'Less 2', 26, 'Scattered files'), text('l3', 'Less 3', 26, 'Chasing payments')],
    render: ({ b, v }) => <div style={{ ...center, gap: 50 }}>
      <span style={kicker(b)}>{v.title}</span>
      <div style={{ display: 'flex', gap: 28 }}>
        {[{ head: v.more, arrow: '↑', keys: ['m1', 'm2', 'm3'], on: true }, { head: v.less, arrow: '↓', keys: ['l1', 'l2', 'l3'], on: false }].map(each => <div key={each.arrow} style={{ flex: 1, minWidth: 0 }}>
          <div style={{ ...tight, fontSize: 120, color: each.on ? b.statInk : b.muted }}>{each.arrow} {each.head}</div>
          <div style={{ ...column, gap: 18, marginTop: 30 }}>
            {lines(v, each.keys).map((line, i) => <div key={i} style={{ ...box(b, each.on), padding: '30px 30px', fontSize: fit(line, 16, 44), fontWeight: 600, lineHeight: 1.2, ...(each.on ? {} : { textDecoration: 'line-through', color: b.muted }) }}>{line}</div>)}
          </div>
        </div>)}
      </div>
    </div>,
  },
]
