# Annotated screenshot

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · **Product** · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Order summary](CN-130-order-summary.md) · [Search suggestions →](CN-132-search-suggestions.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-131.png" alt="Annotated screenshot, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-131-9x16.png" alt="Annotated screenshot, 9:16" width="100%"></td>
</tr></table>

**CN-131** · Product · single image · evidence B

A real screenshot with a hand-drawn circle and a scribbled note. Use it to point at the one thing that matters on a screen.

> **Must be real:** your real screenshot, client data blurred

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●● strong |
| Stories and Reels (9:16) | ●●○ good |
| Facebook feed | ●●○ good |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●●● strong |
| Pinterest | ●○○ weak |

Lo-fi markup reads as native on Instagram and TikTok and teaches software on LinkedIn; Pinterest prefers polished images.

Sources: [1](https://marketingexamples.com/ads/ugly) · [2](https://alexcooper.beehiiv.com/p/7-rules-for-high-converting-static-ads) · [3](https://runneth.com/library/formats/graphic-overlay)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Headline * | `headline` | 44 | The button our clients use most |
| Screenshot | `screen` | picture | – |
| Scribbled note * | `note` | 40 | one tap and the invoice is sent |
| Circle position across (0-100) * | `x` | 3 | 72 |
| Circle position down (0-100) * | `y` | 3 | 40 |
| Circle size S, M or L | `size` | 1 | M |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-131",
  "values": {
    "headline": "The button our clients use most",
    "note": "one tap and the invoice is sent",
    "x": "72",
    "y": "40",
    "size": "M"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-131', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-131.png' });
```
