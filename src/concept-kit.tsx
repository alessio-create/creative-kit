import type { CSSProperties } from 'react'
import type { Brand } from './brand'

// What every concept draws with: the stage's frame, its margin, the display type, text that shrinks to fit, and marked words.
export const fill: CSSProperties = { position: 'absolute', inset: 0, boxSizing: 'border-box', display: 'flex', flexDirection: 'column' }
export const PAD = 78
export const tight = { lineHeight: 1.04, letterSpacing: '-.025em', fontWeight: 700 } as const
/** Longer words, smaller type: past `base` characters the size falls with the area the text needs. */
export const fit = (text: string, base: number, max: number) => Math.round(text.length <= base ? max : max * Math.sqrt(base / text.length))
export const SYSTEM = 'Geist, system-ui, sans-serif'

/** "Il tuo sito non è *lento*": the words between stars get the accent. */
export const marked = (text: string, b: Brand) => text.split(/\*(.+?)\*/).map((part, i) => i % 2
  ? <span key={i} style={{ background: b.accent, color: b.onAccent, padding: '0 .16em', boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone' }}>{part}</span>
  : <span key={i}>{part}</span>)

/** The biggest type that lets `text` fill a box `w` × `h` (letters about .6 em wide, some room lost to wrapping), at most `max`. */
export const fillType = (text: string, w: number, h: number, max: number, lineHeight = 1.1) => Math.round(Math.min(max, Math.sqrt(w * h / (Math.max(text.length, 1) * 0.62 * lineHeight))))
