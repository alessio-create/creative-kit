# Early price

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · **Offer** · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Bundle](CN-079-bundle.md) · [Places left →](CN-081-places-left.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-080.png" alt="Early price, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-080-9x16.png" alt="Early price, 9:16" width="100%"></td>
</tr></table>

**CN-080** · Offer · single image · evidence A

An early price until a date, then the full price. Use it for a real early-bird offer on a course or an event.

> **Must be real:** real prices and a real date

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●●● strong |
| Facebook feed | ●●● strong |
| LinkedIn | ●●○ good |
| TikTok photo posts | ●○○ weak |
| Pinterest | ●○○ weak |

Price anchors over-capture spend in Motion’s 2026 Meta data and the date suits Stories urgency; Pins outlive the deadline.

Sources: [1](https://runneth.com/library/research/creative-benchmarks-2026/top-hook-tactics) · [2](https://runneth.com/library/hooks/tactics/price-anchor)

Evidence A: data on this format from a platform or a large benchmark. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Label * | `label` | 26 | Launch price |
| Until * | `until` | 22 | Until [date] |
| Early price * | `early` | 10 | € — |
| After * | `after` | 14 | After |
| Full price * | `full` | 10 | € — |
| Line | `line` | 60 | Same programme, same support. |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-080",
  "values": {
    "label": "Launch price",
    "until": "Until [date]",
    "early": "€ —",
    "after": "After",
    "full": "€ —",
    "line": "Same programme, same support."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-080', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-080.png' });
```
