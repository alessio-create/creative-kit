// The library's one entry: what agents read (the catalog, the brands) and the HTML page of a filled concept.
// Rendering to PNG happens in scripts/render.mjs (headless Edge), so this file stays pure.
import { renderToStaticMarkup } from 'react-dom/server'
import { BUILT_IN, contrast, makeBrand, type Brand } from './brand'
import { CONCEPTS, GOALS, defaults, type Concept } from './concepts'
import { SLIDE_LAYOUTS } from './slides'
import { META, CHANNELS, CHANNEL_NAMES } from './meta'
import { FONT_FAMILY, FONT_IDS, fontStack, type FontId } from './fonts'

export { META, CHANNELS, CHANNEL_NAMES }
export { GOALS, FONT_IDS, BUILT_IN as BRANDS, makeBrand }
export type Format = '1:1' | '4:5' | '9:16'
/** Real pixels, 1080 wide. In 9:16 everything sits between y 270 and y 1250, clear of the Stories and Reels interface. */
export const STAGE: Record<Format, { h: number; top: number; area: number }> = { '1:1': { h: 1080, top: 0, area: 1080 }, '4:5': { h: 1350, top: 0, area: 1350 }, '9:16': { h: 1920, top: 270, area: 980 } }
export const WIDTH = 1080

/** Concepts for a single image, then the carousel slide layouts (CS-…), which also work as any slide of a carousel. */
export const ALL: Concept[] = [...CONCEPTS, ...SLIDE_LAYOUTS]
export const find = (id: string) => ALL.find(c => c.id.toLowerCase() === id.trim().toLowerCase())
/** A concept as data, with its description and expected channel fit (src/meta.ts), without its drawing function. */
export const describe = (c: Concept) => ({ id: c.id, name: c.name, goal: c.goal, kind: c.id.startsWith('CS-') ? 'carousel slide' : 'single image', note: c.note ?? '', ...META[c.id], slots: c.slots.map(({ key, label, max, value, required, image }) => ({ key, label, max, example: value, ...(required ? { required: true } : {}), ...(image ? { image: true } : {}) })) })
export { defaults }

export interface BrandInput { bg: string; ink: string; accent: string; font?: string; name?: string }
const HEX = /^#[0-9a-f]{6}$/i
/** A built-in brand by id or name, or a client's own from three colours and a font. Throws with what to fix. */
export function brandOf(input: string | BrandInput | undefined): Brand {
  if (input === undefined || input === '') return BUILT_IN[0]
  if (typeof input === 'string') {
    const b = BUILT_IN.find(x => x.id === input || x.name.toLowerCase() === input.toLowerCase())
    if (!b) throw new Error(`Unknown brand "${input}". Use one of: ${BUILT_IN.map(x => x.name).join(', ')}, or pass {bg, ink, accent, font}.`)
    return b
  }
  for (const k of ['bg', 'ink', 'accent'] as const) if (!HEX.test(input[k] ?? '')) throw new Error(`brand.${k} must be a colour like #1a2b3c`)
  const font = (input.font ?? 'inter') as FontId
  if (!FONT_IDS.includes(font)) throw new Error(`brand.font "${input.font}" is not available. Fonts: ${FONT_IDS.join(', ')}`)
  const ratio = contrast(input.ink, input.bg)
  // WCAG 2.1 AA for body text: text the reader cannot read is refused, not drawn.
  if (ratio < 4.5) throw new Error(`brand.ink on brand.bg has contrast ${ratio.toFixed(2)}:1, under the 4.5:1 that text needs (WCAG AA). Darken or lighten one of them.`)
  return makeBrand('custom', input.name ?? 'Brand', input.bg, input.ink, input.accent, font)
}

/** Checks the words against the concept's slots: unknown keys, missing required words, text over its limit. Empty = fine. */
export function problems(c: Concept, values: Record<string, string>): string[] {
  const keys = new Set(c.slots.map(s => s.key)), out: string[] = []
  for (const k of Object.keys(values)) if (!keys.has(k)) out.push(`"${k}" is not a slot of ${c.id} (slots: ${[...keys].join(', ')})`)
  for (const s of c.slots) {
    const v = values[s.key] ?? ''
    if (s.required && !v.trim()) out.push(`${s.key} (${s.label}) is required`)
    if (!s.image && s.max && v.length > s.max) out.push(`${s.key} is ${v.length} characters, the most is ${s.max}`)
  }
  return out
}

const FILE_FAMILY: Record<string, string> = { ...FONT_FAMILY, geist: 'Geist' }
/** @font-face rules for the font files in `dir` (names like lora-latin-700-normal.woff2). */
export function fontFaces(files: string[], dir: string) {
  return files.map(f => /^(.+)-latin-(\d00)-(normal|italic)\.woff2$/.exec(f)).filter(Boolean).map(m => {
    const [file, id, weight, style] = m as RegExpExecArray
    const family = FILE_FAMILY[id]
    return family ? `@font-face{font-family:"${family}";font-weight:${weight};font-style:${style};src:url("${dir}/${file}") format("woff2")}` : ''
  }).join('\n')
}

type Args = { id: string; values?: Record<string, string>; brand?: string | BrandInput; format?: Format; page?: number; pages?: number; point?: number }

/** One creative's markup at its real size (1080 wide), for a page that already loads the fonts. Only the words given are drawn. */
export function stage({ id, values = {}, brand, format = '1:1', page, pages, point }: Args) {
  const c = find(id)
  if (!c) throw new Error(`No concept ${id}. list_concepts gives the ids.`)
  if (!STAGE[format]) throw new Error(`format must be one of ${Object.keys(STAGE).join(', ')}`)
  const b = brandOf(brand)
  const { h, top, area } = STAGE[format]
  return { bg: b.bg, markup: renderToStaticMarkup(<div style={{ position: 'relative', width: WIDTH, height: h, overflow: 'hidden', background: b.bg, color: b.ink, fontFamily: fontStack(b.font) }}>
    <div style={{ position: 'absolute', left: 0, top, width: WIDTH, height: area }}>{c.render({ b, v: values, h: area, page, pages, point })}</div>
  </div>) }
}

/** The full HTML page of one creative, for the PNG renderer. Pass defaults(c) as values for the example. */
export function html({ fonts = '', ...args }: Args & { fonts?: string }) {
  const { bg, markup } = stage(args)
  return `<!doctype html><html><head><meta charset="utf-8"><style>${fonts}\nhtml,body{margin:0;padding:0;background:${bg}}*{-webkit-font-smoothing:antialiased}</style></head><body>${markup}</body></html>`
}
