# Reasons why, with the product

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · **Product** · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Price per day](CN-123-price-per-day.md) · [Checkerboard →](CN-125-checkerboard.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-124.png" alt="Reasons why, with the product, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-124-9x16.png" alt="Reasons why, with the product, 9:16" width="100%"></td>
</tr></table>

**CN-124** · Product · single image · evidence B

A product photo with up to five reasons and a button. Use it as a mini landing page for one product.

> **Must be real:** every reason true and checkable

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●○○ weak |
| Facebook feed | ●●● strong |
| LinkedIn | ●●○ good |
| TikTok photo posts | ●●○ good |
| Pinterest | ●●● strong |

Reasons-why lists are a core Meta static and Pinterest users research purchases; five reasons are too much for a Story.

Sources: [1](https://www.foreplay.co/adlibrary/formats) · [2](https://taylorsicard.com/blog/dtc-ad-formats-2026) · [3](https://runneth.com/blog/static-ads-creative-strategy)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Headline * | `headline` | 50 | Reasons people switch to our planner |
| Product photo | `photo` | picture | – |
| Reason 1 * | `r1` | 36 | Lies flat on any desk |
| Reason 2 * | `r2` | 36 | Paper that takes ink |
| Reason 3 * | `r3` | 36 | Undated, start any week |
| Reason 4 | `r4` | 36 | Fits in a laptop bag |
| Reason 5 | `r5` | 36 | Refills sold separately |
| Button | `cta` | 22 | Order yours |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-124",
  "values": {
    "headline": "Reasons people switch to our planner",
    "r1": "Lies flat on any desk",
    "r2": "Paper that takes ink",
    "r3": "Undated, start any week",
    "r4": "Fits in a laptop bag",
    "r5": "Refills sold separately",
    "cta": "Order yours"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-124', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-124.png' });
```
