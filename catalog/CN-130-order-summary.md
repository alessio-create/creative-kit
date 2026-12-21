# Order summary

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · **Offer** · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Low-star review, answered](CN-129-low-star-review-answered.md) · [Annotated screenshot →](CN-131-annotated-screenshot.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-130.png" alt="Order summary, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-130-9x16.png" alt="Order summary, 9:16" width="100%"></td>
</tr></table>

**CN-130** · Offer · single image · evidence B

A cart-style breakdown with items, a discount, a total and a button. Use it to make a deal concrete at the moment of decision.

> **Must be real:** real prices, sums that add up

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●●● strong |
| Facebook feed | ●●● strong |
| LinkedIn | ●○○ weak |
| TikTok photo posts | ●●○ good |
| Pinterest | ●○○ weak |

A checkout look moves warm Meta audiences to buy, and a phone cart fits Stories; LinkedIn and Pinterest are not checkout moments.

Sources: [1](https://runneth.com/library/formats/checkout-mockup)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Title * | `title` | 24 | Your order |
| Item 1 * | `i1` | 30 | Starter kit |
| Price 1 * | `p1` | 10 | € [price] |
| Item 2 | `i2` | 30 | Refill pack |
| Price 2 | `p2` | 10 | € [price] |
| Item 3 | `i3` | 30 | Shipping |
| Price 3 | `p3` | 10 | Free |
| Discount | `discount` | 24 | First-order discount |
| Discount amount | `dp` | 10 | € [amount] |
| Total * | `total` | 10 | € [price] |
| Button * | `button` | 22 | Complete order |
| Terms | `terms` | 70 | Valid until [date]. |
| Product picture | `thumb` | picture | – |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-130",
  "values": {
    "title": "Your order",
    "i1": "Starter kit",
    "p1": "€ [price]",
    "i2": "Refill pack",
    "p2": "€ [price]",
    "i3": "Shipping",
    "p3": "Free",
    "discount": "First-order discount",
    "dp": "€ [amount]",
    "total": "€ [price]",
    "button": "Complete order",
    "terms": "Valid until [date]."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-130', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-130.png' });
```
