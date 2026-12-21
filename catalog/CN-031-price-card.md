# Price card

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · **Product** · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Comment the word](CN-030-comment-the-word.md) · [Four features →](CN-032-four-features.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-031.png" alt="Price card, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-031-9x16.png" alt="Price card, 9:16" width="100%"></td>
</tr></table>

**CN-031** · Product · single image · evidence C

A price with what it covers, three included items and a button. Use it when your price is a selling point and you are happy to show it.

> **Must be real:** real price

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●●○ good |
| Facebook feed | ●●● strong |
| LinkedIn | ●●○ good |
| TikTok photo posts | ●○○ weak |
| Pinterest | ●○○ weak |

A clear price answers the first question of Meta shoppers; on TikTok and Pinterest a price list reads as an ad and is rarely saved.

Evidence C: reasoned from the channel rules. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| What it is * | `name` | 30 | Website audit |
| Price * | `price` | 10 | € — |
| Next to the price * | `unit` | 20 | + VAT |
| Included * | `one` | 34 | A one-hour call with us |
| Included * | `two` | 34 | Review of your site and ads |
| Included * | `three` | 34 | A written 5-point plan |
| Button * | `button` | 24 | Book now |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-031",
  "values": {
    "name": "Website audit",
    "price": "€ —",
    "unit": "+ VAT",
    "one": "A one-hour call with us",
    "two": "Review of your site and ads",
    "three": "A written 5-point plan",
    "button": "Book now"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-031', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-031.png' });
```
