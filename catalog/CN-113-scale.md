# Scale

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · [Product](goal-product.md) · **Contrast** · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Video frame](CN-112-video-frame.md) · [Iceberg →](CN-114-iceberg.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-113.png" alt="Scale, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-113-9x16.png" alt="Scale, 9:16" width="100%"></td>
</tr></table>

**CN-113** · Contrast · single image · evidence C

A scale with a light side and a heavier side. Use it to show what outweighs what.

> **Must be real:** the right side weighs more

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●●○ good |
| Facebook feed | ●●○ good |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●●○ good |
| Pinterest | ●○○ weak |

A weighed choice suits LinkedIn’s decision makers; Pinterest users want concrete ideas, not metaphors.

Evidence C: reasoned from the channel rules. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Light side * | `left` | 30 | Looking busy |
| Heavy side * | `right` | 30 | Getting results |
| Line under * | `line` | 40 | They don’t weigh the same. |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-113",
  "values": {
    "left": "Looking busy",
    "right": "Getting results",
    "line": "They don’t weigh the same."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-113', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-113.png' });
```
