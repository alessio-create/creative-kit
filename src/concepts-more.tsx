import type { CSSProperties } from 'react'
import type { Brand } from './brand'
import { fill, fit, PAD, SYSTEM, tight } from './concept-kit'
import type { Concept } from './concepts'

// Thirty-six more: looks that pass for something other than an ad (a note, a post, a dialog), hooks that name the
// problem first, proof in a client's own words, and plain contrasts. A slot that would hold a client's words, a client's
// name or a certificate starts as a placeholder: only real ones go there, and the note on the concept says so.
export const PAPER: CSSProperties = { background: '#fff', color: '#14151a', fontFamily: SYSTEM, borderRadius: 36, boxShadow: '0 30px 90px rgba(0,0,0,.28)' }
export const kicker = (b: Brand): CSSProperties => ({ fontSize: 34, fontWeight: 700, letterSpacing: '.09em', textTransform: 'uppercase', color: b.statInk })
export const initials = (name: string) => name.split(/\s+/).filter(Boolean).slice(0, 2).map(word => word[0]?.toUpperCase() ?? '').join('')
export const lines = (v: Record<string, string>, keys: string[]) => keys.map(key => v[key]).filter(text => text?.trim())
export const center: CSSProperties = { ...fill, padding: PAD, justifyContent: 'center' }
export const spread: CSSProperties = { ...fill, padding: PAD, justifyContent: 'space-between' }
export const text = (key: string, label: string, max: number, value: string, required = false) => ({ key, label, max, value, ...(required ? { required: true } : {}) })

export const MORE_CONCEPTS: Concept[] = [
  {
    id: 'CN-042', name: 'Note on the phone', goal: 'Attention', note: 'looks like a note, not an ad',
    slots: [text('title', 'Title', 40, 'Things a client won’t tell you', true), text('l1', 'Line 1', 52, 'They asked for three quotes.', true), text('l2', 'Line 2', 52, 'They pick whoever replies first.'), text('l3', 'Line 3', 52, 'Price comes second.')],
    render: ({ v }) => <div style={center}>
      <div style={{ ...PAPER, padding: '54px 60px 70px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 34, color: '#d99a00', fontWeight: 600 }}><span>‹ Note</span><span>Done</span></div>
        <div style={{ ...tight, fontSize: fit(v.title, 26, 76), marginTop: 44 }}>{v.title}</div>
        {lines(v, ['l1', 'l2', 'l3']).map((line, i) => <div key={i} style={{ fontSize: 46, lineHeight: 1.3, marginTop: 30 }}>{line}</div>)}
      </div>
    </div>,
  },
  {
    id: 'CN-043', name: 'Post on the feed', goal: 'Attention', note: 'an opinion of yours, not a client’s',
    slots: [text('name', 'Name', 28, 'Alex Morgan', true), text('handle', 'Handle', 28, '@alexmorgan'), text('post', 'Post', 150, 'A quote without an expiry date isn’t a quote. It’s a hope.', true)],
    render: ({ b, v }) => <div style={center}>
      <div style={{ ...PAPER, padding: 60 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 26 }}>
          <span style={{ width: 104, height: 104, borderRadius: '50%', background: b.accent, color: b.onAccent, display: 'grid', placeItems: 'center', fontSize: 40, fontWeight: 700 }}>{initials(v.name)}</span>
          <span><div style={{ fontSize: 42, fontWeight: 700 }}>{v.name}</div><div style={{ fontSize: 34, color: '#6b7280' }}>{v.handle}</div></span>
        </div>
        <div style={{ fontSize: fit(v.post, 70, 64), lineHeight: 1.28, marginTop: 40 }}>{v.post}</div>
        <div style={{ display: 'flex', gap: 90, marginTop: 46, fontSize: 40, color: '#9aa0aa' }}><span>♡</span><span>↻</span><span>↗</span></div>
      </div>
    </div>,
  },
  {
    id: 'CN-044', name: 'Stop doing this', goal: 'Attention',
    slots: [text('stop', 'Stop doing', 60, 'Stop sending quotes as PDFs.', true), text('instead', 'Do this instead', 80, 'Send a page they can sign from their phone.', true)],
    render: ({ b, v }) => <div style={spread}>
      <span style={{ alignSelf: 'flex-start', width: 250, height: 250, display: 'grid', placeItems: 'center', background: '#d92d20', color: '#fff', fontSize: 78, fontWeight: 800, letterSpacing: '.04em', clipPath: 'polygon(30% 0,70% 0,100% 30%,100% 70%,70% 100%,30% 100%,0 70%,0 30%)' }}>STOP</span>
      <div style={{ ...tight, fontSize: fit(v.stop, 30, 118), lineHeight: 1.08 }}>{v.stop}</div>
      <div style={{ fontSize: fit(v.instead, 40, 54), lineHeight: 1.25, color: b.statInk, fontWeight: 700 }}>{v.instead}</div>
    </div>,
  },
  {
    id: 'CN-045', name: 'Unpopular opinion', goal: 'Attention',
    slots: [text('label', 'Label', 26, 'Unpopular opinion', true), text('opinion', 'Opinion', 110, 'The prettiest website doesn’t sell. The one that answers does.', true)],
    render: ({ b, v }) => <div style={spread}>
      <span style={{ alignSelf: 'flex-start', border: `5px solid ${b.statInk}`, borderRadius: 999, padding: '14px 34px', ...kicker(b) }}>{v.label}</span>
      <div style={{ ...tight, fontSize: fit(v.opinion, 50, 120), lineHeight: 1.1 }}>{v.opinion}</div>
      <span style={{ fontSize: 38, fontWeight: 700 }}>{b.name}</span>
    </div>,
  },
  {
    id: 'CN-046', name: 'The one thing', goal: 'Attention',
    slots: [text('label', 'Label', 26, 'Just one thing', true), text('thing', 'The thing', 110, 'Fix only this and the rest improves: reply before everyone else.', true)],
    render: ({ b, v }) => <div style={spread}>
      <span style={kicker(b)}>{v.label}</span>
      <div style={{ ...tight, fontSize: 620, lineHeight: 0.78, color: b.statInk }}>1</div>
      <div style={{ fontSize: fit(v.thing, 60, 66), lineHeight: 1.2, fontWeight: 700 }}>{v.thing}</div>
    </div>,
  },
  {
    id: 'CN-047', name: 'Receipt', goal: 'Attention', note: 'what a problem costs, in words',
    slots: [text('title', 'Title', 30, 'Receipt for a Monday', true), text('i1', 'Item 1', 34, 'Quote redone from scratch', true), text('i2', 'Item 2', 34, 'Client calling back'), text('i3', 'Item 3', 34, 'File nobody can find'), text('i4', 'Item 4', 34, 'Invoice fixed by hand'), text('total', 'Total', 34, 'Total: half a day', true)],
    render: ({ v }) => <div style={{ ...center, alignItems: 'center' }}>
      <div style={{ ...PAPER, borderRadius: 6, width: 700, padding: '56px 50px', fontFamily: 'ui-monospace, Consolas, monospace', transform: 'rotate(-2deg)' }}>
        <div style={{ fontSize: 44, fontWeight: 700, textAlign: 'center', textTransform: 'uppercase' }}>{v.title}</div>
        <div style={{ borderTop: '4px dashed #14151a', margin: '34px 0' }} />
        {lines(v, ['i1', 'i2', 'i3', 'i4']).map((item, i) => <div key={i} style={{ display: 'flex', justifyContent: 'space-between', gap: 20, fontSize: 34, lineHeight: 1.7 }}><span>{item}</span><span>x1</span></div>)}
        <div style={{ borderTop: '4px dashed #14151a', margin: '34px 0' }} />
        <div style={{ fontSize: 42, fontWeight: 700 }}>{v.total}</div>
      </div>
    </div>,
  },
  {
    id: 'CN-048', name: 'Whiteboard', goal: 'Attention', note: 'star to underline',
    slots: [text('sentence', 'Sentence, *underlined words*', 70, 'Whoever replies *first*, wins.', true)],
    render: ({ b, v }) => <div style={{ ...fill, padding: 60 }}>
      <div style={{ flex: 1, background: '#fbfbf8', color: '#1c2430', border: '18px solid #c9ccd3', borderRadius: 28, padding: 70, display: 'flex', flexDirection: 'column', justifyContent: 'center', boxShadow: 'inset 0 0 0 2px #fff, 0 30px 80px rgba(0,0,0,.25)' }}>
        <div style={{ ...tight, fontSize: fit(v.sentence, 28, 150), lineHeight: 1.2 }}>
          {v.sentence.split(/\*(.+?)\*/).map((part, i) => i % 2 ? <span key={i} style={{ textDecoration: 'underline', textDecorationColor: b.accent, textDecorationThickness: 14, textUnderlineOffset: 16 }}>{part}</span> : <span key={i}>{part}</span>)}
        </div>
      </div>
      <div style={{ display: 'flex', gap: 18, justifyContent: 'flex-end', marginTop: 18 }}>{['#1c2430', b.accent, '#2f6fed'].map(color => <span key={color} style={{ width: 120, height: 22, borderRadius: 11, background: color }} />)}</div>
    </div>,
  },
  {
    id: 'CN-049', name: 'Road sign', goal: 'Attention',
    slots: [text('top', 'Top line', 22, 'Warning', true), text('sign', 'Sign', 60, 'Website under construction. For three years.', true)],
    render: ({ v }) => <div style={{ ...fill, alignItems: 'center', justifyContent: 'flex-end' }}>
      <div style={{ width: 860, background: '#f6c453', color: '#14151a', border: '14px solid #14151a', borderRadius: 34, padding: '60px 56px', textAlign: 'center', marginTop: PAD }}>
        <div style={{ fontSize: 46, fontWeight: 800, letterSpacing: '.14em', textTransform: 'uppercase' }}>{v.top}</div>
        <div style={{ ...tight, fontSize: fit(v.sign, 30, 104), lineHeight: 1.1, marginTop: 26 }}>{v.sign}</div>
      </div>
      <div style={{ display: 'flex', gap: 420, flex: 1, minHeight: 120 }}>{[0, 1].map(i => <span key={i} style={{ width: 34, background: '#8a8f99' }} />)}</div>
    </div>,
  },
  {
    id: 'CN-050', name: 'Loading bar', goal: 'Attention',
    slots: [text('label', 'What is loading', 40, 'Loading your quote…', true), text('line', 'Meanwhile', 70, 'The client already wrote to someone else.', true)],
    render: ({ b, v }) => <div style={center}>
      <div style={{ fontSize: 44, color: b.muted }}>{v.label}</div>
      <div style={{ height: 46, borderRadius: 23, background: b.bubble, marginTop: 30, overflow: 'hidden' }}><div style={{ width: '82%', height: '100%', background: b.accent, borderRadius: 23 }} /></div>
      <div style={{ ...tight, fontSize: fit(v.line, 34, 112), lineHeight: 1.1, marginTop: 90 }}>{v.line}</div>
    </div>,
  },
  {
    id: 'CN-051', name: 'Error dialog', goal: 'Attention', note: 'looks like a system message',
    slots: [text('title', 'Title', 40, 'Can’t find the file', true), text('message', 'Message', 110, 'The latest version is on someone’s laptop. Nobody knows whose.', true), text('button', 'Button', 18, 'Try again', true)],
    render: ({ b, v }) => <div style={center}>
      <div style={{ ...PAPER, padding: '64px 60px', textAlign: 'center' }}>
        <span style={{ display: 'inline-grid', placeItems: 'center', width: 120, height: 120, borderRadius: '50%', background: '#fdecea', color: '#d92d20', fontSize: 76, fontWeight: 800 }}>!</span>
        <div style={{ fontSize: fit(v.title, 26, 60), fontWeight: 700, marginTop: 34 }}>{v.title}</div>
        <div style={{ fontSize: 42, lineHeight: 1.35, color: '#4b5563', marginTop: 22 }}>{v.message}</div>
        <div style={{ display: 'flex', gap: 24, marginTop: 50 }}>
          <span style={{ flex: 1, border: '4px solid #d1d5db', borderRadius: 22, padding: '26px 0', fontSize: 40, fontWeight: 600 }}>Cancel</span>
          <span style={{ flex: 1, background: b.accent, color: b.onAccent, borderRadius: 22, padding: '30px 0', fontSize: 40, fontWeight: 700 }}>{v.button}</span>
        </div>
      </div>
    </div>,
  },
  {
    id: 'CN-052', name: 'Calendar invite', goal: 'Attention',
    slots: [text('title', 'Event', 44, 'A call you could have skipped', true), text('when', 'When', 28, 'Today, 6:30 PM', true), text('note', 'Note', 80, 'One page of answers would have done it.', true)],
    render: ({ b, v }) => <div style={center}>
      <div style={{ ...PAPER, display: 'flex', overflow: 'hidden' }}>
        <span style={{ width: 34, background: b.accent, flex: 'none' }} />
        <div style={{ padding: '56px 54px' }}>
          <div style={{ fontSize: 34, color: '#6b7280', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '.08em' }}>Invite</div>
          <div style={{ ...tight, fontSize: fit(v.title, 26, 80), marginTop: 18 }}>{v.title}</div>
          <div style={{ fontSize: 44, marginTop: 26 }}>{v.when}</div>
        </div>
      </div>
      <div style={{ fontSize: fit(v.note, 40, 70), lineHeight: 1.2, fontWeight: 700, marginTop: 70 }}>{v.note}</div>
    </div>,
  },
  {
    id: 'CN-053', name: 'Arrow to the small print', goal: 'Attention',
    slots: [text('big', 'Headline', 40, 'Read the last line.', true), text('small', 'The last line', 90, 'It’s the one your clients read first: the price.', true)],
    render: ({ b, v }) => <div style={spread}>
      <div style={{ ...tight, fontSize: fit(v.big, 20, 170), lineHeight: 1.02 }}>{v.big}</div>
      <svg viewBox="0 0 200 300" style={{ flex: 1, minHeight: 0, maxHeight: 520, alignSelf: 'flex-start', marginLeft: 40 }}><path d="M40 10 C 150 60, 150 180, 70 262 M70 262 l10 -62 M70 262 l62 -8" fill="none" stroke={b.statInk} strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" /></svg>
      <div style={{ fontSize: fit(v.small, 60, 50), lineHeight: 1.3 }}>{v.small}</div>
    </div>,
  },
  {
    id: 'CN-054', name: 'Polaroid', goal: 'Attention', note: 'your own photo',
    slots: [text('caption', 'Caption', 70, 'The day we stopped living in spreadsheets.', true), { key: 'photo', label: 'Photo', max: 0, value: '', image: true }],
    render: ({ b, v }) => <div style={{ ...center, alignItems: 'center' }}>
      <div style={{ background: '#fff', color: '#14151a', padding: '44px 44px 60px', width: 800, transform: 'rotate(-3deg)', boxShadow: '0 30px 90px rgba(0,0,0,.3)' }}>
        <div style={{ aspectRatio: '1 / 1', background: b.bubble, display: 'grid', placeItems: 'center', overflow: 'hidden' }}>
          {v.photo ? <img src={v.photo} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : <span style={{ fontSize: 40, color: b.muted }}>Your photo</span>}
        </div>
        <div style={{ fontFamily: "'Segoe Print', 'Bradley Hand', cursive", fontSize: fit(v.caption, 40, 52), lineHeight: 1.25, marginTop: 40 }}>{v.caption}</div>
      </div>
    </div>,
  },
  {
    id: 'CN-055', name: 'Three voices', goal: 'Trust', note: 'real words only, with their OK',
    slots: [text('q1', 'Words 1', 90, 'Put a client’s own words here.', true), text('n1', 'Who 1', 40, 'Name, company', true), text('q2', 'Words 2', 90, 'Put another client’s words here.'), text('n2', 'Who 2', 40, 'Name, company'), text('q3', 'Words 3', 90, ''), text('n3', 'Who 3', 40, '')],
    render: ({ b, v }) => <div style={{ ...center, gap: 34 }}>
      {[['q1', 'n1'], ['q2', 'n2'], ['q3', 'n3']].filter(([q]) => v[q]?.trim()).map(([q, n], i) => <div key={q} style={{ background: b.bubble, borderRadius: 34, padding: '40px 46px', marginLeft: i % 2 ? 90 : 0, marginRight: i % 2 ? 0 : 90 }}>
        <div style={{ fontSize: fit(v[q], 50, 62), lineHeight: 1.28 }}>“{v[q]}”</div>
        <div style={{ fontSize: 34, color: b.muted, marginTop: 16, fontWeight: 600 }}>{v[n]}</div>
      </div>)}
    </div>,
  },
  {
    id: 'CN-056', name: 'A case in three lines', goal: 'Trust', note: 'a real case only',
    slots: [text('who', 'Who', 40, 'A client, in one line', true), text('problem', 'The problem', 90, 'The problem, in one line.', true), text('did', 'What you did', 90, 'What you did, in one line.', true), text('after', 'How it went', 90, 'What changed, in their words.', true)],
    render: ({ b, v }) => <div style={spread}>
      <div style={{ ...tight, fontSize: fit(v.who, 26, 78) }}>{v.who}</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 40 }}>
        {[['Problem', v.problem], ['What we did', v.did], ['How it went', v.after]].map(([label, line], i) => <div key={label} style={{ borderLeft: `10px solid ${i === 2 ? b.accent : b.bubble}`, paddingLeft: 34 }}>
          <div style={{ ...kicker(b), fontSize: 28, color: b.muted }}>{label}</div>
          <div style={{ fontSize: fit(line, 50, 62), lineHeight: 1.25, marginTop: 8, fontWeight: i === 2 ? 700 : 400 }}>{line}</div>
        </div>)}
      </div>
      <span style={{ fontSize: 36, fontWeight: 700 }}>{b.name}</span>
    </div>,
  },
  {
    id: 'CN-057', name: 'Letter from the founder', goal: 'Trust',
    slots: [text('hello', 'Greeting', 24, 'Hi,', true), text('body', 'Letter', 260, 'I started this business because I was tired of waiting for answers that never came. Here we reply ourselves, by name, and tell you right away whether we can help or not.', true), text('sign', 'Signature', 40, 'Alex, founder', true)],
    render: ({ v }) => <div style={center}>
      <div style={{ ...PAPER, borderRadius: 10, padding: '80px 76px', fontFamily: 'Georgia, serif' }}>
        <div style={{ fontSize: 50 }}>{v.hello}</div>
        <div style={{ fontSize: fit(v.body, 150, 50), lineHeight: 1.45, marginTop: 30 }}>{v.body}</div>
        <div style={{ fontFamily: "'Segoe Print', 'Bradley Hand', cursive", fontSize: 54, marginTop: 50 }}>{v.sign}</div>
      </div>
    </div>,
  },
  {
    id: 'CN-058', name: 'Guarantee seal', goal: 'Trust', note: 'only what you really offer',
    slots: [text('seal', 'On the seal', 30, 'Money-back guarantee', true), text('promise', 'The promise', 100, 'If you’re not convinced after the first delivery, you don’t pay.', true), text('terms', 'Terms', 60, 'Valid for the first 30 days.')],
    render: ({ b, v }) => <div style={spread}>
      <span style={{ alignSelf: 'flex-start', width: 440, height: 440, borderRadius: '50%', border: `14px solid ${b.statInk}`, outline: `5px solid ${b.statInk}`, outlineOffset: 14, display: 'grid', placeItems: 'center', textAlign: 'center', padding: 40, boxSizing: 'border-box', margin: 20, transform: 'rotate(-8deg)', color: b.statInk, fontSize: fit(v.seal, 10, 50), fontWeight: 800, lineHeight: 1.1, textTransform: 'uppercase' }}>{v.seal}</span>
      <div style={{ ...tight, fontSize: fit(v.promise, 50, 96), lineHeight: 1.12 }}>{v.promise}</div>
      <div style={{ fontSize: 38, color: b.muted }}>{v.terms}</div>
    </div>,
  },
  {
    id: 'CN-059', name: 'Who answers you', goal: 'Trust', note: 'real people',
    slots: [text('title', 'Title', 30, 'Who answers you', true), text('p1', 'Person 1', 20, 'Alex', true), text('r1', 'Does', 24, 'Quotes', true), text('p2', 'Person 2', 20, 'Sam'), text('r2', 'Does', 24, 'Delivery'), text('p3', 'Person 3', 20, 'Jordan'), text('r3', 'Does', 24, 'Support')],
    render: ({ b, v }) => <div style={center}>
      <div style={{ ...tight, fontSize: fit(v.title, 16, 130) }}>{v.title}</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 40, marginTop: 70 }}>
        {[['p1', 'r1'], ['p2', 'r2'], ['p3', 'r3']].filter(([p]) => v[p]?.trim()).map(([p, r]) => <div key={p} style={{ display: 'flex', alignItems: 'center', gap: 36 }}>
          <span style={{ width: 150, height: 150, borderRadius: '50%', background: b.accent, color: b.onAccent, display: 'grid', placeItems: 'center', fontSize: 62, fontWeight: 700, flex: 'none' }}>{initials(v[p])}</span>
          <span><div style={{ fontSize: 62, fontWeight: 700 }}>{v[p]}</div><div style={{ fontSize: 42, color: b.muted }}>{v[r]}</div></span>
        </div>)}
      </div>
    </div>,
  },
  {
    id: 'CN-060', name: 'Clients by name', goal: 'Trust', note: 'only clients who agreed',
    slots: [text('title', 'Title', 34, 'They work with us', true), ...[1, 2, 3, 4, 5, 6].map(n => text(`c${n}`, `Client ${n}`, 26, n < 5 ? `Client name ${n}` : '', n === 1))],
    render: ({ b, v }) => <div style={center}>
      <span style={kicker(b)}>{v.title}</span>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28, marginTop: 50 }}>
        {lines(v, ['c1', 'c2', 'c3', 'c4', 'c5', 'c6']).map((name, i) => <div key={i} style={{ border: `4px solid ${b.bubble}`, borderRadius: 26, padding: '54px 30px', textAlign: 'center', fontSize: fit(name, 14, 52), fontWeight: 700 }}>{name}</div>)}
      </div>
    </div>,
  },
  {
    id: 'CN-061', name: 'Certificate', goal: 'Trust', note: 'only real ones',
    slots: [text('label', 'Label', 26, 'Certification', true), text('what', 'What', 60, 'Certification name', true), text('by', 'Issued by', 50, 'Issuing body', true), text('year', 'Year', 10, 'Year')],
    render: ({ b, v }) => <div style={{ ...fill, padding: 56 }}>
      <div style={{ flex: 1, border: `8px solid ${b.statInk}`, outline: `3px solid ${b.statInk}`, outlineOffset: -26, padding: 90, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center', gap: 34 }}>
        <span style={kicker(b)}>{v.label}</span>
        <div style={{ ...tight, fontSize: fit(v.what, 24, 110), lineHeight: 1.1 }}>{v.what}</div>
        <div style={{ fontSize: 44, color: b.muted }}>{v.by}{v.year ? ` · ${v.year}` : ''}</div>
        <span style={{ fontSize: 40, fontWeight: 700, marginTop: 30 }}>{b.name}</span>
      </div>
    </div>,
  },
  {
    id: 'CN-062', name: 'One feature, shown', goal: 'Product', note: 'real screenshot',
    slots: [text('tag', 'Tag', 20, 'New', true), text('name', 'Feature', 34, 'Sign from your phone', true), text('line', 'One line', 90, 'The client opens it, reads it and signs. Nothing to print.', true), { key: 'screen', label: 'Screenshot', max: 0, value: '', image: true }],
    render: ({ b, v }) => <div style={{ ...fill, padding: `${PAD}px ${PAD}px 0` }}>
      <span style={{ alignSelf: 'flex-start', background: b.accent, color: b.onAccent, borderRadius: 999, padding: '10px 30px', fontSize: 34, fontWeight: 700 }}>{v.tag}</span>
      <div style={{ ...tight, fontSize: fit(v.name, 18, 120), marginTop: 26 }}>{v.name}</div>
      <div style={{ fontSize: fit(v.line, 60, 48), lineHeight: 1.3, color: b.muted, marginTop: 20 }}>{v.line}</div>
      <div style={{ flex: 1, minHeight: 200, marginTop: 50, borderRadius: '34px 34px 0 0', background: '#fff', overflow: 'hidden', boxShadow: '0 -20px 80px rgba(0,0,0,.25)', display: 'grid', placeItems: 'center' }}>
        {v.screen ? <img src={v.screen} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }} /> : <span style={{ fontSize: 40, color: '#9aa0aa', fontFamily: SYSTEM }}>Your screen here</span>}
      </div>
    </div>,
  },
  {
    id: 'CN-063', name: 'Two plans', goal: 'Product', note: 'your real prices',
    slots: [text('title', 'Title', 40, 'Two ways to start', true), text('a', 'Plan 1', 18, 'Basic', true), text('ap', 'Price 1', 12, '€ —', true), text('al', 'For whom 1', 50, 'For getting started.'), text('b', 'Plan 2', 18, 'Complete', true), text('bp', 'Price 2', 12, '€ —', true), text('bl', 'For whom 2', 50, 'For full, hands-on support.')],
    render: ({ b, v }) => <div style={center}>
      <div style={{ ...tight, fontSize: fit(v.title, 22, 96) }}>{v.title}</div>
      <div style={{ display: 'flex', gap: 30, marginTop: 60 }}>
        {[[v.a, v.ap, v.al, false], [v.b, v.bp, v.bl, true]].map(([name, price, line, on]) => <div key={String(name)} style={{ flex: 1, borderRadius: 34, padding: '48px 40px', background: on ? b.accent : b.bubble, color: on ? b.onAccent : b.ink }}>
          <div style={{ fontSize: 44, fontWeight: 700 }}>{name}</div>
          <div style={{ ...tight, fontSize: fit(String(price), 6, 120), marginTop: 20 }}>{price}</div>
          <div style={{ fontSize: 36, lineHeight: 1.3, marginTop: 22, opacity: 0.85 }}>{line}</div>
        </div>)}
      </div>
    </div>,
  },
  {
    id: 'CN-064', name: 'How it works, in a line', goal: 'Product',
    slots: [text('title', 'Title', 30, 'How it works', true), text('s1', 'Step 1', 22, 'You write to us', true), text('s2', 'Step 2', 22, 'We call you', true), text('s3', 'Step 3', 22, 'You start', true)],
    render: ({ b, v }) => <div style={center}>
      <span style={kicker(b)}>{v.title}</span>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 18, marginTop: 50 }}>
        {[v.s1, v.s2, v.s3].map((step, i) => <div key={i} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 34, background: i === 2 ? b.accent : b.bubble, color: i === 2 ? b.onAccent : b.ink, borderRadius: 34, padding: '40px 46px' }}>
            <span style={{ fontSize: 60, fontWeight: 800, opacity: 0.6 }}>{i + 1}</span><span style={{ ...tight, fontSize: fit(step, 14, 96) }}>{step}</span>
          </div>
          {i < 2 && <span style={{ fontSize: 60, textAlign: 'center', color: b.muted, lineHeight: 0.8 }}>↓</span>}
        </div>)}
      </div>
    </div>,
  },
  {
    id: 'CN-065', name: 'Link card', goal: 'Product',
    slots: [text('line', 'Invitation', 34, 'Try it now', true), text('url', 'Address', 34, 'yoursite.com/try', true), text('hint', 'Under it', 50, 'Two minutes, from your phone.')],
    render: ({ b, v }) => <div style={spread}>
      <span style={{ fontSize: 40, fontWeight: 700 }}>{b.name}</span>
      <div>
        <div style={{ fontSize: 56, color: b.muted }}>{v.line}</div>
        <div style={{ ...tight, fontSize: fit(v.url, 9, 130), color: b.statInk, marginTop: 14, wordBreak: 'break-all' }}>{v.url}</div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 42 }}><span style={{ color: b.muted }}>{v.hint}</span><span style={{ fontSize: 110, lineHeight: 1, color: b.statInk }}>↗</span></div>
    </div>,
  },
  {
    id: 'CN-066', name: 'Invitation to a call', goal: 'Product',
    slots: [text('title', 'Title', 34, 'A short call', true), text('b1', 'First', 50, 'We look at how you work today', true), text('b2', 'Then', 50, 'We show you what would change'), text('b3', 'Last', 50, 'You decide whether to go ahead'), text('cta', 'Button', 26, 'Book the call', true)],
    render: ({ b, v }) => <div style={spread}>
      <div style={{ ...tight, fontSize: fit(v.title, 18, 124) }}>{v.title}</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 30 }}>
        {lines(v, ['b1', 'b2', 'b3']).map((line, i) => <div key={i} style={{ display: 'flex', gap: 28, alignItems: 'baseline', fontSize: fit(line, 34, 54), lineHeight: 1.2 }}><span style={{ color: b.statInk, fontWeight: 800 }}>{i + 1}.</span>{line}</div>)}
      </div>
      <span style={{ alignSelf: 'flex-start', background: b.accent, color: b.onAccent, borderRadius: 999, padding: '30px 54px', fontSize: 46, fontWeight: 700 }}>{v.cta} →</span>
    </div>,
  },
  {
    id: 'CN-067', name: 'What is new', goal: 'Product', note: 'for product updates',
    slots: [text('tag', 'When', 30, 'New in November', true), text('n1', 'New 1', 50, 'Quotes you can sign by phone', true), text('n2', 'New 2', 50, 'Reminders that send themselves'), text('n3', 'New 3', 50, 'One-click export')],
    render: ({ b, v }) => <div style={center}>
      <span style={{ alignSelf: 'flex-start', background: b.accent, color: b.onAccent, borderRadius: 16, padding: '12px 30px', fontSize: 38, fontWeight: 700 }}>{v.tag}</span>
      <div style={{ display: 'flex', flexDirection: 'column', marginTop: 50 }}>
        {lines(v, ['n1', 'n2', 'n3']).map((line, i) => <div key={i} style={{ display: 'flex', gap: 30, alignItems: 'center', padding: '38px 0', borderTop: `4px solid ${b.bubble}` }}>
          <span style={{ fontSize: 60, color: b.statInk, fontWeight: 800, lineHeight: 1 }}>+</span><span style={{ fontSize: fit(line, 30, 62), fontWeight: 700, lineHeight: 1.15 }}>{line}</span>
        </div>)}
      </div>
    </div>,
  },
  {
    id: 'CN-068', name: 'What is coming', goal: 'Product',
    slots: [text('title', 'Title', 30, 'What’s coming', true), text('now', 'Now', 40, 'Sign from your phone', true), text('next', 'Soon', 40, 'Payments', true), text('later', 'Later', 40, 'Team app', true)],
    render: ({ b, v }) => <div style={center}>
      <div style={{ ...tight, fontSize: fit(v.title, 14, 130) }}>{v.title}</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 26, marginTop: 60 }}>
        {[['Now', v.now], ['Soon', v.next], ['Later', v.later]].map(([label, line], i) => <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 34, borderRadius: 30, padding: '38px 42px', background: i === 0 ? b.accent : b.bubble, color: i === 0 ? b.onAccent : b.ink, opacity: 1 - i * 0.18 }}>
          <span style={{ width: 190, fontSize: 36, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.08em', flex: 'none' }}>{label}</span><span style={{ fontSize: fit(line, 22, 58), fontWeight: 700, lineHeight: 1.15 }}>{line}</span>
        </div>)}
      </div>
    </div>,
  },
  {
    id: 'CN-069', name: 'Works with what you use', goal: 'Product', note: 'kinds of tools, or names you may show',
    slots: [text('title', 'Title', 50, 'Works with the tools you already use', true), ...['Email', 'Calendar', 'Sheets', 'Invoices', 'Chat'].map((tool, i) => text(`t${i + 1}`, `Tool ${i + 1}`, 18, tool, i === 0))],
    render: ({ b, v }) => <div style={spread}>
      <div style={{ ...tight, fontSize: fit(v.title, 26, 104), lineHeight: 1.08 }}>{v.title}</div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24 }}>
        {lines(v, ['t1', 't2', 't3', 't4', 't5']).map((tool, i) => <span key={i} style={{ border: `5px solid ${b.statInk}`, borderRadius: 999, padding: '26px 46px', fontSize: 50, fontWeight: 700 }}>{tool}</span>)}
      </div>
      <span style={{ fontSize: 38, fontWeight: 700 }}>{b.name}</span>
    </div>,
  },
  {
    id: 'CN-070', name: 'Who it is for', goal: 'Product',
    slots: [text('who', 'For whom', 40, 'For anyone working solo', true), text('p1', 'Sign 1', 50, 'You do everything yourself', true), text('p2', 'Sign 2', 50, 'Clients message at all hours'), text('p3', 'Sign 3', 50, 'Invoices wait until evening')],
    render: ({ b, v }) => <div style={spread}>
      <span style={kicker(b)}>It’s for you if</span>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 34 }}>
        {lines(v, ['p1', 'p2', 'p3']).map((line, i) => <div key={i} style={{ display: 'flex', gap: 30, alignItems: 'center', fontSize: fit(line, 30, 62), lineHeight: 1.15, fontWeight: 700 }}>
          <span style={{ width: 70, height: 70, borderRadius: 18, background: b.accent, color: b.onAccent, display: 'grid', placeItems: 'center', fontSize: 46, flex: 'none' }}>✓</span>{line}
        </div>)}
      </div>
      <div style={{ ...tight, fontSize: fit(v.who, 22, 96), color: b.statInk }}>{v.who}</div>
    </div>,
  },
  {
    id: 'CN-071', name: 'Expectation, reality', goal: 'Contrast',
    slots: [text('e', 'Expectation', 70, 'I send the quote and they reply.', true), text('r', 'Reality', 70, 'Three follow-ups and an “I’ll get back to you.”', true)],
    render: ({ b, v }) => <div style={fill}>
      {[['Expectation', v.e, false], ['Reality', v.r, true]].map(([label, line, on]) => <div key={String(label)} style={{ flex: 1, padding: PAD, display: 'flex', flexDirection: 'column', justifyContent: 'center', background: on ? b.accent : 'transparent', color: on ? b.onAccent : b.ink }}>
        <span style={{ fontSize: 34, fontWeight: 700, letterSpacing: '.09em', textTransform: 'uppercase', opacity: 0.7 }}>{label}</span>
        <div style={{ ...tight, fontSize: fit(String(line), 34, 96), lineHeight: 1.1, marginTop: 18 }}>{line}</div>
      </div>)}
    </div>,
  },
  {
    id: 'CN-072', name: 'If you wait', goal: 'Contrast',
    slots: [text('title', 'Title', 26, 'If you wait', true), text('a', 'Today', 50, 'Today: one enquiry left unanswered', true), text('b', 'Then', 50, 'In a month: it’s the norm', true), text('c', 'In the end', 50, 'In a year: they stop writing', true)],
    render: ({ b, v }) => <div style={center}>
      <div style={{ ...tight, fontSize: fit(v.title, 12, 150) }}>{v.title}</div>
      <div style={{ display: 'flex', flexDirection: 'column', marginTop: 60, borderLeft: `10px solid ${b.bubble}`, marginLeft: 20 }}>
        {[v.a, v.b, v.c].map((line, i) => <div key={i} style={{ position: 'relative', padding: '30px 0 30px 54px', fontSize: fit(line, 30, 50 + i * 12), lineHeight: 1.15, fontWeight: i === 2 ? 800 : 500, color: i === 2 ? b.statInk : b.ink }}>
          <span style={{ position: 'absolute', left: -26, top: '50%', width: 42, height: 42, marginTop: -21, borderRadius: '50%', background: i === 2 ? b.statInk : b.muted }} />{line}
        </div>)}
      </div>
    </div>,
  },
  {
    id: 'CN-073', name: 'Costs you, leaves you', goal: 'Contrast',
    slots: [text('l', 'Left title', 20, 'It costs you', true), text('l1', 'Left 1', 40, 'One hour of analysis', true), text('l2', 'Left 2', 40, 'A one-week trial'), text('r', 'Right title', 20, 'You keep', true), text('r1', 'Right 1', 40, 'Quotes that send themselves', true), text('r2', 'Right 2', 40, 'Your evenings back')],
    render: ({ b, v }) => <div style={{ ...fill, padding: PAD, gap: 30, justifyContent: 'center' }}>
      {[[v.l, lines(v, ['l1', 'l2']), false], [v.r, lines(v, ['r1', 'r2']), true]].map(([title, list, on]) => <div key={String(title)} style={{ borderRadius: 36, padding: '50px 50px', background: on ? b.accent : b.bubble, color: on ? b.onAccent : b.ink }}>
        <div style={{ fontSize: 40, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.09em', opacity: 0.75 }}>{title as string}</div>
        {(list as string[]).map((line, i) => <div key={i} style={{ fontSize: fit(line, 26, on ? 70 : 54), fontWeight: 700, lineHeight: 1.15, marginTop: 22 }}>{line}</div>)}
      </div>)}
    </div>,
  },
  {
    id: 'CN-074', name: 'Meme', goal: 'Contrast', note: 'your own picture',
    slots: [text('top', 'Top line', 50, 'Me sending the quote', true), text('bottom', 'Bottom line', 60, 'The client opening it three weeks later', true), { key: 'photo', label: 'Picture', max: 0, value: '', image: true }],
    render: ({ b, v }) => <div style={fill}>
      <div style={{ padding: `${PAD - 18}px ${PAD}px 34px`, ...tight, fontSize: fit(v.top, 26, 84), lineHeight: 1.1, textAlign: 'center' }}>{v.top}</div>
      <div style={{ flex: 1, minHeight: 0, background: b.bubble, display: 'grid', placeItems: 'center', overflow: 'hidden' }}>
        {v.photo ? <img src={v.photo} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : <span style={{ fontSize: 40, color: b.muted }}>Your picture</span>}
      </div>
      <div style={{ padding: `34px ${PAD}px ${PAD - 18}px`, ...tight, fontSize: fit(v.bottom, 26, 84), lineHeight: 1.1, textAlign: 'center' }}>{v.bottom}</div>
    </div>,
  },
  {
    id: 'CN-075', name: 'Where we meet', goal: 'Contrast',
    slots: [text('a', 'Left circle', 30, 'What you need', true), text('b', 'Right circle', 30, 'What we do best', true), text('mid', 'In the middle', 14, 'Us', true)],
    render: ({ b, v }) => <div style={{ ...center, alignItems: 'center' }}>
      <div style={{ position: 'relative', width: 924, height: 600 }}>
        {[[0, v.a, 'left'], [364, v.b, 'right']].map(([left, label, side]) => <div key={String(side)} style={{ position: 'absolute', left: Number(left), top: 20, width: 560, height: 560, borderRadius: '50%', border: `8px solid ${b.statInk}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: side === 'left' ? 'flex-start' : 'flex-end', padding: 50 }}>
          <span style={{ width: 230, fontSize: fit(String(label), 16, 44), fontWeight: 700, lineHeight: 1.15, textAlign: side === 'left' ? 'left' : 'right' }}>{label}</span>
        </div>)}
        <span style={{ position: 'absolute', left: 364, top: 20, width: 196, height: 560, display: 'grid', placeItems: 'center', fontSize: fit(v.mid, 5, 76), fontWeight: 800, color: b.statInk }}>{v.mid}</span>
      </div>
    </div>,
  },
  {
    id: 'CN-076', name: 'From here to there', goal: 'Contrast',
    slots: [text('title', 'Title', 24, 'From here to there', true), text('s1', 'Where you are', 44, 'Today: all by hand', true), text('s2', 'Step', 44, 'One place for every enquiry', true), text('s3', 'Step', 44, 'Replies that send themselves'), text('s4', 'Where you get', 44, 'You choosing your clients', true)],
    render: ({ b, v }) => { const steps = lines(v, ['s1', 's2', 's3', 's4']); return <div style={center}>
      <span style={kicker(b)}>{v.title}</span>
      <div style={{ display: 'flex', flexDirection: 'column-reverse', gap: 22, marginTop: 50 }}>
        {steps.map((step, i) => <div key={i} style={{ marginLeft: i * 70, borderRadius: 26, padding: '34px 40px', background: i === steps.length - 1 ? b.accent : b.bubble, color: i === steps.length - 1 ? b.onAccent : b.ink, fontSize: fit(step, 26, 54), fontWeight: 700, lineHeight: 1.15 }}>{step}</div>)}
      </div>
    </div> },
  },
  {
    id: 'CN-077', name: 'Where we stand', goal: 'Contrast',
    slots: [text('left', 'One end', 22, 'Off the shelf', true), text('right', 'Other end', 22, 'Custom-built', true), text('mark', 'The mark', 26, 'We are here', true), text('where', 'Position, 0 to 100', 3, '72', true), text('line', 'Under it', 80, 'Start from a ready base. We adapt it to how you work.')],
    render: ({ b, v }) => { const at = Math.min(100, Math.max(0, Number(v.where) || 0)); return <div style={center}>
      <div style={{ position: 'relative', height: 190 }}>
        <span style={{ position: 'absolute', left: `${at}%`, top: 0, transform: `translateX(-${at}%)`, background: b.accent, color: b.onAccent, borderRadius: 20, padding: '18px 34px', fontSize: 44, fontWeight: 700, whiteSpace: 'nowrap' }}>{v.mark}</span>
        <span style={{ position: 'absolute', left: 0, right: 0, bottom: 20, height: 18, borderRadius: 9, background: b.bubble }} />
        <span style={{ position: 'absolute', left: `${at}%`, bottom: 0, width: 58, height: 58, marginLeft: -29, borderRadius: '50%', background: b.statInk, border: `8px solid ${b.bg}`, boxSizing: 'border-box' }} />
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 30, fontSize: 44, fontWeight: 700, marginTop: 26 }}><span>{v.left}</span><span style={{ textAlign: 'right' }}>{v.right}</span></div>
      <div style={{ fontSize: fit(v.line, 50, 56), lineHeight: 1.25, color: b.muted, marginTop: 80 }}>{v.line}</div>
    </div> },
  },
]
