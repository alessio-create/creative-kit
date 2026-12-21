# Bundle

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · **Offer** · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Countdown](CN-078-countdown.md) · [Early price →](CN-080-early-price.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-079.png" alt="Bundle, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-079-9x16.png" alt="Bundle, 9:16" width="100%"></td>
</tr></table>

**CN-079** · Offer · single image · evidence C

Three items, one price. Use it to sell a package that is worth more than its parts.

> **Must be real:** your real price

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●●○ good |
| Facebook feed | ●●● strong |
| LinkedIn | ●○○ weak |
| TikTok photo posts | ●●○ good |
| Pinterest | ●●○ good |

Bundles suit consumer shoppers on Facebook; LinkedIn’s work feed is not where people buy packs.

Evidence C: reasoned from the channel rules. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Title * | `title` | 24 | All in one |
| Item 1 * | `i1` | 26 | The website |
| Item 2 * | `i2` | 26 | The copy |
| Item 3 | `i3` | 26 | The photos |
| Price * | `price` | 10 | € — |
| Line | `line` | 60 | One quote, one delivery. |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-079",
  "values": {
    "title": "All in one",
    "i1": "The website",
    "i2": "The copy",
    "i3": "The photos",
    "price": "€ —",
    "line": "One quote, one delivery."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-079', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-079.png' });
```
