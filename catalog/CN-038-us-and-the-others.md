# Us and the others

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · [Product](goal-product.md) · **Contrast** · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Timeline](CN-037-timeline.md) · [From chaos to order →](CN-039-from-chaos-to-order.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-038.png" alt="Us and the others, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-038-9x16.png" alt="Us and the others, 9:16" width="100%"></td>
</tr></table>

**CN-038** · Contrast · single image · evidence B

Two columns comparing you and the usual alternative across three rows. Use it when your differences are real and checkable.

> **Must be real:** true claims only

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●○○ weak |
| Facebook feed | ●●● strong |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●●○ good |
| Pinterest | ●○○ weak |

Us-vs-them is a core Meta static and helps B2B buyers compare on LinkedIn; a table is cramped in 9:16 and Pinterest users do not save sales pitches.

Sources: [1](https://runneth.com/library/formats/us-vs-them) · [2](https://gp.demandcurve.com/lessons/ad-creative-formats) · [3](https://alexcooper.beehiiv.com/p/7-rules-for-high-converting-static-ads)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Headline * | `headline` | 50 | Not every agency works like this. |
| Their column * | `them` | 12 | Usually |
| Your column * | `us` | 12 | With us |
| Row * | `one` | 30 | Written quote |
| Row * | `two` | 30 | Weekly updates |
| Row * | `three` | 30 | Files always online |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-038",
  "values": {
    "headline": "Not every agency works like this.",
    "them": "Usually",
    "us": "With us",
    "one": "Written quote",
    "two": "Weekly updates",
    "three": "Files always online"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-038', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-038.png' });
```
