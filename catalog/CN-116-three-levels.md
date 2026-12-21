# Three levels

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · [Product](goal-product.md) · **Contrast** · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Says, means](CN-115-says-means.md) · [More, less →](CN-117-more-less.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-116.png" alt="Three levels, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-116-9x16.png" alt="Three levels, 9:16" width="100%"></td>
</tr></table>

**CN-116** · Contrast · single image · evidence C

Three levels from beginner to expert. Use it to show stages of skill or maturity.


## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●● strong |
| Stories and Reels (9:16) | ●●○ good |
| Facebook feed | ●●○ good |
| LinkedIn | ●●○ good |
| TikTok photo posts | ●●○ good |
| Pinterest | ●●○ good |

Maturity levels let readers place themselves, which drives saves on Instagram and comments on LinkedIn; good elsewhere.

Evidence C: reasoned from the channel rules. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Title * | `title` | 60 | Three ways to answer “it’s too expensive” |
| Level 1 * | `l1` | 40 | Lower the price |
| Level 2 * | `l2` | 40 | Explain the price |
| Level 3 * | `l3` | 40 | Offer a choice of two options |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-116",
  "values": {
    "title": "Three ways to answer “it’s too expensive”",
    "l1": "Lower the price",
    "l2": "Explain the price",
    "l3": "Offer a choice of two options"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-116', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-116.png' });
```
