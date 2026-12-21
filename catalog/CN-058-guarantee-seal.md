# Guarantee seal

[Catalog](README.md) · **Trust** · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Letter from the founder](CN-057-letter-from-the-founder.md) · [Who answers you →](CN-059-who-answers-you.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-058.png" alt="Guarantee seal, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-058-9x16.png" alt="Guarantee seal, 9:16" width="100%"></td>
</tr></table>

**CN-058** · Trust · single image · evidence B

A seal with a promise and its terms. Use it when you really offer a guarantee that lowers the risk of buying.

> **Must be real:** only what you really offer

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●●○ good |
| Facebook feed | ●●● strong |
| LinkedIn | ●●○ good |
| TikTok photo posts | ●○○ weak |
| Pinterest | ●○○ weak |

Risk reversal helps cold buyers in Meta ads, Facebook above all; on TikTok and Pinterest a seal reads as a banner.

Sources: [1](https://runneth.com/library/formats/certification-badge)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| On the seal * | `seal` | 30 | Money-back guarantee |
| The promise * | `promise` | 100 | If you’re not convinced after the first delivery, you don’t pay. |
| Terms | `terms` | 60 | Valid for the first 30 days. |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-058",
  "values": {
    "seal": "Money-back guarantee",
    "promise": "If you’re not convinced after the first delivery, you don’t pay.",
    "terms": "Valid for the first 30 days."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-058', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-058.png' });
```
