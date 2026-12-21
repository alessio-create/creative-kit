import type { ReactNode } from 'react'
import type { Brand } from './brand'
import { fill, fit, marked, PAD, SYSTEM, tight } from './concept-kit'
import { MORE_CONCEPTS } from './concepts-more'
import { EXTRA_CONCEPTS } from './concepts-extra'
import { BEST_CONCEPTS } from './concepts-best'
import { MORE2_CONCEPTS } from './concepts-more2'
import { LAST_CONCEPTS } from './concepts-200'

export { fit }

export type Goal = 'Trust' | 'Attention' | 'Product' | 'Contrast' | 'Offer' | 'Teach'
export interface Slot { key: string; label: string; max: number; value: string; required?: boolean; image?: boolean }
/** `page` of `pages`, and `point` (its number among the points): where a carousel's slide sits, for the layouts that show it. */
export interface ConceptArgs { b: Brand; v: Record<string, string>; h: number; page?: number; pages?: number; point?: number }
/** One reusable static creative: what can be filled in, and how it draws itself on a 1080 wide stage `h` tall. */
export interface Concept { id: string; name: string; goal: Goal; note?: string; slots: Slot[]; render: (args: ConceptArgs) => ReactNode }

const SAMPLE_ROWS = [['Quote, new client', 'Nov 14'], ['Logo delivery', 'Nov 15'], ['November invoice', 'Nov 18']]

export const CONCEPTS: Concept[] = [
  {
    id: 'CN-001', name: 'Giant stat + source', goal: 'Trust', note: 'source required',
    slots: [
      { key: 'stat', label: 'Number', max: 7, value: 'XX%', required: true },
      { key: 'claim', label: 'Claim', max: 60, value: 'of small businesses now use AI every week.', required: true },
      { key: 'source', label: 'Source', max: 80, value: 'Source: publisher, year', required: true },
    ],
    render: ({ b, v }) => <div style={{ ...fill, padding: PAD, justifyContent: 'space-between' }}>
      <span style={{ fontSize: 40, fontWeight: 700 }}>{b.name}</span>
      <div>
        <div style={{ ...tight, fontSize: Math.min(330, Math.round(924 / (Math.max(v.stat.length, 1) * 0.6))), lineHeight: 0.95, color: b.statInk }}>{v.stat}</div>
        <div style={{ ...tight, fontSize: fit(v.claim, 38, 84), marginTop: 36 }}>{v.claim}</div>
      </div>
      <span style={{ fontSize: 34, color: b.muted }}>{v.source}</span>
    </div>,
  },
  {
    id: 'CN-002', name: 'Marked sentence', goal: 'Attention', note: 'star to mark',
    slots: [{ key: 'sentence', label: 'Sentence, *marked words*', max: 90, value: 'Your site isn’t *slow*. It’s *silent*.', required: true }],
    render: ({ b, v }) => <div style={{ ...fill, padding: PAD, justifyContent: 'center' }}>
      <div style={{ ...tight, fontSize: fit(v.sentence, 36, 142), lineHeight: 1.18 }}>{marked(v.sentence, b)}</div>
    </div>,
  },
  {
    id: 'CN-003', name: 'App behind the headline', goal: 'Product', note: 'real screenshot',
    slots: [
      { key: 'headline', label: 'Headline', max: 40, value: 'No more deadlines in your head.', required: true },
      { key: 'screen', label: 'Screenshot', max: 0, value: '', image: true },
    ],
    render: ({ v }) => <div style={fill}>
      {/* The card stays in the top half whatever the screenshot's height, so the headline never lands on it. */}
      <div style={{ position: 'absolute', left: 170, top: 30, width: 1250, maxHeight: 450, transform: 'rotate(-5deg)', transformOrigin: '0 0', background: '#fff', color: '#14151a', borderRadius: 32, overflow: 'hidden', boxShadow: '0 40px 120px rgba(0,0,0,.35)', fontFamily: SYSTEM }}>
        {v.screen
          ? <img src={v.screen} alt="" style={{ display: 'block', width: '100%' }} />
          : <div style={{ padding: '32px 48px', fontSize: 38 }}>
              <div style={{ fontWeight: 600, fontSize: 44, marginBottom: 18 }}>Upcoming deadlines</div>
              {SAMPLE_ROWS.map(([what, when]) => <div key={what} style={{ display: 'flex', gap: 60, padding: '16px 0', borderTop: '3px solid #e6e4dd' }}><span>{what}</span><span>{when}</span></div>)}
            </div>}
      </div>
      <div style={{ ...tight, position: 'absolute', left: PAD, right: PAD, bottom: PAD, fontSize: fit(v.headline, 18, 132) }}>{v.headline}</div>
    </div>,
  },
  {
    id: 'CN-004', name: 'Chat exchange', goal: 'Trust',
    slots: [
      { key: 'question', label: 'Their message', max: 70, value: 'How’s my website going? Live on Monday?', required: true },
      { key: 'answer', label: 'Your reply', max: 70, value: 'It’s all on the project board, updated today.', required: true },
      { key: 'caption', label: 'Caption', max: 50, value: 'The question you get every single day.', required: true },
    ],
    render: ({ b, v }) => <div style={{ ...fill, padding: 70, justifyContent: 'center', gap: 34 }}>
      <div style={{ alignSelf: 'flex-start', maxWidth: '84%', background: b.bubble, padding: '38px 46px', borderRadius: '52px 52px 52px 12px', fontSize: 56, lineHeight: 1.24, fontFamily: SYSTEM }}>{v.question}</div>
      <div style={{ alignSelf: 'flex-end', maxWidth: '84%', background: b.accent, color: b.onAccent, padding: '38px 46px', borderRadius: '52px 52px 12px 52px', fontSize: 56, lineHeight: 1.24, fontFamily: SYSTEM }}>{v.answer}</div>
      <div style={{ ...tight, fontSize: fit(v.caption, 34, 94), marginTop: 44 }}>{v.caption}</div>
    </div>,
  },
  {
    id: 'CN-005', name: 'Notification stack', goal: 'Product',
    slots: [
      { key: 'one', label: 'First notification', max: 44, value: 'New enquiry from your website form', required: true },
      { key: 'two', label: 'Second notification', max: 44, value: 'Quote accepted by [name]', required: true },
      { key: 'three', label: 'Third notification', max: 44, value: 'Reminder: client call tomorrow', required: true },
      { key: 'headline', label: 'Headline', max: 60, value: 'Your business keeps moving while you’re in meetings.', required: true },
    ],
    render: ({ v }) => <div style={{ ...fill, padding: 70, justifyContent: 'space-between' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 26, fontFamily: SYSTEM, color: '#14151a', fontSize: 46, lineHeight: 1.2 }}>
        {[v.one, v.two, v.three].map((text, i) => <div key={i} style={{ background: '#fff', borderRadius: 42, padding: '34px 42px', margin: `0 ${i * 26}px`, opacity: 1 - i * 0.08 }}>{text}</div>)}
      </div>
      <div style={{ ...tight, fontSize: fit(v.headline, 44, 112) }}>{v.headline}</div>
    </div>,
  },
  {
    id: 'CN-006', name: 'Before / after split', goal: 'Contrast',
    slots: [
      { key: 'beforeLabel', label: 'Before label', max: 12, value: 'BEFORE', required: true },
      { key: 'before', label: 'Before', max: 40, value: 'Spreadsheets, chats and sticky notes.', required: true },
      { key: 'afterLabel', label: 'After label', max: 12, value: 'AFTER', required: true },
      { key: 'after', label: 'After', max: 40, value: 'One single screen.', required: true },
    ],
    render: ({ b, v }) => <div style={fill}>
      {[[v.beforeLabel, v.before, b.bubble, b.ink], [v.afterLabel, v.after, b.accent, b.onAccent]].map(([label, text, background, color], i) => <div key={i} style={{ flex: '1 1 0', boxSizing: 'border-box', padding: `0 ${PAD}px`, background, color, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <span style={{ fontSize: 42, fontWeight: 700 }}>{label}</span>
        <span style={{ ...tight, fontSize: fit(text, 26, 104), marginTop: 16 }}>{text}</span>
      </div>)}
    </div>,
  },
  {
    id: 'CN-007', name: 'Crossed-out list', goal: 'Contrast',
    slots: [
      { key: 'one', label: 'Crossed out', max: 24, value: 'The spreadsheet', required: true },
      { key: 'two', label: 'Crossed out', max: 24, value: 'The address book', required: true },
      { key: 'three', label: 'Crossed out', max: 24, value: 'The folders', required: true },
      { key: 'final', label: 'What stays', max: 30, value: 'One place.', required: true },
    ],
    render: ({ b, v }) => <div style={{ ...fill, padding: PAD, justifyContent: 'center', fontSize: 128, ...tight, lineHeight: 1.18 }}>
      {[v.one, v.two, v.three].map((text, i) => <div key={i} style={{ fontSize: fit(text, 15, 128), color: b.muted, textDecoration: 'line-through', textDecorationColor: b.statInk, textDecorationThickness: 12 }}>{text}</div>)}
      <div style={{ fontSize: fit(v.final, 15, 128), marginTop: 34 }}>{v.final}</div>
    </div>,
  },
  {
    id: 'CN-008', name: 'Stamp on the document', goal: 'Attention',
    slots: [
      { key: 'heading', label: 'Document heading', max: 30, value: 'INVOICE NO. 112', required: true },
      { key: 'body', label: 'Document text', max: 160, value: 'Design and build of the new company website, as per the accepted quote. Payment by bank transfer, due 30 days from the invoice date.', required: true },
      { key: 'stamp', label: 'Stamp', max: 10, value: 'OVERDUE', required: true },
      { key: 'line', label: 'Line', max: 40, value: 'Waiting doesn’t get you paid.', required: true },
    ],
    render: ({ b, v, h }) => <div style={fill}>
      <div style={{ position: 'absolute', left: 104, right: 104, top: 70, bottom: -60, background: '#f6f3ea', color: '#24242a', padding: 70, boxSizing: 'border-box', fontFamily: 'Georgia, serif', fontSize: 44, lineHeight: 1.5, transform: 'rotate(1.5deg)' }}>
        <div style={{ textAlign: 'center', fontWeight: 700, fontSize: 48, marginBottom: 34 }}>{v.heading}</div>
        {v.body}
      </div>
      <div style={{ position: 'absolute', left: 130, top: Math.round(h * 0.4), transform: 'rotate(-11deg)', border: '16px solid #d3341c', color: '#d3341c', padding: '8px 44px', fontSize: Math.min(156, Math.round(1100 / Math.max(v.stamp.length, 1))), fontWeight: 700, background: 'rgba(246,243,234,.72)', whiteSpace: 'nowrap' }}>{v.stamp}</div>
      <div style={{ ...tight, position: 'absolute', left: 60, right: 60, bottom: 52, background: b.accent, color: b.onAccent, padding: '34px 42px', fontSize: fit(v.line, 24, 78) }}>{v.line}</div>
    </div>,
  },
  {
    id: 'CN-009', name: 'Question on colour', goal: 'Attention',
    slots: [
      { key: 'question', label: 'Question', max: 60, value: 'Your site gets visits but zero enquiries?', required: true },
      { key: 'answer', label: 'Line under it', max: 70, value: 'A 20-minute call shows where they drop off.', required: true },
    ],
    render: ({ b, v }) => <div style={{ ...fill, padding: PAD, justifyContent: 'space-between', background: b.accent, color: b.onAccent }}>
      <div style={{ ...tight, fontSize: fit(v.question, 30, 128) }}>{v.question}</div>
      <div>
        <div style={{ fontSize: 50, lineHeight: 1.25 }}>{v.answer}</div>
        <div style={{ fontSize: 36, fontWeight: 700, marginTop: 40 }}>{b.name}</div>
      </div>
    </div>,
  },
  {
    id: 'CN-010', name: 'Checklist', goal: 'Trust',
    slots: [
      { key: 'title', label: 'Title', max: 40, value: 'What to bring to the first call', required: true },
      { key: 'one', label: 'First item', max: 36, value: 'Your website and social channels', required: true },
      { key: 'two', label: 'Second item', max: 36, value: 'Your latest sales numbers', required: true },
      { key: 'three', label: 'Third item', max: 36, value: 'Who your best clients are', required: true },
    ],
    render: ({ b, v }) => <div style={{ ...fill, padding: PAD, justifyContent: 'center', gap: 40 }}>
      <div style={{ ...tight, fontSize: fit(v.title, 24, 96), marginBottom: 20 }}>{v.title}</div>
      {[v.one, v.two, v.three].map((text, i) => <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 34 }}>
        <span style={{ flex: 'none', width: 76, height: 76, borderRadius: 16, background: b.accent, color: b.onAccent, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 52, fontWeight: 700, fontFamily: SYSTEM }}>✓</span>
        <span style={{ fontSize: fit(text, 26, 60), lineHeight: 1.2 }}>{text}</span>
      </div>)}
    </div>,
  },
  {
    id: 'CN-011', name: 'Three steps', goal: 'Product',
    slots: [
      { key: 'headline', label: 'Headline', max: 40, value: 'How it works', required: true },
      { key: 'one', label: 'Step one', max: 30, value: 'Book a call', required: true },
      { key: 'two', label: 'Step two', max: 30, value: 'Get the proposal', required: true },
      { key: 'three', label: 'Step three', max: 30, value: 'We start within a week', required: true },
    ],
    render: ({ b, v }) => <div style={{ ...fill, padding: PAD, justifyContent: 'space-between' }}>
      <div style={{ ...tight, fontSize: fit(v.headline, 16, 120) }}>{v.headline}</div>
      <div>
        {[v.one, v.two, v.three].map((text, i) => <div key={i} style={{ display: 'flex', alignItems: 'baseline', gap: 40, padding: '34px 0', borderTop: `4px solid ${b.bubble}` }}>
          <span style={{ flex: 'none', fontSize: 52, fontWeight: 700, color: b.statInk }}>0{i + 1}</span>
          <span style={{ ...tight, fontSize: fit(text, 20, 76) }}>{text}</span>
        </div>)}
      </div>
    </div>,
  },
  {
    id: 'CN-012', name: 'Dictionary entry', goal: 'Trust', note: 'one word explained',
    slots: [
      { key: 'word', label: 'Word', max: 18, value: 'margin', required: true },
      { key: 'kind', label: 'Kind of word', max: 20, value: 'noun', required: true },
      { key: 'meaning', label: 'Meaning', max: 120, value: 'How much of each sale you keep once the cost of making and selling it is paid.', required: true },
      { key: 'line', label: 'Closing line', max: 40, value: 'Revenue makes noise. Margin pays.', required: true },
    ],
    render: ({ b, v }) => <div style={{ ...fill, padding: PAD, justifyContent: 'space-between' }}>
      <div>
        <div style={{ ...tight, fontSize: Math.min(210, Math.round(924 / (Math.max(v.word.length, 1) * 0.56))) }}>{v.word}</div>
        <div style={{ fontSize: 42, fontStyle: 'italic', color: b.muted, marginTop: 14 }}>{v.kind}</div>
        <div style={{ fontSize: fit(v.meaning, 70, 62), lineHeight: 1.3, marginTop: 44 }}>{v.meaning}</div>
      </div>
      <div style={{ borderLeft: `12px solid ${b.accent}`, paddingLeft: 30, fontSize: fit(v.line, 34, 50), fontWeight: 700 }}>{v.line}</div>
    </div>,
  },
  {
    id: 'CN-013', name: 'Myth and fact', goal: 'Contrast', note: 'source required',
    slots: [
      { key: 'mythLabel', label: 'Myth label', max: 10, value: 'MYTH', required: true },
      { key: 'myth', label: 'Myth', max: 50, value: '“Nobody is really using AI yet.”', required: true },
      { key: 'factLabel', label: 'Fact label', max: 10, value: 'FACT', required: true },
      { key: 'fact', label: 'Fact', max: 60, value: 'Business use of AI grew XX% in a single year.', required: true },
      { key: 'source', label: 'Source', max: 80, value: 'Source: publisher, year', required: true },
    ],
    render: ({ b, v }) => <div style={{ ...fill, padding: PAD, justifyContent: 'center', gap: 70 }}>
      <div>
        <span style={{ fontSize: 38, fontWeight: 700, color: b.muted }}>{v.mythLabel}</span>
        <div style={{ ...tight, fontSize: fit(v.myth, 28, 92), marginTop: 14, color: b.muted, textDecoration: 'line-through', textDecorationThickness: 8 }}>{v.myth}</div>
      </div>
      <div>
        <span style={{ fontSize: 38, fontWeight: 700, background: b.accent, color: b.onAccent, padding: '6px 18px' }}>{v.factLabel}</span>
        <div style={{ ...tight, fontSize: fit(v.fact, 28, 108), marginTop: 22 }}>{v.fact}</div>
        <div style={{ fontSize: 34, color: b.muted, marginTop: 30 }}>{v.source}</div>
      </div>
    </div>,
  },
  {
    id: 'CN-014', name: 'Deadline on the calendar', goal: 'Attention', note: 'source required',
    slots: [
      { key: 'number', label: 'Number', max: 3, value: 'XX', required: true },
      { key: 'unit', label: 'Unit', max: 10, value: 'DAYS', required: true },
      { key: 'line', label: 'Line', max: 50, value: 'to send the invoice after the job is done.', required: true },
      { key: 'source', label: 'Source', max: 80, value: 'Source: regulation, article', required: true },
    ],
    render: ({ b, v }) => <div style={{ ...fill, padding: PAD, justifyContent: 'space-between' }}>
      <div style={{ width: 460, borderRadius: 44, overflow: 'hidden', background: '#ffffff', color: '#14151a', boxShadow: '0 30px 90px rgba(0,0,0,.28)', transform: 'rotate(-3deg)', fontFamily: SYSTEM, textAlign: 'center' }}>
        <div style={{ background: b.accent, color: b.onAccent, fontSize: 54, fontWeight: 700, padding: '22px 0', letterSpacing: '.08em' }}>{v.unit}</div>
        <div style={{ fontSize: 270, fontWeight: 700, lineHeight: 1.06, letterSpacing: '-.04em' }}>{v.number}</div>
      </div>
      <div>
        <div style={{ ...tight, fontSize: fit(v.line, 26, 96) }}>{v.line}</div>
        <div style={{ fontSize: 34, color: b.muted, marginTop: 26 }}>{v.source}</div>
      </div>
    </div>,
  },
  {
    id: 'CN-015', name: 'Search bar', goal: 'Attention',
    slots: [
      { key: 'query', label: 'What they type', max: 40, value: 'web design agency near me', required: true },
      { key: 'headline', label: 'Headline', max: 60, value: 'This is where they look. Do they find you?', required: true },
    ],
    render: ({ b, v }) => <div style={{ ...fill, padding: PAD, justifyContent: 'center', gap: 80 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 30, background: '#ffffff', color: '#14151a', borderRadius: 999, padding: '38px 52px', fontFamily: SYSTEM, fontSize: fit(v.query, 24, 58), boxShadow: '0 24px 70px rgba(0,0,0,.25)' }}>
        <span aria-hidden style={{ flex: 'none', position: 'relative', width: 44, height: 44, border: '8px solid #14151a', borderRadius: '50%', boxSizing: 'border-box' }}><span style={{ position: 'absolute', right: -20, bottom: -14, width: 24, height: 8, background: '#14151a', transform: 'rotate(45deg)', borderRadius: 4 }} /></span>
        <span style={{ minWidth: 0, whiteSpace: 'nowrap', overflow: 'hidden' }}>{v.query}</span>
        <span aria-hidden style={{ flex: 'none', width: 6, height: 62, background: b.statInk === b.ink ? '#14151a' : b.accent, marginLeft: -18 }} />
      </div>
      <div style={{ ...tight, fontSize: fit(v.headline, 30, 116) }}>{v.headline}</div>
    </div>,
  },
  {
    id: 'CN-016', name: 'Plain offer', goal: 'Product',
    slots: [
      { key: 'eyebrow', label: 'Small line on top', max: 30, value: 'WEBSITES FOR B2B COMPANIES', required: true },
      { key: 'headline', label: 'Headline', max: 50, value: 'A website that brings enquiries, not just visits.', required: true },
      { key: 'button', label: 'Button', max: 24, value: 'Book a call', required: true },
    ],
    render: ({ b, v }) => <div style={{ ...fill, padding: PAD, justifyContent: 'space-between' }}>
      <span style={{ fontSize: 36, fontWeight: 700, letterSpacing: '.1em', color: b.statInk }}>{v.eyebrow}</span>
      <div style={{ ...tight, fontSize: fit(v.headline, 28, 128) }}>{v.headline}</div>
      <span style={{ alignSelf: 'flex-start', background: b.accent, color: b.onAccent, padding: '30px 54px', borderRadius: 20, fontSize: 54, fontWeight: 700 }}>{v.button}</span>
    </div>,
  },
  // From CN-017: 25 more, seven per goal (four for Contrast). Samples are examples to replace: reviews, prices and facts must be real.
  {
    id: 'CN-017', name: 'Client quote', goal: 'Trust', note: 'real client, with consent',
    slots: [
      { key: 'quote', label: 'What they said', max: 140, value: '[Your client’s words, exactly as they wrote or said them.]', required: true },
      { key: 'name', label: 'Name', max: 30, value: 'Alex Morgan', required: true },
      { key: 'role', label: 'Who they are', max: 40, value: 'Founder, Your Company', required: true },
    ],
    render: ({ b, v }) => <div style={{ ...fill, padding: PAD, justifyContent: 'space-between' }}>
      <div style={{ fontSize: 300, lineHeight: 0.8, fontWeight: 700, color: b.statInk, fontFamily: 'Georgia, serif', height: 170 }}>“</div>
      <div style={{ fontSize: fit(v.quote, 70, 76), lineHeight: 1.22, fontWeight: 600, letterSpacing: '-.015em' }}>{v.quote}</div>
      <div><div style={{ fontSize: 46, fontWeight: 700 }}>{v.name}</div><div style={{ fontSize: 36, color: b.muted, marginTop: 8 }}>{v.role}</div></div>
    </div>,
  },
  {
    id: 'CN-018', name: 'Star review', goal: 'Trust', note: 'real review, with consent',
    slots: [
      { key: 'review', label: 'Review', max: 130, value: '[The review, word for word.]', required: true },
      { key: 'reviewer', label: 'Reviewer', max: 30, value: 'Alex Morgan', required: true },
      { key: 'where', label: 'Where it was left', max: 24, value: 'Online review', required: true },
    ],
    render: ({ b, v }) => <div style={{ ...fill, padding: PAD, justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
      <div style={{ fontSize: 120, letterSpacing: '.06em', color: b.statInk, fontFamily: SYSTEM, lineHeight: 1 }}>★★★★★</div>
      <div style={{ fontSize: fit(v.review, 60, 74), lineHeight: 1.25, fontWeight: 600, marginTop: 56 }}>{v.review}</div>
      <div style={{ fontSize: 44, fontWeight: 700, marginTop: 56 }}>{v.reviewer}</div>
      <div style={{ fontSize: 34, color: b.muted, marginTop: 8 }}>{v.where}</div>
    </div>,
  },
  {
    id: 'CN-019', name: 'Three facts', goal: 'Trust', note: 'true facts only',
    slots: [
      { key: 'title', label: 'Title', max: 40, value: 'Who looks after you', required: true },
      { key: 'oneBig', label: 'First fact, big', max: 6, value: '[year]', required: true },
      { key: 'one', label: 'First fact, words', max: 40, value: 'the year the studio was founded', required: true },
      { key: 'twoBig', label: 'Second fact, big', max: 6, value: '[n]', required: true },
      { key: 'two', label: 'Second fact, words', max: 40, value: 'websites delivered to small firms', required: true },
      { key: 'threeBig', label: 'Third fact, big', max: 6, value: '1', required: true },
      { key: 'three', label: 'Third fact, words', max: 40, value: 'one point of contact, start to finish', required: true },
    ],
    render: ({ b, v }) => <div style={{ ...fill, padding: PAD, justifyContent: 'space-between' }}>
      <div style={{ ...tight, fontSize: fit(v.title, 20, 104) }}>{v.title}</div>
      <div>
        {[[v.oneBig, v.one], [v.twoBig, v.two], [v.threeBig, v.three]].map(([big, words], i) => <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 40, padding: '26px 0', borderTop: `4px solid ${b.bubble}` }}>
          <span style={{ ...tight, flex: 'none', width: 300, fontSize: fit(big, 4, 120), color: b.statInk }}>{big}</span>
          <span style={{ fontSize: fit(words, 24, 50), lineHeight: 1.2 }}>{words}</span>
        </div>)}
      </div>
    </div>,
  },
  {
    id: 'CN-020', name: 'Portrait card', goal: 'Trust', note: 'real photo',
    slots: [
      { key: 'photo', label: 'Photo', max: 0, value: '', image: true },
      { key: 'name', label: 'Name', max: 30, value: 'Laura B.', required: true },
      { key: 'role', label: 'Role', max: 40, value: 'Freelance brand designer', required: true },
      { key: 'line', label: 'Line', max: 70, value: 'I run your project myself, from first sketch to delivery.', required: true },
    ],
    render: ({ b, v, h }) => {
      const initials = v.name.replace(/^(avv|dott|ing|arch)\.?\s+/i, '').split(/\s+/).map(word => word[0] ?? '').join('').slice(0, 2).toUpperCase()
      return <div style={{ ...fill, padding: PAD, gap: 44 }}>
        <div style={{ flex: 'none', height: Math.round(h * 0.5), borderRadius: 36, overflow: 'hidden', background: b.bubble, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {v.photo ? <img src={v.photo} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : <span style={{ fontSize: 200, fontWeight: 700, color: b.statInk }}>{initials}</span>}
        </div>
        <div>
          <div style={{ ...tight, fontSize: fit(v.name, 20, 84) }}>{v.name}</div>
          <div style={{ fontSize: 38, color: b.statInk, fontWeight: 700, marginTop: 10 }}>{v.role}</div>
          <div style={{ fontSize: fit(v.line, 44, 48), lineHeight: 1.25, marginTop: 22 }}>{v.line}</div>
        </div>
      </div>
    },
  },
  {
    id: 'CN-021', name: 'Question asked often', goal: 'Trust',
    slots: [
      { key: 'label', label: 'Small label', max: 24, value: 'FREQUENT QUESTION', required: true },
      { key: 'question', label: 'Question', max: 70, value: 'Can I edit the site myself after launch?', required: true },
      { key: 'answer', label: 'Answer', max: 180, value: 'Yes. You get a simple dashboard and an hour of training. For bigger changes, write to us and get a quote before any work starts.', required: true },
    ],
    render: ({ b, v }) => <div style={{ ...fill, padding: PAD, justifyContent: 'center', gap: 46 }}>
      <span style={{ alignSelf: 'flex-start', fontSize: 34, fontWeight: 700, letterSpacing: '.08em', background: b.accent, color: b.onAccent, padding: '10px 22px' }}>{v.label}</span>
      <div style={{ ...tight, fontSize: fit(v.question, 34, 96) }}>{v.question}</div>
      <div style={{ fontSize: fit(v.answer, 110, 50), lineHeight: 1.35, color: b.muted }}>{v.answer}</div>
    </div>,
  },
  {
    id: 'CN-022', name: 'Handwritten note', goal: 'Trust',
    slots: [
      { key: 'note', label: 'Note', max: 120, value: 'Thanks for trusting us with your project. We’ll write every Friday, even when there’s no news.', required: true },
      { key: 'signature', label: 'Signature', max: 30, value: 'Laura', required: true },
      { key: 'line', label: 'Line under it', max: 50, value: 'The little things get noticed.', required: true },
    ],
    render: ({ v, h }) => <div style={fill}>
      <div style={{ position: 'absolute', left: 100, right: 100, top: 70, height: Math.round(h * 0.6), boxSizing: 'border-box', padding: '64px 70px', background: '#fbf8ef', color: '#23232a', transform: 'rotate(-2deg)', boxShadow: '0 30px 80px rgba(0,0,0,.28)', fontFamily: 'Georgia, serif', fontStyle: 'italic', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <div style={{ fontSize: fit(v.note, 70, 60), lineHeight: 1.35 }}>{v.note}</div>
        <div style={{ alignSelf: 'flex-end', fontSize: 64 }}>{v.signature}</div>
      </div>
      <div style={{ ...tight, position: 'absolute', left: PAD, right: PAD, bottom: PAD, fontSize: fit(v.line, 26, 88) }}>{v.line}</div>
    </div>,
  },
  {
    id: 'CN-023', name: 'The source, word for word', goal: 'Trust', note: 'exact words, source required',
    slots: [
      { key: 'quote', label: 'The exact words', max: 200, value: '[Paste the exact sentence from the source here, word for word.]', required: true },
      { key: 'source', label: 'Source', max: 60, value: 'Source: document, section', required: true },
      { key: 'line', label: 'Line', max: 40, value: 'Quote it. Don’t paraphrase.', required: true },
    ],
    render: ({ b, v }) => <div style={{ ...fill, padding: PAD, justifyContent: 'space-between' }}>
      <div style={{ fontSize: 34, fontWeight: 700, letterSpacing: '.08em', color: b.statInk }}>{v.source.toUpperCase()}</div>
      <div style={{ fontFamily: 'Georgia, serif', fontSize: fit(v.quote, 80, 82), lineHeight: 1.25 }}>“{v.quote}”</div>
      <div style={{ borderLeft: `12px solid ${b.accent}`, paddingLeft: 30, fontSize: fit(v.line, 20, 64), fontWeight: 700 }}>{v.line}</div>
    </div>,
  },
  {
    id: 'CN-024', name: 'Warning tape', goal: 'Attention',
    slots: [
      { key: 'tape', label: 'Tape word', max: 14, value: 'WARNING', required: true },
      { key: 'headline', label: 'Headline', max: 60, value: 'Is your biggest client half your revenue?', required: true },
      { key: 'line', label: 'Line', max: 70, value: 'If they leave, half your business leaves too. Plan for it today.', required: true },
    ],
    render: ({ b, v }) => {
      const tape = (angle: number, top: number) => <div style={{ position: 'absolute', left: -120, right: -120, top, transform: `rotate(${angle}deg)`, background: b.accent, color: b.onAccent, borderTop: '18px dashed #14151a', borderBottom: '18px dashed #14151a', padding: '14px 0', fontSize: 64, fontWeight: 700, letterSpacing: '.12em', whiteSpace: 'nowrap', overflow: 'hidden', textAlign: 'center' }}>{Array(6).fill(v.tape).join('  ·  ')}</div>
      return <div style={fill}>
        {tape(-7, 90)}{tape(5, 270)}
        <div style={{ position: 'absolute', left: PAD, right: PAD, bottom: PAD }}>
          <div style={{ ...tight, fontSize: fit(v.headline, 30, 108) }}>{v.headline}</div>
          <div style={{ fontSize: fit(v.line, 50, 48), lineHeight: 1.25, color: b.muted, marginTop: 26 }}>{v.line}</div>
        </div>
      </div>
    },
  },
  {
    id: 'CN-025', name: 'Fill the blank', goal: 'Attention', note: '___ is the blank',
    slots: [
      { key: 'sentence', label: 'Sentence with ___', max: 70, value: 'A quote without ___ is just a promise.', required: true },
      { key: 'answer', label: 'The answer', max: 70, value: 'The answer: a delivery date. Always add one.', required: true },
    ],
    render: ({ b, v }) => <div style={{ ...fill, padding: PAD, justifyContent: 'center', gap: 70 }}>
      <div style={{ ...tight, fontSize: fit(v.sentence, 34, 116), lineHeight: 1.2 }}>
        {v.sentence.split('___').map((part, i) => <span key={i}>{i > 0 && <span style={{ display: 'inline-block', width: 260, borderBottom: `12px solid ${b.statInk}`, margin: '0 .15em', verticalAlign: 'baseline' }} />}{part}</span>)}
      </div>
      <div style={{ fontSize: fit(v.answer, 40, 50), color: b.muted, lineHeight: 1.25 }}>{v.answer}</div>
    </div>,
  },
  {
    id: 'CN-026', name: 'Poll: A or B', goal: 'Attention',
    slots: [
      { key: 'question', label: 'Question', max: 60, value: 'A client asks for “a quick change”. What do you do?', required: true },
      { key: 'a', label: 'Answer A', max: 30, value: 'Just do it', required: true },
      { key: 'b', label: 'Answer B', max: 30, value: 'Send a quote', required: true },
      { key: 'line', label: 'Line', max: 40, value: 'Answer in the comments.', required: true },
    ],
    render: ({ b, v }) => <div style={{ ...fill, padding: PAD, justifyContent: 'space-between' }}>
      <div style={{ ...tight, fontSize: fit(v.question, 30, 104) }}>{v.question}</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
        {[['A', v.a], ['B', v.b]].map(([letter, text]) => <div key={letter} style={{ display: 'flex', alignItems: 'center', gap: 34, background: b.bubble, borderRadius: 28, padding: '30px 36px' }}>
          <span style={{ flex: 'none', width: 92, height: 92, borderRadius: '50%', background: b.accent, color: b.onAccent, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 52, fontWeight: 700, fontFamily: SYSTEM }}>{letter}</span>
          <span style={{ fontSize: fit(text, 20, 58), fontWeight: 600 }}>{text}</span>
        </div>)}
      </div>
      <div style={{ fontSize: 40, color: b.muted }}>{v.line}</div>
    </div>,
  },
  {
    id: 'CN-027', name: 'Sticky note', goal: 'Attention',
    slots: [
      { key: 'note', label: 'Note', max: 60, value: 'Send the quote by Friday!', required: true },
      { key: 'line', label: 'Line', max: 60, value: 'If sticky notes are your system, let’s talk.', required: true },
    ],
    render: ({ v, h }) => {
      const side = Math.min(640, h - 330)
      return <div style={{ ...fill, padding: PAD, alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ width: side, height: side, flex: 'none', boxSizing: 'border-box', padding: 56, background: '#ffe066', color: '#1d1d1f', transform: 'rotate(3deg)', boxShadow: '0 30px 70px rgba(0,0,0,.3)', display: 'flex', alignItems: 'center', fontFamily: 'Georgia, serif', fontStyle: 'italic', fontSize: fit(v.note, 30, Math.round(side / 7.5)), lineHeight: 1.2 }}>{v.note}</div>
        <div style={{ ...tight, alignSelf: 'stretch', fontSize: fit(v.line, 34, 76) }}>{v.line}</div>
      </div>
    },
  },
  {
    id: 'CN-028', name: 'One giant word', goal: 'Attention',
    slots: [
      { key: 'word', label: 'Word', max: 12, value: 'Unpaid.', required: true },
      { key: 'line', label: 'Line', max: 70, value: 'The word nobody wants on the books. Avoid it by chasing early.', required: true },
    ],
    render: ({ b, v }) => <div style={{ ...fill, padding: PAD, justifyContent: 'space-between' }}>
      <span style={{ fontSize: 36, fontWeight: 700 }}>{b.name}</span>
      <div style={{ ...tight, fontSize: Math.min(300, Math.round(1560 / Math.max(v.word.length, 1))), lineHeight: 0.95, color: b.statInk }}>{v.word}</div>
      <div style={{ fontSize: fit(v.line, 50, 54), lineHeight: 1.25 }}>{v.line}</div>
    </div>,
  },
  {
    id: 'CN-029', name: 'Clause under the highlighter', goal: 'Attention',
    slots: [
      { key: 'heading', label: 'Clause heading', max: 30, value: 'SECTION 7 · CANCELLATION', required: true },
      { key: 'before', label: 'Text before', max: 110, value: 'The client may cancel the subscription by giving written notice.', required: true },
      { key: 'marked', label: 'Highlighted text', max: 90, value: 'Notice must be given 90 days before the yearly renewal.', required: true },
      { key: 'line', label: 'Line', max: 40, value: 'These are the lines that matter.', required: true },
    ],
    render: ({ b, v }) => <div style={fill}>
      <div style={{ position: 'absolute', left: 90, right: 90, top: 70, boxSizing: 'border-box', padding: '60px 64px', background: '#f6f3ea', color: '#24242a', fontFamily: 'Georgia, serif', fontSize: 44, lineHeight: 1.55, transform: 'rotate(-1deg)', boxShadow: '0 30px 80px rgba(0,0,0,.25)' }}>
        <div style={{ fontWeight: 700, marginBottom: 26 }}>{v.heading}</div>
        {v.before} <span style={{ background: b.accent, color: b.onAccent, padding: '0 .12em', boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone' }}>{v.marked}</span>
      </div>
      <div style={{ ...tight, position: 'absolute', left: PAD, right: PAD, bottom: PAD, fontSize: fit(v.line, 24, 84) }}>{v.line}</div>
    </div>,
  },
  {
    id: 'CN-030', name: 'Comment the word', goal: 'Attention', note: 'keyword reply',
    slots: [
      { key: 'lead', label: 'Line on top', max: 60, value: 'Want the first-call checklist?', required: true },
      { key: 'keyword', label: 'Keyword', max: 14, value: 'CHECKLIST', required: true },
      { key: 'line', label: 'Line under it', max: 70, value: 'Comment the word and we’ll send it to you by DM.', required: true },
    ],
    render: ({ b, v }) => <div style={{ ...fill, padding: PAD, justifyContent: 'space-between' }}>
      <div style={{ ...tight, fontSize: fit(v.lead, 30, 92) }}>{v.lead}</div>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 30 }}>
        <span style={{ fontSize: 120, lineHeight: 1, color: b.statInk, fontFamily: SYSTEM }}>↓</span>
        <span style={{ border: `12px solid ${b.accent}`, padding: '26px 46px', fontSize: Math.min(120, Math.round(960 / Math.max(v.keyword.length, 1))), fontWeight: 700, letterSpacing: '.04em', whiteSpace: 'nowrap', maxWidth: '100%', boxSizing: 'border-box' }}>{v.keyword}</span>
      </div>
      <div style={{ fontSize: fit(v.line, 50, 48), lineHeight: 1.25, color: b.muted }}>{v.line}</div>
    </div>,
  },
  {
    id: 'CN-031', name: 'Price card', goal: 'Product', note: 'real price',
    slots: [
      { key: 'name', label: 'What it is', max: 30, value: 'Website audit', required: true },
      { key: 'price', label: 'Price', max: 10, value: '€ —', required: true },
      { key: 'unit', label: 'Next to the price', max: 20, value: '+ VAT', required: true },
      { key: 'one', label: 'Included', max: 34, value: 'A one-hour call with us', required: true },
      { key: 'two', label: 'Included', max: 34, value: 'Review of your site and ads', required: true },
      { key: 'three', label: 'Included', max: 34, value: 'A written 5-point plan', required: true },
      { key: 'button', label: 'Button', max: 24, value: 'Book now', required: true },
    ],
    render: ({ b, v }) => <div style={{ ...fill, padding: 70 }}>
      <div style={{ flex: 1, boxSizing: 'border-box', background: b.bubble, borderRadius: 44, padding: 60, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <div>
          <div style={{ fontSize: fit(v.name, 22, 56), fontWeight: 700 }}>{v.name}</div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 20, marginTop: 14 }}>
            <span style={{ ...tight, fontSize: fit(v.price, 6, 170), color: b.statInk }}>{v.price}</span>
            <span style={{ fontSize: 40, color: b.muted }}>{v.unit}</span>
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          {[v.one, v.two, v.three].map((text, i) => <div key={i} style={{ fontSize: fit(text, 26, 46) }}><span style={{ color: b.statInk, fontWeight: 700, fontFamily: SYSTEM }}>✓ </span>{text}</div>)}
        </div>
        <span style={{ alignSelf: 'stretch', textAlign: 'center', background: b.accent, color: b.onAccent, padding: '26px 0', borderRadius: 20, fontSize: 50, fontWeight: 700 }}>{v.button}</span>
      </div>
    </div>,
  },
  {
    id: 'CN-032', name: 'Four features', goal: 'Product',
    slots: [
      { key: 'headline', label: 'Headline', max: 40, value: 'What’s on your board', required: true },
      { key: 'one', label: 'Feature', max: 26, value: 'Project status', required: true },
      { key: 'two', label: 'Feature', max: 26, value: 'Approved files', required: true },
      { key: 'three', label: 'Feature', max: 26, value: 'Next deliveries', required: true },
      { key: 'four', label: 'Feature', max: 26, value: 'Invoices', required: true },
    ],
    render: ({ b, v }) => <div style={{ ...fill, padding: PAD, gap: 44 }}>
      <div style={{ ...tight, fontSize: fit(v.headline, 22, 96) }}>{v.headline}</div>
      <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1fr 1fr', gridTemplateRows: '1fr 1fr', gap: 26 }}>
        {[v.one, v.two, v.three, v.four].map((text, i) => <div key={i} style={{ background: b.bubble, borderRadius: 30, padding: 40, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <span style={{ fontSize: 40, fontWeight: 700, color: b.statInk }}>0{i + 1}</span>
          <span style={{ ...tight, fontSize: fit(text, 16, 54), fontWeight: 600 }}>{text}</span>
        </div>)}
      </div>
    </div>,
  },
  {
    id: 'CN-033', name: 'Browser window', goal: 'Product', note: 'real screenshot or the page line',
    slots: [
      { key: 'url', label: 'Address', max: 36, value: 'example-studio.com', required: true },
      { key: 'page', label: 'Line on the page', max: 50, value: 'Book a 20-minute call.', required: true },
      { key: 'headline', label: 'Headline', max: 60, value: 'The new site does one thing: gets you calls.', required: true },
      { key: 'screen', label: 'Screenshot', max: 0, value: '', image: true },
    ],
    render: ({ b, v, h }) => <div style={{ ...fill, padding: 70, gap: 50 }}>
      <div style={{ flex: 'none', height: Math.round(h * 0.56), borderRadius: 28, overflow: 'hidden', background: '#ffffff', color: '#14151a', boxShadow: '0 30px 90px rgba(0,0,0,.3)', fontFamily: SYSTEM, display: 'flex', flexDirection: 'column' }}>
        <div style={{ flex: 'none', display: 'flex', alignItems: 'center', gap: 14, padding: '22px 28px', background: '#ecebe6' }}>
          {['#ff5f57', '#febc2e', '#28c840'].map(color => <span key={color} style={{ width: 22, height: 22, borderRadius: '50%', background: color }} />)}
          <span style={{ marginLeft: 20, flex: 1, background: '#ffffff', borderRadius: 999, padding: '8px 26px', fontSize: 30, color: '#55565c', whiteSpace: 'nowrap', overflow: 'hidden' }}>{v.url}</span>
        </div>
        {v.screen ? <img src={v.screen} alt="" style={{ display: 'block', width: '100%', flex: 1, objectFit: 'cover', objectPosition: 'top' }} />
          : <div style={{ flex: 1, padding: '0 60px', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 34 }}>
              <div style={{ fontSize: fit(v.page, 26, 70), fontWeight: 700, letterSpacing: '-.02em', lineHeight: 1.1 }}>{v.page}</div>
              <span style={{ alignSelf: 'flex-start', background: b.accent, color: b.onAccent, padding: '18px 34px', borderRadius: 14, fontSize: 34, fontWeight: 700 }}>Book the call</span>
            </div>}
      </div>
      <div style={{ ...tight, fontSize: fit(v.headline, 34, 84) }}>{v.headline}</div>
    </div>,
  },
  {
    id: 'CN-034', name: 'Phone with the app', goal: 'Product', note: 'real screenshot',
    slots: [
      { key: 'headline', label: 'Headline', max: 50, value: 'Your project, in your pocket.', required: true },
      { key: 'sub', label: 'Line', max: 80, value: 'Status, files and deadlines, up to date.', required: true },
      { key: 'screen', label: 'Screenshot', max: 0, value: '', image: true },
    ],
    render: ({ b, v, h }) => {
      const phoneH = Math.min(860, h - 120), phoneW = Math.round(phoneH * 0.48)
      return <div style={fill}>
        <div style={{ position: 'absolute', left: PAD, top: 0, bottom: 0, width: 1080 - phoneW - PAD - 140, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 30 }}>
          <div style={{ ...tight, fontSize: fit(v.headline, 16, 96) }}>{v.headline}</div>
          <div style={{ fontSize: fit(v.sub, 40, 44), lineHeight: 1.3, color: b.muted }}>{v.sub}</div>
        </div>
        <div style={{ position: 'absolute', right: 70, top: Math.round((h - phoneH) / 2), width: phoneW, height: phoneH, boxSizing: 'border-box', border: '16px solid #121214', borderRadius: 64, overflow: 'hidden', background: '#ffffff', color: '#14151a', boxShadow: '0 30px 90px rgba(0,0,0,.35)', fontFamily: SYSTEM }}>
          {v.screen ? <img src={v.screen} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }} />
            : <div style={{ padding: '70px 28px', fontSize: 26 }}>
                <div style={{ fontWeight: 700, fontSize: 34, marginBottom: 20 }}>Your project</div>
                {SAMPLE_ROWS.map(([what, when]) => <div key={what} style={{ padding: '16px 0', borderTop: '2px solid #e6e4dd' }}><div>{what}</div><div style={{ color: '#77787d', marginTop: 4 }}>{when}</div></div>)}
              </div>}
        </div>
      </div>
    },
  },
  {
    id: 'CN-035', name: 'Inbox', goal: 'Product',
    slots: [
      { key: 'one', label: 'First email', max: 44, value: 'October invoice', required: true },
      { key: 'two', label: 'Highlighted email', max: 44, value: 'Your project: today’s update', required: true },
      { key: 'three', label: 'Third email', max: 44, value: 'Reminder: approve the drafts by Thursday', required: true },
      { key: 'headline', label: 'Headline', max: 60, value: 'One email every Friday. No more “where are we at?”', required: true },
    ],
    render: ({ b, v }) => <div style={{ ...fill, padding: 70, justifyContent: 'space-between' }}>
      <div style={{ background: '#ffffff', color: '#14151a', borderRadius: 34, overflow: 'hidden', fontFamily: SYSTEM, boxShadow: '0 30px 90px rgba(0,0,0,.28)' }}>
        {[v.one, v.two, v.three].map((subject, i) => <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 26, padding: '34px 40px', borderTop: i ? '2px solid #ecebe6' : 'none', borderLeft: `14px solid ${i === 1 ? b.accent : 'transparent'}`, background: i === 1 ? '#fbfaf5' : '#ffffff' }}>
          <span style={{ flex: 'none', width: 64, height: 64, borderRadius: '50%', background: i === 1 ? b.accent : '#e6e4dd', color: b.onAccent, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 30, fontWeight: 700 }}>{i === 1 ? b.name.slice(0, 1) : ''}</span>
          <span style={{ minWidth: 0, fontSize: 40, fontWeight: i === 1 ? 700 : 400, color: i === 1 ? '#14151a' : '#6d6e73', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{subject}</span>
        </div>)}
      </div>
      <div style={{ ...tight, fontSize: fit(v.headline, 36, 88) }}>{v.headline}</div>
    </div>,
  },
  {
    id: 'CN-036', name: 'Voucher', goal: 'Product', note: 'real offer and date',
    slots: [
      { key: 'offer', label: 'Offer', max: 40, value: 'Free first call', required: true },
      { key: 'detail', label: 'Detail', max: 70, value: 'Thirty minutes to find where your site loses clients.', required: true },
      { key: 'code', label: 'Code or word', max: 12, value: 'FIRST', required: true },
      { key: 'until', label: 'Valid until', max: 30, value: 'Valid until [date]', required: true },
    ],
    render: ({ b, v }) => <div style={{ ...fill, padding: 70, justifyContent: 'center', gap: 50 }}>
      <div style={{ position: 'relative', display: 'flex', minHeight: 480, background: b.accent, color: b.onAccent, borderRadius: 30 }}>
        <div style={{ flex: 1, padding: 54, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div style={{ ...tight, fontSize: fit(v.offer, 20, 84) }}>{v.offer}</div>
          <div style={{ fontSize: fit(v.detail, 40, 40), lineHeight: 1.3 }}>{v.detail}</div>
        </div>
        <div style={{ flex: 'none', width: 220, borderLeft: `8px dashed ${b.onAccent}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <span style={{ transform: 'rotate(-90deg)', whiteSpace: 'nowrap', fontSize: Math.min(76, Math.round(700 / Math.max(v.code.length, 1))), fontWeight: 700, letterSpacing: '.1em', fontFamily: SYSTEM }}>{v.code}</span>
        </div>
        {[-36, null].map((top, i) => <span key={i} style={{ position: 'absolute', right: 220 - 32, ...(top === null ? { bottom: -36 } : { top }), width: 72, height: 72, borderRadius: '50%', background: b.bg }} />)}
      </div>
      <div style={{ fontSize: 40, color: b.muted }}>{v.until}</div>
    </div>,
  },
  {
    id: 'CN-037', name: 'Timeline', goal: 'Product',
    slots: [
      { key: 'headline', label: 'Headline', max: 40, value: 'Your site, in four steps', required: true },
      { key: 'd1', label: 'When', max: 12, value: 'Day 1', required: true },
      { key: 't1', label: 'What happens', max: 34, value: 'Kickoff call and materials', required: true },
      { key: 'd2', label: 'When', max: 12, value: 'Week 1', required: true },
      { key: 't2', label: 'What happens', max: 34, value: 'Structure and first drafts', required: true },
      { key: 'd3', label: 'When', max: 12, value: 'Week 3', required: true },
      { key: 't3', label: 'What happens', max: 34, value: 'Build and revisions', required: true },
      { key: 'd4', label: 'When', max: 12, value: 'Month 1', required: true },
      { key: 't4', label: 'What happens', max: 34, value: 'Live, with a month of support', required: true },
    ],
    render: ({ b, v }) => <div style={{ ...fill, padding: PAD, justifyContent: 'space-between' }}>
      <div style={{ ...tight, fontSize: fit(v.headline, 24, 92) }}>{v.headline}</div>
      <div style={{ position: 'relative', paddingLeft: 70 }}>
        <span style={{ position: 'absolute', left: 17, top: 24, bottom: 24, width: 6, background: b.bubble }} />
        {[[v.d1, v.t1], [v.d2, v.t2], [v.d3, v.t3], [v.d4, v.t4]].map(([when, what], i) => <div key={i} style={{ position: 'relative', padding: '20px 0' }}>
          <span style={{ position: 'absolute', left: -70, top: 28, width: 40, height: 40, borderRadius: '50%', background: i === 0 ? b.accent : b.bg, border: `6px solid ${b.accent}`, boxSizing: 'border-box' }} />
          <div style={{ fontSize: 34, fontWeight: 700, color: b.statInk }}>{when}</div>
          <div style={{ fontSize: fit(what, 24, 54), fontWeight: 600, marginTop: 4 }}>{what}</div>
        </div>)}
      </div>
    </div>,
  },
  {
    id: 'CN-038', name: 'Us and the others', goal: 'Contrast', note: 'true claims only',
    slots: [
      { key: 'headline', label: 'Headline', max: 50, value: 'Not every agency works like this.', required: true },
      { key: 'them', label: 'Their column', max: 12, value: 'Usually', required: true },
      { key: 'us', label: 'Your column', max: 12, value: 'With us', required: true },
      { key: 'one', label: 'Row', max: 30, value: 'Written quote', required: true },
      { key: 'two', label: 'Row', max: 30, value: 'Weekly updates', required: true },
      { key: 'three', label: 'Row', max: 30, value: 'Files always online', required: true },
    ],
    render: ({ b, v }) => {
      const cell = { flex: 'none', width: 190, textAlign: 'center', fontFamily: SYSTEM } as const
      return <div style={{ ...fill, padding: PAD, justifyContent: 'space-between' }}>
        <div style={{ ...tight, fontSize: fit(v.headline, 28, 96) }}>{v.headline}</div>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', paddingBottom: 18, fontSize: 34, fontWeight: 700 }}>
            <span style={{ flex: 1 }} /><span style={{ ...cell, color: b.muted }}>{v.them}</span><span style={{ ...cell, color: b.statInk }}>{v.us}</span>
          </div>
          {[v.one, v.two, v.three].map((row, i) => <div key={i} style={{ display: 'flex', alignItems: 'center', padding: '30px 0', borderTop: `4px solid ${b.bubble}` }}>
            <span style={{ flex: 1, fontSize: fit(row, 22, 50), fontWeight: 600 }}>{row}</span>
            <span style={{ ...cell, fontSize: 70, color: b.muted }}>✗</span>
            <span style={{ ...cell, fontSize: 70, color: b.statInk, fontWeight: 700 }}>✓</span>
          </div>)}
        </div>
      </div>
    },
  },
  {
    id: 'CN-039', name: 'From chaos to order', goal: 'Contrast',
    slots: [
      { key: 'headline', label: 'Headline', max: 60, value: 'Where are your company’s files today?', required: true },
      { key: 'from', label: 'Left end', max: 14, value: 'CHAOS', required: true },
      { key: 'to', label: 'Right end', max: 14, value: 'ORDER', required: true },
      { key: 'now', label: 'Marker, now', max: 20, value: 'Today', required: true },
      { key: 'then', label: 'Marker, after', max: 20, value: 'In a month', required: true },
    ],
    render: ({ b, v }) => {
      const marker = (at: string, label: string, on: boolean) => <div style={{ position: 'absolute', left: at, top: -34, transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <span style={{ width: 96, height: 96, borderRadius: '50%', background: on ? b.accent : b.bg, border: `10px solid ${on ? b.accent : b.muted}`, boxSizing: 'border-box' }} />
        <span style={{ marginTop: 20, fontSize: 40, fontWeight: 700, whiteSpace: 'nowrap', color: on ? b.statInk : b.muted }}>{label}</span>
      </div>
      return <div style={{ ...fill, padding: PAD, justifyContent: 'space-between' }}>
        <div style={{ ...tight, fontSize: fit(v.headline, 30, 100) }}>{v.headline}</div>
        <div style={{ paddingBottom: 110 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 38, fontWeight: 700, letterSpacing: '.08em', marginBottom: 60 }}><span style={{ color: b.muted }}>{v.from}</span><span style={{ color: b.statInk }}>{v.to}</span></div>
          <div style={{ position: 'relative', height: 28, borderRadius: 14, background: `linear-gradient(90deg, ${b.bubble}, ${b.accent})` }}>
            {marker('12%', v.now, false)}{marker('88%', v.then, true)}
          </div>
        </div>
      </div>
    },
  },
  {
    id: 'CN-040', name: 'Wrong way, right way', goal: 'Contrast',
    slots: [
      { key: 'wrongLabel', label: 'Wrong label', max: 14, value: 'NOT LIKE THIS', required: true },
      { key: 'wrong', label: 'Wrong way', max: 60, value: 'Starting work without a signed quote.', required: true },
      { key: 'rightLabel', label: 'Right label', max: 14, value: 'LIKE THIS', required: true },
      { key: 'right', label: 'Right way', max: 60, value: 'Putting what, when and how much in writing.', required: true },
    ],
    render: ({ b, v }) => <div style={{ ...fill, padding: PAD, justifyContent: 'center', gap: 70 }}>
      {[[v.wrongLabel, v.wrong, false], [v.rightLabel, v.right, true]].map(([label, text, good], i) => <div key={i} style={{ display: 'flex', gap: 40, alignItems: 'flex-start' }}>
        <span style={{ flex: 'none', width: 130, height: 130, borderRadius: '50%', background: good ? b.accent : b.bubble, color: good ? b.onAccent : b.muted, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 76, fontWeight: 700, fontFamily: SYSTEM }}>{good ? '✓' : '✗'}</span>
        <div style={{ minWidth: 0 }}>
          <div style={{ fontSize: 36, fontWeight: 700, letterSpacing: '.08em', color: good ? b.statInk : b.muted }}>{label}</div>
          <div style={{ ...tight, fontSize: fit(String(text), 30, 70), marginTop: 12, color: good ? b.ink : b.muted }}>{text}</div>
        </div>
      </div>)}
    </div>,
  },
  {
    id: 'CN-041', name: 'Was, now', goal: 'Contrast', note: 'real prices only',
    slots: [
      { key: 'what', label: 'What it is', max: 40, value: 'Company website redesign', required: true },
      { key: 'was', label: 'Price before', max: 10, value: '€ —', required: true },
      { key: 'now', label: 'Price now', max: 10, value: '€ —', required: true },
      { key: 'why', label: 'Why, until when', max: 60, value: 'For bookings made by Friday.', required: true },
    ],
    render: ({ b, v }) => <div style={{ ...fill, padding: PAD, justifyContent: 'space-between' }}>
      <div style={{ fontSize: fit(v.what, 26, 64), fontWeight: 700, lineHeight: 1.15 }}>{v.what}</div>
      <div>
        <div style={{ ...tight, fontSize: fit(v.was, 6, 130), color: b.muted, textDecoration: 'line-through', textDecorationThickness: 12, textDecorationColor: b.statInk }}>{v.was}</div>
        <div style={{ ...tight, fontSize: fit(v.now, 6, 260), color: b.statInk, lineHeight: 0.95 }}>{v.now}</div>
      </div>
      <div style={{ fontSize: fit(v.why, 40, 46), lineHeight: 1.25 }}>{v.why}</div>
    </div>,
  },
  ...MORE_CONCEPTS,
  ...EXTRA_CONCEPTS,
  ...BEST_CONCEPTS,
  ...MORE2_CONCEPTS,
  ...LAST_CONCEPTS,
]

export const defaults =(concept: Concept) => Object.fromEntries(concept.slots.map(slot => [slot.key, slot.value]))
export const GOALS: Goal[] = ['Trust', 'Attention', 'Product', 'Contrast', 'Offer', 'Teach']
