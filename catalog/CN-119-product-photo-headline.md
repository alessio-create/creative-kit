# Product photo + headline

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · **Product** · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Offer banner on the product](CN-118-offer-banner-on-the-product.md) · [Feature callouts →](CN-120-feature-callouts.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-119.png" alt="Product photo + headline, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-119-9x16.png" alt="Product photo + headline, 9:16" width="100%"></td>
</tr></table>

**CN-119** · Product · single image · evidence A

A real product photo with a benefit headline beside it. Use it as the default product ad when the product sells itself.

> **Must be real:** a photo of the real product

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●● strong |
| Stories and Reels (9:16) | ●●○ good |
| Facebook feed | ●●● strong |
| LinkedIn | ●○○ weak |
| TikTok photo posts | ●●○ good |
| Pinterest | ●●● strong |

Product image with text ranked second in Motion’s 2026 asset data, and Pinterest favours products shown well; LinkedIn rarely sells consumer goods.

Sources: [1](https://runneth.com/library/research/creative-benchmarks-2026/top-asset-types) · [2](https://taylorsicard.com/blog/dtc-ad-formats-2026)

Evidence A: data on this format from a platform or a large benchmark. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Product photo | `photo` | picture | – |
| Small line on top | `eyebrow` | 24 | NEW IN THE KITCHEN |
| Headline, *marked words* * | `headline` | 50 | Coffee that stays hot *to the last sip* |
| Line under | `sub` | 70 | Double wall, one hand, no spills. |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-119",
  "values": {
    "eyebrow": "NEW IN THE KITCHEN",
    "headline": "Coffee that stays hot *to the last sip*",
    "sub": "Double wall, one hand, no spills."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-119', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-119.png' });
```
