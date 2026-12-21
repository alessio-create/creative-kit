# Whiteboard

[Catalog](README.md) · [Trust](goal-trust.md) · **Attention** · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Receipt](CN-047-receipt.md) · [Road sign →](CN-049-road-sign.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-048.png" alt="Whiteboard, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-048-9x16.png" alt="Whiteboard, 9:16" width="100%"></td>
</tr></table>

**CN-048** · Attention · single image · evidence B

A sentence on a whiteboard with words underlined. Use it for a teaching moment or a rule from a workshop.

> **Must be real:** star to underline

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●●○ good |
| Facebook feed | ●●○ good |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●○○ weak |
| Pinterest | ●●○ good |

A whiteboard says workshop, which suits LinkedIn’s learning-at-work audience; on TikTok a static whiteboard feels like a lecture.

Sources: [1](https://runneth.com/library/formats/whiteboard)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Sentence, *underlined words* * | `sentence` | 70 | Whoever replies *first*, wins. |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-048",
  "values": {
    "sentence": "Whoever replies *first*, wins."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-048', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-048.png' });
```
