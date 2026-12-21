# Feature callouts

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · **Product** · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Product photo + headline](CN-119-product-photo-headline.md) · [Collage →](CN-121-collage.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-120.png" alt="Feature callouts, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-120-9x16.png" alt="Feature callouts, 9:16" width="100%"></td>
</tr></table>

**CN-120** · Product · single image · evidence B

A product photo with lines pointing to four features and their details. Use it to show what each part of a product does.

> **Must be real:** real features, lines on the right parts

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●● strong |
| Stories and Reels (9:16) | ●●○ good |
| Facebook feed | ●●● strong |
| LinkedIn | ●○○ weak |
| TikTok photo posts | ●●○ good |
| Pinterest | ●●● strong |

Callouts teach the product without a paragraph, which suits Meta ads and Pinterest product research; LinkedIn rarely sells physical products.

Sources: [1](https://runneth.com/library/formats/feature-benefit-pointout) · [2](https://gp.demandcurve.com/lessons/ad-creative-formats) · [3](https://www.foreplay.co/adlibrary/formats)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Headline * | `headline` | 40 | Built for the daily commute |
| Product photo | `photo` | picture | – |
| Feature 1 * | `f1` | 22 | Laptop sleeve |
| Detail 1 | `d1` | 34 | Padded, fits most 16-inch laptops |
| Feature 2 * | `f2` | 22 | Hidden pocket |
| Detail 2 | `d2` | 34 | Keys and cards stay out of sight |
| Feature 3 | `f3` | 22 | Water-resistant base |
| Detail 3 | `d3` | 34 | Set it down on wet ground |
| Feature 4 | `f4` | 22 | Padded straps |
| Detail 4 | `d4` | 34 | Spread the weight |
| Point 1 (x,y in %) | `a1` | 7 | 30,28 |
| Point 2 (x,y in %) | `a2` | 7 | 70,22 |
| Point 3 (x,y in %) | `a3` | 7 | 50,90 |
| Point 4 (x,y in %) | `a4` | 7 | 76,62 |
| Line under | `cta` | 40 | See it on our site |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-120",
  "values": {
    "headline": "Built for the daily commute",
    "f1": "Laptop sleeve",
    "d1": "Padded, fits most 16-inch laptops",
    "f2": "Hidden pocket",
    "d2": "Keys and cards stay out of sight",
    "f3": "Water-resistant base",
    "d3": "Set it down on wet ground",
    "f4": "Padded straps",
    "d4": "Spread the weight",
    "a1": "30,28",
    "a2": "70,22",
    "a3": "50,90",
    "a4": "76,62",
    "cta": "See it on our site"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-120', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-120.png' });
```
