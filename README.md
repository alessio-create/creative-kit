# creative-kit

[![12 of the 200 creatives](docs/media/hero.jpg)](catalog/README.md)

**200 static creatives for social posts and ads, as code.** Pick a proven layout, give it your words and your brand
colours, get a PNG at 1:1, 4:5 or 9:16. Every creative says which channels it suits and why. Built for AI agents
(an MCP server) and for scripts.

**→ [Browse the catalog](catalog/README.md)**: all 200 by goal, by the channel they suit, or as carousel slides. Each
one has its own page with both formats, the channels it suits and why, the words it needs and how to render it.

## What you get

- **180 single-image concepts** (CN-001 to CN-180) and **20 carousel slide layouts** (CS-001 to CS-020), each with
  a goal: Trust, Attention, Product, Contrast, Offer or Teach.
- **79 of them come from research** on which static formats perform (offer-first banner, product photo + headline,
  feature callouts, collage, price per day, carousel slides, line chart, funnel, case study result, three plans...). Sources in
  [docs/best-practices.md](docs/best-practices.md).
- **Each one says where it is likely to work**: a short description and an expected fit (strong, good, weak) on
  Instagram feed, Stories and Reels, Facebook, LinkedIn, TikTok photo posts and Pinterest, with the reason and how strong
  the evidence is. These are expectations from sourced channel rules, not measurements: see
  [docs/channels.md](docs/channels.md), and test.
- **Every concept knows its rules**: text slots with a character limit, which ones are required, which take a picture,
  and what must be real (a source for a number, consent for a review, a real price).
- **It refuses bad input** instead of drawing it: unknown slots, empty required slots, text over its limit, a brand
  whose text you could not read (under 4.5:1 contrast).
- **9:16 stays in the safe zone**: everything readable sits between y 270 and y 1250 of 1920, clear of the Stories and
  Reels interface.
- **8 built-in looks** (Dark, Light, Editorial, Midnight, Paper, Forest, Bordeaux, Terminal) or your own three colours
  and one of 35 fonts, shipped with the kit.

## Install

Needs Node 20+ and Chrome, Edge or Chromium (or run `npx playwright install chromium`).

```bash
git clone https://github.com/alessio-create/creative-kit
cd creative-kit
npm install
npm run check      # talks to the MCP server like an agent would; must print ok
```

## Use it from Claude Code (or any MCP client)

```bash
claude mcp add creatives -s user -- node /path/to/creative-kit/scripts/mcp.mjs
```

| Tool | What it does |
|---|---|
| `list_concepts` | Every concept: id, name, goal, description, expected fit per channel, what must be real, example image. Filter by goal, by `strong_on` a channel, or by words. |
| `get_concept` | One concept's slots and rules, with its example image as a visual reference. |
| `list_brands` | The 8 built-in looks and the fonts a custom brand can use. |
| `render_creative` | Your words + a brand + a format → PNG. Shows the image back so the agent can check it. |

Then ask, for example: *"Make three 4:5 Offer creatives for my bakery's opening week, colours #fff7ed, #1c1917,
#ea580c, font fraunces."*

## Use it from code

```js
import { render, close, lib } from './scripts/render.mjs';

const c = lib.find('CN-001');                 // Giant stat + source
console.log(lib.describe(c).slots);           // what it needs
await render({
  id: 'CN-001',
  values: { stat: '38%', claim: 'of our orders now come from repeat customers.', source: 'Our shop data, 2026' },
  brand: { bg: '#ffffff', ink: '#111111', accent: '#ff5a1f', font: 'inter' },   // or 'Midnight'
  format: '4:5',
  out: 'out/stat.png',
});
await close();
```

Only the words you pass are drawn: the example words never end up in a real creative.

## Add your own concept

A concept is a React function that draws on a 1080-wide box `h` tall (1080, 1350, or 980 inside the 9:16 safe band),
plus its slots. Copy one from `src/concepts-best.tsx`, add it to an array in `src/`, then:

```bash
npm run build      # src → dist/lib.mjs
npm run examples   # redraws examples/ and the sheet (about 7 minutes)
npm run check
npm run catalog    # rewrites catalog/ from the library (examples runs it too)
```

Give a new concept its description and channel fit in `src/meta-data.ts`, following the rules in
[docs/channels.md](docs/channels.md): `npm run check` refuses a concept without them.

## Rules for what you put on them

Read [docs/best-practices.md](docs/best-practices.md): one message per creative, the headline is the hook, short text,
readable contrast, safe zones, the right shape per placement, small branding, a clear next step, test many. And
everything on a creative must be true: real reviews used with consent, real prices (in the EU a "was" price is the
lowest of the last 30 days), verifiable comparisons, no copies of other companies' interfaces or logos.

## Licence

MIT for the code. The fonts in `fonts/` keep their own open licences: see [fonts/LICENSE.md](fonts/LICENSE.md).
