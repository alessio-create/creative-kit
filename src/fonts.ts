// The fonts a brand can use, and their CSS family. Each ships as latin woff2 files in fonts/ (Excalifont is not shipped: it falls back to a hand font).
export const FONT_IDS = ['excalifont', 'shantell-sans', 'kalam', 'permanent-marker', 'patrick-hand', 'inter', 'fraunces', 'ibm-plex-sans',
  'bricolage-grotesque', 'manrope', 'jetbrains-mono', 'archivo', 'playfair-display', 'lora', 'roboto', 'open-sans', 'lato', 'montserrat',
  'poppins', 'raleway', 'oswald', 'dm-sans', 'merriweather', 'unbounded', 'rubik', 'league-spartan', 'outfit', 'marcellus', 'bodoni-moda',
  'inter-tight', 'newsreader', 'hanken-grotesk', 'instrument-serif', 'plus-jakarta-sans', 'space-grotesk'] as const
export type FontId = (typeof FONT_IDS)[number]
export const FONT_FAMILY: Record<FontId, string> = {
  excalifont: 'Excalifont', 'shantell-sans': 'Shantell Sans', kalam: 'Kalam', 'permanent-marker': 'Permanent Marker', 'patrick-hand': 'Patrick Hand',
  inter: 'Inter', fraunces: 'Fraunces', 'ibm-plex-sans': 'IBM Plex Sans', 'bricolage-grotesque': 'Bricolage Grotesque', manrope: 'Manrope',
  'jetbrains-mono': 'JetBrains Mono', archivo: 'Archivo', 'playfair-display': 'Playfair Display', lora: 'Lora', roboto: 'Roboto',
  'open-sans': 'Open Sans', lato: 'Lato', montserrat: 'Montserrat', poppins: 'Poppins', raleway: 'Raleway', oswald: 'Oswald', 'dm-sans': 'DM Sans',
  merriweather: 'Merriweather', unbounded: 'Unbounded', rubik: 'Rubik', 'league-spartan': 'League Spartan', outfit: 'Outfit', marcellus: 'Marcellus',
  'bodoni-moda': 'Bodoni Moda', 'inter-tight': 'Inter Tight', newsreader: 'Newsreader', 'hanken-grotesk': 'Hanken Grotesk',
  'instrument-serif': 'Instrument Serif', 'plus-jakarta-sans': 'Plus Jakarta Sans', 'space-grotesk': 'Space Grotesk',
}
const SERIF = new Set<FontId>(['fraunces', 'playfair-display', 'lora', 'merriweather', 'marcellus', 'bodoni-moda', 'newsreader', 'instrument-serif'])
const MONO = new Set<FontId>(['jetbrains-mono'])
const HAND = new Set<FontId>(['excalifont', 'shantell-sans', 'kalam', 'permanent-marker', 'patrick-hand'])
/** The CSS font-family value for a font, with a fallback that suits its kind while the file loads. */
export const fontStack = (id: FontId): string =>
  `"${FONT_FAMILY[id]}", ${HAND.has(id) ? "'Segoe Print', 'Comic Sans MS', cursive" : MONO.has(id) ? 'ui-monospace, monospace' : SERIF.has(id) ? 'Georgia, serif' : 'system-ui, sans-serif'}`
