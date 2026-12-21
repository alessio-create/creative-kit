# Offer banner on the product

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · **Offer** · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← More, less](CN-117-more-less.md) · [Product photo + headline →](CN-119-product-photo-headline.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-118.png" alt="Offer banner on the product, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-118-9x16.png" alt="Offer banner on the product, 9:16" width="100%"></td>
</tr></table>

**CN-118** · Offer · single image · evidence A

A product photo with a big offer band, a headline, a button and terms. Use it for a real discount on a physical or packaged product.

> **Must be real:** real offer, end date and terms

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●● strong |
| Stories and Reels (9:16) | ●●● strong |
| Facebook feed | ●●● strong |
| LinkedIn | ●○○ weak |
| TikTok photo posts | ●●○ good |
| Pinterest | ●●○ good |

Offer-first banners had the top hit rate in Motion’s 2026 Meta benchmark; LinkedIn’s work feed is a poor place for consumer discounts.

Sources: [1](https://runneth.com/library/research/creative-benchmarks-2026/top-visual-formats) · [2](https://runneth.com/library/formats/offer-first-banner)

Evidence A: data on this format from a platform or a large benchmark. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Product photo | `photo` | picture | – |
| The offer, big * | `offer` | 14 | [X]% off |
| On what * | `qualifier` | 32 | your first order |
| Headline | `headline` | 40 | The desk lamp that dims itself |
| Button | `cta` | 20 | Shop now |
| Terms * | `terms` | 70 | Ends [date]. Full terms on our site. |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-118",
  "values": {
    "offer": "[X]% off",
    "qualifier": "your first order",
    "headline": "The desk lamp that dims itself",
    "cta": "Shop now",
    "terms": "Ends [date]. Full terms on our site."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-118', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-118.png' });
```
