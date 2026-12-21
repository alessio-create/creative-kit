# Seamless edge

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · **Carousel slides**

[← Question, answer next](CS-010-question-answer-next.md) · [Photo with caption strip →](CS-012-photo-with-caption-strip.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CS-011.png" alt="Seamless edge, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CS-011-9x16.png" alt="Seamless edge, 9:16" width="100%"></td>
</tr></table>

**CS-011** · Attention · carousel slide · evidence C

A slide whose accent band runs off the edge into the next one. Use pairs of these so swiping feels like one long canvas.

> **Must be real:** side "auto" pairs by page: odd pages run out, even pages come in (put the pair on pages 1-2, 3-4…); an out on the last page turns in. The band is one shape on a strip two slides wide and the words are centred on the cut, half on each slide

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●● strong |
| Stories and Reels (9:16) | ●○○ weak |
| Facebook feed | ●●○ good |
| LinkedIn | ●●○ good |
| TikTok photo posts | ●●○ good |
| Pinterest | ●○○ weak |

The seamless effect only works where slides sit side by side, as in Instagram carousels; Stories and Pins show one frame, which breaks the band.

Evidence C: reasoned from the channel rules. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Title * | `title` | 60 | Most quotes stall at the same place |
| Text | `text` | 120 | And it isn’t where you think. |
| Edge: out, in, through or auto * | `side` | 7 | out |
| Words across the cut | `bridgeText` | 14 | Keep going |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CS-011",
  "values": {
    "title": "Most quotes stall at the same place",
    "text": "And it isn’t where you think.",
    "side": "out",
    "bridgeText": "Keep going"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CS-011', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CS-011.png' });
```
