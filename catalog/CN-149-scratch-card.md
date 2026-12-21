# Scratch card

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · **Offer** · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Advent calendar](CN-148-advent-calendar.md) · [Funnel →](CN-150-funnel.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-149.png" alt="Scratch card, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-149-9x16.png" alt="Scratch card, 9:16" width="100%"></td>
</tr></table>

**CN-149** · Offer · single image · evidence C

A scratch-card look revealing an offer. Use it to add play to a plain discount that is the same for everyone.

> **Must be real:** the same offer for everyone

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●●● strong |
| Facebook feed | ●●● strong |
| LinkedIn | ●○○ weak |
| TikTok photo posts | ●●○ good |
| Pinterest | ●○○ weak |

A game look adds fun to a discount in Stories and on Facebook; LinkedIn is not a coupon feed, and Pins outlive the offer.

Evidence C: reasoned from the channel rules. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Top line * | `top` | 24 | SCRATCH TO REVEAL |
| The offer * | `offer` | 16 | Free delivery |
| Headline | `headline` | 60 | Everyone who orders this week gets it. |
| Terms * | `terms` | 70 | Until [date], on every order. |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-149",
  "values": {
    "top": "SCRATCH TO REVEAL",
    "offer": "Free delivery",
    "headline": "Everyone who orders this week gets it.",
    "terms": "Until [date], on every order."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-149', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-149.png' });
```
