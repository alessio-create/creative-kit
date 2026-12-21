import type { FontId } from './fonts'

/** Everything a concept needs to draw itself in a client's brand. */
export interface Brand { id: string; name: string; bg: string; ink: string; accent: string; font: FontId; onAccent: string; statInk: string; muted: string; bubble: string }

const rgb = (hex: string) => [1, 3, 5].map(at => parseInt(hex.slice(at, at + 2), 16))
const luminance = (hex: string) => {
  const [r, g, b] = rgb(hex).map(c => { const v = c / 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4 })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
export const contrast = (a: string, b: string) => { const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x); return (hi + 0.05) / (lo + 0.05) }
const mix = (a: string, b: string, amount: number) => {
  const [from, to] = [rgb(a), rgb(b)]
  return `#${from.map((c, i) => Math.round(c * amount + to[i] * (1 - amount)).toString(16).padStart(2, '0')).join('')}`
}

/** The working colours follow from three: text on the accent is whichever of black or white reads, and the accent only carries big numbers where it shows on the background. */
export function makeBrand(id: string, name: string, bg: string, ink: string, accent: string, font: FontId): Brand {
  const onAccent = contrast('#14151a', accent) >= contrast('#ffffff', accent) ? '#14151a' : '#ffffff'
  return { id, name, bg, ink, accent, font, onAccent, statInk: contrast(accent, bg) >= 3 ? accent : ink, muted: mix(ink, bg, 0.72), bubble: mix(ink, bg, 0.14) }
}

export const BUILT_IN: Brand[] = [
  makeBrand('dark', 'Dark', '#121212', '#ffffff', '#edf25f', 'space-grotesk'),
  makeBrand('light', 'Light', '#f8f7f4', '#14151a', '#edf25f', 'space-grotesk'),
  // Styles to start a client from, before their own brand kit exists.
  makeBrand('style-editorial', 'Editorial', '#f4efe4', '#14233c', '#c8a165', 'fraunces'),
  makeBrand('style-midnight', 'Midnight', '#0f1b2d', '#f4efe4', '#c8a165', 'lora'),
  makeBrand('style-paper', 'Paper', '#ffffff', '#111111', '#ff5a1f', 'inter'),
  makeBrand('style-forest', 'Forest', '#16261d', '#f1ede2', '#a6e3a1', 'newsreader'),
  makeBrand('style-bordeaux', 'Bordeaux', '#3a1220', '#f6ead9', '#e8b04a', 'playfair-display'),
  makeBrand('style-terminal', 'Terminal', '#0e0e12', '#f3ecd9', '#ff5a1f', 'jetbrains-mono'),
]

