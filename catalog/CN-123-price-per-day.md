# Price per day

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · **Offer** · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Photo before / after](CN-122-photo-before-after.md) · [Reasons why, with the product →](CN-124-reasons-why-with-the-product.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-123.png" alt="Price per day, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-123-9x16.png" alt="Price per day, 9:16" width="100%"></td>
</tr></table>

**CN-123** · Offer · single image · evidence A

A price divided into a daily amount next to an everyday comparison. Use it when the full price feels big but the daily cost is small.

> **Must be real:** your real price, billed as shown

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●●○ good |
| Facebook feed | ●●● strong |
| LinkedIn | ●●○ good |
| TikTok photo posts | ●○○ weak |
| Pinterest | ●○○ weak |

Price anchoring is a top hook tactic in Motion’s 2026 Meta data; TikTok and Pinterest audiences rarely respond to price arithmetic.

Sources: [1](https://runneth.com/library/research/creative-benchmarks-2026/top-hook-tactics) · [2](https://runneth.com/library/hooks/tactics/price-anchor)

Evidence A: data on this format from a platform or a large benchmark. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Label | `label` | 30 | WHAT IT REALLY COSTS |
| Full price (number) * | `price` | 10 | [price] |
| Currency * | `currency` | 3 | € |
| Billing period (year or month) * | `period` | 5 | year |
| Everyday comparison | `compare` | 50 | Less than a coffee on the way to work |
| What it includes | `included` | 60 | Every feature, unlimited projects |
| Button | `cta` | 22 | Start today |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-123",
  "values": {
    "label": "WHAT IT REALLY COSTS",
    "price": "[price]",
    "currency": "€",
    "period": "year",
    "compare": "Less than a coffee on the way to work",
    "included": "Every feature, unlimited projects",
    "cta": "Start today"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-123', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-123.png' });
```
