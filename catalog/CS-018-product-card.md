# Product card

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · **Carousel slides**

[← Quiz answer](CS-017-quiz-answer.md) · [FAQ slide →](CS-019-faq-slide.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CS-018.png" alt="Product card, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CS-018-9x16.png" alt="Product card, 9:16" width="100%"></td>
</tr></table>

**CS-018** · Product · carousel slide · evidence B

One product per slide: photo, name, price, three features and a button. Use it for a shoppable product carousel.

> **Must be real:** one product per slide, same layout on every card; price current

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●● strong |
| Stories and Reels (9:16) | ●○○ weak |
| Facebook feed | ●●● strong |
| LinkedIn | ●○○ weak |
| TikTok photo posts | ●●○ good |
| Pinterest | ●●○ good |

Product cards are the classic shop carousel for Instagram and Facebook; LinkedIn is not a shopping feed and Stories show one card at a time.

Sources: [1](https://runneth.com/library/formats/product-image)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Product photo | `photo` | picture | – |
| Product name * | `name` | 30 | Desk lamp, small |
| Price * | `price` | 12 | € [price] |
| Feature 1 * | `f1` | 40 | Dims with one touch |
| Feature 2 | `f2` | 40 | Charges your phone |
| Feature 3 | `f3` | 40 | Fits a 40 cm shelf |
| Button | `cta` | 16 | Shop |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CS-018",
  "values": {
    "name": "Desk lamp, small",
    "price": "€ [price]",
    "f1": "Dims with one touch",
    "f2": "Charges your phone",
    "f3": "Fits a 40 cm shelf",
    "cta": "Shop"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CS-018', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CS-018.png' });
```
